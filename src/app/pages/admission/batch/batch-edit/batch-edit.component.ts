import {
  Component,
  OnInit,
  OnDestroy,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  ViewChild,
  TemplateRef,
} from '@angular/core';
import { FormArray, FormControl, FormGroup, Validators, AbstractControl } from '@angular/forms';
import { NbToastrService } from '@nebular/theme';
import { ActivatedRoute, Router } from '@angular/router';
import { CkeditorService } from '../../../../@core/utils/ckeditor.service';
import { AdmissionService } from '../../../../@core/api/admission.service';
import { code } from '../../../../@core/data/code';
import { AcademicService } from '../../../../@core/api/academic.service';
import * as moment from 'moment';
import swal from 'sweetalert2';
import { PaymentCategoryService } from '../../../../@core/api/payment-category.service';
import { NgbModal, NgbModalRef, NgbModalOptions } from '@ng-bootstrap/ng-bootstrap';
import { TranslateService } from '@ngx-translate/core';
import { Subscription } from 'rxjs';
import { SplitAction } from '../../../../@core/components/split-button/split-button.model';
import {
  addDummyYearLevel,
  DummyBankAccount,
  getBankLogoPath,
  getDummyBankAccount,
  listBankAccountsForSchool,
  upsertDummyYearLevel,
} from '../../../../@core/dummy/dummy-data';

