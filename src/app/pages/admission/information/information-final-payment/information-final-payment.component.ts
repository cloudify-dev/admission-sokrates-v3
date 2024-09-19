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
import { FormControl, FormGroup, Validators, FormArray } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NbToastRef, NbToastrService } from '@nebular/theme';
import { AdmissionService } from '../../../../@core/api/admission.service';
import { FileService } from '../../../../@core/utils/file.service';
import { code } from '../../../../@core/data/code';
import { DomSanitizer } from '@angular/platform-browser';
import { NgbModal, NgbModalOptions, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import swal from 'sweetalert2';
import { TranslateService } from '@ngx-translate/core';
import { AuthService } from '../../../../@core/api/auth.service';
import { ConfigService } from '../../../../@core/utils/config.service';

@Component({
  selector: 'skr-information-final-payment',
  templateUrl: './information-final-payment.component.html',
  styleUrls: ['./information-final-payment.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InformationFinalPaymentComponent implements OnInit, OnChanges, AfterViewInit {
  @ViewChild('modalSlipPayment') modalSlipPayment;
  @Input() candidate = null;
  @Input() currentStep = null;
  @Input() batchDetail = null;
  @Input() agreementSteps = {};

  @ViewChild('agreementModal') agreementModal: any;

  subscription = {
    profile: null,
    submit: null,
    check: null,
    detail: null,
    relation: null,
    check_steps: null,
  };

  loading = {
    profile: false,
    submit: false,
    check: false,
    detail: false,
    upload: false,
    relation: false,
    agreement: false,
  };

  form: FormGroup;

  currentStatus = null;
  status = null;
  error = null;
  data = null;
  safeURL = null;
  modalRef;

  feeRelations = [];
  finalPayments = [];

  candidateId: number = null;
  isCompleted = false;
  isWaiting = false;
  isDisabled = false;
  totalRemaining = 0;

  fileObject = null;
  stepDetail = null;

  file = {
    name: null,
    type: null,
  };

  isPaymentGateway = false;
  isPaymentGatewayLoaded = false;
  integrations: any[];
  isPayLoading: boolean = false;
  isTotallyPaid = false;

  loaded = false;

  agreementContent = null;
  selectedAgreementData = null;

  ngbModalOptions: NgbModalOptions = {
    backdrop : 'static',
    keyboard : false,
    size: 'xl',
  };

  isSubmitEnabled: boolean = false;
  agreementLoaded = false;
  isContainingDonation = false;

  constructor(
    private sanitizer: DomSanitizer,
    private router: Router,
    private route: ActivatedRoute,
    private admissionService: AdmissionService,
    private fileService: FileService,
    private ref: ChangeDetectorRef,
    private toastr: NbToastrService,
    private modal: NgbModal,
    private authService: AuthService,
    private configService: ConfigService,
    private translate: TranslateService,
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.getCurrentStep();
  }

  ngAfterViewInit(): void {
    // Pastikan bahwa view sudah terload sempurna

    if (this.currentStep === 'Final Payment') {
      this.loadAgreementContent();
    }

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
    if (this.agreementSteps['Final Payment'] && this.agreementSteps['Final Payment'].length > 0) {
      this.agreementContent = this.agreementSteps['Final Payment'][0].agreement_content;
      this.selectedAgreementData = this.agreementSteps['Final Payment'][0];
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
    this.stepDetail = this.batchDetail.registration_steps.find((step: any) => step.step_name === 'Final Payment');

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
    if (changes.candidate || this.candidate || changes.currentStep) {
      this.candidateId = this.candidate.candidate.candidate_id;
      const currentStep = this.candidate.steps.findIndex(i => i.step_name === 'Final Payment');
      if (this.candidate.steps[currentStep] !== undefined && this.candidate.steps[currentStep].disable) {
        this.router.navigate(['./'], { relativeTo: this.route });
      } else {
        this.currentStatus = this.candidate.status.current_status;
        if (this.currentStep === 'Final Payment') {
          this.getCandidateFeeRelation();
          this.getFinalPayment();
          await this.checkPaymentIntegration();
          if (this.loaded && this.agreementSteps && this.agreementSteps['Final Payment'] && this.agreementSteps['Final Payment'].length > 0) {
            await this.loadAgreementContent();
          }
        }
      }
    }
  }

  initForm(): void {
    this.form = new FormGroup({
      payment_id: new FormControl(null),
      final_payment_method: new FormControl(null, Validators.required),
      final_payment_amount: new FormControl(null, Validators.required),
      final_payment_date: new FormControl(null, Validators.required),
      final_payment_notes: new FormControl(null),
      // BANK TRANSFER
      final_payment_slip: new FormControl(null),
      final_payment_slip_pathfile: new FormControl(null, Validators.required),
      final_payment_holder_name: new FormControl(null, Validators.required),
      final_payment_account_number: new FormControl(null, Validators.required),
      // CASH
      final_payment_name: new FormControl(null, Validators.required),
      // Multiple payment items
      final_payment_item: new FormArray([]),
    });
  }

  async checkPaymentIntegration() {
    this
        .admissionService
        .checkPaymentIntegration()
        .subscribe(res => {
          if (res.status) {
            this.data = res.data;
            if (this.data) {
              const isEmpty = Object.keys(this.data).length === 0;
              if (!isEmpty) {
                this.isPaymentGateway = true;
                this.integrations = Object.values(this.data);
              }
            }
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.detail = false;
          this.isPaymentGatewayLoaded = true;
          this.ref.detectChanges();
        }, err => {
          this.error = code.error.internal_server_error;
          this.toastr.danger(this.error, code.error.error);
          this.loading.detail = false;
          this.isPaymentGatewayLoaded = true;
          this.ref.detectChanges();
        });
  }

  onChangePaymentMethod(item: any): void {
    this.form.controls['final_payment_method'].setValue(item);

    this.form.controls['final_payment_slip_pathfile'].setValidators(Validators.required);
    this.form.controls['final_payment_slip_pathfile'].updateValueAndValidity();

    this.form.controls['final_payment_holder_name'].setValidators(Validators.required);
    this.form.controls['final_payment_holder_name'].updateValueAndValidity();

    this.form.controls['final_payment_account_number'].setValidators(Validators.required);
    this.form.controls['final_payment_account_number'].updateValueAndValidity();

    this.form.controls['final_payment_name'].setValidators(Validators.required);
    this.form.controls['final_payment_name'].updateValueAndValidity();

    if (this.isContainingDonation) {
      this.form.controls['final_payment_item'].setValidators(Validators.required);
      this.form.controls['final_payment_item'].updateValueAndValidity();
    }

    if (item && item === 'Cash') {
      this.form.controls['final_payment_slip_pathfile'].clearValidators();
      this.form.controls['final_payment_slip_pathfile'].setValidators(null);
      this.form.controls['final_payment_slip_pathfile'].setErrors(null);
      this.form.controls['final_payment_slip_pathfile'].setValue(null);

      this.form.controls['final_payment_holder_name'].clearValidators();
      this.form.controls['final_payment_holder_name'].setValidators(null);
      this.form.controls['final_payment_holder_name'].setErrors(null);
      this.form.controls['final_payment_holder_name'].setValue(null);

      this.form.controls['final_payment_account_number'].clearValidators();
      this.form.controls['final_payment_account_number'].setValidators(null);
      this.form.controls['final_payment_account_number'].setErrors(null);
      this.form.controls['final_payment_account_number'].setValue(null);
    } else if (item && item === 'Bank Transfer') {
      this.form.controls['final_payment_name'].clearValidators();
      this.form.controls['final_payment_name'].setValidators(null);
      this.form.controls['final_payment_name'].setErrors(null);
      this.form.controls['final_payment_name'].setValue(null);
    }
  }

  onCheckboxItemPaymentChange(event: any, item: any): void {
    const formArray: FormArray = this.form.get('final_payment_item') as FormArray;

    if (event.target.checked) {
      formArray.push(new FormControl(item));
    } else {
      const index = formArray.controls.findIndex((ctrl: FormControl) => ctrl.value === item);
      if (index > -1) {
        formArray.removeAt(index);
      }
    }

    // Update final_payment_amount based on selected items
    const totalAmount = formArray.controls.reduce((acc, ctrl) => acc + +ctrl.value.fee_amount, 0);
    this.form.controls['final_payment_amount'].setValue(totalAmount);

    this.ref.detectChanges();
  }

  getCandidateFeeRelation(): void {
    if (this.subscription.relation) {
      this.subscription.relation.unsubscribe();
    }

    this.loading.relation = true;
    this.subscription.relation =
      this
        .admissionService
        .candidateFeeRelation(this.candidateId)
        .subscribe(res => {
          if (res.status) {
            this.feeRelations = res.data?.fees || [];
            this.isCompleted = res.data?.is_completed || false;
            this.totalRemaining = res.data?.total_remaining || 0;
            this.feeRelations.forEach(item => {
              item.payment = item.fee_amount - item.remaining;
              if (+item.fee_amount === 0 || item.fee_amount === null) {
                this.isContainingDonation = true;
              }
            });

            if (res.data?.total_remaining < 1) {
              this.isTotallyPaid = true;
            }
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.relation = false;
          this.ref.detectChanges();
        }, err => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.relation = false;
          this.ref.detectChanges();
        });
  }

  async getFinalPayment(): Promise<void> {
    if (this.subscription.detail) {
      this.subscription.detail.unsubscribe();
    }

    if (this.subscription.check_steps) {
      this.subscription.check_steps.unsubscribe();
    }

    this.loading.detail = true;

    this.subscription.check_steps = this.admissionService.checkSteps(this.candidateId, 'final_payment').subscribe(
      (res1) => {
        if (res1.status) {
          this.subscription.detail = this.admissionService.candidateFinalPayment(this.candidateId).subscribe(
            (res) => {
              if (res.status) {
                this.finalPayments = res.data.final_payments.sort();
                this.status = res.data.status;

                // validasi kalau ada final payment
                if (res.data.last_final_payment) {
                  this.isWaiting =
                    res.data.last_final_payment.confirmed === null && res.data.last_final_payment.rejected === null;
                } else {
                  // kalau ngga ada, isWaiting dibikin false
                  this.isWaiting = false;
                }

                // valdiasi kalau final paymentnya sudah diacc (completed) atau masih nunggu diacc (waiting)
                if (this.isCompleted || this.isWaiting) {
                  this.data = res.data.last_final_payment;
                  this.isDisabled = true;
                } else {
                  // kalau ngga ada dua2nya dibuat null dulu existing data final paymentnya dan disablenya dibikin false
                  this.data = null;
                  this.isDisabled = false;
                }

                this.patchValue();
              } else {
                this.error = res.message;
                this.toastr.danger(this.error, code.error.error);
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
          // tampilkan sweet alert error lalu ketika OK maka reload page
          window.location.reload();
        }
      },
      (err) => {
        this.error = code.error.internal_server_error;
        this.toastr.danger(this.error, code.error.error);
      },
    );
  }

  patchValue(): void {
    this.safeURL = this.data ? this.data.final_payment_slip : null;

    this.form.patchValue({
      final_payment_method: this.data ? this.data.final_payment_method : null,
      final_payment_name: this.data ? this.data.final_holder_deposito_name : null,
      final_payment_amount: this.data ? this.data.final_payment_amount : null,
      final_payment_date: this.data ? new Date(this.data.final_payment_date) : null,
      final_payment_notes: this.data ? this.data.final_payment_notes : null,

      final_payment_slip: this.data ? this.data.final_payment_slip : null,
      // final_payment_slip_pathfile: this.data ? this.data.final_payment_slip_pathfile : null,
      final_payment_holder_name: this.data ? this.data.final_holder_deposito_name : null,
      final_payment_account_number: this.data ? this.data.final_bank_account_number : null,
    });

    // kalau udah selesai (completed) atau misalkan memang sengaja didisable, buat formnya disabled juga
    if (this.isCompleted || this.isDisabled) {
      this.form.controls['final_payment_method'].disable();
      this.form.controls['final_payment_name'].disable();
      this.form.controls['final_payment_amount'].disable();
      this.form.controls['final_payment_date'].disable();
      this.form.controls['final_payment_notes'].disable();
      this.form.controls['final_payment_slip_pathfile'].disable();
      this.form.controls['final_payment_holder_name'].disable();
      this.form.controls['final_payment_account_number'].disable();
    } else {
      // jangan lupa buat dienable kalau misalkan ngga masuk ke kondisi di atas
      this.form.controls['final_payment_method'].enable();
      this.form.controls['final_payment_name'].enable();
      this.form.controls['final_payment_amount'].enable();
      this.form.controls['final_payment_date'].enable();
      this.form.controls['final_payment_notes'].enable();
      this.form.controls['final_payment_slip_pathfile'].enable();
      this.form.controls['final_payment_holder_name'].enable();
      this.form.controls['final_payment_account_number'].enable();
    }
  }

  async onUploadPaymentSlip(s3) {
    let toast: NbToastRef | null = null;
    if (this.fileObject) {
      toast = this.toastr.info(code.info.running_in_background, 'Uploading Candidate Files', {
        destroyByClick: false,
        duration: 0,
        icon: 'square',
        toastClass: 'bg-none',
        hasIcon: true,
      });
    }

    let isError = false;
    try {
      await this.fileService.uploadFile(s3, this.fileObject).toPromise();
    } catch (e) {
      isError = true;
      this.loading.upload = false;
      toast.close();
      this.toastr.danger(code.error.file_upload_error, code.error.error);
    }

    if (!isError) {
      this.toastr.success(code.success.file_upload_succeed, code.success.success);
      window.location.reload();
      this.loading.upload = false;
      toast.close();
      this.ref.detectChanges();
    }
  }

  createPayment(): void {
    if (this.subscription.submit) {
      this.subscription.submit.unsubscribe();
    }

    delete this.form.value.final_payment_slip_pathfile;

    this.loading.submit = true;
    this.subscription.submit = this.admissionService
      .submitFinalPayment(this.candidateId, {
        ...this.form.value,
        final_payment_slip_pathfile: this.form.value.final_payment_method === 'Bank Transfer' ? this.file : null,
        candidate_id: this.candidateId,
      })
      .subscribe(
        async (res) => {
          if (res.status) {
            this.toastr.success(code.success.data_saved, code.success.success);
            if (res.data.s3) {
              // Mendapatkan ekstensi file dari tipe file
              const fileExtension = this.fileObject.type.split('/')[1];
              const newFileName = `${res.data.file.name}.${fileExtension}`;

              this.file = {
                name: res.data.file.name,
                type: this.fileObject.type,
              };

              const renamedFile = new File([this.fileObject], newFileName, { type: this.fileObject.type });

              this.fileObject = renamedFile;

              this.safeURL = this.sanitizer.bypassSecurityTrustResourceUrl(URL.createObjectURL(this.fileObject));

              await this.onUploadPaymentSlip(res.data.s3);
            }

            window.location.reload();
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

  paymentGatewayFinalPaymentPay(integration: any): void {
    this.isPayLoading = true;
    swal.fire({
      title: 'Input Amount',
      text: 'Final Payment',
      input: 'number',
      showCancelButton: true,
      allowOutsideClick: false,
    }).then(async (result) => {
        if (result && result.value) {
          if (integration && integration.snap_payment) {
            this
          .admissionService
          .createFinalPaymentGateway(this.candidateId, {
            code: integration.code,
            amount: result.value,
            candidate_name: this.candidate.candidate.candidate_name,
            payment_name: 'Final Payment',
          })
          .subscribe(async res => {
            if (res.status) {
              // this.toastr.success('Waiting for Payment');
              swal.fire({
                icon: 'success',
                title: 'Information',
                text: 'Waiting for Payment',
                confirmButtonText: 'OK',
                allowOutsideClick: false,
              }).then(async (result2) => {
                if (result2.isConfirmed) {
                  await this.getCandidateProfile();
                  await this.getFinalPayment();
                  window.open(res.data.pay_url, '_blank');
                }
              });
              this.isPayLoading = false;
              this.ref.detectChanges();
            } else {
              this.isPayLoading = false;
              this.ref.detectChanges();

              if (res.message.includes('Can not pay more than billed amount')) {
                swal.fire({
                  icon: 'info',
                  title: 'Warning',
                  text: res.message,
                  confirmButtonText: 'OK',
                  allowOutsideClick: false,
                }).then(async (result2) => {
                  if (result2.isConfirmed) {
                    await this.getFinalPayment();
                  }
                });
              } else {
                this.toastr.danger(res.message, code.error.error);
              }
            }
          }, err => {
            this.toastr.danger(this.error, code.error.error);
            this.isPayLoading = false;
            this.ref.detectChanges();
          });
        } else {
          if (+result.value > +this.totalRemaining) {
            swal.fire('Warning!', 'Final payment amount exceeds the remaining payment!', 'warning');
            this.isPayLoading = false;
            this.ref.detectChanges();
          } else {
            this.authService.generateEncryptedToken({
              code: integration.code,
              amount: result.value,
              candidate_name: this.candidate.candidate.candidate_name,
              candidate_id: this.candidateId,
              payment_name: 'Admission-Final Payment for ' + this.candidate.candidate.candidate_name,
            }).subscribe(res => {
              if (res.status) {
                const urlPayportal = this.configService.getConfig('payportal.url');
                window.open(urlPayportal + '/?token=' + res.data.encrypted_token, '_blank');
                this.isPayLoading = false;
                this.ref.detectChanges();
              }
            });
          }
        }
        } else {
          this.isPayLoading = false;
          this.ref.detectChanges();
        }
    });
  }

  onSubmit(): void {
    if (this.form.value.final_payment_amount > this.totalRemaining && !this.isContainingDonation) {
      swal.fire('Warning!', 'Final payment amount exceeds the remaining payment!', 'warning');
      return;
    }
    this.createPayment();
  }

  onChangeFile(item): void {
    if (item) {
      const file = item.target.files[0];
      const validFormats = ['image/jpeg', 'image/jpg', 'image/png', 'image/JPG', 'image/PNG', 'image/JPEG'];
      const maxSize = 2 * 1024 * 1024; // 2MB

      if (!validFormats.includes(file.type)) {
        this.translate.get([
          'main.invalid_file_format',
          'main.only_allowed_png_jpg_jpeg',
        ]).subscribe(translations => {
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
        this.translate.get([
          'main.file_size_too_large',
          'main.file_size_must_not_exceed_2mb',
        ]).subscribe(translations => {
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

  async paymentGatewayPay(url: string): Promise<void> {
    // window.open(url, '_blank');
    await this.getCandidateProfile();
    await this.getFinalPayment();

    this.finalPayments.forEach((payment) => {
      if (payment.confirmed && payment.final_payment_slip_pathfile === url) {
        swal.fire(
          'Warning!',
          'This payment already paid!',
          'warning',
        );
      } else if (payment.confirmed === null && payment.rejected === null && payment.final_payment_slip_pathfile === url) {
        window.open(url, '_blank');
      }
    });
  }

  async getCandidateProfile(): Promise<void> {
    this
        .admissionService
        .candidateDetail(this.candidateId)
        .subscribe(res => {
          if (res.status) {
            this.candidate = res.data;
            this.currentStatus = this.candidate.status.current_status;
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.ref.detectChanges();
        }, err => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.ref.detectChanges();
        });
  }

  closeModalAgreement(): void {
    this.getCandidateDetail();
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
        await this.loadAgreementContent();
      },
    });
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
      complete: () => {

      },
    });
  }

  scrollingAgreementModal(event: any): void {
    const target = event.target;
    const atBottom = target.scrollHeight - target.scrollTop === target.clientHeight;
    this.isSubmitEnabled = atBottom;
  }

}
