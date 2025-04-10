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
  @ViewChild('modalSlipPayment') modalSlipPayment: any;
  @ViewChild('agreementModal') agreementModal: any;
  @ViewChild('modalPaymentGateway') modalPaymentGateway: any;

  @Input() candidate = null;
  @Input() currentStep = null;
  @Input() batchDetail = null;
  @Input() agreementSteps = {};

  subscription = {
    profile: null,
    submit: null,
    detail: null,
    relation: null,
    check_steps: null,
    payment_slip: null,
  };

  loading = {
    profile: false,
    submit: false,
    check_payment_integration: false,
    fee_relation: true,
    final_payment_detail: true,
    status: true,
    upload: false,
    agreement: false,
    payment_history: false,
    payment_gateway: false,
    payment_submit: false,
  };

  form: FormGroup;

  currentStatus = null;
  status = null;
  error = null;
  errorGetData = false;
  data = null;
  paymentSlipData = null;
  safeURL = null;
  modalRef;
  allowManualPayment = false;
  isVaNumberAvailable = false;
  isVaFormIncluded = false;

  feeRelations = [];
  finalPayments = [];
  confirmedFinalPayments = [];
  waitingForVerificationFinalPayments = [];

  candidateId: number = null;
  isCompleted = false;
  isWaiting = false;
  hasNotSubmitted = false;
  isDisabled = false;
  allChecked = false;
  nullFinalPaymentItemsWaitingVerif = false;
  totalRemaining = 0;
  paymentGatewayChosen = null;

  fileObject = null;
  stepDetail = null;

  file = {
    name: null,
    type: null,
  };

  isPaymentGateway = false;
  isPaymentGatewayLoaded = false;
  integrations: any[];
  // isPayLoading: boolean = false;
  isTotallyPaid = false;
  isVaActive = false;
  isNonVaActive = false;
  bankCode = '';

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
  isContainingDonation = false;
  anyPaymentsToBePaid = true;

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
  ) { }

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
      const currentStep = this.candidate.steps.findIndex((i) => i.step_name === 'Final Payment');
      if (this.candidate.steps[currentStep] !== undefined && this.candidate.steps[currentStep].disable) {
        this.router.navigate(['./'], { relativeTo: this.route });
      } else {
        this.currentStatus = this.candidate.status.current_status;
        if (this.currentStep === 'Final Payment') {
          await this.checkPaymentIntegration();
          if (
            this.loaded &&
            this.agreementSteps &&
            this.agreementSteps['Final Payment'] &&
            this.agreementSteps['Final Payment'].length > 0
          ) {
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
      is_account_va: new FormControl(false),
      // Multiple payment items
      final_payment_item: new FormArray([]),
    });
  }

  async checkPaymentIntegration() {
    this.loading.check_payment_integration = true;

    this.admissionService.checkPaymentIntegration().subscribe(
      (res) => {
        if (res.status) {
          this.loading.check_payment_integration = false;

          this.data = res.data;
          if (this.data) {
            const isEmpty = Object.keys(this.data).length === 0;
            if (!isEmpty) {
              this.isPaymentGateway = true;
              this.integrations = Object.values(this.data);
            }
          }

          if (this.isPaymentGateway) {
            // cek apakah payment gateway VA BCA aktif atau tidak
            for (const integration of this.integrations) {
              if (integration.code === 'BCA' && integration.connected) {
                this.isVaActive = true;
                this.bankCode = integration.code;
              }

              if (integration.code === 'XENDIT' && integration.connected) {
                this.isNonVaActive = true;
              }
            }
          }

          // harus panggil fungsi ini di sini supaya bisa cek apakah VA BCA aktif
          this.getCandidateFeeRelation();
        } else {
          this.loading.check_payment_integration = false;
          this.errorGetData = true;
          this.toastr.danger(res.message, code.error.error);
        }

        this.isPaymentGatewayLoaded = true;
        this.ref.detectChanges();
      },
      (err) => {
        this.errorGetData = true;
        this.error = code.error.internal_server_error;
        this.toastr.danger(this.error, code.error.error);
        this.loading.check_payment_integration = false;
        this.isPaymentGatewayLoaded = true;
        this.ref.detectChanges();
      },
    );
  }

  onChangePaymentMethod(item: any): void {
    this.form.controls['final_payment_method'].setValue(item);

    if (this.isContainingDonation) {
      this.form.controls['final_payment_item'].setValidators(Validators.required);
      this.form.controls['final_payment_item'].updateValueAndValidity();
    }

    if (item && item !== 'Payment Gateway') {
      this.form.controls['final_payment_slip_pathfile'].setValidators(Validators.required);
      this.form.controls['final_payment_slip_pathfile'].updateValueAndValidity();

      this.form.controls['final_payment_holder_name'].setValidators(Validators.required);
      this.form.controls['final_payment_holder_name'].updateValueAndValidity();

      this.form.controls['final_payment_account_number'].setValidators(Validators.required);
      this.form.controls['final_payment_account_number'].updateValueAndValidity();

      this.form.controls['final_payment_name'].setValidators(Validators.required);
      this.form.controls['final_payment_name'].updateValueAndValidity();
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
      // this.form.controls['final_payment_account_number'].setValue(null);
    } else if (item && item === 'Bank Transfer') {
      this.form.controls['final_payment_name'].clearValidators();
      this.form.controls['final_payment_name'].setValidators(null);
      this.form.controls['final_payment_name'].setErrors(null);
      this.form.controls['final_payment_name'].setValue(null);
    }
  }

  onCheckboxItemPaymentChange(checked: any, item: any): void {
    const formArray: FormArray = this.form.get('final_payment_item') as FormArray;

    const findFeeRelationIndex = this.feeRelations.findIndex(
      (feeRelation: any) => +feeRelation.school_fee_student_relation_id === +item.school_fee_student_relation_id,
    );

    if (findFeeRelationIndex > -1) {
      this.feeRelations[findFeeRelationIndex].is_checked = checked;
    }

    // reset valuenya dulu
    this.isVaFormIncluded = false;

    if (checked) {
      // kalau yang dicentang itu sebuah payment yang jumlah bayarnya 0 rupiah,
      // disable semua paymentnya kecuali payment yang jumlah bayarnya 0 rupiah tersebut

      // cek juga kalau misalkan this.isVaActive = true, berarti nanti harus ngecek apakah sudah ada nomor VA atau belum.
      // validasinya sama seperti total_amount = 0

      if (+item.total_amount === 0 || (this.isVaActive && item.va_number && item.va_number !== '-')) {
        this.feeRelations.forEach((feeRelation: any) => {
          // cek dulu apakah ada feeRelation dengan nomor VA yang sama
          // kalau ada yang sama, jangan didisable dan diremove dari array
          if (
            (this.isVaActive && feeRelation.va_number !== item.va_number) ||
            (+item.total_amount === 0 &&
              +feeRelation.school_fee_student_relation_id !== +item.school_fee_student_relation_id)
          ) {
            // uncheck semua payment kecuali yang va-nya sama
            feeRelation.is_checked = false;
            feeRelation.is_disabled = true;

            // sekalian remove indexnya
            const index = formArray.controls.findIndex((ctrl: FormControl) => ctrl.value === feeRelation);

            if (index > -1) {
              formArray.removeAt(index);
            }
          } else {
            feeRelation.is_disabled = false;
          }
        });

        // kalau total_amount === 0 harus clear array supaya hanya
        // form yang isi total_amount = 0 itu saja yang ada
        if (+item.total_amount === 0) {
          formArray.clear();
        }
      }

      formArray.push(new FormControl(item));
    } else {
      const index = formArray.controls.findIndex((ctrl: FormControl) => ctrl.value === item);
      if (index > -1) {
        formArray.removeAt(index);

        // kalau masih ada nomor VA yang sama di formnya, jgn dienable untuk checkbox lainnya
        for (const form of formArray.controls) {
          if (form.value.va_number === item.va_number && form.value.va_number !== '-') {
            this.isVaFormIncluded = true;
            break;
          }
        }

        // kalau yang dicentang itu sebuah payment yang jumlah bayarnya 0 rupiah,
        // enable semua paymentnya dengan menyesuaikan validasi dari html-nya.
        if (
          +item.total_amount === 0 ||
          (this.isVaActive && item.va_number && item.va_number !== '-' && !this.isVaFormIncluded)
        ) {
          this.feeRelations.forEach((feeRelation: any) => {
            if (feeRelation.remaining <= 0 && feeRelation.total_amount > 0) {
              // validasi ini ngikutin yang ada di html-nya
              feeRelation.is_disabled = true;
            } else {
              feeRelation.is_disabled = false;
            }
          });
        }
      }
    }

    this.patchValue();

    // cek lagi setelah patchValue
    // kalau ada nomor VA, set final_payment_account_number jadi nomor VA-nya dan name jadi VA
    // harus didisable fieldnya
    for (const form of formArray.controls) {
      if (form.value.va_number === item.va_number && form.value.va_number !== '-') {
        this.isVaFormIncluded = true;
        break;
      }
    }

    if (this.isVaFormIncluded) {
      this.form.controls['final_payment_holder_name'].setValue(`VIRTUAL ACCOUNT ${this.bankCode}`);
      this.form.controls['final_payment_name'].setValue(`VIRTUAL ACCOUNT ${this.bankCode} (${item.va_number})`); // buat cash
      // this.form.controls['final_payment_holder_name'].disable();
      this.form.controls['final_payment_account_number'].setValue(item.va_number);
      // this.form.controls['final_payment_account_number'].disable();
      this.form.controls['is_account_va'].setValue(true);
    } else {
      this.form.controls['final_payment_holder_name'].setValue(null);
      this.form.controls['final_payment_name'].setValue(null); // buat cash
      // this.form.controls['final_payment_holder_name'].enable();
      this.form.controls['final_payment_account_number'].setValue(null);
      // this.form.controls['final_payment_account_number'].enable();
      this.form.controls['is_account_va'].setValue(false);
    }

    // Update final_payment_amount based on selected items
    const totalAmount = formArray.controls.reduce((acc, ctrl) => acc + +ctrl.value.remaining, 0);
    this.form.controls['final_payment_amount'].setValue(totalAmount);

    this.ref.detectChanges();
  }

  getCandidateFeeRelation(): void {
    if (this.subscription.relation) {
      this.subscription.relation.unsubscribe();
    }

    const query = {
      is_va_active: this.isVaActive,
      bank_code: this.bankCode,
    };

    this.loading.fee_relation = true;
    this.subscription.relation = this.admissionService.candidateFeeRelation(this.candidateId, null, query).subscribe(
      async (res) => {
        if (res.status) {
          this.loading.fee_relation = false;
          this.allowManualPayment = res.data?.allow_manual_payment;
          this.isVaNumberAvailable = res.data?.is_va_number_available;
          this.feeRelations = res.data?.fees || [];
          // this.isCompleted = res.data?.is_completed || false;
          this.totalRemaining = res.data?.total_remaining || 0;

          this.feeRelations.forEach((item) => {
            // item.payment = item.total_amount - item.remaining;
            item.payment = item.total_payment;
            if (+item.total_amount === 0 || item.total_amount === null) {
              this.isContainingDonation = true;
            }

            item.is_checked = false;

            // pakai fee_amount karena sudah dihitung diskon
            item.is_disabled = item.remaining <= 0 && item.fee_amount > 0;
          });

          if (res.data?.total_remaining < 1) {
            this.isTotallyPaid = true;
          }

          this.getFinalPayment();
        } else {
          this.loading.fee_relation = false;
          this.errorGetData = true;
          this.toastr.danger(res.message, code.error.error);
        }

        this.ref.detectChanges();
      },
      (err) => {
        this.errorGetData = true;
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.fee_relation = false;
        this.ref.detectChanges();
      },
    );
  }

  async getFinalPayment(): Promise<void> {
    if (this.subscription.detail) {
      this.subscription.detail.unsubscribe();
    }

    if (this.subscription.check_steps) {
      this.subscription.check_steps.unsubscribe();
    }

    this.loading.final_payment_detail = true;

    this.subscription.check_steps = this.admissionService.checkSteps(this.candidateId, 'final_payment').subscribe(
      async (res1) => {
        if (res1.status) {
          const body = {
            is_va_active: this.isVaActive,
            bank_code: this.bankCode,
          };

          this.subscription.detail = this.admissionService.candidateFinalPayment(this.candidateId, body).subscribe(
            async (res) => {
              if (res.status) {
                this.finalPayments = res.data.final_payments.length > 0 ? res.data.final_payments.sort() : [];
                this.confirmedFinalPayments =
                  res.data.confirmed_final_payments.length > 0 ? res.data.confirmed_final_payments.sort() : [];
                this.status = res.data.status;

                // validasi kalau ada final payment
                // if (res.data.last_final_payment) {
                //   this.isWaiting =
                //     res.data.last_final_payment.confirmed === null && res.data.last_final_payment.rejected === null;
                // } else {
                //   // kalau ngga ada, isWaiting dibikin false
                //   this.isWaiting = false;
                // }

                this.waitingForVerificationFinalPayments = res.data.waiting_for_verification_final_payments;

                // valdiasi kalau final paymentnya sudah diacc (completed) atau masih nunggu diacc (waiting)
                // if (this.isCompleted || this.isWaiting) {
                //   this.data = res.data.last_final_payment;
                //   this.isDisabled = true;
                // } else {
                // kalau ngga ada dua2nya dibuat null dulu existing data final paymentnya dan disablenya dibikin false
                this.data = null;
                // this.isDisabled = false;
                // }

                this.patchValue();
              } else {
                this.loading.final_payment_detail = false;
                this.errorGetData = true;
                this.error = res.message;
                this.toastr.danger(this.error, code.error.error);
              }
              this.ref.detectChanges();
            },
            (err) => {
              this.errorGetData = true;
              this.error = code.error.internal_server_error;
              this.toastr.danger(this.error, code.error.error);
              this.loading.final_payment_detail = false;
              this.ref.detectChanges();
            },
          );
        } else {
          // tampilkan sweet alert error lalu ketika OK maka reload page
          window.location.reload();
        }
      },
      (err) => {
        this.loading.final_payment_detail = false;
        this.error = code.error.internal_server_error;
        this.toastr.danger(this.error, code.error.error);
      },
    );
  }

  patchValue(): void {
    // cek this.finalPayments apakah ada yang final_payment_items = null
    // kalau ada, cek apakah final payment ini confirmed = null atau rejected = null
    // kalau dua2nya null, set this.nullFinalPaymentItemsWaitingVerif = true
    // tujuannya untuk disable metode pembayaran
    this.finalPayments.forEach((finalPayment: any) => {
      if (!finalPayment.final_payment_items) {
        if (finalPayment.confirmed === null && finalPayment.rejected === null) {
          this.nullFinalPaymentItemsWaitingVerif = true;
        }
      }
    });

    // bedain yang paid sama yang checked biasa
    let countPaidPayments = 0;
    let countCheckedPayments = 0;
    this.feeRelations.forEach((feeRelation: any) => {
      // kalau bukan donasi dan remainingnya udah 0, berarti udah lunas.
      // dibikin centang aja dan harus didisable
      if (+feeRelation.total_amount > 0 && +feeRelation.remaining === 0) {
        feeRelation.is_checked = true;
        feeRelation.is_disabled = true;
        feeRelation.is_paid = true;
        countPaidPayments++;
        countCheckedPayments++;
      } else if (+feeRelation.total_amount === 0) {
        // kalau donasi, cek dulu apakah sudah ada payment slipnya ATAU sudah ada nominal pembayaran dan statusnya sudah confirmed
        // yang donasi sekarang dimasukkin paid aja dulu (countPaidPayments++) meskipun blm dibayar
        // biar validasi status utamanya itu ngga haven't submitted final payment kalau misalkan tagihan selain yang donasi itu sudah lunas semua.
        // tapi feeRelation.is_paid tetap harus divalidasi untuk donasi
        countPaidPayments++;

        // set feeRelation.is_paid = false;
        feeRelation.is_paid = false;

        for (const confirmedFinalPayment of this.confirmedFinalPayments) {
          if (confirmedFinalPayment.final_payment_items && confirmedFinalPayment.final_payment_items.length === 1) {
            // panjang final_payment_items untuk donasi sudah pasti 1
            if (
              +confirmedFinalPayment.final_payment_items[0].school_fee_student_relation_id ===
              +feeRelation.school_fee_student_relation_id
            ) {
              if (confirmedFinalPayment.final_payment_slip || +confirmedFinalPayment.final_payment_amount > 0) {
                feeRelation.is_checked = true;
                feeRelation.is_disabled = true;
                feeRelation.is_paid = true;
                countCheckedPayments++;
                // countPaidPayments++;
                break;
              }
            }
          }
        }
      } else {
        feeRelation.is_paid = false;
      }

      // validasi juga untuk semua final payment terhadap fee relation
      // apakah masih menunggu verifikasi (confirmed === null && rejected === null)
      for (const finalPayment of this.finalPayments) {
        if (finalPayment.final_payment_items) {
          const findFinalPaymentItem = finalPayment.final_payment_items.find(
            (finalPaymentItem: any) => +finalPaymentItem.fee_relation_id === +feeRelation.fee_relation_id,
          );

          // kalau ketemu, cek lagi apakah masih menunggu verifikasi
          // kalau masih nunggu, centang feeRelationnya dan disable
          if (findFinalPaymentItem) {
            if (finalPayment.confirmed === null && finalPayment.rejected === null) {
              feeRelation.is_checked = true;
              feeRelation.is_disabled = true;
              feeRelation.is_paid = false;
              countCheckedPayments++;
              break;
            }
          }
        }
      }
    });

    if (+countPaidPayments === this.feeRelations.length) {
      this.isCompleted = true;
    } else if (+countCheckedPayments === this.feeRelations.length) {
      this.allChecked = true;
    }

    // set status isWaiting
    this.isWaiting = this.waitingForVerificationFinalPayments.length > 0;

    // kalau misalkan isCompleted = false dan isWaiting = false, berarti belum disubmit lagi paymentnya dan msh ada sisa pembayaran.
    // logikanya kalau udah completed semua, maka gk mungkin ada yang waiting for verification atau sebaliknya
    if (!this.isCompleted && !this.isWaiting) {
      this.hasNotSubmitted = true;
    }

    // ini buat validasi apakah masih ada tagihan yang perlu dibayar meskipun status utamanya udah completed.
    // validasi ini ditujukan untuk tagihan yang memiliki kategori sumbangan sukarela (donasi)
    this.anyPaymentsToBePaid = this.feeRelations.filter((feeRelation: any) => feeRelation.is_paid === false).length > 0;

    this.loading.final_payment_detail = false;
    this.loading.status = false;
  }

  async onUploadPaymentSlip(s3: any): Promise<any> {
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
    let uploadedFileStatus = null;

    try {
      uploadedFileStatus = await this.fileService.uploadS3Sync(s3.signed_url, this.fileObject);

      if (!uploadedFileStatus) {
        isError = true;
        this.loading.upload = false;
        toast.close();
        // this.toastr.danger(code.error.file_upload_error, code.error.error);
      }
    } catch (e) {
      isError = true;
      this.loading.upload = false;
      toast.close();
      // this.toastr.danger(code.error.file_upload_error, code.error.error);
      return isError;
    }

    if (!isError) {
      // this.toastr.success(code.success.file_upload_succeed, code.success.success);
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

    delete this.form.value.final_payment_slip_pathfile;

    return new Promise((resolve, reject) => {
      this.subscription.payment_slip = this.admissionService
        .getPreSignedUrlPaymentSlip(this.candidateId, {
          tag: 'final_payment',
          final_payment_method: this.form.value.final_payment_method,
          final_payment_slip_pathfile: this.form.value.final_payment_method === 'Bank Transfer' ? this.file : null,
        })
        .subscribe(
          async (res) => {
            if (res.status) {
              if (res.data.s3 && res.data.file) {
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
    // validasi untuk yang payment methodnya bank transfer,
    // harus get pre signed url dulu
    if (this.form.value.final_payment_method === 'Bank Transfer') {
      const preSignedUrlPaymentSlip = await this.getPreSignedUrlPaymentSlip();
      // const preSignedUrlPaymentSlip = await this.fileService.uploadFileS3(this.file, 'date/teacher-journal');

      if (preSignedUrlPaymentSlip !== true) {
        this.loading.submit = false;
        return;
      }
    }

    // baru lanjut ke sini
    if (this.subscription.submit) {
      this.subscription.submit.unsubscribe();
    }

    this.subscription.submit = this.admissionService
      .submitFinalPayment(this.candidateId, {
        ...this.form.value,
        final_payment_slip_pathfile:
          this.form.value.final_payment_method === 'Bank Transfer' ? this.paymentSlipData.s3.path : null,
        candidate_id: this.candidateId,
        v2: false,
      })
      .subscribe(
        async (res) => {
          if (res.status) {
            this.loading.submit = false;

            swal
              .fire({
                icon: 'success',
                title: 'Success!',
                text: 'Data has been successfully saved!',
              })
              .then(async (result2) => {
                if (result2.isConfirmed) {
                  window.location.reload();
                }
              });

            // this.toastr.success(code.success.data_saved, code.success.success);
          } else {
            this.loading.submit = false;
            this.errorGetData = false;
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

          this.ref.detectChanges();
        },
        (err) => {
          this.errorGetData = false;
          this.error = code.error.internal_server_error;
          this.toastr.danger(this.error, code.error.error);
          this.loading.submit = false;
          this.ref.detectChanges();
        },
      );
  }

  onClickPayPaymentGateway(integration: any): void {
    this.paymentGatewayChosen = integration;

    this.modalRef = this.modal.open(this.modalPaymentGateway, {
      centered: true,
      scrollable: true,
      size: 'xl',
    });
  }

  paymentGatewayFinalPaymentPay(): void {
    this.loading.payment_submit = true;

    if (this.paymentGatewayChosen && this.paymentGatewayChosen.snap_payment) {
      this
        .admissionService
        .createFinalPaymentGateway(this.candidateId, {
          code: this.paymentGatewayChosen.code,
          amount: +this.form.value.final_payment_amount,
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
                this.loading.payment_submit = false;
                this.ref.detectChanges();
                await this.getCandidateProfile();
                await this.getFinalPayment();
                window.open(res.data.pay_url, '_blank');
              }
            });

            this.ref.detectChanges();
          } else {
            this.errorGetData = false;
            this.loading.payment_submit = false;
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
                  this.loading.payment_submit = false;
                  this.ref.detectChanges();
                  await this.getFinalPayment();
                }
              });
            } else {
              this.loading.payment_submit = false;
              this.toastr.danger(res.message, code.error.error);
              this.ref.detectChanges();
            }
          }
        }, err => {
          this.errorGetData = false;
          this.toastr.danger(this.error, code.error.error);
          this.loading.payment_submit = false;
          this.ref.detectChanges();
        });
    } else {
      // loop dan ambil data fee_name
      const feeNames = [];
      this.form.value.final_payment_item.forEach((finalPaymentItem: any) => {
        feeNames.push(finalPaymentItem.fee_name);
      });

      const feeNamesConcat = feeNames.join(', ');

      // masuk ke api
      this.authService.generateEncryptedToken({
        code: this.paymentGatewayChosen.code,
        amount: +this.form.value.final_payment_amount,
        candidate_name: this.candidate.candidate.candidate_name,
        candidate_id: this.candidateId,
        user_uuid: this.candidate.candidate.user_uuid,
        payment_name: 'Admission - ' + this.candidate.candidate.candidate_name + ' - Final Payment untuk ' + feeNamesConcat,
        payment_source: 'Admission',
        product: 'payportal',
        final_payment_items: this.form.value.final_payment_item,
      }).subscribe(res => {
        if (res.status) {
          swal.fire({
            icon: 'info',
            title: 'Attention!',
            text: 'You will be redirected to payportal. Please continue your payment there.',
            confirmButtonText: 'OK',
            allowOutsideClick: false,
            showCancelButton: true,
            reverseButtons: true,
          }).then((result) => {
            if (result.isConfirmed) {
              const urlPayportal = this.configService.getConfig('payportal.url');
              window.open(urlPayportal + '/?token=' + res.data.encrypted_token, '_blank');
              window.location.reload();
              this.modal.dismissAll();
            }

            this.loading.payment_submit = false;
            this.ref.detectChanges();
          });

          this.ref.detectChanges();
        }
      }, err => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.payment_submit = false;
        this.ref.detectChanges();
      });
    }
    // } else {
    //   this.isPayLoading = false;
    //   this.ref.detectChanges();
    // }

    // this.isPayLoading = true;
    // swal.fire({
    //   title: 'Input Amount',
    //   text: 'Final Payment',
    //   input: 'number',
    //   showCancelButton: true,
    //   allowOutsideClick: false,
    // }).then(async (result) => {

    // });
  }

  onSubmit(isPaymentGateway = false): void {
    this.loading.submit = true;

    // validasi kalau ada dipilih 2 pembayaran, tapi amountnya hanya cukup untuk 1 pembayaran aja
    // misal SPP: 3 jt + DPP: 2 jt = 5 jt
    // pilih dua2nya, kemudian amountnya itu 2 jt
    // 2 jt bakal masuk ke SPP duluan dan gk akan cukup buat DPP
    const newPaymentItems = [];
    let totalFinalPaymentAmount = +this.form.value.final_payment_amount;
    let totalRemaining = 0;
    let finalPaymentAmountNotEnough = false;
    let loopCount = 0;
    for (const finalPaymentItem of this.form.value.final_payment_item) {
      // kalau fee amount = 0, langsung break aja karena itu sumbangan
      // gk perlu validasi ini
      if (+finalPaymentItem.total_amount === 0) {
        break;
      }

      totalRemaining += finalPaymentItem.remaining;

      // tambahin loopCount, ini buat validasi
      loopCount++;

      // kurangin amount yg diinput sama fee amountnya
      totalFinalPaymentAmount -= finalPaymentItem.total_amount;

      // kalau udah abis atau bahkan kurang dari 0, push fee yang lagi dicek sekarang
      // dipush karena masih cukup sampai fee yang lagi dicek sekarang
      // tapi setelah dipush, langsung break
      if (totalFinalPaymentAmount <= 0) {
        newPaymentItems.push(finalPaymentItem);
        finalPaymentAmountNotEnough = true; // sebagai penanda/flag aja
        break;
      } else {
        newPaymentItems.push(finalPaymentItem);
      }
    }

    // cek apakah ada item yang mau dibayar atau tidak
    if (this.form.value.final_payment_item.length === 0) {
      swal.fire('Warning!', `Please choose which categories you want to pay!`, 'warning');
      return;
    }

    // kalau misalkan panjang array final_payment_item itu = loopCount, berarti payment amountnya masih cukup
    // kalau gk sama berarti payment amountnya gk cukup
    if (this.form.value.final_payment_item.length !== loopCount && finalPaymentAmountNotEnough) {
      swal.fire(
        'Warning!',
        `Final payment amount is not enough for ${this.form.value.final_payment_item.length} payments!\nPlease check the amount and the checked payments again!`,
        'warning',
      );
      this.loading.submit = false;
      return;
    }

    if (this.form.value.final_payment_item.length === 1) {
      // validasi kalau panjang array final payment items = 1
      // bypass validasi ini untuk total_amount = 0
      if (this.form.value.final_payment_item[0].total_amount > 0) {
        if (+this.form.value.final_payment_amount === 0) {
          swal.fire('Warning!', 'Please fill in more than Rp0 of final payment amount!', 'warning');
          this.loading.submit = false;
          return;
        } else if (+this.form.value.final_payment_amount > +totalRemaining) {
          swal.fire('Warning!', 'Final payment amount exceeds the remaining payment! test', 'warning');
          this.loading.submit = false;
          return;
        }
      }
    } else if (this.form.value.final_payment_item.length > 1) {
      // kalau lebih dari 1 payment item berarti pasti bukan sumbangan
      if (+this.form.value.final_payment_amount === 0) {
        swal.fire('Warning!', 'Please fill in more than Rp0 of final payment amount!', 'warning');
        this.loading.submit = false;
        return;
      } else if (+this.form.value.final_payment_amount > +totalRemaining) {
        swal.fire('Warning!', 'Final payment amount exceeds the remaining payment! test 2', 'warning');
        this.loading.submit = false;
        return;
      }
    } else {
      swal.fire('Error!', 'Something went wrong', 'error');
      this.loading.submit = false;
      return;
    }

    // kalau lolos semua validasi, masuk ke create payment
    if (!isPaymentGateway) {
      this.createPayment();
    } else if (isPaymentGateway) {
      this.paymentGatewayFinalPaymentPay();
    }
  }

  onChangeFile(item: any): void {
    if (item) {
      const file = item.target.files[0];
      const validFormats = ['image/jpeg', 'image/jpg', 'image/png', 'image/JPG', 'image/PNG', 'image/JPEG'];
      const maxSize = 2 * 1024 * 1024; // 2MB

      if (!validFormats.includes(file.type)) {
        this.translate.get(['main.invalid_file_format', 'main.only_allowed_png_jpg_jpeg']).subscribe((translations) => {
          this.errorGetData = false;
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
            this.errorGetData = false;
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

  async paymentGatewayPay(finalPayment: any): Promise<void> {
    this.loading.payment_history = true;

    if (finalPayment.final_payment_slip_pathfile) {
      const url = finalPayment.final_payment_slip_pathfile;
      // window.open(url, '_blank');
      await this.getCandidateProfile();
      await this.getFinalPayment();

      for (const payment of this.finalPayments) {
        if (payment.confirmed && payment.final_payment_slip_pathfile === url) {
          this.loading.payment_history = false;
          swal.fire(
            'Warning!',
            'This payment already paid!',
            'warning',
          );

          break;
        } else if (payment.confirmed === null && payment.rejected === null && payment.final_payment_slip_pathfile === url) {
          window.open(url, '_blank');
          break;
        }
      }
    } else if (finalPayment.is_payment_gateway) {
      if (finalPayment.final_payment_method === 'XENDIT') {
        for (const payment of this.finalPayments) {
          if (payment.confirmed) {
            this.loading.payment_history = false;
            swal.fire(
              'Warning!',
              'This payment already paid!',
              'warning',
            );

            break;
          } else if (payment.confirmed === null && payment.rejected === null) {
            // kalau ketemu, redirect ke payportal
            this.authService.generateEncryptedToken({
              finalPayment,
            }).subscribe(res => {
              if (res.status) {
                swal.fire({
                  icon: 'info',
                  title: 'Attention!',
                  text: 'You will be redirected to payportal. Please continue your payment there.',
                  confirmButtonText: 'OK',
                  showCancelButton: true,
                  allowOutsideClick: false,
                  reverseButtons: true,
                }).then((result) => {
                  if (result.isConfirmed) {
                    this.loading.payment_history = false;
                    this.ref.detectChanges();

                    const urlPayportal = this.configService.getConfig('payportal.url');

                    let paymentGatewayMethod = null;
                    if (finalPayment.payment_gateway_method === 'VIRTUAL ACCOUNT') {
                      paymentGatewayMethod = 'va';
                    }

                    window.open(urlPayportal + `/payment/${paymentGatewayMethod}/${+finalPayment.transactions_xendit_id}/?token=` + res.data.encrypted_token, '_blank');
                    window.location.reload();
                  } else {
                    this.loading.payment_history = false;
                    this.ref.detectChanges();
                  }
                });

                this.ref.detectChanges();
              }
            }, err => {
              this.toastr.danger(code.error.internal_server_error, code.error.error);
              this.loading.payment_history = false;
              this.ref.detectChanges();
            });

            break;
          }
        }
      }
    }
  }

  async getCandidateProfile(): Promise<void> {
    this.admissionService.candidateDetail(this.candidateId).subscribe(
      (res) => {
        if (res.status) {
          this.candidate = res.data;
          this.currentStatus = this.candidate.status.current_status;
        } else {
          this.errorGetData = true;
          this.toastr.danger(res.message, code.error.error);
        }
        this.ref.detectChanges();
      },
      (err) => {
        this.errorGetData = true;
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.ref.detectChanges();
      },
    );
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
        } else {
          this.errorGetData = true;
          this.toastr.danger(res.message, code.error.error);
        }
      },
      error: (err) => {
        // kalo ada error
        this.errorGetData = true;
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
      complete: () => { },
    });
  }

  scrollingAgreementModal(event: any): void {
    const target = event.target;
    const atBottom = target.scrollHeight - target.scrollTop === target.clientHeight;
    this.isSubmitEnabled = atBottom;
  }
}