@Component({
  selector: 'skr-batch-edit',
  templateUrl: './batch-edit.component.html',
  styleUrls: ['./batch-edit.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BatchEditComponent implements OnInit, OnDestroy {
  @ViewChild('paymentCategoryModal', { static: false }) paymentCategoryModal: TemplateRef<any>;
  @ViewChild('modalAddStepDocument') modalAddStepDocument: any;
  @ViewChild('modalEditAgreement') modalEditAgreement: any;

  categories = ['Internal', 'External'];
  steps = ['Registration', 'Registration Payment', 'Test Schedule', 'Test Result', 'Store', 'Final Payment'];
  error = null;

  batchForm: FormGroup;

  loading = {
    category: false,
    save: false,
    init: false,
    addPaymentCategory: false,
    add: {
      agreement: {},
    },
    edit: {},
    submit: false,
    yearLevel: false,
  };

  subscription = {
    save: null,
    init: null,
    category: null,
    addPaymentCategory: null,
    agreement: null,
    yearLevel: null,
    language: null,
  };

  /** Dropdown actions for the "Add" split button in the Final Payment step. */
  finalPaymentActions: SplitAction[] = [];

  validation = {
    date: false,
  };

  allRegistrationStep = false;
  removedFinalPayment = [];

  isAgreementDocument = false;

  activeModalAddDocumentStep = null;

  feeCategories = [];
  isAcceptedMaxWarning = false;
  paymentCategoryForm: FormGroup;
  batchQuotaForm: FormGroup;
  editAgreementForm: FormGroup;
  batch = null;
  isAllowedEditBatch = false;
  modalRef: NgbModalRef;
  includeAllYearLevels = false;
  agreementSteps = [];
  agreementData = null;
  hasCompletedParticipants = false;
  isFormLockedForCompleted = false;
  formDisabledSnapshot: any = null;
  quotaDisabledSnapshot: any = null;
  datetimeValidationSubscriptions: Subscription[] = [];
  datetimeValidationTimeout: any = null;

  ngbModalOptions: NgbModalOptions = {
    backdrop: 'static',
    keyboard: false,
    size: 'xl',
  };

  agreementMasterId = null;
  isFinalPaymentYearLevel = false;
  yearLevels = [];
  bankAccountOptions: DummyBankAccount[] = [];

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private toastr: NbToastrService,
    private admissionService: AdmissionService,
    private academicService: AcademicService,
    private ref: ChangeDetectorRef,
    public ckeditorService: CkeditorService,
    private paymentCategoryService: PaymentCategoryService,
    private modalService: NgbModal,
    private translate: TranslateService,
  ) {}

  ngOnInit(): void {
    this.buildFinalPaymentActions();
    this.subscription.language = this.translate.onLangChange.subscribe(() => {
      this.buildFinalPaymentActions();
      this.ref.markForCheck();
    });
    this.initBatchForm();
    this.initDatetimeValidationSubscriptions();
    this.getDataPaymentCategorySetting();
    this.route.params.subscribe((params) => {
      this.batchForm.controls['batch_id'].setValue(+params.batch_id);
      this.checkParticipant(this.batchForm.controls['batch_id'].value);
    });
    this.initBatchQuotaForm();
    this.initEditForm();
  }

  private buildFinalPaymentActions(): void {
    this.finalPaymentActions = [
      {
        id: 'final-payment',
        label: this.translate.instant('other.menu_admission.batch.bulk_add.add_final_payment'),
        icon: 'file-add-outline',
      },
      {
        id: 'payment-category',
        label: this.translate.instant('other.menu_admission.batch.bulk_add.add_payment_category'),
        icon: 'grid-outline',
      },
    ];
  }

  onFinalPaymentActionSelect(action: SplitAction): void {
    if (action.id === 'final-payment') {
      this.addFinalPayment();
    } else if (action.id === 'payment-category') {
      this.openPaymentCategoryModal();
    }
  }

  ngOnDestroy(): void {
    this.datetimeValidationSubscriptions.forEach((subscription) => subscription.unsubscribe());
    if (this.datetimeValidationTimeout) {
      clearTimeout(this.datetimeValidationTimeout);
    }
    if (this.subscription.language) {
      this.subscription.language.unsubscribe();
    }
  }

  checkParticipant(batchId: number) {
    this.admissionService.checkParticipant(batchId).subscribe((response) => {
      if (response.status) {
        const participants = response.data;
        this.hasCompletedParticipants = participants.some((p: any) => p.current_status === 'completed');
        this.getBatchDetail();
        this.ref.detectChanges();
      } else {
        this.error = code.error.internal_server_error;
        this.toastr.danger(code.error.internal_server_error);
        this.ref.detectChanges();
      }
    });
  }

  initEditForm() {
    this.editAgreementForm = new FormGroup({
      title: new FormControl(null),
      agreement_content: new FormControl(null),
    });
  }

  onChangeYearLevelIsClosed(event: any, yearLevelIndex: number) {
    this.onGetYearLevels().at(yearLevelIndex).get('year_level_is_closed').setValue(event);
    if (event) {
      let indexAccepted = 0;
      this.onGetYearLevels().value.forEach((yearLevel: any) => {
        if (yearLevel.year_level_is_closed) {
          this.onGetYearLevels().at(indexAccepted).get('registration_max').disable();
          if (this.batchForm.get('accepted_max').value) {
            this.onGetYearLevels().at(indexAccepted).get('accepted_max').disable();
          }
        }
        indexAccepted++;
      });
    } else {
      let indexAccepted = 0;
      this.onGetYearLevels().value.forEach((yearLevel: any) => {
        if (!yearLevel.year_level_is_closed) {
          this.onGetYearLevels().at(indexAccepted).get('registration_max').enable();
          if (this.batchForm.get('accepted_max').value) {
            this.onGetYearLevels().at(indexAccepted).get('accepted_max').enable();
          }
        }
        indexAccepted++;
      });
    }
  }

  initBatchForm() {
    this.batchForm = new FormGroup({
      academic_year: new FormControl({ value: null, disabled: true }, Validators.required),

      school_location_id: new FormControl(null, Validators.required),
      school_location_name: new FormControl({ value: null, disabled: true }, Validators.required),

      batch_id: new FormControl(null, Validators.required),
      batch_name: new FormControl(null, Validators.required),
      year_level_is_closed: new FormControl(null),

      start_datetime: new FormControl(null, Validators.required),
      start_datetime_label: new FormControl(null, Validators.required),
      end_datetime: new FormControl(null, Validators.required),
      end_datetime_label: new FormControl(null, Validators.required),

      start_time: new FormControl(null, Validators.required),
      start_time_label: new FormControl(null, Validators.required),
      end_time: new FormControl(null, Validators.required),
      end_time_label: new FormControl(null, Validators.required),

      registration_max: new FormControl(null, Validators.required),
      accepted_max: new FormControl(null),

      custom_form_id: new FormControl(null, Validators.required),

      registration_steps: new FormArray([]),

      registration_payment_date_label: new FormControl(null),
      registration_payment_date: new FormControl(null),
      registration_payment_amount: new FormControl(null),
      registration_payment_bank_account_id: new FormControl(null),
      final_payment_bank_account_id: new FormControl(null),

      test_result_detail: new FormControl(false),

      is_online: new FormControl(false, Validators.required),
      is_offline: new FormControl(false, Validators.required),
      participant_category: new FormControl(null, Validators.required),

      batch_notes: new FormControl(null, Validators.required),

      form_code: new FormControl(null, Validators.required),

      payment_first: new FormControl(false),

      final_payments: new FormArray([]),
      accumulation: new FormControl(true),
      accepted_quota: new FormControl(false),
      total_fee: new FormControl(0),
      include_all_year_levels: new FormControl({ value: false, disabled: true }),

      agreement_document: new FormControl(false),
      final_payment_year_level: new FormControl(false),
      total_fee_per_year_level: new FormControl({}),
    });
    this.initRegistrationStep();
  }

  initDatetimeValidationSubscriptions(): void {
    ['start_datetime', 'end_datetime', 'start_time', 'end_time'].forEach((controlName) => {
      this.datetimeValidationSubscriptions.push(
        this.batchForm.controls[controlName].valueChanges.subscribe(() => {
          this.queueDatetimeValidation();
        }),
      );
    });
  }

  queueDatetimeValidation(): void {
    if (this.datetimeValidationTimeout) {
      clearTimeout(this.datetimeValidationTimeout);
    }

    this.datetimeValidationTimeout = setTimeout(() => {
      this.validateDatetime();
      this.datetimeValidationTimeout = null;
    }, 0);
  }

  initPaymentCategoryForm() {
    this.paymentCategoryForm = new FormGroup({
      category_name: new FormControl(null, Validators.required),
      description: new FormControl(null),
      // payment_source_id: new FormControl(null, Validators.required),
    });
  }

  initRegistrationStep(): void {
    for (let i = 0; i < this.steps.length; i++) {
      this.onGetRegistrationStep().push(
        new FormGroup({
          checked: new FormControl({ value: this.steps[i] === 'Registration', disabled: true }),
          batch_step_id: new FormControl(null),
          step_name: new FormControl(this.steps[i]),
          step_order: new FormControl({ value: null, disabled: this.steps[i] !== 'Registration' }, Validators.required),
          step_notes: new FormControl({ value: null, disabled: this.steps[i] !== 'Registration' }),
          is_accept_step: new FormControl(false),
          is_quota_cut_step: new FormControl(false),
        }),
      );
    }
  }

  /** One step only: declared accepted + cuts acceptance quota. */
  onSelectAcceptStep(stepIndex: number): void {
    this.onGetRegistrationStep().controls.forEach((ctrl, i) => {
      const selected = i === stepIndex;
      ctrl.get('is_accept_step')?.setValue(selected);
      ctrl.get('is_quota_cut_step')?.setValue(selected);
    });
  }

  private clearAcceptTriggers(): void {
    this.onGetRegistrationStep().controls.forEach((ctrl) => {
      ctrl.get('is_accept_step')?.setValue(false);
      ctrl.get('is_quota_cut_step')?.setValue(false);
    });
  }

  private ensureDefaultTriggers(): void {
    if (!this.batchForm.get('accepted_quota')?.value) {
      return;
    }
    const steps = this.onGetRegistrationStep().controls;
    const checked = steps.filter((s) => s.get('checked').value);
    if (!checked.length) {
      return;
    }
    if (!checked.some((s) => s.get('is_accept_step')?.value)) {
      const prefer =
        checked.find((s) => s.get('step_name').value === 'Test Result') || checked[checked.length - 1];
      this.onSelectAcceptStep(steps.indexOf(prefer));
    } else {
      const acceptIdx = steps.findIndex((s) => s.get('is_accept_step')?.value);
      if (acceptIdx >= 0) {
        this.onSelectAcceptStep(acceptIdx);
      }
    }
  }

  initBatchQuotaForm() {
    this.batchQuotaForm = new FormGroup({
      year_levels: new FormArray([]),
    });
  }

  onChangeParticipantCategory(participantCategory: any) {
    if (participantCategory === 'Internal') {
      this.batchForm.get('include_all_year_levels').disable();
    } else {
      if (this.batch.year_levels.length > 0) {
        this.batchForm.get('include_all_year_levels').enable();
      } else {
        this.batchForm.get('include_all_year_levels').disable();
      }
    }
  }

  onChangeIncludeAcceptedQuota(isChecked: any) {
    if (isChecked) {
      if (this.batchForm.get('include_all_year_levels').value) {
        this.batchForm.get('accepted_max').disable();

        let indexAccepted = 0;
        this.onGetYearLevels().value.forEach((yearLevel: any) => {
          if (yearLevel.year_level_is_closed) {
            this.onGetYearLevels().at(indexAccepted).get('accepted_max').disable();
          } else {
            this.onGetYearLevels().at(indexAccepted).get('accepted_max').enable();
          }
          indexAccepted++;
        });
      } else {
        this.batchForm.get('accepted_max').enable();

        let indexAccepted = 0;
        this.onGetYearLevels().value.forEach((yearLevel: any) => {
          this.onGetYearLevels().at(indexAccepted).get('accepted_max').disable();
          indexAccepted++;
        });
      }
      this.ensureDefaultTriggers();
    } else {
      this.batchForm.get('accepted_max').disable();

      let indexAccepted = 0;
      this.onGetYearLevels().value.forEach((yearLevel: any) => {
        this.onGetYearLevels().at(indexAccepted).get('accepted_max').disable();
        indexAccepted++;
      });
      this.clearAcceptTriggers();
    }
  }

  onChangeIncludeAllYearLevel(isChecked: any) {
    if (isChecked) {
      this.batchForm.get('registration_max').disable();

      let indexRegister = 0;
      this.onGetYearLevels().value.forEach((yearLevel: any) => {
        this.onGetYearLevels().at(indexRegister).get('registration_max').enable();
        indexRegister++;
      });

      setTimeout(() => {
        this.onChangeIncludeAcceptedQuota(this.batchForm.get('accepted_quota').value);
      }, 1);
    } else {
      this.batchForm.get('registration_max').enable();

      let indexRegister = 0;
      this.onGetYearLevels().value.forEach((yearLevel: any) => {
        this.onGetYearLevels().at(indexRegister).get('registration_max').disable();
        indexRegister++;
      });

      setTimeout(() => {
        this.onChangeIncludeAcceptedQuota(this.batchForm.get('accepted_quota').value);
      }, 1);
    }
  }

  onGetYearLevels(): FormArray {
    return this.batchQuotaForm.get('year_levels') as FormArray;
  }

  onPushYearLevel(): FormGroup {
    // semua input di sini required
    return new FormGroup({
      batch_quota_id: new FormControl(null),
      year_level_id: new FormControl(null),
      year_level_name: new FormControl(null),
      year_level_is_closed: new FormControl(false),
      registration_max: new FormControl({ value: null, disabled: true }, Validators.required),
      accepted_max: new FormControl({ value: null, disabled: true }, Validators.required),
    });
  }

  onPushDisabledYearLevel(): FormGroup {
    // semua input di sini required
    return new FormGroup({
      batch_quota_id: new FormControl(null),
      year_level_id: new FormControl(null),
      year_level_name: new FormControl(null),
      year_level_is_closed: new FormControl(false),
      registration_max: new FormControl({ value: null, disabled: true }),
      accepted_max: new FormControl({ value: null, disabled: true }),
    });
  }

  onAddNewYearLevel(): void {
    this.onGetYearLevels().push(this.onPushYearLevel());
  }

  onAddNewDisabledYearLevel(): void {
    this.onGetYearLevels().push(this.onPushDisabledYearLevel());
  }

  onGetRegistrationStep(): FormArray {
    return this.batchForm.controls['registration_steps'] as FormArray;
  }

  decodeHtmlEntities(text: string): string {
    const textarea = document.createElement('textarea');
    textarea.innerHTML = text;
    return textarea.value;
  }

  pushRegistrationStep(steps: any = null): void {
    if (steps) {
      this.onGetRegistrationStep().controls.forEach((control) => {
        const index = steps.findIndex((step) => step.step_name === control.value.step_name);
        if (index !== -1) {
          control.get('step_order').enable();
          control.get('step_notes').enable();
          control.patchValue({
            checked: true,
            batch_step_id: steps[index].batch_step_id,
            step_name: steps[index].step_name,
            step_order: steps[index].step_order,
            step_notes: this.decodeHtmlEntities(steps[index].step_notes),
            is_accept_step: !!steps[index].is_accept_step,
            is_quota_cut_step: !!steps[index].is_quota_cut_step,
          });
        } else {
          control.get('checked').setValue(false);
          control.get('step_order').setValue(null);
          control.get('step_notes').setValue(null);
          control.get('is_accept_step')?.setValue(false);
          control.get('is_quota_cut_step')?.setValue(false);
          control.get('step_order').disable();
          control.get('step_notes').disable();
        }
      });
      this.ensureDefaultTriggers();
    } else {
      this.onGetRegistrationStep().push(this.newRegistrationStep(null));
    }
  }

  newRegistrationStep(data: any): FormGroup {
    return new FormGroup({
      checked: new FormControl({ value: !!data.step_order }),
      batch_step_id: new FormControl(data ? data.batch_step_id : null),
      step_name: new FormControl(data ? data.step_name : null),
      step_order: new FormControl({ value: data.step_order }, Validators.required),
      step_notes: new FormControl(data.step_notes),
      is_accept_step: new FormControl(!!data?.is_accept_step),
      is_quota_cut_step: new FormControl(!!data?.is_quota_cut_step),
    });
  }

  removeFinalPayment(index: number): void {
    if (!this.isFinalPaymentYearLevel) {
      this.removedFinalPayment.push(this.getFinalPayments().at(index).value);
      this.getFinalPayments().removeAt(index);
      this.calculateTotalFee();
    }
  }

  onChangeRegistrationDate(item: any): void {
    this.batchForm.controls['registration_payment_date'].setValue(moment(new Date(item)).toISOString());
    this.batchForm.controls['registration_payment_date'].setValue(moment(new Date(item)).format('MMM DD,  YYYY'));
    this.batchForm.controls['registration_payment_date_label'].setValue(moment(new Date(item)).format('MMM DD, YYYY'));
  }

  onCheckStep(item: any, step): void {
    if (step.value.step_name === 'Registration Payment') {
      if (item) {
        this.batchForm.controls['registration_payment_date'].setValidators(Validators.required);
        this.batchForm.controls['registration_payment_date'].updateValueAndValidity();

        this.batchForm.controls['registration_payment_amount'].setValidators(Validators.required);
        this.batchForm.controls['registration_payment_amount'].updateValueAndValidity();
      } else {
        this.batchForm.controls['registration_payment_date'].setValue(null);
        this.batchForm.controls['registration_payment_date'].clearValidators();
        this.batchForm.controls['registration_payment_date'].updateValueAndValidity();

        this.batchForm.controls['registration_payment_amount'].setValue(null);
        this.batchForm.controls['registration_payment_amount'].clearValidators();
        this.batchForm.controls['registration_payment_amount'].updateValueAndValidity();
      }
    }
    if (item) {
      step.controls['step_order'].enable();
      step.controls['step_notes'].enable();
      if (step.controls['step_name'].value === 'Final Payment') {
        this.addFinalPayment();
      }
    } else {
      step.controls['step_order'].setValue(null);
      step.controls['step_notes'].setValue(null);

      step.controls['step_order'].disable();
      step.controls['step_notes'].disable();

      if (step.controls['step_name'].value === 'Final Payment') {
        for (let i = 0; i < this.getFinalPayments().length; i++) {
          this.getFinalPayments().removeAt(i);
        }
      }
    }
    this.allRegistrationStep =
      this.onGetRegistrationStep().value.filter((i) => i.checked === true).length ===
      this.onGetRegistrationStep().length;
  }

  onCheckAllStep(item): void {
    if (item) {
      this.batchForm.controls['registration_payment_date'].setValidators(Validators.required);
      this.batchForm.controls['registration_payment_date'].updateValueAndValidity();

      this.batchForm.controls['registration_payment_amount'].setValidators(Validators.required);
      this.batchForm.controls['registration_payment_amount'].updateValueAndValidity();
    } else {
      this.batchForm.controls['registration_payment_date'].setValue(null);
      this.batchForm.controls['registration_payment_date'].clearValidators();
      this.batchForm.controls['registration_payment_date'].updateValueAndValidity();

      this.batchForm.controls['registration_payment_amount'].setValue(null);
      this.batchForm.controls['registration_payment_amount'].clearValidators();
      this.batchForm.controls['registration_payment_amount'].updateValueAndValidity();
    }
    for (const step of this.onGetRegistrationStep().controls) {
      if (item) {
        if (step.get('step_name').value !== 'Registration') {
          step.get('step_order').enable();
          step.get('step_notes').enable();
        }
        if (step.get('step_name').value === 'Final Payment') {
          this.addFinalPayment();
        }
      } else {
        if (step.get('step_name').value !== 'Registration') {
          step.get('step_order').setValue(null);
          step.get('step_notes').setValue(null);

          step.get('step_order').disable();
          step.get('step_notes').disable();
        }
        if (step.get('step_name').value === 'Final Payment') {
          for (let i = 0; i < this.getFinalPayments().length; i++) {
            this.getFinalPayments().removeAt(i);
          }
        }
      }
      if (step.get('step_name').value !== 'Registration') {
        step.get('checked').setValue(item);
      }
    }
  }

  getDataPaymentCategorySetting(): void {
    if (this.subscription.category) {
      this.subscription.category.unsubscribe();
    }
    this.loading.category = true;
    this.subscription.category = this.paymentCategoryService.getAdmissionPaymentCategorySetting().subscribe(
      (res) => {
        if (res.status) {
          this.feeCategories = res.data;
        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading.category = false;
        this.ref.detectChanges();
      },
      (err) => {
        this.loading.category = false;
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.ref.detectChanges();
      },
    );
  }

  onChangeTestResult(item): void {
    this.batchForm.get('test_result_detail').setValue(item);
  }

  openPaymentCategoryModal() {
    this.initPaymentCategoryForm();
    // this.getPaymentSource();
    this.modalRef = this.modalService.open(this.paymentCategoryModal, {
      size: 'xl',
      backdrop: 'static',
      centered: true,
    });
  }

  async addPaymentCategory() {
    if (this.paymentCategoryForm.invalid) {
      this.toastr.warning('Please complete the form', 'Form Incomplete');
      return;
    }

    this.loading.addPaymentCategory = true;

    if (this.subscription.addPaymentCategory) {
      this.subscription.addPaymentCategory.unsubscribe();
    }

    const data = {
      category_name: this.paymentCategoryForm.controls['category_name'].value,
      description: this.paymentCategoryForm.controls['description'].value,
      payment_source_id: 2,
    };

    this.subscription.addPaymentCategory = this.paymentCategoryService.createDataPaymentCategorySetting(data).subscribe(
      (res: any) => {
        if (res.status) {
          this.toastr.success(code.success.data_saved, code.success.success);
        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.getDataPaymentCategorySetting();
        this.modalRef.close();
        this.loading.addPaymentCategory = false;
        this.ref.detectChanges();
      },
      (e) => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.addPaymentCategory = false;
        this.ref.detectChanges();
      },
    );
  }

  getFinalPayments(): FormArray {
    return this.batchForm.controls['final_payments'] as FormArray;
  }

  addFinalPayment(steps: any = null): void {
    if (steps) {
      for (const step of steps) {
        this.getFinalPayments().push(this.newFinalPayment(step));
      }
    } else {
      this.getFinalPayments().push(this.newFinalPayment());
    }
  }

  newFinalPayment(step: any = null): FormGroup {
    if (this.isFinalPaymentYearLevel) {
      return new FormGroup({
        fee_relation_id: new FormControl(step ? step.fee_relation_id : null),
        fee: new FormControl(step ? step.fee_amount : null, Validators.required),
        name: new FormControl(step ? step.fee_name : null, Validators.required),
        due_date: new FormControl(step ? new Date(step.due_date) : null, Validators.required),
        year_level_id: new FormControl(step ? step.year_level_id : null, Validators.required),
      });
    } else {
      return new FormGroup({
        fee_relation_id: new FormControl(step ? step.fee_relation_id : null),
        fee: new FormControl(step ? step.fee_amount : null, Validators.required),
        name: new FormControl(step ? step.fee_name : null, Validators.required),
        due_date: new FormControl(step ? new Date(step.due_date) : null, Validators.required),
      });
    }
  }

  getYearLevelName(yearLevelId: string): string {
    const finalPaymentFormGroup = this.getFinalPayments() as FormArray;

    let yearLevelName = null;

    (this.getFinalPayments().controls as FormGroup[]).forEach((formGroup: FormGroup) => {
      if (+formGroup.get('year_level_id').value === +yearLevelId) {
        yearLevelName = formGroup.get('year_level_name').value;
      }
    });

    return yearLevelName;
  }

  refreshBankAccountOptions(): void {
    const schoolLocationId = this.batchForm?.controls?.['school_location_id']?.value;
    this.bankAccountOptions = listBankAccountsForSchool(schoolLocationId);
    this.ref.markForCheck();
  }

  getBankAccount(id: number): DummyBankAccount | null {
    return id ? getDummyBankAccount(+id) : null;
  }

  getBankLogo(bankCode: string): string {
    return getBankLogoPath(bankCode);
  }

  copyBankAccountNumber(accountNumber: string, event?: Event): void {
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }
    const value = String(accountNumber || '').trim();
    if (!value) {
      return;
    }
    const onDone = () => this.toastr.success('Nomor rekening disalin', 'Copied');
    const onFail = () => this.toastr.danger('Gagal menyalin nomor rekening', 'Error');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(value).then(onDone).catch(onFail);
      return;
    }
    try {
      const input = document.createElement('textarea');
      input.value = value;
      input.setAttribute('readonly', '');
      input.style.position = 'absolute';
      input.style.left = '-9999px';
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      onDone();
    } catch {
      onFail();
    }
  }

  getBatchDetail(): void {
    if (this.subscription.init) {
      this.subscription.init.unsubscribe();
    }
    this.loading.init = true;
    if (!this.hasCompletedParticipants) {
      this.enableFormForEditableBatch();
    }
    this.subscription.init = this.admissionService.batchDetail(this.batchForm.controls['batch_id'].value).subscribe(
      (response) => {
        if (response.status) {
          this.batch = response.data;

          this.patchValue(this.batch);
          this.refreshBankAccountOptions();
          this.getAgreements();
          this.isAllowedEditBatch = this.batch.allow_step_edit;

          if (this.batch.year_levels.length > 0) {
            this.batchForm.get('include_all_year_levels').setValue(true);
            while (this.onGetYearLevels().length > 0) {
              this.onGetYearLevels().removeAt(0);
            }
            this.generateAllYearLevelInput();
          }

          if (this.isAllowedEditBatch) {
            let index = 0;
            this.onGetRegistrationStep().value.forEach((registrationStep: any) => {
              this.onGetRegistrationStep().at(index).get('checked').enable();
              index++;
            });
          }
          // else {
          //   this.getFinalPayments().controls.forEach((control) => {
          //     control.get('fee').disable();
          //     control.get('name').disable();
          //     control.get('due_date').disable();
          //   });
          // }

          if (this.batch.is_agreement) {
            this.isAgreementDocument = true;
            this.batchForm.controls['agreement_document'].setValue(true);

            this.batch.registration_steps.forEach((step: any) => {
              if (step.agreement_batch_settings && step.agreement_batch_settings.length > 0) {
                step.agreement_batch_settings.forEach((doc: { agreement_master_id: any }) => {
                  this.agreementSteps.push({
                    agreement_master_id: doc.agreement_master_id,
                    step_name: step.step_name,
                  });
                });
              }
            });
          }

          if (this.batch.final_payment_year_level) {
            this.isFinalPaymentYearLevel = true;
            this.batchForm.controls['final_payment_year_level'].setValue(true);
          } else {
            this.isFinalPaymentYearLevel = false;
            this.batchForm.controls['final_payment_year_level'].setValue(false);
          }

          if (this.hasCompletedParticipants) {
            this.disableFormForCompletedParticipants();
          }
        } else if (response.data && response.data.pop_up) {
          swal.fire({
            title: 'Error!',
            text: response.message,
            icon: 'warning',
            confirmButtonColor: '#3085d6',
            confirmButtonText: 'OK',
            allowOutsideClick: false,
          });
        } else {
          this.error = response.message;
          this.toastr.danger(response.message);
        }
        this.loading.init = false;
        this.ref.detectChanges();
      },
      (error) => {
        this.loading.init = false;
        this.error = code.error.internal_server_error;
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.ref.detectChanges();
      },
    );
  }

  captureDisabledState(control: AbstractControl): any {
    if (control instanceof FormGroup) {
      const group: any = {};
      Object.keys(control.controls).forEach((key) => {
        group[key] = this.captureDisabledState(control.controls[key]);
      });
      return group;
    } else if (control instanceof FormArray) {
      return control.controls.map((child) => this.captureDisabledState(child));
    }
    return control.disabled;
  }

  restoreDisabledState(control: AbstractControl, snapshot: any): void {
    if (control instanceof FormGroup) {
      Object.keys(snapshot).forEach((key) => {
        if (control.controls[key]) {
          this.restoreDisabledState(control.controls[key], snapshot[key]);
        }
      });
    } else if (control instanceof FormArray) {
      control.controls.forEach((child, index) => {
        if (snapshot[index]) {
          this.restoreDisabledState(child, snapshot[index]);
        }
      });
    } else {
      if (snapshot) {
        control.disable();
      } else {
        control.enable();
      }
    }
  }

  disableFormForCompletedParticipants(): void {
    this.formDisabledSnapshot = this.captureDisabledState(this.batchForm);
    this.quotaDisabledSnapshot = this.captureDisabledState(this.batchQuotaForm);

    Object.keys(this.batchForm.controls).forEach((key) => {
      this.batchForm.get(key).disable();
    });

    this.batchForm.controls['registration_payment_date'].enable();
    this.batchForm.controls['registration_payment_date_label'].enable();

    this.batchForm.controls['end_datetime'].enable();
    this.batchForm.controls['end_datetime_label'].enable();
    this.batchForm.controls['end_time'].enable();
    this.batchForm.controls['end_time_label'].enable();

    this.batchQuotaForm.disable();
    this.isFormLockedForCompleted = true;
  }

  enableFormForEditableBatch(): void {
    if (!this.isFormLockedForCompleted || !this.formDisabledSnapshot) {
      return;
    }
    this.restoreDisabledState(this.batchForm, this.formDisabledSnapshot);
    this.restoreDisabledState(this.batchQuotaForm, this.quotaDisabledSnapshot);
    this.formDisabledSnapshot = null;
    this.quotaDisabledSnapshot = null;
    this.isFormLockedForCompleted = false;
  }

  generateAllYearLevelInput() {
    let index = 0;
    this.yearLevels = this.batch.year_levels;
    this.batch.year_levels.forEach((yearLevel: any) => {
      if (yearLevel.is_closed) {
        this.onAddNewDisabledYearLevel();
        this.onGetYearLevels().at(index).get('batch_quota_id').setValue(yearLevel.batch_quota_id);
        this.onGetYearLevels().at(index).get('year_level_id').setValue(yearLevel.year_level_id);
        this.onGetYearLevels().at(index).get('year_level_name').setValue(yearLevel.year_level_name);
        this.onGetYearLevels().at(index).get('year_level_is_closed').setValue(yearLevel.is_closed);
        this.onGetYearLevels().at(index).get('registration_max').disable();
        this.onGetYearLevels().at(index).get('accepted_max').disable();
      } else {
        this.onAddNewYearLevel();
        this.onGetYearLevels().at(index).get('batch_quota_id').setValue(yearLevel.batch_quota_id);
        this.onGetYearLevels().at(index).get('year_level_id').setValue(yearLevel.year_level_id);
        this.onGetYearLevels().at(index).get('year_level_name').setValue(yearLevel.year_level_name);
        this.onGetYearLevels().at(index).get('year_level_is_closed').setValue(yearLevel.is_closed);
        this.onGetYearLevels().at(index).get('registration_max').setValue(yearLevel.max_register);
        this.onGetYearLevels().at(index).get('accepted_max').setValue(yearLevel.max_accepted);
      }
      index++;
    });

    this.onChangeIncludeAllYearLevel(this.batchForm.get('include_all_year_levels').value);
  }

  onYearLevelNameChange(yearLevelIndex: number): void {
    const row = this.onGetYearLevels().at(yearLevelIndex);
    if (!row) {
      return;
    }
    const yearLevelId = row.get('year_level_id').value;
    const name = String(row.get('year_level_name').value || '').trim();
    if (!yearLevelId || !name) {
      return;
    }
    upsertDummyYearLevel({
      year_level_id: +yearLevelId,
      year_level_name: name,
      description: name,
      label: name,
    });
  }

  onAddCustomYearLevel(): void {
    const schoolLevelId = +(this.batch?.school_level_id || this.batchForm.controls['school_level_id']?.value || 1);
    const schoolLocationId = +(
      this.batchForm.controls['school_location_id']?.value ||
      this.batch?.school_location_id ||
      1
    );
    const created = addDummyYearLevel({
      year_level_name: `Kelas baru`,
      school_level_id: schoolLevelId,
      school_location_id: schoolLocationId,
    });
    this.onAddNewYearLevel();
    const index = this.onGetYearLevels().length - 1;
    this.onGetYearLevels().at(index).get('year_level_id').setValue(created.year_level_id);
    this.onGetYearLevels().at(index).get('year_level_name').setValue(created.description);
    this.onChangeIncludeAllYearLevel(this.batchForm.get('include_all_year_levels').value);
    this.ref.detectChanges();
  }

  patchValue(data: any): void {
    this.batchForm.patchValue({
      academic_year: data ? data.academic_year : null,

      school_location_id: data ? data.school_location_id : null,
      school_location_name: data ? data.school_location_name : null,

      batch_name: data ? data.batch_name : null,
      batch_notes: data ? data.batch_notes : null,

      participant_category: data ? data.participant_category : null,
      form_code: data ? data.form_code : null,

      is_online: data ? data.is_online : false,
      is_offline: data ? data.is_offline : false,

      start_datetime_label: data ? moment(new Date(data.start_datetime)).format('MMM DD, YYYY') : null,
      start_datetime: data ? new Date(data.start_datetime) : null,

      end_datetime_label: data ? moment(new Date(data.end_datetime)).format('MMM DD, YYYY') : null,
      end_datetime: data ? new Date(data.end_datetime) : null,

      start_time_label: data ? moment(new Date(data.start_datetime)).format('HH:mm') : null,
      start_time: data ? new Date(data.start_datetime) : null,

      end_time_label: data ? moment(new Date(data.end_datetime)).format('HH:mm') : null,
      end_time: data ? new Date(data.end_datetime) : null,

      registration_payment_date_label: data
        ? moment(new Date(data.registration_payment_date)).format('MMM DD, YYYY')
        : null,
      registration_payment_date: data ? new Date(data.registration_payment_date) : null,

      test_result_detail: data ? data.test_result_detail : false,
      registration_payment_amount: data?.registration_payment_amount
        ? this.formatRp(data.registration_payment_amount)
        : null,
      registration_payment_bank_account_id: data?.registration_payment_bank_account_id || null,
      final_payment_bank_account_id: data?.final_payment_bank_account_id || null,

      registration_max: data ? (data.max_register !== null || data.max_register > 0 ? data.max_register : 0) : 0,
      accepted_max:
        data && data.max_accepted !== null && data.max_accepted > 0
          ? data.max_accepted
          : data.max_accepted === 'Unlimited'
          ? null
          : null,

      custom_form_id: data?.custom_registration_form_id ? data.custom_registration_form_id : -1,
      accepted_quota:
        data && data.max_accepted !== null && data.max_accepted > 0
          ? true
          : data.max_accepted === 'Unlimited'
          ? false
          : false,
      // accepted_quota: data ? data.max_accepted !== null || data.max_accepted > 0 ? true : false : false || data.max_accepted === 'Unlimited' ? false : true,

      accumulation: data.accumulation ? data.accumulation : false,
    });

    if (data?.max_accepted === 'Unlimited') {
      data.max_accepted = null;
    }

    if (data) {
      this.pushRegistrationStep(data.registration_steps);

      while (this.getFinalPayments().length > 0) {
        this.getFinalPayments().removeAt(0);
      }
      this.removedFinalPayment = [];

      this.addFinalPayment(data.final_payments);
      this.calculateTotalFee();
    }

    this.validateDatetime();
  }

  onChangeCustomForm(item): void {
    this.batchForm.controls['custom_form_id'].markAsTouched();
    this.batchForm.controls['custom_form_id'].setValue(item ? item.custom_registration_form_id : -1);
  }

  isFinalPayment(): boolean {
    const steps = this.onGetRegistrationStep().value;
    const index = steps.findIndex(
      (i) => i.step_name === 'Final Payment' && (i.checked === true || (i.step_order && i.step_order > 0)),
    );
    return index !== -1;
  }

  onChangeDate(tag: string, date): void {
    if (tag === 'start_datetime') {
      this.batchForm.controls['start_datetime'].setValue(moment(new Date(date)).toISOString());
      this.batchForm.controls['start_datetime_label'].setValue(moment(new Date(date)).format('MMM DD, YYYY'));
    } else {
      this.batchForm.controls['end_datetime'].setValue(moment(new Date(date)).toISOString());
      this.batchForm.controls['end_datetime_label'].setValue(moment(new Date(date)).format('MMM DD, YYYY'));
    }
    this.queueDatetimeValidation();
  }

  onAcceptedChange(event) {
    if (!event.srcElement.checked) {
      this.batchForm.controls['accepted_max'].setValue(null);
    } else {
      this.batchForm.patchValue({
        accepted_max: this.batch
          ? this.batch.max_accepted !== null || this.batch.max_accepted > 0
            ? this.batch.max_accepted
            : null
          : null,
      });
    }
  }

  onChangeTime(tag: string, { time }): void {
    if (tag === 'start_time') {
      if (this.hasCompletedParticipants) {
        return;
      }

      this.batchForm.controls['start_time'].setValue(moment(new Date(time)).toISOString());
      this.batchForm.controls['start_time_label'].setValue(moment(new Date(time)).format('HH:mm'));
      this.queueDatetimeValidation();
      return;
    }

    this.batchForm.controls['end_time'].setValue(moment(new Date(time)).toISOString());
    this.batchForm.controls['end_time_label'].setValue(moment(new Date(time)).format('HH:mm'));
    this.queueDatetimeValidation();
  }

  formatTimeLabel(value: any): string {
    if (!value) {
      return '';
    }
    const date = moment(value);
    if (!date.isValid()) {
      return '';
    }
    return date.format('HH:mm');
  }

  onClockTimeSet(tag: string, time: string): void {
    if (tag === 'start_time' && this.hasCompletedParticipants) {
      return;
    }
    const parts = String(time || '').split(':');
    const hours = Number(parts[0]);
    const minutes = Number(parts[1]);
    if (Number.isNaN(hours) || Number.isNaN(minutes)) {
      return;
    }
    const date = moment().hours(hours).minutes(minutes).seconds(0).milliseconds(0);
    this.batchForm.controls[tag].setValue(date.toISOString());
    this.batchForm.controls[`${tag}_label`].setValue(date.format('HH:mm'));
    this.batchForm.controls[tag].markAsTouched();
    this.queueDatetimeValidation();
  }

  validateDatetime(): void {
    if (!this.hasCompleteDatetimeValues()) {
      this.validation.date = true;
      this.ref.detectChanges();
      return;
    }

    const startDatetime = this.getBatchStartDatetime();
    const endDatetime = this.getBatchEndDatetime();

    if (isNaN(startDatetime.getTime()) || isNaN(endDatetime.getTime())) {
      this.validation.date = true;
      this.ref.detectChanges();
      return;
    }

    this.validation.date = startDatetime.getTime() <= endDatetime.getTime();
    this.ref.detectChanges();
  }

  hasCompleteDatetimeValues(): boolean {
    return !!(
      this.batchForm.controls['start_datetime'].value &&
      this.batchForm.controls['end_datetime'].value &&
      this.batchForm.controls['start_time'].value &&
      this.batchForm.controls['end_time'].value
    );
  }

  getBatchStartDatetime(): Date {
    return this.combineDateAndTime(
      this.batchForm.controls['start_datetime'].value,
      this.batchForm.controls['start_time'].value,
      this.batchForm.controls['start_datetime_label'].value,
      this.batchForm.controls['start_time_label'].value,
    );
  }

  getBatchEndDatetime(): Date {
    return this.combineDateAndTime(
      this.batchForm.controls['end_datetime'].value,
      this.batchForm.controls['end_time'].value,
      this.batchForm.controls['end_datetime_label'].value,
      this.batchForm.controls['end_time_label'].value,
    );
  }

  combineDateAndTime(dateValue: any, timeValue: any, dateLabel: string, timeLabel: string): Date {
    const date = this.parseDateValue(dateValue, dateLabel);
    const timeParts = this.parseTimeValue(timeValue, timeLabel);

    date.setHours(timeParts.hours);
    date.setMinutes(timeParts.minutes);
    date.setSeconds(0);
    date.setMilliseconds(0);

    return date;
  }

  parseDateValue(dateValue: any, dateLabel: string): Date {
    const date = new Date(dateValue);

    if (!isNaN(date.getTime())) {
      return date;
    }

    const labelDate = moment(dateLabel, 'MMM DD, YYYY');
    return labelDate.isValid() ? labelDate.toDate() : date;
  }

  parseTimeValue(timeValue: any, timeLabel: string): { hours: number; minutes: number } {
    const time = new Date(timeValue);

    if (!isNaN(time.getTime())) {
      return {
        hours: time.getHours(),
        minutes: time.getMinutes(),
      };
    }

    const timeString = typeof timeValue === 'string' && timeValue.includes(':') ? timeValue : timeLabel;
    const timeParts = timeString ? timeString.split(':') : [];

    return {
      hours: timeParts.length > 0 ? +timeParts[0] : 0,
      minutes: timeParts.length > 1 ? +timeParts[1] : 0,
    };
  }

  validateStepOrder(index: number): void {
    const currentStep = this.onGetRegistrationStep().at(index).value;
    const steps = this.onGetRegistrationStep().value;

    const currentStepOrder = currentStep.step_order;

    if (currentStepOrder) {
      // check kalau currentStep.step_name === 'Test Schedule', maka currentStep.step_order tidak boleh lebih besar dari currentStep.step_name === 'Test Result'
      if (currentStep.step_name === 'Test Schedule') {
        const testResultIndex = steps.findIndex((i) => i.step_name === 'Test Result');
        if (steps[testResultIndex].step_order !== null && +currentStepOrder > +steps[testResultIndex].step_order) {
          swal
            .fire({
              title: 'Warning!',
              text: this.translate.instant('other.menu_admission.batch.add.input_step_order_test_schedule_warning'),
              icon: 'warning',
              confirmButtonColor: '#3085d6',
              confirmButtonText: 'OK',
            })
            .then((button) => {
              if (button.isConfirmed) {
                this.onGetRegistrationStep().at(index).get('step_order').setValue(null);
                this.onGetRegistrationStep().at(testResultIndex).get('step_order').setValue(null);
                this.ref.detectChanges();
              }
            });
        }
      } else if (currentStep.step_name === 'Test Result') {
        const testScheduleIndex = steps.findIndex((i) => i.step_name === 'Test Schedule');
        if (steps[testScheduleIndex].step_order !== null && +currentStepOrder < +steps[testScheduleIndex].step_order) {
          swal
            .fire({
              title: 'Warning!',
              text: this.translate.instant('other.menu_admission.batch.add.input_step_order_test_schedule_warning'),
              icon: 'warning',
              confirmButtonColor: '#3085d6',
              confirmButtonText: 'OK',
            })
            .then((button) => {
              if (button.isConfirmed) {
                this.onGetRegistrationStep().at(index).get('step_order').setValue(null);
                this.onGetRegistrationStep().at(testScheduleIndex).get('step_order').setValue(null);
                this.ref.detectChanges();
              }
            });
        }
      }

      const isDuplicate = steps.filter((i) => i.step_order === currentStepOrder).length > 1;
      if (isDuplicate) {
        swal
          .fire({
            title: 'Warning!',
            text: `Step with order ${currentStepOrder}, already exists!`,
            icon: 'warning',
            confirmButtonColor: '#3085d6',
            confirmButtonText: 'OK',
          })
          .then((button) => {
            if (button.isConfirmed) {
              this.onGetRegistrationStep().at(index).get('step_order').setValue(null);
              this.ref.detectChanges();
            }
          });
        return;
      }
    }
  }

  onCancel(): void {
    this.router.navigate([`../../`], { relativeTo: this.route });
  }

  calculateTotalFee(): void {
    const fees = this.getFinalPayments().value;
    if (this.isFinalPaymentYearLevel) {
      // Menghitung total fee per year level
      const totalFeePerYearLevel = {};
      fees.forEach((fee) => {
        if (fee.year_level_id && fee.fee) {
          if (!totalFeePerYearLevel[fee.year_level_id]) {
            totalFeePerYearLevel[fee.year_level_id] = 0;
          }
          totalFeePerYearLevel[fee.year_level_id] += +fee.fee;
        }
      });

      this.batchForm.controls['total_fee_per_year_level'].setValue(totalFeePerYearLevel);
    } else {
      // Menghitung total fee keseluruhan
      const totalFee = fees.map((i) => +i.fee).reduce((partialSum, a) => partialSum + a, 0);
      this.batchForm.controls['total_fee'].setValue(totalFee);
    }
  }

  processData(): void {
    this.batchForm.controls['start_datetime'].setValue(this.getBatchStartDatetime());
    this.batchForm.controls['end_datetime'].setValue(this.getBatchEndDatetime());

    // karena nilai this.batchForm.get('include_all_year_levels') itu didisable, maka nanti gk akan muncul variabelnya di batchForm.
    // bisa diakalin dengan cara assign valuenya ke variabel yang lain
    this.includeAllYearLevels = this.batchForm.get('include_all_year_levels').value;

    if (this.batchForm.controls['registration_payment_amount'].value != null) {
      this.batchForm.controls['registration_payment_amount'].setValue(
        this.parseRp(this.batchForm.controls['registration_payment_amount'].value),
        { emitEvent: false },
      );
    }
  }

  formatRp(value: string | number): string {
    const digits = String(value ?? '').replace(/[^0-9]/g, '');
    if (!digits) {
      return '';
    }
    return `Rp. ${digits.replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`;
  }

  parseRp(value: string | number): number | null {
    if (value == null || value === '') {
      return null;
    }
    const digits = String(value).replace(/[^0-9]/g, '');
    return digits ? parseInt(digits, 10) : null;
  }

  onRegistrationPaymentAmountInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    const formatted = this.formatRp(input.value);
    this.batchForm.controls['registration_payment_amount'].setValue(formatted, { emitEvent: false });
    input.value = formatted;
  }

  onSubmit(): void {
    let allowSubmit = true;
    if (this.subscription.save) {
      this.subscription.save.unsubscribe();
    }

    this.validateDatetime();
    if (!this.validation.date) {
      this.batchForm.controls['start_datetime'].markAsTouched();
      this.batchForm.controls['end_datetime'].markAsTouched();
      this.batchForm.controls['start_time'].markAsTouched();
      this.batchForm.controls['end_time'].markAsTouched();
      return;
    }

    if (this.batchForm.controls['accepted_quota'].value) {
      this.ensureDefaultTriggers();
      const checkedSteps = this.onGetRegistrationStep().value.filter((s) => s.checked);
      const hasAccept = checkedSteps.some((s) => s.is_accept_step);
      if (!hasAccept) {
        swal.fire({
          text: this.translate.instant('other.menu_admission.batch.add.required_accept_quota_step'),
          icon: 'warning',
          confirmButtonColor: '#3085d6',
          confirmButtonText: 'OK',
        });
        return;
      }
    } else {
      this.clearAcceptTriggers();
    }

    this.processData();
    this.loading.save = true;

    // Jika menggunakan kuota diterima
    if (this.batchForm.controls['accepted_quota'].value) {
      if (!this.includeAllYearLevels) {
        if (
          this.batchForm.controls['accepted_max'].value === null ||
          this.batchForm.controls['accepted_max'].value === 0 ||
          this.batchForm.controls['accepted_max'].value > this.batchForm.controls['registration_max'].value
        ) {
          this.isAcceptedMaxWarning = true;
          allowSubmit = false;
        } else {
          if (
            this.batchForm.controls['registration_max'].value < 1 ||
            this.batchForm.controls['accepted_max'].value < 1
          ) {
            this.isAcceptedMaxWarning = true;
            allowSubmit = false;
          }
        }
      } else {
        let index = 0;
        for (const yearLevelForm of this.onGetYearLevels().value) {
          if (
            (!this.onGetYearLevels().at(index).get('year_level_is_closed').value &&
              this.onGetYearLevels().at(index).get('accepted_max').value === null) ||
            this.onGetYearLevels().at(index).get('accepted_max').value < 0 ||
            this.onGetYearLevels().at(index).get('accepted_max').value >
              this.onGetYearLevels().at(index).get('registration_max').value
          ) {
            this.isAcceptedMaxWarning = true;
            allowSubmit = false;
            break;
          }

          index++;
        }
      }
    } else {
      if (!this.includeAllYearLevels) {
        if (
          this.batchForm.controls['registration_max'].value < 0 ||
          this.batchForm.controls['registration_max'].value === null
        ) {
          allowSubmit = false;
        }
      } else {
        let index = 0;
        for (const yearLevelForm of this.onGetYearLevels().value) {
          const yearLevel = this.onGetYearLevels().at(index);
          const isClosed = yearLevel.get('year_level_is_closed').value;

          if (
            !yearLevel.get('registration_max').disabled &&
            (yearLevel.get('registration_max').value === null || yearLevel.get('registration_max').value < 0) &&
            !isClosed
          ) {
            allowSubmit = false;
          }

          if (
            !yearLevel.get('accepted_max').disabled &&
            (yearLevel.get('accepted_max').value === null || yearLevel.get('accepted_max').value < 0) &&
            !isClosed
          ) {
            allowSubmit = false;
          }

          index++;
        }
      }
    }

    if (allowSubmit) {
      this.isAcceptedMaxWarning = false;
    } else {
      this.loading.save = false;
    }

    if (allowSubmit) {
      const batchFormValue = this.hasCompletedParticipants ? this.batchForm.getRawValue() : this.batchForm.value;
      const selectedStepNames = batchFormValue.registration_steps
        .filter((step) => step.checked === true || (step.step_order && step.step_order > 0))
        .map((step) => step.step_name);
      const dataSelectedAgreement = {
        agreements: batchFormValue.agreement_document
          ? this.agreementSteps.filter((agreement) => selectedStepNames.includes(agreement.step_name))
          : [],
      };
      const batchQuotaFormValue = this.hasCompletedParticipants
        ? this.batchQuotaForm.getRawValue()
        : this.batchQuotaForm.value;

      this.subscription.save = this.admissionService
        .batchUpdate(this.batchForm.controls['batch_id'].value, {
          ...batchFormValue,
          is_allowed_edit_batch: this.isAllowedEditBatch,
          include_all_year_levels: this.includeAllYearLevels,
          ...batchQuotaFormValue,
          registration_steps: batchFormValue.registration_steps.filter(
            (i) => i.checked === true || (i.step_order && i.step_order > 0),
          ),
          added_final_payments: batchFormValue.final_payments.filter((i) => i.fee_relation_id === null),
          updated_final_payments: batchFormValue.final_payments.filter((i) => i.fee_relation_id !== null),
          deleted_final_payments: this.removedFinalPayment.filter((i) => i.fee_relation_id !== null),
          ...dataSelectedAgreement,
        })
        .subscribe(
          (res) => {
            if (res.status) {
              this.toastr.success(code.success.data_updated, code.success.success);
              this.onCancel();
            } else {
              if (res.data && res.data.pop_up) {
                swal.fire({
                  icon: 'error',
                  title: 'Oops...',
                  text: res.message,
                  // footer: '<a href>Why do I have this issue?</a>'
                });
              }
              this.toastr.danger(res.message, code.error.error);
            }
            this.loading.save = false;
            this.ref.detectChanges();
          },
          (err) => {
            this.toastr.danger(code.error.internal_server_error, code.error.error);
            this.loading.save = false;
            this.ref.detectChanges();
          },
        );
    }
  }

  onChangeIncludeAgreementDocument(item): void {
    this.isAgreementDocument = item;
    this.batchForm.controls['agreement_document'].setValue(item, { emitEvent: false });
    if (!item) {
      this.agreementSteps = [];
    }

    this.ref.detectChanges();
  }

  getDetailedAgreementStepDocument(stepName: string, id: number) {
    return this.agreementSteps.find((step) => step.step_name === stepName && step.agreement_master_id === id);
  }

  getAgreementStepDocument(stepName: string) {
    return this.agreementSteps.some((step) => step.step_name === stepName);
  }

  getAgreements() {
    try {
      this.subscription.agreement = this.admissionService
        .agreementListByStatus({
          status: 'PUBLISHED',
          school_location_id: this.batchForm.controls['school_location_id'].value,
        })
        .subscribe(
          async (res) => {
            if (res.status) {
              this.agreementData = res.data;
            } else if (res.data && res.data.pop_up) {
              swal.fire({
                title: 'Error!',
                text: res.message,
                icon: 'warning',
                confirmButtonColor: '#3085d6',
                confirmButtonText: 'OK',
                allowOutsideClick: false,
              });
            }

            this.ref.detectChanges();
          },
          (err) => {
            this.toastr.danger(code.error.internal_server_error, code.error.error);
            this.ref.detectChanges();
          },
        );
    } catch (err) {
      this.toastr.danger(code.error.internal_server_error, code.error.error);
    }
  }

  openModalAddDocument(step: string): void {
    this.loading.add.agreement[step] = true;
    this.activeModalAddDocumentStep = step;
    this.ref.detectChanges();

    this.modalRef = this.modalService.open(this.modalAddStepDocument, this.ngbModalOptions);
  }

  closeModalAddDocument(step: string): void {
    this.loading.add.agreement[step] = false;
    this.modalService.dismissAll();
    this.agreementSteps.forEach((x, index) => {
      if (x.step_name === this.activeModalAddDocumentStep) {
        this.agreementSteps.splice(index, 1);
      }
    });
    this.activeModalAddDocumentStep = null;
    this.ref.detectChanges();
  }

  submitStepAgreement(step: string) {
    this.loading.add.agreement[step] = false;
    this.activeModalAddDocumentStep = null;
    this.modalService.dismissAll();
    this.ref.detectChanges();
  }

  openModalViewDocument(id: number) {
    this.loading.edit[id] = true;
    this.agreementMasterId = id;
    this.ref.detectChanges();

    this.admissionService.loadAgreementMasterDetail(this.agreementMasterId).subscribe(
      (response) => {
        if (response.status) {
          this.modalService.dismissAll();
          this.editAgreementForm.controls['title'].setValue(response.data.agreement_title);
          this.editAgreementForm.controls['agreement_content'].setValue(response.data.agreement_content);

          this.modalRef = this.modalService.open(this.modalEditAgreement, this.ngbModalOptions);
        } else {
          this.loading.submit = false;
          this.loading.edit[id] = false;
          this.agreementMasterId = null;
          if (response.data && response.data.pop_up) {
            swal.fire({
              title: 'Error!',
              text: response.message,
              icon: 'warning',
              confirmButtonColor: '#3085d6',
              confirmButtonText: 'OK',
              allowOutsideClick: false,
            });
          } else {
            this.toastr.danger(response.message, code.error.error);
          }
        }
        this.ref.detectChanges();
      },
      (err) => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.submit = false;
        this.loading.edit[id] = false;
        this.agreementMasterId = null;
        this.ref.detectChanges();
      },
    );
  }

  closeModalEditAgreement(id: number) {
    this.loading.edit[id] = false;
    this.modalService.dismissAll();
    this.agreementMasterId = null;
    this.ref.detectChanges();
    this.openModalAddDocument(this.activeModalAddDocumentStep);
  }

  onChangeAddDocument(event, doc, activeModalAddDocumentStep, docIndex) {
    if (event.target.checked) {
      this.agreementSteps.push({
        agreement_master_id: doc.agreement_master_id,
        step_name: activeModalAddDocumentStep,
      });
    } else {
      this.agreementSteps.forEach((step, index) => {
        if (step.agreement_master_id === doc.agreement_master_id && step.step_name === activeModalAddDocumentStep) {
          this.agreementSteps.splice(index, 1);
        }
      });
    }
    this.ref.detectChanges();
  }

  deleteAgreementDocument(stepName: string, id: number) {
    this.agreementSteps
      .filter((step) => step.step_name === stepName && step.agreement_master_id === id)
      .forEach((step) => {
        this.agreementSteps.splice(this.agreementSteps.indexOf(step), 1);
      });
    this.ref.detectChanges();
  }

  onChangeFinalPaymentYearLevel(index: number, yearLevel: any) {
    try {
      const finalPaymentFormGroup = this.getFinalPayments().at(index) as FormGroup;

      if (!finalPaymentFormGroup.get('year_level_id')) {
        finalPaymentFormGroup.addControl('year_level_id', new FormControl(null, Validators.required));
      }

      finalPaymentFormGroup.get('year_level_id').setValue(yearLevel.year_level_id);

      // Cek apakah year level sudah ada di this.yearLevels
      const existingYearLevel = this.yearLevels.find((yl) => +yl.year_level_id === +yearLevel.year_level_id);

      if (existingYearLevel) {
        // Jika sudah ada, perbarui deskripsinya
        existingYearLevel.description = yearLevel.description;
      } else {
        // Jika belum ada, tambahkan year level baru
        this.yearLevels.push({
          year_level_id: yearLevel.year_level_id,
          description: yearLevel.description,
        });
      }

      // Urutkan this.yearLevels berdasarkan year_level_id
      this.yearLevels.sort((a, b) => a.year_level_id - b.year_level_id);

      // Perbarui view
      this.ref.detectChanges();
      this.calculateTotalFee();
    } catch (err) {
      console.error(err);
    }
  }

  onChangeFinalPaymentAllYearLevel(isChecked: any) {
    if (isChecked) {
      this.isFinalPaymentYearLevel = true;
      // Tambahkan year_level_id ke semua FormGroup yang ada
      this.getFinalPayments().controls.forEach((control: AbstractControl) => {
        const formGroup = control as FormGroup;
        if (!formGroup.get('year_level_id')) {
          formGroup.addControl('year_level_id', new FormControl(null, Validators.required));
        }
      });
    } else {
      this.isFinalPaymentYearLevel = false;
      // Hapus year_level_id dari semua FormGroup
      this.getFinalPayments().controls.forEach((control: AbstractControl) => {
        const formGroup = control as FormGroup;
        if (formGroup.get('year_level_id')) {
          formGroup.removeControl('year_level_id');
        }
      });
    }
    this.ref.detectChanges(); // Pastikan view diperbarui
  }

  getYearLevelId(index: number): number | null {
    const currentFeeRelationId = this.getFinalPayments().at(index).get('fee_relation_id').value;
    const finalPaymentFormGroup = this.getFinalPayments().at(index) as FormGroup;

    if (this.batch && this.batch.final_payments) {
      const matchingPayment = this.batch.final_payments.find(
        (payment) => payment.fee_relation_id === currentFeeRelationId,
      );

      if (matchingPayment) {
        if (!finalPaymentFormGroup.get('year_level_id')) {
          finalPaymentFormGroup.addControl('year_level_id', new FormControl(null, Validators.required));
        }

        if (!finalPaymentFormGroup.get('year_level_name')) {
          finalPaymentFormGroup.addControl('year_level_name', new FormControl(null, Validators.required));
        }

        finalPaymentFormGroup.get('year_level_id').setValue(matchingPayment.year_level_id);
        finalPaymentFormGroup.get('year_level_name').setValue(matchingPayment.year_level_name);

        this.calculateTotalFee();

        return matchingPayment.year_level_id;
      }
    }

    return null;
  }
}
