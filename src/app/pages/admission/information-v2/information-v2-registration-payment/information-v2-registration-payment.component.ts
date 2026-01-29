import {
  Component,
  OnInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Input,
  OnChanges,
  SimpleChanges,
  ViewChild,
  AfterViewInit,
} from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { NbToastRef, NbToastrService } from '@nebular/theme';
import { FileService } from '../../../../@core/utils/file.service';
import { AdmissionService } from '../../../../@core/api/admission.service';
import { code } from '../../../../@core/data/code';
import { DomSanitizer } from '@angular/platform-browser';
import { NgbModal, NgbModalOptions } from '@ng-bootstrap/ng-bootstrap';
import swal from 'sweetalert2';
import { environment } from '../../../../../environments/environment';
import { TranslateService } from '@ngx-translate/core';
import { AuthService } from '../../../../@core/api/auth.service';
import { ConfigService } from '../../../../@core/utils/config.service';

@Component({
  selector: 'skr-information-v2-registration-payment',
  templateUrl: './information-v2-registration-payment.component.html',
  styleUrls: ['./information-v2-registration-payment.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InformationV2RegistrationPaymentComponent implements OnInit, OnChanges, AfterViewInit {
  @ViewChild('modalSlipPayment') modalSlipPayment;
  @ViewChild('paymentDetail') paymentDetail;
  @ViewChild('agreementModal') agreementModal: any;
  @Input() candidate = null;
  @Input() currentStep = null;
  @Input() batchDetail = null;
  @Input() agreementSteps = {};

  subscription = {
    profile: null,
    submit: null,
    detail: null,
    history: null,
    check_steps: null,
    payment_slip: null,
  };

  loading = {
    profile: false,
    submit: false,
    detail: false,
    upload: false,
    agreement: false,
    history: false,
  };

  form: FormGroup;

  status = null;
  history = null;
  currentStatus = null;
  error = null;
  candidateId = null;
  data = null;
  safeURL = null;
  modalRef;

  isPaymentGateway = false;
  isPaymentGatewayLoaded = false;
  integrations: any[];
  isPayLoading = false;
  paymentData: any[] = null;
  dataDetail = null;

  fileObject = null;

  file = {
    name: null,
    type: null,
  };

  itemPayment = null;
  isReRegister = false;

  stepDetail = null;

  method = {
    cash: false,
    bank_transfer: false,
    online: false,
  };

  loaded = false;

  agreementContent = null;
  selectedAgreementData = null;

  ngbModalOptions: NgbModalOptions = {
    backdrop: 'static',
    keyboard: false,
    size: 'xl',
  };

  isSubmitEnabled: boolean = false;
  agreementLoaded = false;

  paymentSlipData = null;

  constructor(
    private sanitizer: DomSanitizer,
    private router: Router,
    private route: ActivatedRoute,
    private admissionService: AdmissionService,
    private fileService: FileService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private modal: NgbModal,
    private translate: TranslateService,
    private authService: AuthService,
    private configService: ConfigService,
  ) {}

  ngOnInit(): void {
    // kalau load registration_payment pertama kali, code ini bikin formnya lagi, jadinya hasilnya itu semuanya null. sekarang dicomment aja dulu biar tau kalau ini bikin ngebug
    // this.initForm();
  }

  ngAfterViewInit(): void {
    // Pastikan bahwa view sudah terload sempurna

    this.loadAgreementContent();

    this.candidateId = this.candidate.candidate.candidate_id;

    this.loaded = true;

    if (this.agreementLoaded) {
      const modalBody = this.agreementModal.elementRef.nativeElement.ownerDocument.querySelector('.modal-body');

      if (modalBody && modalBody.scrollHeight <= modalBody.clientHeight) {
        this.isSubmitEnabled = true;
      }
    }

    this.ref.detectChanges();
  }

  async loadAgreementContent() {
    if (this.agreementSteps['Registration Payment'] && this.agreementSteps['Registration Payment'].length > 0) {
      this.modal.dismissAll();
      this.agreementContent = this.agreementSteps['Registration Payment'][0].agreement_content;
      this.selectedAgreementData = this.agreementSteps['Registration Payment'][0];
      this.modalRef = this.modal.open(this.agreementModal, this.ngbModalOptions);

      this.loading.agreement = false;
      this.agreementLoaded = true;

      if (this.agreementLoaded) {
        setTimeout(() => {
          const modalBody = this.agreementModal.elementRef.nativeElement.ownerDocument.querySelector('.modal-body');

          if (modalBody && modalBody.scrollHeight <= modalBody.clientHeight) {
            this.isSubmitEnabled = true;
          }
          this.ref.detectChanges();
        }, 1000);
      }
    }

    this.ref.detectChanges();
  }

  getCurrentStep() {
    this.stepDetail = this.batchDetail.registration_steps.find(
      (step: any) => step.step_name === 'Registration Payment',
    );

    // strip html tags buat step_notes
    // if (this.stepDetail) {
    //   if (this.stepDetail.step_notes) {
    //     this.stepDetail.step_notes = this.stepDetail.step_notes.replace(/<\/?[^>]+(>|$)/g, '');
    //   }
    // }
  }

  decodeHtmlEntities(text: string): string {
    const textarea = document.createElement('textarea');
    textarea.innerHTML = text;
    return textarea.value;
  }

  async ngOnChanges(changes: SimpleChanges): Promise<void> {
    if (!this.candidate) {
      return;
    }

    if (changes.candidate || changes.currentStep || this.candidate) {
      // cukup dari sini aja bikin formnya lagi
      this.initForm();

      this.isPaymentGateway = false;
      this.isPaymentGatewayLoaded = false;
      this.isPayLoading = false;
      this.paymentData = null;

      if (this.currentStep === 'Registration Payment') {
        this.getCurrentStep();
        await this.checkPaymentIntegration();
      }

      // Eko, 17 April 2024 : trigger ambil data integrations payment di finance service

      this.form.controls['batch_registration_payment_amount'].setValue(
        this.candidate.candidate.batch_registration_payment_amount,
      );
      this.form.controls['registration_payment_amount'].setValue(
        this.candidate.candidate.batch_registration_payment_amount,
      );
      this.form.controls['batch_registration_payment_date'].setValue(
        this.candidate.candidate.batch_registration_payment_date,
      );

      this.currentStatus = this.candidate.status.current_status;
      this.processNextStep();
    }
  }

  async checkPaymentIntegration() {
    this.admissionService.checkPaymentIntegration().subscribe(
      (res) => {
        if (res.status) {
          this.data = res.data;

          // di registration payment, saat ini hard code dulu untuk xendit aja, sisanya jgn dimasukkin
          if (this.data && this.data.xendit) {
            this.data = { xendit: this.data.xendit };
          } else {
            this.data = {};
          }

          const isEmpty = Object.keys(this.data).length === 0;
          if (!isEmpty) {
            this.isPaymentGateway = true;
            this.integrations = Object.values(this.data);
          }
        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading.detail = false;
        this.isPaymentGatewayLoaded = true;
        this.ref.detectChanges();
      },
      (err) => {
        this.error = code.error.internal_server_error;
        this.toastr.danger(this.error, code.error.error);
        this.loading.detail = false;
        this.isPaymentGatewayLoaded = true;
        this.ref.detectChanges();
      },
    );
  }

  async processNextStep(): Promise<void> {
    this.candidateId = this.candidate.candidate.candidate_id;
    const currentStep = this.candidate.steps.findIndex((i) => i.step_name === 'Registration Payment');
    if (this.candidate.steps[currentStep] !== undefined && this.candidate.steps[currentStep].disable) {
      this.router.navigate(['./'], { relativeTo: this.route });
    } else {
      if (this.currentStep === 'Registration Payment') {
        this.getRegistrationPayment();
        this.getRegistrationPaymentHistory();
      }
    }

    if (this.loaded) {
      if (this.agreementSteps['Registration Payment'] && this.agreementSteps['Registration Payment'].length > 0) {
        await this.loadAgreementContent();
      }
    }
  }

  scrollingAgreementModal(event: any): void {
    const target = event.target;
    const atBottom = target.scrollHeight - target.scrollTop === target.clientHeight;
    this.isSubmitEnabled = atBottom;
  }

  initForm(): void {
    this.form = new FormGroup({
      batch_registration_payment_amount: new FormControl(null),
      batch_registration_payment_date: new FormControl(null),

      payment_id: new FormControl(null),
      registration_payment_method: new FormControl(null, Validators.required),
      registration_payment_amount: new FormControl({ value: null, disabled: true }, Validators.required),
      registration_payment_date: new FormControl(null, Validators.required),
      registration_payment_notes: new FormControl(null),
      // BANK TRANSFER
      registration_payment_slip: new FormControl(null),
      registration_payment_slip_pathfile: new FormControl(null, Validators.required),
      registration_payment_holder_name: new FormControl(null, Validators.required),
      registration_payment_account_number: new FormControl(null, Validators.required),
      // CASH
      registration_payment_name: new FormControl(null, Validators.required),
    });
  }

  onChangePaymentMethod(item: any): void {
    this.form.controls['registration_payment_method'].setValue(item);

    this.form.controls['registration_payment_slip_pathfile'].setValidators(Validators.required);
    this.form.controls['registration_payment_slip_pathfile'].updateValueAndValidity();

    this.form.controls['registration_payment_holder_name'].setValidators(Validators.required);
    this.form.controls['registration_payment_holder_name'].updateValueAndValidity();

    this.form.controls['registration_payment_account_number'].setValidators(Validators.required);
    this.form.controls['registration_payment_account_number'].updateValueAndValidity();

    this.form.controls['registration_payment_name'].setValidators(Validators.required);
    this.form.controls['registration_payment_name'].updateValueAndValidity();

    if (item && item === 'Cash') {
      this.method.cash = true;
      this.method.online = false;
      this.method.bank_transfer = false;
      this.form.controls['registration_payment_slip_pathfile'].clearValidators();
      this.form.controls['registration_payment_slip_pathfile'].setValidators(null);
      this.form.controls['registration_payment_slip_pathfile'].setErrors(null);
      this.form.controls['registration_payment_slip_pathfile'].setValue(null);

      this.form.controls['registration_payment_holder_name'].clearValidators();
      this.form.controls['registration_payment_holder_name'].setValidators(null);
      this.form.controls['registration_payment_holder_name'].setErrors(null);
      this.form.controls['registration_payment_holder_name'].setValue(null);

      this.form.controls['registration_payment_account_number'].clearValidators();
      this.form.controls['registration_payment_account_number'].setValidators(null);
      this.form.controls['registration_payment_account_number'].setErrors(null);
      this.form.controls['registration_payment_account_number'].setValue(null);
    } else if (item && item === 'Bank Transfer') {
      this.method.cash = false;
      this.method.online = false;
      this.method.bank_transfer = true;
      this.form.controls['registration_payment_name'].clearValidators();
      this.form.controls['registration_payment_name'].setValidators(null);
      this.form.controls['registration_payment_name'].setErrors(null);
      this.form.controls['registration_payment_name'].setValue(null);
    } else if (item && item === 'Online') {
      this.method.cash = false;
      this.method.online = true;
      this.method.bank_transfer = false;
    }

    this.ref.detectChanges();
  }

  getRegistrationPayment(): void {
    if (this.subscription.detail) {
      this.subscription.detail.unsubscribe();
    }

    if (this.subscription.check_steps) {
      this.subscription.check_steps.unsubscribe();
    }

    this.loading.detail = true;

    this.subscription.check_steps = this.admissionService
      .checkSteps(this.candidateId, 'registration_payment')
      .subscribe((res1) => {
        if (res1.status) {
          this.subscription.detail = this.admissionService.candidateRegistrationPayment(this.candidateId).subscribe(
            (res) => {
              if (res.status) {
                this.data = res.data;

                if (this.data && this.data.length > 0) {
                  this.status = res.data[res.data.length - 1].registration_payment_confirmation;
                  this.itemPayment = res.data[res.data.length - 1];
                  this.isReRegister = res.data[res.data.length - 1].is_re_register;

                  if (this.status === null) {
                    this.patchValue();
                  }
                }
              } else {
                // this.error = res.message;
                this.toastr.danger(res.message, code.error.error);
              }
              this.loading.detail = false;
              this.ref.detectChanges();
            },
            (err) => {
              this.error = code.error.internal_server_error;
              this.toastr.danger(this.error, code.error.error);
              this.loading.detail = false;
              this.ref.detectChanges();
            },
          );
        } else {
          window.location.reload();
        }
      });
  }

  getRegistrationPaymentHistory(): void {
    if (this.subscription.history) {
      this.subscription.history.unsubscribe();
    }

    this.loading.history = true;
    this.subscription.history = this.admissionService.candidateRegistrationPaymentHistory(this.candidateId).subscribe(
      (res) => {
        if (res.status) {
          this.history = res.data;
        } else {
          // this.error = res.message;
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading.history = false;
        this.ref.detectChanges();
      },
      (err) => {
        this.error = code.error.internal_server_error;
        this.toastr.danger(this.error, code.error.error);
        this.loading.history = false;
        this.ref.detectChanges();
      },
    );
  }

  patchValue(): void {
    this.form.patchValue({
      payment_id: this.data ? this.data.payment_id : null,
      registration_payment_method: this.data ? this.data.registration_payment_method : null,
      registration_payment_name: this.data ? this.data.registration_payment_holder_name : null,
      registration_payment_amount: this.data ? this.data.registration_payment_amount : null,
      registration_payment_date: this.data ? new Date(this.data.registration_payment_date) : null,
      registration_payment_notes: this.data ? this.data.registration_payment_notes : null,

      registration_payment_slip: this.data ? this.data.registration_payment_slip : null,
      // registration_payment_slip_pathfile: this.data.registration_payment_slip_pathfile || '',
      registration_payment_holder_name: this.data ? this.data.registration_payment_holder_name : null,
      registration_payment_account_number: this.data ? this.data.registration_payment_account_number : null,
    });

    this.safeURL = this.form.value.registration_payment_slip;

    if (this.candidate.status.current_status === 'payment_registration_confirmation_waiting' || this.status === true) {
      this.form.controls['registration_payment_method'].disable();
      this.form.controls['registration_payment_name'].disable();
      this.form.controls['registration_payment_amount'].disable();
      this.form.controls['registration_payment_date'].disable();
      this.form.controls['registration_payment_notes'].disable();
      this.form.controls['registration_payment_slip_pathfile'].disable();
      this.form.controls['registration_payment_holder_name'].disable();
      this.form.controls['registration_payment_account_number'].disable();
    }
  }

  async onUploadPaymentSlip(s3): Promise<any> {
    let toast: NbToastRef | null = null;
    if (this.file) {
      toast = this.toastr.info(code.info.running_in_background, 'Uploading Candidate Files', {
        destroyByClick: false,
        duration: 0,
        icon: 'square',
        toastClass: 'bg-none',
        hasIcon: true,
      });
    }

    let isError = false;
    let uploadedFileStatus = null;

    try {
      // await this.fileService
      //   .uploadFile(
      //     s3,
      //     this.fileObject,
      //   )
      //   .toPromise();
      uploadedFileStatus = await this.fileService.uploadS3Sync(s3.signed_url, this.fileObject);

      if (!uploadedFileStatus) {
        isError = true;
        this.loading.upload = false;
        toast.close();
        // this.toastr.danger(code.error.file_upload_error, code.error.error);
      } else {
        // Verify if file actually exists in S3
        const fileExists = await this.fileService.verifyS3Upload(s3.signed_url);

        // console.log('fileExists', fileExists);

        if (!fileExists) {
          isError = true;
          this.loading.upload = false;
          toast.close();
          this.toastr.danger('File upload verification failed. File not found in S3.', code.error.error);
        }
      }
    } catch (e) {
      isError = true;
      this.loading.upload = false;
      toast.close();
      this.toastr.danger(code.error.file_upload_error, code.error.error);
    }

    if (!isError) {
      this.toastr.success(code.success.file_upload_succeed, code.success.success);
      // window.location.reload();
      this.loading.upload = false;
      toast.close();
      this.ref.detectChanges();
    }

    return isError;
  }

  async getPreSignedUrlPaymentSlip(): Promise<boolean> {
    if (this.subscription.payment_slip) {
      this.subscription.payment_slip.unsubscribe();
    }

    delete this.form.value.registration_payment_slip_pathfile;

    return new Promise((resolve, reject) => {
      this.subscription.payment_slip = this.admissionService
        .getPreSignedUrlPaymentSlip(this.candidateId, {
          tag: 'registration_payment',
          final_payment_method: this.form.value.registration_payment_method,
          final_payment_slip_pathfile:
            this.form.value.registration_payment_method === 'Bank Transfer' ? this.file : null,
        })
        .subscribe(
          async (res) => {
            if (res.status) {
              if (res.data.s3 && res.data.file) {
                // Mendapatkan ekstensi file dengan multiple fallback methods
                // console.log('this.fileObject', this.fileObject);

                let fileExtension = '';

                // Method 1: Coba dari nama file asli
                if (this.fileObject.name && this.fileObject.name.includes('.')) {
                  const nameParts = this.fileObject.name.split('.');
                  fileExtension = nameParts[nameParts.length - 1];
                }

                // Method 2: Jika masih kosong, coba dari MIME type
                if (!fileExtension && this.fileObject.type) {
                  const typeParts = this.fileObject.type.split('/');
                  if (typeParts.length > 1 && typeParts[1]) {
                    fileExtension = typeParts[1];

                    // Handle special MIME types
                    const mimeTypeMap = {
                      jpeg: 'jpg',
                      'svg+xml': 'svg',
                      'vnd.openxmlformats-officedocument.wordprocessingml.document': 'docx',
                      'vnd.openxmlformats-officedocument.spreadsheetml.sheet': 'xlsx',
                      'vnd.openxmlformats-officedocument.presentationml.presentation': 'pptx',
                      'vnd.ms-excel': 'xls',
                      'vnd.ms-powerpoint': 'ppt',
                      msword: 'doc',
                    };

                    fileExtension = mimeTypeMap[fileExtension] || fileExtension;
                  }
                }

                // Method 3: Default fallback berdasarkan MIME type category
                if (!fileExtension) {
                  if (this.fileObject.type.startsWith('image/')) {
                    fileExtension = 'jpg'; // default untuk image
                  } else if (this.fileObject.type.startsWith('application/pdf')) {
                    fileExtension = 'pdf';
                  } else {
                    fileExtension = 'bin'; // binary default
                  }
                }

                const newFileName = `${res.data.file.name}.${fileExtension}`;

                this.file = {
                  name: res.data.file.name,
                  type: this.fileObject.type,
                };

                const renamedFile = new File([this.fileObject], newFileName, { type: this.fileObject.type });

                this.fileObject = renamedFile;

                this.safeURL = this.sanitizer.bypassSecurityTrustResourceUrl(URL.createObjectURL(this.fileObject));

                const isUploadStatusError = await this.onUploadPaymentSlip(res.data.s3);

                // kalau isUploadStatusError = true berarti uploadnya error
                if (isUploadStatusError) {
                  this.toastr.danger('Failed to upload file!', code.error.error);
                  reject('Failed to upload file!');
                } else {
                  this.paymentSlipData = res.data;
                }
              } else {
                this.toastr.danger('Failed to get pre-signed url!', code.error.error);
                reject('Failed to get pre-signed url!');
              }

              resolve(true); // Resolve the promise when the operation completes successfully
            } else {
              this.toastr.danger(res.message, code.error.error);
              reject('Failed to get pre-signed url!');
            }
          },
          (error) => {
            reject(error); // Reject the promise if an error occurs
          },
        );
    });
  }

  async createPayment(): Promise<void> {
    this.loading.submit = true;

    if (this.form.value.registration_payment_method === 'Bank Transfer') {
      const preSignedUrlPaymentSlip = await this.getPreSignedUrlPaymentSlip();
      // const preSignedUrlPaymentSlip = await this.fileService.uploadFileS3(this.file, 'date/teacher-journal');

      if (preSignedUrlPaymentSlip !== true) {
        this.loading.submit = false;
        return;
      }
    }

    if (this.subscription.submit) {
      this.subscription.submit.unsubscribe();
    }

    delete this.form.value.registration_payment_slip_pathfile;

    this.loading.submit = true;
    this.subscription.submit = this.admissionService
      .submitRegistrationPayment(this.candidateId, {
        candidate_id: this.candidate.candidate.candidate_id,
        registration_payment_amount: this.form.value.batch_registration_payment_amount,
        registration_payment_slip_pathfile:
          this.form.value.registration_payment_method === 'Bank Transfer' ? this.paymentSlipData.s3.path : null,
        ...this.form.value,
      })
      .subscribe(
        async (res) => {
          if (res.status) {
            this.toastr.success(code.success.data_saved, code.success.success);
            // if (res.data.s3) {
            //   // Mendapatkan ekstensi file dari tipe file
            //   const fileExtension = this.fileObject.type.split('/')[1];
            //   const newFileName = `${res.data.file.name}.${fileExtension}`;

            //   this.file = {
            //     name: res.data.file.name,
            //     type: this.fileObject.type,
            //   };

            //   const renamedFile = new File([this.fileObject], newFileName, { type: this.fileObject.type });

            //   this.fileObject = renamedFile;

            //   this.safeURL = this.sanitizer.bypassSecurityTrustResourceUrl(URL.createObjectURL(this.fileObject));

            //   await this.onUploadPaymentSlip(res.data.s3);
            // } else {
            window.location.reload();
            // }
          } else {
            if (res.data && res.data.pop_up) {
              swal.fire({
                icon: 'error',
                title: 'Oops...',
                text: res.message,
              });
            } else {
              this.toastr.danger(res.message, code.error.error);
            }
          }
          this.loading.submit = false;
          this.ref.detectChanges();
        },
        (err) => {
          this.error = code.error.internal_server_error;
          this.toastr.danger(this.error, code.error.error);
          this.loading.submit = false;
          this.ref.detectChanges();
        },
      );
  }

  onChangeFile(item): void {
    if (item) {
      const file = item.target.files[0];
      const validFormats = ['image/jpeg', 'image/jpg', 'image/png', 'image/JPG', 'image/PNG', 'image/JPEG'];
      const maxSize = 2 * 1024 * 1024; // 2MB

      if (!validFormats.includes(file.type)) {
        this.translate.get(['main.invalid_file_format', 'main.only_allowed_png_jpg_jpeg']).subscribe((translations) => {
          swal.fire({
            icon: 'error',
            title: translations['main.invalid_file_format'],
            text: translations['main.only_allowed_png_jpg_jpeg'],
          });
        });
        item.target.value = ''; // Bersihkan field input
        return;
      }

      if (file.size > maxSize) {
        this.translate
          .get(['main.file_size_too_large', 'main.file_size_must_not_exceed_2mb'])
          .subscribe((translations) => {
            swal.fire({
              icon: 'error',
              title: translations['main.file_size_too_large'],
              text: translations['main.file_size_must_not_exceed_2mb'],
            });
          });
        item.target.value = ''; // Bersihkan field input
        return;
      }

      this.fileObject = file;
      const fileName = file.name.split('.');
      const type = fileName[fileName.length - 1];
      fileName.pop();
      this.file = {
        name: file.name,
        type: file.type,
      };
      this.safeURL = this.sanitizer.bypassSecurityTrustResourceUrl(URL.createObjectURL(file));
    }
  }

  onSubmit(): void {
    // Validasi file jika payment method adalah Bank Transfer
    if (this.form.value.registration_payment_method === 'Bank Transfer') {
      if (!this.fileObject) {
        this.translate
          .get(['main.invalid_file_format', 'main.please_upload_payment_slip'])
          .subscribe((translations) => {
            swal.fire({
              icon: 'error',
              title: translations['main.invalid_file_format'],
              text: translations['main.please_upload_payment_slip'] || 'Please upload payment slip',
            });
          });
        return;
      }

      // Validasi format file
      const validFormats = ['image/jpeg', 'image/jpg', 'image/png', 'image/JPG', 'image/PNG', 'image/JPEG'];
      if (!validFormats.includes(this.fileObject.type)) {
        this.translate.get(['main.invalid_file_format', 'main.only_allowed_png_jpg_jpeg']).subscribe((translations) => {
          swal.fire({
            icon: 'error',
            title: translations['main.invalid_file_format'],
            text: translations['main.only_allowed_png_jpg_jpeg'],
          });
        });
        return;
      }

      // Validasi ukuran file (maksimal 2MB)
      const maxSize = 2 * 1024 * 1024; // 2MB
      if (this.fileObject.size > maxSize) {
        this.translate
          .get(['main.file_size_too_large', 'main.file_size_must_not_exceed_2mb'])
          .subscribe((translations) => {
            swal.fire({
              icon: 'error',
              title: translations['main.file_size_too_large'],
              text: translations['main.file_size_must_not_exceed_2mb'],
            });
          });
        return;
      }
    }

    this.createPayment();
  }

  onClickImage(): void {
    if (this.status !== null) {
      return;
    }
    this.modalRef = this.modal.open(this.modalSlipPayment, {
      centered: true,
      scrollable: true,
      size: 'xl',
    });
  }

  openDetail(data): void {
    this.dataDetail = data;
    // jika environment.production true, maka urlnya https://files.sokrates.co.id
    if (environment.production) {
      this.dataDetail.image = 'https://files.sokrates.co.id/' + this.dataDetail.registration_payment_slip_pathfile;
    } else {
      this.dataDetail.image =
        'https://sokrates-multitenant-development-bucket.s3-ap-southeast-1.amazonaws.com/' +
        this.dataDetail.registration_payment_slip_pathfile;
    }
    this.modalRef = this.modal.open(this.paymentDetail, {
      centered: true,
      scrollable: true,
      size: 'lg',
    });
  }
  async getCandidateProfile(): Promise<void> {
    this.admissionService.candidateDetail(this.candidateId).subscribe(
      (res) => {
        if (res.status) {
          this.candidate = res.data;
          this.currentStatus = this.candidate.status.current_status;
        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.ref.detectChanges();
      },
      (err) => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.ref.detectChanges();
      },
    );
  }

  paymentGatewayPay(integration: any) {
    this.isPayLoading = true;

    if (integration && integration.snap_payment) {
      this.admissionService
        .createPaymentGateway(this.candidateId, {
          code: integration.code,
          amount: this.candidate.candidate.batch_registration_payment_amount,
          candidate_name: this.candidate.candidate.candidate_name,
          payment_name: 'Registration Payment',
        })
        .subscribe(
          async (res) => {
            if (res.status) {
              // this.toastr.success('Waiting for Payment');
              // this.registrationPaymentStatus(res.data);
              // window.open(res.data.pay_url, '_blank');
              // this.processNextStep();;
              swal
                .fire({
                  icon: 'success',
                  title: 'Information',
                  text: 'Waiting for Payment',
                  confirmButtonText: 'OK',
                  allowOutsideClick: false,
                })
                .then(async (result2) => {
                  if (result2.isConfirmed) {
                    await this.getCandidateProfile();
                    await this.processNextStep();
                    await this.checkPaymentIntegration();
                    window.open(res.data.pay_url, '_blank');
                  }
                });
              this.isPayLoading = false;
            } else {
              this.toastr.danger(res.message, code.error.error);
              this.isPayLoading = false;
            }
          },
          (err) => {
            this.toastr.danger(this.error, code.error.error);
            this.isPayLoading = false;
          },
        );
      this.ref.detectChanges();
    } else {
      this.authService
        .generateEncryptedToken({
          code: integration.code,
          amount: this.candidate.candidate.batch_registration_payment_amount,
          candidate_id: this.candidateId,
          candidate_name: this.candidate.candidate.candidate_name,
          payment_name: 'Admission-Registration Payment for ' + this.candidate.candidate.candidate_name,
        })
        .subscribe((res) => {
          if (res.status) {
            const urlPayportal = this.configService.getConfig('payportal.url');
            window.open(urlPayportal + '/?token=' + res.data.encrypted_token, '_blank');
          }
        });
    }
  }

  registrationPaymentStatus(data: any) {
    let isCreated = false;
    this.isPayLoading = false;

    // Menggunakan pendekatan Promise-based
    this.admissionService
      .registrationPaymentStatus(this.candidateId, data)
      .toPromise()
      .then((res) => {
        if (res.status) {
          isCreated = true;
          this.paymentData = res.data;

          location.reload();
        } else {
          this.toastr.danger(res.message, code.error.error);
        }
      })
      .catch((err) => {
        this.toastr.danger(this.error, code.error.error);
        this.isPayLoading = false;
      });
  }

  openPaymentGatewayPay(data: any) {
    window.open(data.registration_payment_slip_pathfile, '_blank');
    location.reload();
  }

  getCandidateDetail() {
    this.admissionService.candidateDetail(this.candidateId).subscribe({
      next: (res) => {
        if (res.status) {
          this.candidate = res.data;

          this.agreementContent = null;
          this.selectedAgreementData = null;
          this.agreementSteps = {};
          this.ref.detectChanges();
          this.candidate.steps.forEach((step) => {
            if (step.agreements && step.agreements.length > 0) {
              if (!this.agreementSteps[step.step_name]) {
                this.agreementSteps[step.step_name] = [];
              }
              step.agreements.forEach((agreement) => {
                this.agreementSteps[step.step_name].push(agreement);
              });
            }
          });
          this.ref.detectChanges();
        }
      },
      error: (err) => {
        // kalo ada error
        console.error(err);
        this.toastr.danger(err.message);
      },
      complete: async () => {
        // Kode yang dijalankan setelah subscription selesai
        this.modal.dismissAll();
        await this.processNextStep();
      },
    });
  }

  closeModalAgreement(): void {
    // this.getCandidateDetail();
    this.modal.dismissAll();
  }

  decisionAgreement(data: boolean) {
    this.loading.agreement = true;
    this.isSubmitEnabled = false;

    this.ref.detectChanges();

    this.admissionService.decisionAgreement(this.candidateId, data, this.selectedAgreementData).subscribe({
      next: (res) => {
        if (res.status) {
          this.getCandidateDetail();
          this.agreementLoaded = false;
          this.ref.detectChanges();
        }
      },
      error: (err) => {
        console.error(err);
        this.toastr.danger(err.message);
      },
      complete: () => {},
    });
  }
}
