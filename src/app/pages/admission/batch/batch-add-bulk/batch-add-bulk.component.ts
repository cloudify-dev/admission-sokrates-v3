import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  OnDestroy,
  OnInit,
  TemplateRef,
  ViewChild,
} from '@angular/core';
import { CdkDragDrop } from '@angular/cdk/drag-drop';
import { FormArray, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NbToastrService } from '@nebular/theme';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { TranslateService } from '@ngx-translate/core';
import { Subscription } from 'rxjs';
import { debounceTime } from 'rxjs/operators';
import swal from 'sweetalert2';
import { AdmissionService } from '../../../../@core/api/admission.service';
import { AuthService } from '../../../../@core/api/auth.service';
import { PaymentCategoryService } from '../../../../@core/api/payment-category.service';
import { CopyBatchSourceOption } from '../../../../@core/components/copy-batch-source/copy-batch-source.component';
import { PaymentCategoryModalComponent } from '../../../../@core/components/payment-category-modal/payment-category-modal.component';
import { SplitAction } from '../../../../@core/components/split-button/split-button.model';
import { code } from '../../../../@core/data/code';
import { CkeditorService } from '../../../../@core/utils/ckeditor.service';
import { ConfigService } from '../../../../@core/utils/config.service';

interface SchoolLocationRow {
  school_id: number;
  school_name: string;
  school_location_id: number;
  school_level_id: number;
  school_level_name: string;
  school_short_name: string;
  order_number: number;
  key: string;
  display_name: string;
}

interface SchoolLocationGroup {
  school_name: string;
  rows: SchoolLocationRow[];
}

interface PreviewBatch {
  client_batch_slot_id: string;
  batch_name: string;
  start_datetime: Date;
  end_datetime: Date;
  schools: any[];
}

interface ValidationIssue {
  valid: boolean;
  slotIndex?: number;
  fieldKey?: string;
}

type CopySourceMode = 'batch' | 'batchHeader' | 'template' | 'payment' | 'school';

@Component({
  selector: 'skr-batch-add-bulk',
  templateUrl: './batch-add-bulk.component.html',
  styleUrls: ['./batch-add-bulk.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BatchAddBulkComponent implements OnInit, OnDestroy {
  @ViewChild('submitProgressModal', { static: false }) submitProgressModal: TemplateRef<any>;

  private readonly draftStorageKey = 'admission.batch.bulk_add.draft';
  private readonly duplicateToastWindowMs = 4000;
  private readonly maxBatchesPerApiCall = 10;
  private lastWarningToast = {
    message: '',
    timestamp: 0,
  };
  private lastMasterFinalPaymentDueDates: { [key: string]: any } = {};
  private lastYearLevelFinalPaymentDueDates: { [key: string]: any } = {};
  private lastSchoolFinalPaymentDueDates: { [key: string]: any } = {};
  private lastMasterFinalPaymentDueDateEdits: { [key: string]: { paymentIndex: number; dueDate: any } } = {};
  private lastYearLevelFinalPaymentDueDateEdits: { [key: string]: { paymentIndex: number; dueDate: any } } = {};
  private lastSchoolFinalPaymentDueDateEdits: {
    [key: string]: { yearLevelKey: string; paymentIndex: number; dueDate: any };
  } = {};

  readonly steps = [
    'Registration',
    'Registration Payment',
    'Test Schedule',
    'Test Result',
    // 'Store',
    'Final Payment',
  ];
  readonly participantCategories = ['Internal', 'External'];
  readonly quotaModes = {
    shared: 'shared',
    perSchool: 'per_school',
  };

  bulkForm: FormGroup;
  modalRef: NgbModalRef = null;
  submitProgressModalRef: NgbModalRef = null;
  activeStep = 0;
  activeSlotIndex = 0;
  activeSlotEditorVisible = true;
  copySourceIndex: number = null;
  copySourceOptions: any[] = [];
  schoolGroups: SchoolLocationGroup[] = [];
  schoolMap: { [key: string]: SchoolLocationRow } = {};
  yearLevelsBySchoolKey: { [key: string]: any[] } = {};
  previewBatches: PreviewBatch[] = [];
  agreementData: any[] = [];
  feeCategories: any[] = [];
  invalidFieldKey = '';

  loading = {
    schools: false,
    yearLevels: {},
    agreements: false,
    category: false,
    save: false,
  };

  submitProgress = {
    active: false,
    currentCall: 0,
    totalCalls: 0,
    percent: 0,
    message: '',
    details: [],
    error: false,
  };

  subscription = {
    schools: null,
    agreements: null,
    category: null,
    save: null,
    language: null,
  };
  formSubscription: Subscription = null;
  restoringDraft = false;
  invalidFieldTimer: any = null;

  /** Split-button dropdown items for the master final-payment table. */
  masterPaymentAddActions: SplitAction[] = [];

  /** Split-button dropdown items for the per-school / per-year-level tables. */
  paymentAddActions: SplitAction[] = [];

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private admissionService: AdmissionService,
    private authService: AuthService,
    private paymentCategoryService: PaymentCategoryService,
    private toastr: NbToastrService,
    private translate: TranslateService,
    public ckeditorService: CkeditorService,
    private configService: ConfigService,
    private modalService: NgbModal,
    private ref: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.buildPaymentAddActions();
    this.subscription.language = this.translate.onLangChange.subscribe(() => {
      this.buildPaymentAddActions();
      this.ref.markForCheck();
    });
    this.initForm();
    if (!this.restoreDraft()) {
      this.addBatchSlot();
    }
    this.getAgreements();
    this.getDataPaymentCategorySetting();
    this.initAutosave();
  }

  private buildPaymentAddActions(): void {
    const items: SplitAction[] = [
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
    this.masterPaymentAddActions = items;
    this.paymentAddActions = items;
  }

  onMasterPaymentAddActionSelect(action: SplitAction): void {
    if (action.id === 'final-payment') {
      this.addFinalPayment();
    } else if (action.id === 'payment-category') {
      this.openPaymentCategoryModal();
    }
  }

  onPaymentAddActionSelect(action: SplitAction, quota: FormGroup): void {
    if (action.id === 'final-payment') {
      this.addYearLevelFinalPayment(quota);
    } else if (action.id === 'payment-category') {
      this.openPaymentCategoryModal();
    }
  }

  ngOnDestroy(): void {
    if (this.formSubscription) {
      this.formSubscription.unsubscribe();
    }

    Object.keys(this.subscription).forEach((key) => {
      if (this.subscription[key]) {
        this.subscription[key].unsubscribe();
      }
    });

    if (this.submitProgressModalRef) {
      this.submitProgressModalRef.close();
    }
  }

  initForm(): void {
    this.bulkForm = new FormGroup({
      academic_year: new FormControl(null, Validators.required),
      batch_slots: new FormArray([]),
    });
  }

  get batchSlots(): FormArray {
    return this.bulkForm.get('batch_slots') as FormArray;
  }

  get activeSlot(): FormGroup {
    return this.batchSlots.at(this.activeSlotIndex) as FormGroup;
  }

  getRegistrationSteps(slot: FormGroup = this.activeSlot): FormArray {
    return slot.get('registration_steps') as FormArray;
  }

  getFinalPayments(slot: FormGroup = this.activeSlot): FormArray {
    return slot.get('final_payments') as FormArray;
  }

  getSharedYearLevels(slot: FormGroup = this.activeSlot): FormArray {
    return slot.get('shared_year_levels') as FormArray;
  }

  getSchoolQuotas(slot: FormGroup = this.activeSlot): FormArray {
    return slot.get('school_quotas') as FormArray;
  }

  getSchoolQuotaYearLevels(schoolQuota: FormGroup): FormArray {
    return schoolQuota.get('year_levels') as FormArray;
  }

  getYearLevelFinalPayments(yearLevelQuota: FormGroup): FormArray {
    return yearLevelQuota.get('final_payments') as FormArray;
  }

  addBatchSlot(copyFromIndex: number = null): void {
    const nextIndex = this.batchSlots.length;
    const slot =
      copyFromIndex === null ? this.createBatchSlot(nextIndex) : this.cloneBatchSlot(copyFromIndex, nextIndex, true);
    this.batchSlots.push(slot);
    this.activeStep = 0;
    this.setActiveSlot(nextIndex);
    this.refreshPreview();
  }

  removeBatchSlot(index: number): void {
    if (this.batchSlots.length === 1) {
      this.toastr.warning(
        this.translate.instant('other.menu_admission.batch.bulk_add.validation.minimum_one_batch'),
        code.warning.warning,
      );
      return;
    }

    this.batchSlots.removeAt(index);
    this.setActiveSlot(Math.max(0, Math.min(this.activeSlotIndex, this.batchSlots.length - 1)));
    this.refreshPreview();
  }

  setActiveSlot(index: number): void {
    this.activeSlotIndex = index;
    this.copySourceIndex = null;
    this.refreshCopySourceOptions();
    this.normalizeSlotTimepickerValues(this.activeSlot);
    if (this.activeStep === 2) {
      this.ensurePaymentRows(this.activeSlot);
    }
    this.recreateActiveSlotEditor();
    this.saveDraft();
  }

  recreateActiveSlotEditor(): void {
    this.activeSlotEditorVisible = false;
    this.ref.detectChanges();
    setTimeout(() => {
      this.activeSlotEditorVisible = true;
      this.ref.detectChanges();
    });
  }

  copyFromSlotToActive(sourceIndex: number): void {
    if (sourceIndex === null || sourceIndex === undefined || sourceIndex === this.activeSlotIndex) {
      return;
    }

    const copiedSlot = this.cloneBatchSlot(sourceIndex, this.activeSlotIndex, true);
    copiedSlot.get('client_batch_slot_id').setValue(this.activeSlot.get('client_batch_slot_id').value);
    this.batchSlots.setControl(this.activeSlotIndex, copiedSlot);
    this.copySourceIndex = null;
    this.refreshCopySourceOptions();
    this.refreshPreview();
  }

  copyBatchHeaderFromSlotToActive(sourceIndex: number): void {
    if (sourceIndex === null || sourceIndex === undefined || sourceIndex === this.activeSlotIndex) {
      return;
    }

    const source = this.batchSlots.at(sourceIndex) as FormGroup;
    this.activeSlot.patchValue({
      batch_name: this.buildCopiedBatchName(source.get('batch_name').value || this.activeSlot.get('batch_name').value),
      start_datetime: source.get('start_datetime').value,
      end_datetime: source.get('end_datetime').value,
      start_time: source.get('start_time').value,
      end_time: source.get('end_time').value,
    });
    this.normalizeSlotTimepickerValues(this.activeSlot);
    this.copySourceIndex = null;
    this.refreshCopySourceOptions();
    this.refreshPreview();
    this.saveDraft();
  }

  copyTemplateFromSlotToActive(sourceIndex: number): void {
    if (sourceIndex === null || sourceIndex === undefined || sourceIndex === this.activeSlotIndex) {
      return;
    }

    const source = (this.batchSlots.at(sourceIndex) as FormGroup).getRawValue();
    this.activeSlot.patchValue({
      agreement_document: source.agreement_document,
      custom_form_id: this.normalizeCustomFormId(source.custom_form_id),
      test_result_detail: source.test_result_detail,
      is_online: source.is_online,
      is_offline: source.is_offline,
      participant_category: source.participant_category,
      batch_notes: source.batch_notes,
      form_code: source.form_code,
      accepted_quota: source.accepted_quota,
      registration_max: source.registration_max,
      accepted_max: source.accepted_max,
      agreements: source.agreements || [],
    });
    this.replaceFormArray(
      this.getRegistrationSteps(this.activeSlot),
      this.filterSupportedSteps(source.registration_steps),
      (item) => this.createRegistrationStep(item),
    );
    this.ensureRegistrationStepLocked(this.activeSlot);
    this.restoreStepAgreementIds(this.activeSlot, source.agreements || []);
    this.normalizeStepOrders(this.activeSlot);
    this.updateRegistrationPaymentValidators(this.activeSlot);
    this.copySourceIndex = null;
    this.refreshCopySourceOptions();
    this.saveDraft();
  }

  copyPaymentFromSlotToActive(sourceIndex: number): void {
    if (sourceIndex === null || sourceIndex === undefined || sourceIndex === this.activeSlotIndex) {
      return;
    }

    const source = (this.batchSlots.at(sourceIndex) as FormGroup).getRawValue();
    const sourceRegistrationPaymentActive = this.isRawStepChecked(source, 'Registration Payment');
    const sourceFinalPaymentActive = this.isRawStepChecked(source, 'Final Payment');
    const targetRegistrationPaymentActive = this.isStepChecked(this.activeSlot, 'Registration Payment');
    const targetFinalPaymentActive = this.isStepChecked(this.activeSlot, 'Final Payment');

    if (!sourceRegistrationPaymentActive && !sourceFinalPaymentActive) {
      this.showWarningToast(
        this.translate.instant('other.menu_admission.batch.bulk_add.validation.copy_payment_no_active_steps'),
      );
      return;
    }

    if (sourceRegistrationPaymentActive) {
      this.activeSlot.patchValue({
        registration_payment_date: source.registration_payment_date ? new Date(source.registration_payment_date) : null,
        registration_payment_amount: source.registration_payment_amount,
      });
    } else if (targetRegistrationPaymentActive) {
      this.showWarningToast(
        this.translate.instant('other.menu_admission.batch.bulk_add.validation.copy_registration_payment_inactive'),
      );
    }

    if (sourceFinalPaymentActive) {
      this.activeSlot.patchValue({
        accumulation: source.accumulation,
        total_fee: source.total_fee,
      });
      this.replaceFormArray(this.getFinalPayments(this.activeSlot), source.final_payments, (item) =>
        this.createFinalPayment(item),
      );
    } else if (targetFinalPaymentActive) {
      this.showWarningToast(
        this.translate.instant('other.menu_admission.batch.bulk_add.validation.copy_final_payment_inactive'),
      );
    }

    this.calculateTotalFee(this.activeSlot);
    this.ensurePaymentRows(this.activeSlot);
    this.updateRegistrationPaymentValidators(this.activeSlot);
    this.copySourceIndex = null;
    this.refreshCopySourceOptions();
    this.saveDraft();
  }

  copySchoolSetupFromSlotToActive(sourceIndex: number): void {
    if (sourceIndex === null || sourceIndex === undefined || sourceIndex === this.activeSlotIndex) {
      return;
    }

    const source = (this.batchSlots.at(sourceIndex) as FormGroup).getRawValue();
    this.activeSlot.patchValue({
      include_all_year_levels: source.include_all_year_levels,
      quota_mode: source.quota_mode,
      final_payment_year_level: source.final_payment_year_level,
      total_fee_per_year_level: source.total_fee_per_year_level || {},
      selected_school_keys: source.selected_school_keys || [],
    });

    (source.selected_school_keys || []).forEach((key) => {
      if (this.schoolMap[key]) {
        this.loadYearLevelsForSchool(this.schoolMap[key]);
      }
    });

    this.rebuildQuotaForms(this.activeSlot);
    this.copyQuotaValuesFromRaw(this.activeSlot, source);
    this.copySourceIndex = null;
    this.refreshCopySourceOptions();
    this.refreshPreview();
    this.saveDraft();
  }

  refreshCopySourceOptions(): void {
    this.copySourceOptions = this.batchSlots.controls
      .map((slot: FormGroup, index: number) => ({
        label:
          slot.get('batch_name').value ||
          `${this.translate.instant('other.menu_admission.batch.bulk_add.batch')} ${index + 1}`,
        value: index,
        draftIndex: index,
      }))
      .filter((item) => item.value !== this.activeSlotIndex);
  }

  onChangeCopySource(value: number): void {
    this.copySourceIndex = value === null || value === undefined ? null : +value;
  }

  onCopySourceRequested(source: CopyBatchSourceOption, mode: CopySourceMode): void {
    if (!source) {
      return;
    }

    if (source.type === 'draft') {
      const sourceIndex = +source.draftIndex;
      if (mode === 'batch') {
        this.copyFromSlotToActive(sourceIndex);
      } else if (mode === 'batchHeader') {
        this.copyBatchHeaderFromSlotToActive(sourceIndex);
      } else if (mode === 'template') {
        this.copyTemplateFromSlotToActive(sourceIndex);
      } else if (mode === 'payment') {
        this.copyPaymentFromSlotToActive(sourceIndex);
      } else {
        this.copySchoolSetupFromSlotToActive(sourceIndex);
      }
      return;
    }

    this.copyExistingBatchToActive(source.batch, mode);
  }

  copyExistingBatchToActive(source: any, mode: CopySourceMode): void {
    if (!source) {
      return;
    }

    if (mode === 'batch') {
      this.copyExistingBatchHeaderToActive(source);
      this.copyExistingTemplateToActive(source);
      this.copyExistingPaymentToActive(source);
      this.copyExistingSchoolSetupToActive(source);
    } else if (mode === 'batchHeader') {
      this.copyExistingBatchHeaderToActive(source);
    } else if (mode === 'template') {
      this.copyExistingTemplateToActive(source);
    } else if (mode === 'payment') {
      this.copyExistingPaymentToActive(source);
    } else {
      this.copyExistingSchoolSetupToActive(source);
    }

    this.copySourceIndex = null;
    this.refreshCopySourceOptions();
    this.refreshPreview();
    this.saveDraft();
  }

  copyExistingBatchHeaderToActive(source: any): void {
    this.activeSlot.patchValue({
      batch_name: this.buildCopiedBatchName(source.batch_name || this.activeSlot.get('batch_name').value),
      start_datetime: source.start_datetime ? new Date(source.start_datetime) : null,
      end_datetime: source.end_datetime ? new Date(source.end_datetime) : null,
      start_time: this.coerceTimepickerValue(source.start_datetime),
      end_time: this.coerceTimepickerValue(source.end_datetime),
    });
    this.normalizeSlotTimepickerValues(this.activeSlot);
  }

  copyExistingTemplateToActive(source: any): void {
    this.activeSlot.patchValue({
      agreement_document: !!source.agreement_document,
      custom_form_id: this.normalizeCustomFormId(source.custom_form_id),
      test_result_detail: !!source.test_result_detail,
      is_online: !!source.is_online,
      is_offline: !!source.is_offline,
      participant_category: source.participant_category || 'External',
      batch_notes: source.batch_notes,
      form_code: source.form_code,
      accepted_quota: !!source.accepted_quota,
      registration_max: this.getExistingRegistrationMax(source),
      accepted_max: this.getExistingAcceptedMax(source),
      agreements: source.agreements || [],
    });

    this.replaceFormArray(
      this.getRegistrationSteps(this.activeSlot),
      this.filterSupportedSteps(source.registration_steps || []).map((step) =>
        this.normalizeExistingRegistrationStep(step),
      ),
      (item) => this.createRegistrationStep(item),
    );
    this.ensureRegistrationStepLocked(this.activeSlot);
    this.restoreStepAgreementIds(this.activeSlot, source.agreements || []);
    this.normalizeStepOrders(this.activeSlot);
    this.updateRegistrationPaymentValidators(this.activeSlot);
  }

  copyExistingPaymentToActive(source: any): void {
    const sourceRegistrationPaymentActive = this.isRawStepChecked(source, 'Registration Payment');
    const sourceFinalPaymentActive = this.isRawStepChecked(source, 'Final Payment');
    const targetRegistrationPaymentActive = this.isStepChecked(this.activeSlot, 'Registration Payment');
    const targetFinalPaymentActive = this.isStepChecked(this.activeSlot, 'Final Payment');

    if (!sourceRegistrationPaymentActive && !sourceFinalPaymentActive) {
      this.showWarningToast(
        this.translate.instant('other.menu_admission.batch.bulk_add.validation.copy_payment_no_active_steps'),
      );
      return;
    }

    if (sourceRegistrationPaymentActive) {
      this.activeSlot.patchValue({
        registration_payment_date: source.registration_payment_date ? new Date(source.registration_payment_date) : null,
        registration_payment_amount: source.registration_payment_amount,
      });
    } else if (targetRegistrationPaymentActive) {
      this.showWarningToast(
        this.translate.instant('other.menu_admission.batch.bulk_add.validation.copy_registration_payment_inactive'),
      );
    }

    if (sourceFinalPaymentActive) {
      this.activeSlot.patchValue({
        accumulation: !!source.accumulation,
        total_fee: +source.total_fee || 0,
        final_payment_year_level:
          source.final_payment_year_level === undefined ? true : !!source.final_payment_year_level,
      });
      this.replaceFormArray(
        this.getFinalPayments(this.activeSlot),
        this.normalizeExistingMasterFinalPayments(source),
        (item) => this.createFinalPayment(item),
      );
    } else if (targetFinalPaymentActive) {
      this.showWarningToast(
        this.translate.instant('other.menu_admission.batch.bulk_add.validation.copy_final_payment_inactive'),
      );
    }

    this.calculateTotalFee(this.activeSlot);
    this.ensurePaymentRows(this.activeSlot);
    this.updateRegistrationPaymentValidators(this.activeSlot);
  }

  copyExistingSchoolSetupToActive(source: any): void {
    const schoolKey = this.getSchoolKeyFromExistingBatch(source);
    if (!schoolKey || !this.schoolMap[schoolKey]) {
      if (!this.bulkForm.get('academic_year').value) {
        return;
      }

      this.showWarningToast(
        this.translate.instant('other.menu_admission.batch.bulk_add.validation.copy_source_school_not_available'),
      );
      return;
    }

    this.seedYearLevelsFromExistingBatch(source, schoolKey);
    this.activeSlot.patchValue({
      include_all_year_levels: source.include_all_year_levels === undefined ? true : !!source.include_all_year_levels,
      accepted_quota: !!source.accepted_quota,
      quota_mode: this.quotaModes.perSchool,
      final_payment_year_level:
        source.final_payment_year_level === undefined ? true : !!source.final_payment_year_level,
      total_fee_per_year_level: source.total_fee_per_year_level || {},
      selected_school_keys: [schoolKey],
      registration_max: this.getExistingRegistrationMax(source),
      accepted_max: this.getExistingAcceptedMax(source),
    });

    this.rebuildQuotaForms(this.activeSlot);
    const yearLevels = this.normalizeExistingYearLevelQuotas(source);
    this.copyQuotaValuesFromRaw(this.activeSlot, {
      shared_year_levels: yearLevels,
      school_quotas: [
        {
          school_key: schoolKey,
          year_levels: yearLevels,
        },
      ],
    });
    this.applyMasterQuotaDefaults(this.activeSlot);
    this.calculateYearLevelPaymentTotals(this.activeSlot);
  }

  normalizeExistingRegistrationStep(step: any): any {
    const agreementIds =
      step.agreement_ids && step.agreement_ids.length
        ? step.agreement_ids
        : (step.agreement_batch_settings || [])
            .map((agreement) => +agreement.agreement_master_id)
            .filter((agreementId) => !!agreementId);

    return {
      checked: step.step_name === 'Registration' ? true : !!step.checked,
      step_name: step.step_name,
      step_order: step.step_order,
      step_notes: this.normalizeEditorHtml(step.step_notes),
      agreement_ids: agreementIds,
    };
  }

  getExistingRegistrationMax(source: any): any {
    return source.registration_max === undefined ? source.max_register : source.registration_max;
  }

  getExistingAcceptedMax(source: any): any {
    return source.accepted_max === undefined ? source.max_accepted : source.accepted_max;
  }

  getSchoolKeyFromExistingBatch(source: any): string {
    const schoolLocationId = +source.school_location_id;
    const schoolLevelId = +source.school_level_id;
    const exactKey = Object.keys(this.schoolMap).find((key) => {
      const school = this.schoolMap[key];
      return +school.school_location_id === schoolLocationId && +school.school_level_id === schoolLevelId;
    });

    if (exactKey) {
      return exactKey;
    }

    return Object.keys(this.schoolMap).find((key) => +this.schoolMap[key].school_location_id === schoolLocationId);
  }

  seedYearLevelsFromExistingBatch(source: any, schoolKey: string): void {
    if (!source.year_levels || !source.year_levels.length) {
      return;
    }

    this.yearLevelsBySchoolKey[schoolKey] = source.year_levels.map((yearLevel) => ({
      ...yearLevel,
      school_location_id: source.school_location_id,
      school_level_id: source.school_level_id,
      year_level_id: +yearLevel.year_level_id,
      description:
        yearLevel.description || yearLevel.year_level_name || yearLevel.grade_description || yearLevel.year_level_id,
      year_level_name:
        yearLevel.year_level_name || yearLevel.description || yearLevel.grade_description || yearLevel.year_level_id,
    }));
  }

  normalizeExistingMasterFinalPayments(source: any): any[] {
    const finalPayments = source.final_payments || [];
    if (!finalPayments.length) {
      return [];
    }

    const nonYearLevelPayments = finalPayments.filter((payment) => this.isEmptyValue(payment.year_level_id));
    const sourceRows = nonYearLevelPayments.length
      ? nonYearLevelPayments
      : this.getFirstExistingYearLevelFinalPayments(finalPayments);

    return this.normalizeExistingFinalPaymentRows(sourceRows, null);
  }

  getFirstExistingYearLevelFinalPayments(finalPayments: any[]): any[] {
    const yearLevelIds = finalPayments
      .filter((payment) => !this.isEmptyValue(payment.year_level_id))
      .map((payment) => +payment.year_level_id)
      .sort((first, second) => first - second);

    if (!yearLevelIds.length) {
      return finalPayments;
    }

    const firstYearLevelId = yearLevelIds[0];
    return finalPayments.filter((payment) => +payment.year_level_id === firstYearLevelId);
  }

  normalizeExistingFinalPaymentsForYear(source: any, yearLevelId: any): any[] {
    const finalPayments = source.final_payments || [];
    if (!finalPayments.length) {
      return [];
    }

    if (source.final_payment_year_level) {
      const yearLevelPayments = finalPayments.filter((payment) => +payment.year_level_id === +yearLevelId);
      return this.normalizeExistingFinalPaymentRows(yearLevelPayments, yearLevelId);
    }

    return this.normalizeExistingFinalPaymentRows(this.normalizeExistingMasterFinalPayments(source), yearLevelId);
  }

  normalizeExistingFinalPaymentRows(rows: any[], yearLevelId: any): any[] {
    return (rows || [])
      .slice()
      .sort((first, second) => (+first.priority || 0) - (+second.priority || 0))
      .map((payment, index) => ({
        priority: index + 1,
        fee: payment.fee,
        name: payment.name,
        due_date: payment.due_date ? new Date(payment.due_date) : null,
        year_level_id: yearLevelId,
      }));
  }

  normalizeExistingYearLevelQuotas(source: any): any[] {
    return (source.year_levels || []).map((yearLevel) => {
      const finalPayments = this.normalizeExistingFinalPaymentsForYear(source, yearLevel.year_level_id);
      const totalFee = finalPayments.map((payment) => +payment.fee || 0).reduce((sum, fee) => sum + fee, 0);

      return {
        year_level_id: +yearLevel.year_level_id,
        year_level_name:
          yearLevel.year_level_name || yearLevel.description || yearLevel.grade_description || yearLevel.year_level_id,
        description:
          yearLevel.description || yearLevel.year_level_name || yearLevel.grade_description || yearLevel.year_level_id,
        year_level_is_closed:
          yearLevel.year_level_is_closed === undefined ? !!yearLevel.is_closed : !!yearLevel.year_level_is_closed,
        registration_max:
          yearLevel.registration_max === undefined ? yearLevel.max_register : yearLevel.registration_max,
        accepted_max: yearLevel.accepted_max === undefined ? yearLevel.max_accepted : yearLevel.accepted_max,
        final_payments: finalPayments,
        total_fee: totalFee,
      };
    });
  }

  createBatchSlot(index: number): FormGroup {
    const slot = new FormGroup({
      client_batch_slot_id: new FormControl(`batch-${index + 1}`),
      batch_name: new FormControl(
        `${this.translate.instant('other.menu_admission.batch.bulk_add.batch')} ${index + 1}`,
        Validators.required,
      ),
      start_datetime: new FormControl(null, Validators.required),
      end_datetime: new FormControl(null, Validators.required),
      start_time: new FormControl(null, Validators.required),
      end_time: new FormControl(null, Validators.required),
      include_all_year_levels: new FormControl(true),
      accepted_quota: new FormControl(false),
      agreement_document: new FormControl(false),
      registration_max: new FormControl(null),
      accepted_max: new FormControl(null),
      custom_form_id: new FormControl(-1, Validators.required),
      registration_steps: new FormArray([]),
      registration_payment_date: new FormControl(null),
      registration_payment_amount: new FormControl(null),
      test_result_detail: new FormControl(false),
      is_online: new FormControl(true, Validators.required),
      is_offline: new FormControl(false, Validators.required),
      participant_category: new FormControl('External', Validators.required),
      batch_notes: new FormControl(null, Validators.required),
      form_code: new FormControl(null, Validators.required),
      payment_first: new FormControl(false),
      final_payment_year_level: new FormControl(true),
      final_payments: new FormArray([]),
      accumulation: new FormControl(true),
      total_fee: new FormControl(0),
      total_fee_per_year_level: new FormControl({}),
      selected_school_keys: new FormControl([], Validators.required),
      quota_mode: new FormControl(this.quotaModes.shared),
      shared_year_levels: new FormArray([]),
      school_quotas: new FormArray([]),
      agreements: new FormControl([]),
    });

    this.steps.forEach((stepName, stepIndex) => {
      this.getRegistrationSteps(slot).push(
        new FormGroup({
          checked: new FormControl(stepName === 'Registration'),
          step_name: new FormControl(stepName),
          step_order: new FormControl(stepName === 'Registration' ? stepIndex + 1 : null),
          step_notes: new FormControl(null),
          agreement_ids: new FormControl([]),
        }),
      );
    });

    this.updateRegistrationPaymentValidators(slot);
    return slot;
  }

  cloneBatchSlot(fromIndex: number, nextIndex: number, markNameAsCopy: boolean = false): FormGroup {
    const source = (this.batchSlots.at(fromIndex) as FormGroup).getRawValue();
    const slot = this.createBatchSlot(nextIndex);
    const clone = JSON.parse(JSON.stringify(source));
    const copiedBatchName = markNameAsCopy
      ? this.buildCopiedBatchName(clone.batch_name)
      : `${this.translate.instant('other.menu_admission.batch.bulk_add.batch')} ${nextIndex + 1}`;

    slot.patchValue({
      client_batch_slot_id: `batch-${nextIndex + 1}`,
      batch_name: copiedBatchName,
      start_datetime: clone.start_datetime ? new Date(clone.start_datetime) : null,
      end_datetime: clone.end_datetime ? new Date(clone.end_datetime) : null,
      start_time: this.coerceTimepickerValue(clone.start_time),
      end_time: this.coerceTimepickerValue(clone.end_time),
      include_all_year_levels: clone.include_all_year_levels,
      accepted_quota: clone.accepted_quota,
      agreement_document: clone.agreement_document,
      registration_max: clone.registration_max,
      accepted_max: clone.accepted_max,
      custom_form_id: this.normalizeCustomFormId(clone.custom_form_id),
      registration_payment_date: clone.registration_payment_date ? new Date(clone.registration_payment_date) : null,
      registration_payment_amount: clone.registration_payment_amount,
      test_result_detail: clone.test_result_detail,
      is_online: clone.is_online,
      is_offline: clone.is_offline,
      participant_category: clone.participant_category,
      batch_notes: clone.batch_notes,
      form_code: clone.form_code,
      payment_first: clone.payment_first,
      final_payment_year_level: clone.final_payment_year_level,
      accumulation: clone.accumulation,
      quota_mode: clone.quota_mode,
      selected_school_keys: clone.selected_school_keys || [],
      agreements: clone.agreements || [],
    });

    this.replaceFormArray(
      this.getRegistrationSteps(slot),
      this.filterSupportedSteps(clone.registration_steps),
      (item) => this.createRegistrationStep(item),
    );
    this.ensureRegistrationStepLocked(slot);
    this.restoreStepAgreementIds(slot, clone.agreements || []);
    this.updateRegistrationPaymentValidators(slot);
    this.replaceFormArray(this.getFinalPayments(slot), clone.final_payments, (item) => this.createFinalPayment(item));
    this.rebuildQuotaForms(slot);
    this.copyQuotaValuesFromRaw(slot, clone);
    this.calculateTotalFee(slot);

    return slot;
  }

  buildCopiedBatchName(batchName: string): string {
    const suffix = this.translate.instant('other.menu_admission.batch.bulk_add.copy_suffix');
    const baseName = batchName || this.translate.instant('other.menu_admission.batch.bulk_add.batch');
    return baseName.indexOf(suffix) >= 0 ? baseName : `${baseName} ${suffix}`;
  }

  createRegistrationStep(data: any): FormGroup {
    const isRegistration = data.step_name === 'Registration';
    return new FormGroup({
      checked: new FormControl(isRegistration ? true : !!data.checked),
      step_name: new FormControl(data.step_name),
      step_order: new FormControl(isRegistration && !data.step_order ? 1 : data.step_order),
      step_notes: new FormControl(this.normalizeEditorHtml(data.step_notes)),
      agreement_ids: new FormControl(data.agreement_ids || []),
    });
  }

  normalizeEditorHtml(value: any): any {
    if (value === null || value === undefined || typeof value !== 'string') {
      return value;
    }

    if (typeof document === 'undefined') {
      return value
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&amp;/g, '&')
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, '\'');
    }

    const textarea = document.createElement('textarea');
    textarea.innerHTML = value;
    return textarea.value;
  }

  createFinalPayment(data: any = null): FormGroup {
    return new FormGroup({
      priority: new FormControl(data ? data.priority : null),
      fee: new FormControl(data ? data.fee : null, Validators.required),
      name: new FormControl(data ? data.name : null, Validators.required),
      due_date: new FormControl(data && data.due_date ? new Date(data.due_date) : null, Validators.required),
      year_level_id: new FormControl(data ? data.year_level_id : null),
    });
  }

  createYearLevelQuota(yearLevel: any, data: any = null, slot: FormGroup = null): FormGroup {
    const registrationMax = this.resolveYearLevelQuotaValue(data, 'registration_max', slot);
    const acceptedMax = this.resolveYearLevelQuotaValue(data, 'accepted_max', slot);

    return new FormGroup({
      year_level_id: new FormControl(+yearLevel.year_level_id),
      year_level_name: new FormControl(yearLevel.description || yearLevel.year_level_name || yearLevel.name),
      year_level_is_closed: new FormControl(data ? !!data.year_level_is_closed : false),
      registration_max: new FormControl(registrationMax),
      accepted_max: new FormControl(acceptedMax),
      final_payments: this.createYearLevelFinalPayments(yearLevel, data, slot),
      total_fee: new FormControl(data ? data.total_fee : 0),
    });
  }

  resolveYearLevelQuotaValue(data: any, field: 'registration_max' | 'accepted_max', slot: FormGroup = null): any {
    if (data && data[field] !== null && data[field] !== undefined && data[field] !== '') {
      return data[field];
    }

    if (!slot) {
      return null;
    }

    if (field === 'accepted_max' && !slot.get('accepted_quota').value) {
      return null;
    }

    return slot.get(field).value;
  }

  createYearLevelFinalPayments(yearLevel: any, data: any = null, slot: FormGroup = null): FormArray {
    const payments = data && data.final_payments ? data.final_payments : slot ? this.getFinalPayments(slot).value : [];
    return new FormArray(
      (payments || []).map((payment, index) =>
        this.createFinalPayment({
          ...payment,
          priority: index + 1,
          year_level_id: +yearLevel.year_level_id,
        }),
      ),
    );
  }

  createSchoolQuota(school: SchoolLocationRow, slot: FormGroup = null): FormGroup {
    const quota = new FormGroup({
      school_key: new FormControl(school.key),
      school_id: new FormControl(school.school_id),
      school_name: new FormControl(school.school_name),
      school_location_id: new FormControl(school.school_location_id),
      school_level_id: new FormControl(school.school_level_id),
      school_level_name: new FormControl(school.school_level_name),
      school_short_name: new FormControl(school.school_short_name),
      display_name: new FormControl(school.display_name),
      year_levels: new FormArray([]),
    });

    const yearLevels = this.yearLevelsBySchoolKey[school.key] || [];
    yearLevels.forEach((yearLevel) =>
      this.getSchoolQuotaYearLevels(quota).push(this.createYearLevelQuota(yearLevel, null, slot)),
    );

    return quota;
  }

  replaceFormArray(formArray: FormArray, data: any[], factory: (item: any) => FormGroup): void {
    while (formArray.length) {
      formArray.removeAt(0);
    }

    (data || []).forEach((item) => formArray.push(factory(item)));
  }

  filterSupportedSteps(steps: any[] = []): any[] {
    return (steps || []).filter((step) => this.steps.includes(step.step_name));
  }

  initAutosave(): void {
    if (this.formSubscription) {
      this.formSubscription.unsubscribe();
    }

    this.formSubscription = this.bulkForm.valueChanges.pipe(debounceTime(300)).subscribe(() => this.saveDraft());
  }

  saveDraft(): void {
    if (this.restoringDraft || !this.bulkForm) {
      return;
    }

    const draft = {
      saved_at: new Date().toISOString(),
      active_step: this.activeStep,
      active_slot_index: this.activeSlotIndex,
      form: this.getDraftFormValue(),
      school_groups: this.schoolGroups,
      year_levels_by_school_key: this.yearLevelsBySchoolKey,
    };

    this.configService.setConfig(this.draftStorageKey, JSON.stringify(draft));
  }

  getDraftFormValue(): any {
    const form = this.bulkForm.getRawValue();
    form.batch_slots = (form.batch_slots || []).map((slot) => ({
      ...slot,
      start_time: this.formatTimeForDraft(slot.start_time),
      end_time: this.formatTimeForDraft(slot.end_time),
    }));
    return form;
  }

  clearDraft(): void {
    this.configService.unsetConfig(this.draftStorageKey);
  }

  restoreDraft(): boolean {
    const rawDraft = this.configService.getConfig(this.draftStorageKey);
    if (!rawDraft) {
      return false;
    }

    try {
      const draft = JSON.parse(rawDraft);
      if (!draft || !draft.form || !draft.form.batch_slots || !draft.form.batch_slots.length) {
        return false;
      }

      this.restoringDraft = true;
      this.activeStep = draft.active_step || 0;
      this.activeSlotIndex = draft.active_slot_index || 0;
      this.schoolGroups = draft.school_groups || [];
      this.yearLevelsBySchoolKey = draft.year_levels_by_school_key || {};
      this.rebuildSchoolMapFromGroups();
      this.bulkForm.get('academic_year').setValue(draft.form.academic_year, { emitEvent: false });

      while (this.batchSlots.length) {
        this.batchSlots.removeAt(0);
      }

      draft.form.batch_slots.forEach((slotRaw, index) =>
        this.batchSlots.push(this.createBatchSlotFromRaw(slotRaw, index)),
      );
      this.activeSlotIndex = Math.max(0, Math.min(this.activeSlotIndex, this.batchSlots.length - 1));
      this.refreshCopySourceOptions();
      this.refreshPreview();
      this.restoringDraft = false;
      this.ref.detectChanges();
      return true;
    } catch (err) {
      this.restoringDraft = false;
      this.clearDraft();
      return false;
    }
  }

  rebuildSchoolMapFromGroups(): void {
    this.schoolMap = {};
    this.schoolGroups.forEach((group) => {
      (group.rows || []).forEach((school) => {
        this.schoolMap[school.key] = school;
      });
    });
  }

  createBatchSlotFromRaw(raw: any, index: number): FormGroup {
    const slot = this.createBatchSlot(index);

    slot.patchValue(
      {
        client_batch_slot_id: raw.client_batch_slot_id || `batch-${index + 1}`,
        batch_name: raw.batch_name,
        start_datetime: raw.start_datetime ? new Date(raw.start_datetime) : null,
        end_datetime: raw.end_datetime ? new Date(raw.end_datetime) : null,
        start_time: this.coerceTimepickerValue(raw.start_time),
        end_time: this.coerceTimepickerValue(raw.end_time),
        include_all_year_levels: raw.include_all_year_levels === undefined ? true : raw.include_all_year_levels,
        accepted_quota: raw.accepted_quota,
        agreement_document: raw.agreement_document,
        registration_max: raw.registration_max,
        accepted_max: raw.accepted_max,
        custom_form_id: this.normalizeCustomFormId(raw.custom_form_id),
        registration_payment_date: raw.registration_payment_date ? new Date(raw.registration_payment_date) : null,
        registration_payment_amount: raw.registration_payment_amount,
        test_result_detail: raw.test_result_detail,
        is_online: raw.is_online,
        is_offline: raw.is_offline,
        participant_category: raw.participant_category,
        batch_notes: raw.batch_notes,
        form_code: raw.form_code,
        payment_first: raw.payment_first,
        final_payment_year_level: raw.final_payment_year_level === undefined ? true : raw.final_payment_year_level,
        accumulation: raw.accumulation,
        total_fee: raw.total_fee,
        total_fee_per_year_level: raw.total_fee_per_year_level || {},
        selected_school_keys: raw.selected_school_keys || [],
        quota_mode: raw.quota_mode || this.quotaModes.shared,
        agreements: raw.agreements || [],
      },
      { emitEvent: false },
    );

    this.replaceFormArray(this.getRegistrationSteps(slot), this.filterSupportedSteps(raw.registration_steps), (item) =>
      this.createRegistrationStep(item),
    );
    this.ensureRegistrationStepLocked(slot);
    this.normalizeStepOrders(slot);
    this.restoreStepAgreementIds(slot, raw.agreements || []);
    this.updateRegistrationPaymentValidators(slot);
    this.replaceFormArray(this.getFinalPayments(slot), raw.final_payments, (item) => this.createFinalPayment(item));
    this.rebuildQuotaForms(slot);
    this.copyQuotaValuesFromRaw(slot, raw);
    this.calculateTotalFee(slot);

    return slot;
  }

  onChangeAcademicYear(item): void {
    const selectedAcademicYear = item ? item.academic_year_val : null;
    const currentAcademicYear = this.bulkForm.get('academic_year').value;

    this.bulkForm.get('academic_year').markAsTouched();
    this.bulkForm.get('academic_year').setValue(selectedAcademicYear);

    if (selectedAcademicYear && selectedAcademicYear === currentAcademicYear && this.schoolGroups.length > 0) {
      this.saveDraft();
      return;
    }

    this.schoolGroups = [];
    this.schoolMap = {};
    this.yearLevelsBySchoolKey = {};

    this.batchSlots.controls.forEach((slot: FormGroup) => {
      slot.get('selected_school_keys').setValue([]);
      this.rebuildQuotaForms(slot);
    });

    if (item) {
      this.getSchoolLocations();
    }
  }

  getSchoolLocations(): void {
    if (this.subscription.schools) {
      this.subscription.schools.unsubscribe();
    }

    this.loading.schools = true;
    this.subscription.schools = this.admissionService
      .getAdmissionFilteredSchoolLevelAndLocations({
        academic_year: this.bulkForm.value.academic_year,
        is_multiple_period: false,
        period_id: null,
        period_ids: [],
        angkatan: null,
        skip_user_access_validation: false,
      })
      .subscribe(
        async (res) => {
          if (res.status) {
            const rows = await this.authService.filterItemsByUserAccess(res.data || []);
            this.setSchoolGroups(rows);
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.schools = false;
          this.ref.detectChanges();
        },
        () => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.schools = false;
          this.ref.detectChanges();
        },
      );
  }

  setSchoolGroups(rows: any[]): void {
    const groups = {};
    const groupOrder: string[] = [];
    this.schoolMap = {};

    rows
      .map((row) => this.normalizeSchoolRow(row))
      .forEach((row) => {
        if (!groups[row.school_name]) {
          groups[row.school_name] = [];
          groupOrder.push(row.school_name);
        }
        groups[row.school_name].push(row);
        this.schoolMap[row.key] = row;
      });

    this.schoolGroups = groupOrder.map((schoolName) => ({
      school_name: schoolName,
      rows: groups[schoolName],
    }));
    this.saveDraft();
  }

  compareSchoolRows(a: SchoolLocationRow, b: SchoolLocationRow): number {
    return (
      (a.school_name || '').localeCompare(b.school_name || '') ||
      (+a.order_number || 0) - (+b.order_number || 0) ||
      (a.display_name || '').localeCompare(b.display_name || '')
    );
  }

  normalizeSchoolRow(row: any): SchoolLocationRow {
    const schoolLocationId = +row.school_location_id;
    const schoolLevelId = +row.school_level_id;
    const schoolName = row.school_name || '-';
    const displayName = row.school_short_name || `${row.school_level_name || ''} ${schoolName}`.trim();

    return {
      school_id: +row.school_id,
      school_name: schoolName,
      school_location_id: schoolLocationId,
      school_level_id: schoolLevelId,
      school_level_name: row.school_level_name || null,
      school_short_name: row.school_short_name || displayName,
      order_number: +row.order_number || 0,
      key: `${schoolLevelId}:${schoolLocationId}`,
      display_name: displayName,
    };
  }

  normalizeCustomFormId(value: any): any {
    return value === null || value === undefined || value === '' ? -1 : value;
  }

  ensureDefaultCustomForm(slot: FormGroup): void {
    const customFormControl = slot.get('custom_form_id');
    const normalizedValue = this.normalizeCustomFormId(customFormControl.value);
    if (customFormControl.value !== normalizedValue) {
      customFormControl.setValue(normalizedValue);
    }
  }

  onChangeCustomForm(item: any, slot: FormGroup = this.activeSlot): void {
    const customFormControl = slot.get('custom_form_id');
    const selectedValue =
      item && typeof item === 'object' ? item.custom_registration_form_id : item === undefined ? null : item;

    customFormControl.markAsTouched();
    customFormControl.setValue(this.normalizeCustomFormId(selectedValue));
    this.saveDraft();
  }

  getAgreements(): void {
    if (this.subscription.agreements) {
      this.subscription.agreements.unsubscribe();
    }

    this.loading.agreements = true;
    this.subscription.agreements = this.admissionService.agreementListByStatus({ status: 'PUBLISHED' }).subscribe(
      (res) => {
        if (res.status) {
          this.agreementData = res.data || [];
        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading.agreements = false;
        this.ref.detectChanges();
      },
      () => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.agreements = false;
        this.ref.detectChanges();
      },
    );
  }

  getAgreementsForSlot(slot: FormGroup): any[] {
    const selectedLocationIds = [...new Set(this.getSelectedSchools(slot).map((school) => +school.school_location_id))];
    if (selectedLocationIds.length === 0) {
      return [];
    }

    return (this.agreementData || []).filter((agreement) => {
      const agreementLocationIds = this.normalizeSchoolLocationIds(agreement.school_location_ids);
      return selectedLocationIds.every((locationId) => agreementLocationIds.includes(locationId));
    });
  }

  private normalizeSchoolLocationIds(value: any): number[] {
    let values = value;
    if (typeof values === 'string') {
      try {
        values = JSON.parse(values);
      } catch {
        values = [];
      }
    }
    if (!Array.isArray(values)) {
      return [];
    }
    return Array.from(new Set(values.map(Number).filter((id) => Number.isInteger(id) && id > 0)));
  }

  getDataPaymentCategorySetting(): void {
    if (this.subscription.category) {
      this.subscription.category.unsubscribe();
    }

    this.loading.category = true;
    this.subscription.category = this.paymentCategoryService.getAdmissionPaymentCategorySetting().subscribe(
      (res) => {
        if (res.status) {
          this.feeCategories = res.data || [];
        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading.category = false;
        this.ref.detectChanges();
      },
      () => {
        this.loading.category = false;
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.ref.detectChanges();
      },
    );
  }

  openPaymentCategoryModal(): void {
    this.modalRef = this.modalService.open(PaymentCategoryModalComponent, {
      size: 'md',
      backdrop: 'static',
      centered: true,
    });
    this.modalRef.result.then(
      (created) => {
        if (created) {
          this.getDataPaymentCategorySetting();
        }
      },
      () => {},
    );
  }

  onToggleStep(slot: FormGroup, step: FormGroup, checkedValue: boolean = null): void {
    if (this.isRegistrationStep(step)) {
      step.get('checked').setValue(true);
      if (!step.get('step_order').value) {
        step.get('step_order').setValue(1);
      }
      return;
    }

    const checked = checkedValue === null ? step.get('checked').value : checkedValue;
    step.get('checked').setValue(checked, { emitEvent: false });
    if (checked && !step.get('step_order').value) {
      step.get('step_order').setValue(this.nextStepOrder(slot));
    }

    if (!checked) {
      step.get('step_order').setValue(null);
      step.get('step_notes').setValue(null);
      step.get('agreement_ids').setValue([]);
      this.syncAgreementDocuments(slot);
    }

    if (step.get('step_name').value === 'Final Payment') {
      if (checked && this.getFinalPayments(slot).length === 0) {
        this.addFinalPayment(slot);
      }

      if (!checked) {
        this.clearFinalPayments(slot);
      }
    }

    this.normalizeStepOrders(slot);
    this.updateRegistrationPaymentValidators(slot);
    this.refreshPreview();
    this.saveDraft();
  }

  ensureRegistrationStepLocked(slot: FormGroup): void {
    const registrationStep = this.getRegistrationSteps(slot).controls.find((step: FormGroup) =>
      this.isRegistrationStep(step),
    ) as FormGroup;

    if (registrationStep) {
      registrationStep.get('checked').setValue(true, { emitEvent: false });
      if (!registrationStep.get('step_order').value) {
        registrationStep.get('step_order').setValue(1, { emitEvent: false });
      }
    }
  }

  isRegistrationStep(step: FormGroup): boolean {
    return step && step.get('step_name').value === 'Registration';
  }

  getRegistrationStepControls(slot: FormGroup = this.activeSlot): FormGroup[] {
    return this.getRegistrationSteps(slot).controls.filter((step: FormGroup) =>
      this.steps.includes(step.get('step_name').value),
    ) as FormGroup[];
  }

  getOptionalRegistrationStepControls(slot: FormGroup = this.activeSlot): FormGroup[] {
    return this.getRegistrationStepControls(slot).filter((step) => !this.isRegistrationStep(step));
  }

  getRegistrationStepControlIndex(slot: FormGroup, step: FormGroup): number {
    return this.getRegistrationSteps(slot).controls.indexOf(step);
  }

  getOrderedRegistrationStepControls(slot: FormGroup = this.activeSlot): FormGroup[] {
    return this.getRegistrationStepControls(slot)
      .filter((step) => step.get('checked').value)
      .sort((first, second) => (+first.get('step_order').value || 999) - (+second.get('step_order').value || 999));
  }

  getOrderedOptionalRegistrationStepControls(slot: FormGroup = this.activeSlot): FormGroup[] {
    return this.getOrderedRegistrationStepControls(slot).filter((step) => !this.isRegistrationStep(step));
  }

  getRegistrationStepDisplayName(stepName: string): string {
    const stepKeyMap = {
      Registration: 'other.menu_admission.batch.bulk_add.step_name_registration',
      'Registration Payment': 'other.menu_admission.batch.bulk_add.step_name_registration_payment',
      'Test Schedule': 'other.menu_admission.batch.bulk_add.step_name_test_schedule',
      'Test Result': 'other.menu_admission.batch.bulk_add.step_name_test_result',
      'Final Payment': 'other.menu_admission.batch.bulk_add.step_name_final_payment',
    };

    return this.translate.instant(stepKeyMap[stepName] || stepName);
  }

  onDropRegistrationStep(event: CdkDragDrop<FormGroup[]>): void {
    if (event.previousIndex === event.currentIndex) {
      return;
    }

    const checkedSteps = this.getOrderedRegistrationStepControls(this.activeSlot);
    const movedStep = checkedSteps[event.previousIndex];
    checkedSteps.splice(event.previousIndex, 1);
    checkedSteps.splice(event.currentIndex, 0, movedStep);

    this.setRegistrationStepOrderFromList(
      this.activeSlot,
      this.enforceRegistrationStepDependencies(checkedSteps, true),
    );
    this.refreshPreview();
    this.saveDraft();
  }

  setRegistrationStepOrderFromList(slot: FormGroup, orderedSteps: FormGroup[]): void {
    orderedSteps.forEach((step, index) => {
      step.get('step_order').setValue(index + 1, { emitEvent: false });
    });
  }

  enforceRegistrationStepDependencies(steps: FormGroup[], showWarning: boolean = false): FormGroup[] {
    const orderedSteps = [...steps];
    const testScheduleIndex = orderedSteps.findIndex((step) => step.get('step_name').value === 'Test Schedule');
    const testResultIndex = orderedSteps.findIndex((step) => step.get('step_name').value === 'Test Result');

    if (testScheduleIndex >= 0 && testResultIndex >= 0 && testScheduleIndex > testResultIndex) {
      if (showWarning) {
        this.showWarningToast(
          this.translate.instant('other.menu_admission.batch.bulk_add.validation.test_result_after_test_schedule'),
        );
      }
      const [testScheduleStep] = orderedSteps.splice(testScheduleIndex, 1);
      const nextTestResultIndex = orderedSteps.findIndex((step) => step.get('step_name').value === 'Test Result');
      orderedSteps.splice(nextTestResultIndex, 0, testScheduleStep);
    }

    return orderedSteps;
  }

  isStepChecked(slot: FormGroup, stepName: string): boolean {
    const step = this.getRegistrationSteps(slot).controls.find(
      (item: FormGroup) => item.get('step_name').value === stepName,
    ) as FormGroup;

    return !!(step && step.get('checked').value);
  }

  isRawStepChecked(rawSlot: any, stepName: string): boolean {
    const step = (rawSlot.registration_steps || []).find((item) => item.step_name === stepName);
    return !!(step && step.checked);
  }

  normalizeStepOrders(slot: FormGroup): void {
    const checkedSteps = this.getRegistrationStepControls(slot)
      .filter((step) => step.get('checked').value)
      .sort((first: FormGroup, second: FormGroup) => {
        const firstOrder = +first.get('step_order').value || this.steps.indexOf(first.get('step_name').value) + 100;
        const secondOrder = +second.get('step_order').value || this.steps.indexOf(second.get('step_name').value) + 100;
        return firstOrder - secondOrder;
      });

    this.setRegistrationStepOrderFromList(slot, this.enforceRegistrationStepDependencies(checkedSteps));
  }

  onChangeAgreementDocument(slot: FormGroup, checkedValue: boolean = null): void {
    const checked = checkedValue === null ? slot.get('agreement_document').value : checkedValue;
    slot.get('agreement_document').setValue(checked, { emitEvent: false });

    if (!checked) {
      this.getRegistrationSteps(slot).controls.forEach((step: FormGroup) => {
        step.get('agreement_ids').setValue([]);
      });
      slot.get('agreements').setValue([]);
    }
    this.saveDraft();
  }

  restoreStepAgreementIds(slot: FormGroup, agreements: any[]): void {
    this.getRegistrationSteps(slot).controls.forEach((step: FormGroup) => {
      const stepName = step.get('step_name').value;
      const agreementIds = (agreements || [])
        .filter((agreement) => agreement.step_name === stepName)
        .map((agreement) => +agreement.agreement_master_id);
      step.get('agreement_ids').setValue(agreementIds, { emitEvent: false });
    });
  }

  syncAgreementDocuments(slot: FormGroup): void {
    const agreements = this.getPayloadAgreements(slot);
    slot.get('agreements').setValue(agreements);
  }

  getPayloadAgreements(slot: FormGroup): any[] {
    if (!slot.get('agreement_document').value) {
      return [];
    }

    return this.getRegistrationSteps(slot).controls.reduce((result, step: FormGroup) => {
      if (!step.get('checked').value) {
        return result;
      }

      const stepName = step.get('step_name').value;
      const selectedIds = step.get('agreement_ids').value || [];
      return [
        ...result,
        ...selectedIds.map((agreementId) => ({
          agreement_master_id: +agreementId,
          step_name: stepName,
        })),
      ];
    }, []);
  }

  updateRegistrationPaymentValidators(slot: FormGroup): void {
    const paymentStep = this.getRegistrationSteps(slot).controls.find(
      (step: FormGroup) => step.get('step_name').value === 'Registration Payment',
    ) as FormGroup;
    const paymentDate = slot.get('registration_payment_date');
    const paymentAmount = slot.get('registration_payment_amount');

    if (paymentStep && paymentStep.get('checked').value) {
      paymentDate.setValidators(Validators.required);
      paymentAmount.setValidators(Validators.required);
      paymentDate.enable({ emitEvent: false });
      paymentAmount.enable({ emitEvent: false });
    } else {
      paymentDate.clearValidators();
      paymentAmount.clearValidators();
      paymentDate.setValue(null, { emitEvent: false });
      paymentAmount.setValue(null, { emitEvent: false });
      paymentDate.disable({ emitEvent: false });
      paymentAmount.disable({ emitEvent: false });
    }

    paymentDate.updateValueAndValidity({ emitEvent: false });
    paymentAmount.updateValueAndValidity({ emitEvent: false });
  }

  nextStepOrder(slot: FormGroup): number {
    const orders = this.getRegistrationSteps(slot)
      .value.filter((step) => step.checked && step.step_order)
      .map((step) => +step.step_order);

    return orders.length ? Math.max(...orders) + 1 : 1;
  }

  validateStepOrder(slot: FormGroup, step: FormGroup): void {
    const currentOrder = step.get('step_order').value;
    if (!currentOrder) {
      return;
    }

    const checkedSteps = this.getRegistrationSteps(slot).value.filter((item) => item.checked);
    const duplicate = checkedSteps.filter((item) => +item.step_order === +currentOrder).length > 1;
    if (duplicate) {
      swal.fire({
        title: this.translate.instant('main.warning'),
        text: this.translate.instant('other.menu_admission.batch.bulk_add.validation.duplicate_step_order', {
          order: currentOrder,
        }),
        icon: 'warning',
        confirmButtonColor: '#3085d6',
        confirmButtonText: 'OK',
      });
      step.get('step_order').setValue(null);
      return;
    }

    const testSchedule = checkedSteps.find((item) => item.step_name === 'Test Schedule');
    const testResult = checkedSteps.find((item) => item.step_name === 'Test Result');
    if (testSchedule && testResult && +testSchedule.step_order > +testResult.step_order) {
      swal.fire({
        title: this.translate.instant('main.warning'),
        text: this.translate.instant('other.menu_admission.batch.add.input_step_order_test_schedule_warning'),
        icon: 'warning',
        confirmButtonColor: '#3085d6',
        confirmButtonText: 'OK',
      });
      step.get('step_order').setValue(null);
    }
  }

  addFinalPayment(slot: FormGroup = this.activeSlot): void {
    this.getFinalPayments(slot).push(this.createFinalPayment({ priority: this.getFinalPayments(slot).length + 1 }));
    this.syncMasterFinalPaymentToYearLevels(slot, this.getFinalPayments(slot).length - 1, true);
    this.calculateTotalFee(slot);
  }

  ensurePaymentRows(slot: FormGroup = this.activeSlot): void {
    if (this.isStepChecked(slot, 'Final Payment') && this.getFinalPayments(slot).length === 0) {
      this.addFinalPayment(slot);
    }
  }

  removeFinalPayment(index: number, slot: FormGroup = this.activeSlot): void {
    this.removeMasterFinalPaymentFromYearLevels(slot, index);
    this.getFinalPayments(slot).removeAt(index);
    this.calculateTotalFee(slot);
  }

  clearFinalPayments(slot: FormGroup = this.activeSlot): void {
    while (this.getFinalPayments(slot).length) {
      this.getFinalPayments(slot).removeAt(0);
    }
    this.calculateTotalFee(slot);
  }

  onFinalPaymentYearLevelChange(checked: boolean): void {
    this.activeSlot.get('final_payment_year_level').setValue(checked, { emitEvent: false });
    this.rebuildQuotaForms(this.activeSlot);
    this.calculateTotalFee(this.activeSlot);
    this.saveDraft();
  }

  isFinalPaymentYearLevelActive(slot: FormGroup = this.activeSlot): boolean {
    return this.isStepChecked(slot, 'Final Payment') && slot.get('final_payment_year_level').value;
  }

  calculateTotalFee(slot: FormGroup = this.activeSlot): void {
    const payments = this.getFinalPayments(slot).value || [];
    const totalFee = payments.map((payment) => +payment.fee || 0).reduce((sum, fee) => sum + fee, 0);
    slot.get('total_fee').setValue(totalFee);
    this.calculateYearLevelPaymentTotals(slot);
    this.refreshPreview();
  }

  onMasterFinalPaymentChange(slot: FormGroup, paymentIndex: number, categoryChanged: boolean = false): void {
    this.syncMasterFinalPaymentToYearLevels(slot, paymentIndex, categoryChanged);
    this.calculateTotalFee(slot);
    this.saveDraft();
  }

  onMasterFinalPaymentDueDateChange(slot: FormGroup, paymentIndex: number, event: Event = null): void {
    const payment = this.getFinalPayments(slot).at(paymentIndex) as FormGroup;
    const dueDate = this.getDueDateValue(payment.get('due_date').value, event);
    this.rememberMasterFinalPaymentDueDate(slot, dueDate);
    this.rememberMasterFinalPaymentDueDateEdit(slot, paymentIndex, dueDate);
    this.onMasterFinalPaymentChange(slot, paymentIndex);
  }

  setMasterFinalPaymentDueDatesFromFirst(slot: FormGroup = this.activeSlot): void {
    const payments = this.getFinalPayments(slot);
    const dueDate =
      this.getLatestMasterFinalPaymentDueDate(slot) ||
      this.getRememberedMasterFinalPaymentDueDate(slot) ||
      this.getFirstFilledDueDate(payments);
    if (!dueDate) {
      return;
    }

    payments.controls.forEach((payment: FormGroup, index: number) => {
      payment.get('due_date').setValue(this.cloneDateValue(dueDate), { emitEvent: false });
      this.syncMasterFinalPaymentToYearLevels(slot, index);
    });
    this.rememberMasterFinalPaymentDueDate(slot, dueDate);
    this.rememberMasterFinalPaymentDueDateEdit(slot, null, dueDate);
    this.calculateTotalFee(slot);
    this.saveDraft();
  }

  syncMasterFinalPaymentToYearLevels(slot: FormGroup, paymentIndex: number, categoryChanged: boolean = false): void {
    if (!this.isFinalPaymentYearLevelActive(slot)) {
      return;
    }

    const masterPayment = this.getFinalPayments(slot).at(paymentIndex) as FormGroup;
    if (!masterPayment) {
      return;
    }

    this.getAllYearLevelQuotaControls(slot).forEach((quota: FormGroup) => {
      const payments = this.getYearLevelFinalPayments(quota);
      const targetIndex = this.findYearLevelPaymentIndex(payments, masterPayment, paymentIndex, categoryChanged);

      if (targetIndex >= 0) {
        (payments.at(targetIndex) as FormGroup).patchValue(
          this.buildYearLevelPaymentValue(masterPayment, quota, targetIndex),
          { emitEvent: false },
        );
        return;
      }

      payments.push(this.createFinalPayment(this.buildYearLevelPaymentValue(masterPayment, quota, payments.length)));
    });

    this.calculateYearLevelPaymentTotals(slot);
  }

  removeMasterFinalPaymentFromYearLevels(slot: FormGroup, paymentIndex: number): void {
    const masterPayment = this.getFinalPayments(slot).at(paymentIndex) as FormGroup;
    if (!masterPayment) {
      return;
    }

    this.getAllYearLevelQuotaControls(slot).forEach((quota: FormGroup) => {
      const payments = this.getYearLevelFinalPayments(quota);
      const targetIndex = this.findYearLevelPaymentIndex(payments, masterPayment, paymentIndex, false);
      if (targetIndex >= 0 && payments.length > 1) {
        payments.removeAt(targetIndex);
      }
    });
  }

  findYearLevelPaymentIndex(
    payments: FormArray,
    masterPayment: FormGroup,
    paymentIndex: number,
    categoryChanged: boolean,
  ): number {
    if (categoryChanged && payments.at(paymentIndex)) {
      return paymentIndex;
    }

    const categoryName = masterPayment.get('name').value;
    if (categoryName) {
      const categoryIndex = payments.controls.findIndex(
        (payment: FormGroup) => payment.get('name').value === categoryName,
      );
      if (categoryIndex >= 0) {
        return categoryIndex;
      }
    }

    return payments.at(paymentIndex) ? paymentIndex : -1;
  }

  buildYearLevelPaymentValue(masterPayment: FormGroup, quota: FormGroup, priorityIndex: number): any {
    return {
      ...masterPayment.getRawValue(),
      priority: priorityIndex + 1,
      year_level_id: quota.get('year_level_id').value,
    };
  }

  addYearLevelFinalPayment(yearLevelQuota: FormGroup, slot: FormGroup = this.activeSlot): void {
    const payments = this.getYearLevelFinalPayments(yearLevelQuota);
    payments.push(
      this.createFinalPayment({
        priority: payments.length + 1,
        year_level_id: yearLevelQuota.get('year_level_id').value,
      }),
    );
    this.calculateYearLevelPaymentTotals(slot);
  }

  removeYearLevelFinalPayment(yearLevelQuota: FormGroup, index: number, slot: FormGroup = this.activeSlot): void {
    const payments = this.getYearLevelFinalPayments(yearLevelQuota);
    if (payments.length <= 1) {
      return;
    }
    payments.removeAt(index);
    this.calculateYearLevelPaymentTotals(slot);
  }

  onYearLevelFinalPaymentDueDateChange(
    yearLevelQuota: FormGroup,
    paymentIndex: number,
    slot: FormGroup = this.activeSlot,
    schoolQuota: FormGroup = null,
    event: Event = null,
  ): void {
    const payment = this.getYearLevelFinalPayments(yearLevelQuota).at(paymentIndex) as FormGroup;
    const dueDate = this.getDueDateValue(payment.get('due_date').value, event);
    this.rememberYearLevelFinalPaymentDueDate(yearLevelQuota, dueDate, slot, schoolQuota);
    this.rememberYearLevelFinalPaymentDueDateEdit(yearLevelQuota, paymentIndex, dueDate, slot, schoolQuota);
    this.calculateYearLevelPaymentTotals(slot);
    this.saveDraft();
  }

  setYearLevelFinalPaymentDueDatesFromFirst(
    yearLevelQuota: FormGroup,
    slot: FormGroup = this.activeSlot,
    schoolQuota: FormGroup = null,
  ): void {
    const payments = this.getYearLevelFinalPayments(yearLevelQuota);
    const dueDate =
      this.getLatestYearLevelFinalPaymentDueDate(yearLevelQuota, slot, schoolQuota) ||
      this.getRememberedYearLevelFinalPaymentDueDate(yearLevelQuota, slot, schoolQuota) ||
      this.getFirstFilledDueDate(payments);
    if (!dueDate) {
      return;
    }

    payments.controls.forEach((payment: FormGroup) => {
      payment.get('due_date').setValue(this.cloneDateValue(dueDate), { emitEvent: false });
    });
    this.rememberYearLevelFinalPaymentDueDate(yearLevelQuota, dueDate, slot, schoolQuota);
    this.rememberYearLevelFinalPaymentDueDateEdit(yearLevelQuota, null, dueDate, slot, schoolQuota);
    this.calculateYearLevelPaymentTotals(slot);
    this.saveDraft();
  }

  setSchoolFinalPaymentDueDatesFromFirst(schoolQuota: FormGroup, slot: FormGroup = this.activeSlot): void {
    const yearLevels = this.getSchoolQuotaYearLevels(schoolQuota).controls as FormGroup[];
    const dueDate =
      this.getLatestSchoolFinalPaymentDueDate(schoolQuota, slot) ||
      this.getRememberedSchoolFinalPaymentDueDate(schoolQuota, slot) ||
      yearLevels
        .map((quota) => this.getFirstFilledDueDate(this.getYearLevelFinalPayments(quota)))
        .find((value) => !!value);

    if (!dueDate) {
      return;
    }

    yearLevels.forEach((quota) => {
      this.getYearLevelFinalPayments(quota).controls.forEach((payment: FormGroup) => {
        payment.get('due_date').setValue(this.cloneDateValue(dueDate), { emitEvent: false });
      });
      this.rememberYearLevelFinalPaymentDueDate(quota, dueDate, slot, schoolQuota);
    });
    this.rememberSchoolFinalPaymentDueDate(schoolQuota, dueDate, slot);
    this.rememberSchoolFinalPaymentDueDateEdit(schoolQuota, null, null, dueDate, slot);
    this.calculateYearLevelPaymentTotals(slot);
    this.saveDraft();
  }

  calculateYearLevelFinalPaymentTotal(yearLevelQuota: FormGroup): number {
    return (this.getYearLevelFinalPayments(yearLevelQuota).value || [])
      .map((payment) => +payment.fee || 0)
      .reduce((sum, fee) => sum + fee, 0);
  }

  calculateYearLevelPaymentTotals(slot: FormGroup = this.activeSlot): void {
    const totals = {};
    if (slot.get('quota_mode').value === this.quotaModes.shared) {
      this.getSharedYearLevels(slot).controls.forEach((quota: FormGroup) => {
        totals[quota.get('year_level_id').value] = this.calculateYearLevelFinalPaymentTotal(quota);
        quota.get('total_fee').setValue(totals[quota.get('year_level_id').value], { emitEvent: false });
      });
    } else {
      this.getSchoolQuotas(slot).controls.forEach((schoolQuota: FormGroup) => {
        this.getSchoolQuotaYearLevels(schoolQuota).controls.forEach((quota: FormGroup) => {
          const total = this.calculateYearLevelFinalPaymentTotal(quota);
          totals[`${schoolQuota.get('school_key').value}:${quota.get('year_level_id').value}`] = total;
          quota.get('total_fee').setValue(total, { emitEvent: false });
        });
      });
    }
    slot.get('total_fee_per_year_level').setValue(totals, { emitEvent: false });
  }

  onToggleSchool(school: SchoolLocationRow, checked: boolean): void {
    const selected = [...(this.activeSlot.get('selected_school_keys').value || [])];
    const exists = selected.indexOf(school.key) >= 0;

    if (checked && !exists) {
      selected.push(school.key);
      this.loadYearLevelsForSchool(school);
    }

    if (!checked && exists) {
      selected.splice(selected.indexOf(school.key), 1);
    }

    this.activeSlot.get('selected_school_keys').setValue(selected);
    this.rebuildQuotaForms(this.activeSlot);
    this.refreshPreview();
  }

  onToggleGroup(group: SchoolLocationGroup, checked: boolean): void {
    group.rows.forEach((school) => this.onToggleSchool(school, checked));
  }

  isSchoolSelected(school: SchoolLocationRow, slot: FormGroup = this.activeSlot): boolean {
    return ((slot.get('selected_school_keys').value || []) as string[]).indexOf(school.key) >= 0;
  }

  isGroupSelected(group: SchoolLocationGroup): boolean {
    return group.rows.length > 0 && group.rows.every((school) => this.isSchoolSelected(school));
  }

  getGroupSelectedCount(group: SchoolLocationGroup): number {
    return group.rows.filter((school) => this.isSchoolSelected(school)).length;
  }

  selectAllSchools(): void {
    this.schoolGroups.forEach((group) => this.onToggleGroup(group, true));
  }

  clearSchools(): void {
    this.activeSlot.get('selected_school_keys').setValue([]);
    this.rebuildQuotaForms(this.activeSlot);
    this.refreshPreview();
  }

  onChangeQuotaMode(mode: string): void {
    if (this.activeSlot.get('quota_mode').value === mode) {
      this.applyMasterQuotaDefaults(this.activeSlot);
      this.saveDraft();
      return;
    }

    this.activeSlot.get('quota_mode').setValue(mode);
    this.rebuildQuotaForms(this.activeSlot);
    this.saveDraft();
  }

  loadYearLevelsForSchool(school: SchoolLocationRow): void {
    if (this.yearLevelsBySchoolKey[school.key] || this.loading.yearLevels[school.key]) {
      return;
    }

    this.loading.yearLevels[school.key] = true;
    this.admissionService
      .getFilteredYearLevels({
        academic_year: null,
        period_id: null,
        is_all_period: false,
        is_multiple_period: false,
        period_ids: [],
        angkatan: null,
        school_level_id: school.school_level_id,
        school_location_id: school.school_location_id,
        group_by_pathway: true,
      })
      .subscribe(
        (res) => {
          if (res.status) {
            this.yearLevelsBySchoolKey[school.key] = res.data || [];
            this.batchSlots.controls.forEach((slot: FormGroup) => this.rebuildQuotaForms(slot));
            this.saveDraft();
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.yearLevels[school.key] = false;
          this.ref.detectChanges();
        },
        () => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.yearLevels[school.key] = false;
          this.ref.detectChanges();
        },
      );
  }

  rebuildQuotaForms(slot: FormGroup): void {
    const selectedKeys: string[] = slot.get('selected_school_keys').value || [];
    const existingShared = this.indexQuotasBySharedYearLevel(this.getSharedYearLevels(slot).value || []);
    const existingSchoolQuotas = {};

    this.getSchoolQuotas(slot).controls.forEach((schoolQuota: FormGroup) => {
      existingSchoolQuotas[schoolQuota.get('school_key').value] = this.indexQuotasByYearLevel(
        this.getSchoolQuotaYearLevels(schoolQuota).value || [],
      );
    });

    while (this.getSharedYearLevels(slot).length) {
      this.getSharedYearLevels(slot).removeAt(0);
    }

    while (this.getSchoolQuotas(slot).length) {
      this.getSchoolQuotas(slot).removeAt(0);
    }

    const union = {};
    selectedKeys
      .map((key) => this.schoolMap[key])
      .filter((school) => !!school)
      .forEach((school) => {
        (this.yearLevelsBySchoolKey[school.key] || []).forEach((yearLevel) => {
          union[this.getYearLevelKey(yearLevel)] = yearLevel;
        });

        const schoolQuota = this.createSchoolQuota(school, slot);
        this.getSchoolQuotaYearLevels(schoolQuota).controls.forEach((quota: FormGroup) => {
          const previous = existingSchoolQuotas[school.key]
            ? existingSchoolQuotas[school.key][quota.get('year_level_id').value]
            : null;
          if (previous) {
            quota.patchValue(previous);
            this.replaceYearLevelFinalPayments(quota, previous.final_payments || []);
          }
        });
        this.getSchoolQuotas(slot).push(schoolQuota);
      });

    Object.keys(union)
      .map((key) => union[key])
      .sort((a, b) => +a.year_level_id - +b.year_level_id)
      .forEach((yearLevel) => {
        this.getSharedYearLevels(slot).push(
          this.createYearLevelQuota(yearLevel, existingShared[this.getYearLevelKey(yearLevel)], slot),
        );
      });

    this.applyMasterQuotaDefaults(slot);
    this.calculateYearLevelPaymentTotals(slot);
  }

  applyMasterQuotaDefaults(slot: FormGroup): void {
    const applyDefaults = (quota: FormGroup) => {
      if (quota.get('year_level_is_closed').value) {
        return;
      }

      if (this.isEmptyValue(quota.get('registration_max').value)) {
        quota.get('registration_max').setValue(slot.get('registration_max').value, { emitEvent: false });
      }

      if (slot.get('accepted_quota').value && this.isEmptyValue(quota.get('accepted_max').value)) {
        quota.get('accepted_max').setValue(slot.get('accepted_max').value, { emitEvent: false });
      }
    };

    this.getSharedYearLevels(slot).controls.forEach((quota: FormGroup) => applyDefaults(quota));
    this.getSchoolQuotas(slot).controls.forEach((schoolQuota: FormGroup) => {
      this.getSchoolQuotaYearLevels(schoolQuota).controls.forEach((quota: FormGroup) => applyDefaults(quota));
    });
  }

  syncMasterQuotaToYearLevels(slot: FormGroup): void {
    this.getAllYearLevelQuotaControls(slot).forEach((quota: FormGroup) => {
      quota.patchValue(
        {
          registration_max: slot.get('registration_max').value,
          accepted_max: slot.get('accepted_quota').value ? slot.get('accepted_max').value : null,
        },
        { emitEvent: false },
      );
    });
    this.saveDraft();
  }

  getAllYearLevelQuotaControls(slot: FormGroup = this.activeSlot): FormGroup[] {
    const sharedQuotas = this.getSharedYearLevels(slot).controls as FormGroup[];
    const schoolQuotas = this.getSchoolQuotas(slot).controls.reduce((result, schoolQuota: FormGroup) => {
      return [...result, ...(this.getSchoolQuotaYearLevels(schoolQuota).controls as FormGroup[])];
    }, []);

    return [...sharedQuotas, ...schoolQuotas];
  }

  isEmptyValue(value: any): boolean {
    return value === null || value === undefined || value === '';
  }

  isYearLevelQuotaClosed(quota: FormGroup, slot: FormGroup = this.activeSlot): boolean {
    const includeYearLevels =
      !!slot && !!slot.get('include_all_year_levels') && !!slot.get('include_all_year_levels').value;
    return (
      includeYearLevels && !!quota && !!quota.get('year_level_is_closed') && !!quota.get('year_level_is_closed').value
    );
  }

  isYearLevelQuotaClosedValue(slot: FormGroup, quota: any): boolean {
    const includeYearLevels =
      !!slot && !!slot.get('include_all_year_levels') && !!slot.get('include_all_year_levels').value;
    return includeYearLevels && !!quota && !!quota.year_level_is_closed;
  }

  indexQuotasByYearLevel(quotas: any[]): any {
    return (quotas || []).reduce((result, quota) => {
      result[+quota.year_level_id] = quota;
      return result;
    }, {});
  }

  indexQuotasBySharedYearLevel(quotas: any[]): any {
    return (quotas || []).reduce((result, quota) => {
      result[this.getYearLevelKey(quota)] = quota;
      return result;
    }, {});
  }

  getYearLevelKey(yearLevel: any): string {
    return (yearLevel.description || yearLevel.year_level_name || yearLevel.name || yearLevel.year_level_id || '')
      .toString()
      .trim()
      .toLowerCase();
  }

  copyQuotaValuesFromRaw(slot: FormGroup, raw: any): void {
    const shared = this.indexQuotasBySharedYearLevel(raw.shared_year_levels || []);
    this.getSharedYearLevels(slot).controls.forEach((quota: FormGroup) => {
      const previous = shared[this.getYearLevelKey(quota.value)];
      if (previous) {
        quota.patchValue(previous);
        this.replaceYearLevelFinalPayments(quota, previous.final_payments || []);
      }
    });

    const schoolQuotaValues = {};
    (raw.school_quotas || []).forEach((schoolQuota) => {
      schoolQuotaValues[schoolQuota.school_key] = this.indexQuotasByYearLevel(schoolQuota.year_levels || []);
    });

    this.getSchoolQuotas(slot).controls.forEach((schoolQuota: FormGroup) => {
      const previousSchoolQuota = schoolQuotaValues[schoolQuota.get('school_key').value];
      if (!previousSchoolQuota) {
        return;
      }

      this.getSchoolQuotaYearLevels(schoolQuota).controls.forEach((quota: FormGroup) => {
        const previous = previousSchoolQuota[+quota.get('year_level_id').value];
        if (previous) {
          quota.patchValue(previous);
          this.replaceYearLevelFinalPayments(quota, previous.final_payments || []);
        }
      });
    });
    this.calculateYearLevelPaymentTotals(slot);
  }

  copyQuotaToSameUnit(sourceQuota: FormGroup): void {
    const sourceSchoolLevelId = +sourceQuota.get('school_level_id').value;
    const sourceValues = this.indexQuotasByYearLevel(this.getSchoolQuotaYearLevels(sourceQuota).value);

    this.getSchoolQuotas(this.activeSlot).controls.forEach((targetQuota: FormGroup) => {
      if (targetQuota === sourceQuota || +targetQuota.get('school_level_id').value !== sourceSchoolLevelId) {
        return;
      }

      this.getSchoolQuotaYearLevels(targetQuota).controls.forEach((quota: FormGroup) => {
        const sourceValue = sourceValues[+quota.get('year_level_id').value];
        if (sourceValue) {
          quota.patchValue({
            year_level_is_closed: sourceValue.year_level_is_closed,
            registration_max: sourceValue.registration_max,
            accepted_max: sourceValue.accepted_max,
          });
        }
      });
    });
    this.calculateYearLevelPaymentTotals(this.activeSlot);
    this.saveDraft();
  }

  copyFinalPaymentsToSameUnit(sourceQuota: FormGroup): void {
    const sourceSchoolLevelId = +sourceQuota.get('school_level_id').value;
    const sourceValues = this.indexQuotasByYearLevel(this.getSchoolQuotaYearLevels(sourceQuota).value);

    this.getSchoolQuotas(this.activeSlot).controls.forEach((targetQuota: FormGroup) => {
      if (targetQuota === sourceQuota || +targetQuota.get('school_level_id').value !== sourceSchoolLevelId) {
        return;
      }

      this.getSchoolQuotaYearLevels(targetQuota).controls.forEach((quota: FormGroup) => {
        const sourceValue = sourceValues[+quota.get('year_level_id').value];
        if (sourceValue) {
          this.replaceYearLevelFinalPayments(quota, sourceValue.final_payments || []);
        }
      });
    });
    this.calculateYearLevelPaymentTotals(this.activeSlot);
    this.saveDraft();
  }

  replaceYearLevelFinalPayments(yearLevelQuota: FormGroup, payments: any[]): void {
    const paymentArray = this.getYearLevelFinalPayments(yearLevelQuota);
    while (paymentArray.length) {
      paymentArray.removeAt(0);
    }
    (payments || []).forEach((payment, index) => {
      paymentArray.push(
        this.createFinalPayment({
          ...payment,
          priority: index + 1,
          year_level_id: yearLevelQuota.get('year_level_id').value,
        }),
      );
    });
  }

  getAvailableYearLevels(slot: FormGroup = this.activeSlot): any[] {
    const selectedKeys: string[] = slot.get('selected_school_keys').value || [];
    const levels = {};
    selectedKeys.forEach((key) => {
      (this.yearLevelsBySchoolKey[key] || []).forEach((yearLevel) => {
        levels[yearLevel.year_level_id] = yearLevel;
      });
    });

    return Object.keys(levels)
      .map((key) => levels[key])
      .sort((a, b) => +a.year_level_id - +b.year_level_id);
  }

  getFirstFilledDueDate(payments: FormArray): any {
    const payment = (payments.controls as FormGroup[]).find((item) => !!item.get('due_date').value);
    return payment ? payment.get('due_date').value : null;
  }

  getSlotDueDateKey(slot: FormGroup = this.activeSlot): string {
    return slot.get('client_batch_slot_id').value;
  }

  getYearLevelDueDateKey(
    yearLevelQuota: FormGroup,
    slot: FormGroup = this.activeSlot,
    schoolQuota: FormGroup = null,
  ): string {
    const schoolKey = schoolQuota ? schoolQuota.get('school_key').value : 'shared';
    return `${this.getSlotDueDateKey(slot)}:${schoolKey}:${yearLevelQuota.get('year_level_id').value}`;
  }

  getSchoolDueDateKey(schoolQuota: FormGroup, slot: FormGroup = this.activeSlot): string {
    return `${this.getSlotDueDateKey(slot)}:${schoolQuota.get('school_key').value}`;
  }

  rememberMasterFinalPaymentDueDate(slot: FormGroup, dueDate: any): void {
    const normalizedDueDate = this.cloneDateValue(dueDate);
    if (!normalizedDueDate) {
      return;
    }
    this.lastMasterFinalPaymentDueDates[this.getSlotDueDateKey(slot)] = normalizedDueDate;
  }

  rememberMasterFinalPaymentDueDateEdit(slot: FormGroup, paymentIndex: number, dueDate: any): void {
    const normalizedDueDate = this.cloneDateValue(dueDate);
    if (!normalizedDueDate) {
      return;
    }
    this.lastMasterFinalPaymentDueDateEdits[this.getSlotDueDateKey(slot)] = {
      paymentIndex,
      dueDate: normalizedDueDate,
    };
  }

  getLatestMasterFinalPaymentDueDate(slot: FormGroup): any {
    const latestEdit = this.lastMasterFinalPaymentDueDateEdits[this.getSlotDueDateKey(slot)];
    if (!latestEdit) {
      return null;
    }

    const payment =
      latestEdit.paymentIndex === null ? null : (this.getFinalPayments(slot).at(latestEdit.paymentIndex) as FormGroup);
    return (
      this.cloneDateValue(payment ? payment.get('due_date').value : latestEdit.dueDate) ||
      this.cloneDateValue(latestEdit.dueDate)
    );
  }

  getRememberedMasterFinalPaymentDueDate(slot: FormGroup): any {
    const dueDate = this.lastMasterFinalPaymentDueDates[this.getSlotDueDateKey(slot)];
    return dueDate ? this.cloneDateValue(dueDate) : null;
  }

  rememberYearLevelFinalPaymentDueDate(
    yearLevelQuota: FormGroup,
    dueDate: any,
    slot: FormGroup = this.activeSlot,
    schoolQuota: FormGroup = null,
  ): void {
    const normalizedDueDate = this.cloneDateValue(dueDate);
    if (!normalizedDueDate) {
      return;
    }
    this.lastYearLevelFinalPaymentDueDates[this.getYearLevelDueDateKey(yearLevelQuota, slot, schoolQuota)] =
      normalizedDueDate;
    if (schoolQuota) {
      this.rememberSchoolFinalPaymentDueDate(schoolQuota, normalizedDueDate, slot);
    }
  }

  rememberYearLevelFinalPaymentDueDateEdit(
    yearLevelQuota: FormGroup,
    paymentIndex: number,
    dueDate: any,
    slot: FormGroup = this.activeSlot,
    schoolQuota: FormGroup = null,
  ): void {
    const normalizedDueDate = this.cloneDateValue(dueDate);
    if (!normalizedDueDate) {
      return;
    }
    const yearLevelKey = this.getYearLevelDueDateKey(yearLevelQuota, slot, schoolQuota);
    this.lastYearLevelFinalPaymentDueDateEdits[yearLevelKey] = { paymentIndex, dueDate: normalizedDueDate };
    if (schoolQuota) {
      this.rememberSchoolFinalPaymentDueDateEdit(schoolQuota, yearLevelKey, paymentIndex, normalizedDueDate, slot);
    }
  }

  getLatestYearLevelFinalPaymentDueDate(
    yearLevelQuota: FormGroup,
    slot: FormGroup = this.activeSlot,
    schoolQuota: FormGroup = null,
  ): any {
    const latestEdit =
      this.lastYearLevelFinalPaymentDueDateEdits[this.getYearLevelDueDateKey(yearLevelQuota, slot, schoolQuota)];
    if (!latestEdit) {
      return null;
    }

    const payment =
      latestEdit.paymentIndex === null
        ? null
        : (this.getYearLevelFinalPayments(yearLevelQuota).at(latestEdit.paymentIndex) as FormGroup);
    return (
      this.cloneDateValue(payment ? payment.get('due_date').value : latestEdit.dueDate) ||
      this.cloneDateValue(latestEdit.dueDate)
    );
  }

  getRememberedYearLevelFinalPaymentDueDate(
    yearLevelQuota: FormGroup,
    slot: FormGroup = this.activeSlot,
    schoolQuota: FormGroup = null,
  ): any {
    const dueDate =
      this.lastYearLevelFinalPaymentDueDates[this.getYearLevelDueDateKey(yearLevelQuota, slot, schoolQuota)];
    return dueDate ? this.cloneDateValue(dueDate) : null;
  }

  rememberSchoolFinalPaymentDueDate(schoolQuota: FormGroup, dueDate: any, slot: FormGroup = this.activeSlot): void {
    const normalizedDueDate = this.cloneDateValue(dueDate);
    if (!normalizedDueDate) {
      return;
    }
    this.lastSchoolFinalPaymentDueDates[this.getSchoolDueDateKey(schoolQuota, slot)] = normalizedDueDate;
  }

  rememberSchoolFinalPaymentDueDateEdit(
    schoolQuota: FormGroup,
    yearLevelKey: string,
    paymentIndex: number,
    dueDate: any,
    slot: FormGroup = this.activeSlot,
  ): void {
    const normalizedDueDate = this.cloneDateValue(dueDate);
    if (!normalizedDueDate) {
      return;
    }
    this.lastSchoolFinalPaymentDueDateEdits[this.getSchoolDueDateKey(schoolQuota, slot)] = {
      yearLevelKey,
      paymentIndex,
      dueDate: normalizedDueDate,
    };
  }

  getLatestSchoolFinalPaymentDueDate(schoolQuota: FormGroup, slot: FormGroup = this.activeSlot): any {
    const latestEdit = this.lastSchoolFinalPaymentDueDateEdits[this.getSchoolDueDateKey(schoolQuota, slot)];
    return latestEdit ? this.cloneDateValue(latestEdit.dueDate) : null;
  }

  getRememberedSchoolFinalPaymentDueDate(schoolQuota: FormGroup, slot: FormGroup = this.activeSlot): any {
    const dueDate = this.lastSchoolFinalPaymentDueDates[this.getSchoolDueDateKey(schoolQuota, slot)];
    return dueDate ? this.cloneDateValue(dueDate) : null;
  }

  cloneDateValue(value: any): any {
    if (!value) {
      return null;
    }

    if (value instanceof Date) {
      return isNaN(value.getTime()) ? null : new Date(value.getTime());
    }

    const parsedDate = new Date(value);
    return isNaN(parsedDate.getTime()) ? null : parsedDate;
  }

  getDueDateValue(controlValue: any, event: Event = null): any {
    const inputValue = event && event.target ? (event.target as HTMLInputElement).value : null;
    return inputValue || controlValue;
  }

  getSelectedSchoolCount(slot: FormGroup = this.activeSlot): number {
    return (slot.get('selected_school_keys').value || []).length;
  }

  getSelectedSchools(slot: FormGroup = this.activeSlot): SchoolLocationRow[] {
    return ((slot.get('selected_school_keys').value || []) as string[])
      .map((key) => this.schoolMap[key])
      .filter((school) => !!school);
  }

  getSelectedSchoolLocationIds(slot: FormGroup = this.activeSlot): string {
    return [...new Set(this.getSelectedSchools(slot).map((school) => +school.school_location_id))]
      .sort((a, b) => a - b)
      .join(',');
  }

  getSchoolYearLevelText(school: SchoolLocationRow): string {
    const levels = this.yearLevelsBySchoolKey[school.key] || [];
    if (!levels.length) {
      return this.loading.yearLevels[school.key]
        ? this.translate.instant('other.menu_admission.batch.bulk_add.loading')
        : '-';
    }

    return levels.map((level) => level.description || level.year_level_name || level.name).join(', ');
  }

  canGoNext(): boolean {
    return this.validateCurrentStep(false);
  }

  onStepperHeaderClick(event: MouseEvent): void {
    const target = event.target as HTMLElement;
    const stepElement = target.closest('.step') as HTMLElement;
    const headerElement = target.closest('.header') as HTMLElement;

    if (!stepElement || !headerElement) {
      return;
    }

    const stepElements = Array.from(headerElement.querySelectorAll('.step')) as HTMLElement[];
    const targetStepIndex = stepElements.indexOf(stepElement);

    if (targetStepIndex < 0) {
      return;
    }

    event.preventDefault();
    event.stopPropagation();
    this.goToStep(targetStepIndex);
  }

  goToStep(step: number): void {
    if (step <= this.activeStep) {
      this.activateStep(step, true);
      return;
    }

    for (let index = this.activeStep; index < step; index++) {
      this.activeStep = index;
      if (!this.validateCurrentStep(true)) {
        return;
      }
    }

    if (step === 3) {
      this.rebuildQuotaForms(this.activeSlot);
    }

    if (step === 4) {
      this.refreshPreview();
    }

    this.activateStep(step, true);
  }

  nextStep(): void {
    if (!this.validateCurrentStep(true)) {
      return;
    }

    if (this.activeStep === 3) {
      this.refreshPreview();
    }

    this.activateStep(Math.min(this.activeStep + 1, 4), true);
  }

  previousStep(): void {
    this.activateStep(Math.max(this.activeStep - 1, 0), true);
  }

  activateStep(step: number, resetSlot: boolean = false): void {
    this.activeStep = Math.max(0, Math.min(step, 4));

    if (resetSlot && this.batchSlots.length) {
      this.setActiveSlot(0);
    }

    if (this.activeStep === 2) {
      this.ensurePaymentRows(this.activeSlot);
    }
    if (this.activeStep === 3) {
      this.rebuildQuotaForms(this.activeSlot);
    }
    if (this.activeStep === 4) {
      this.refreshPreview();
    }

    this.saveDraft();
  }

  validateCurrentStep(showWarning: boolean): boolean {
    const issue = this.getCurrentValidationIssue();

    if (!issue.valid && showWarning) {
      if (issue.slotIndex >= 0) {
        this.setActiveSlot(issue.slotIndex);
      }
      this.markAllTouched();
      const message =
        issue.slotIndex >= 0
          ? this.translate.instant('other.menu_admission.batch.bulk_add.validation.complete_field_current_step', {
              batch: issue.slotIndex + 1,
              field: this.getValidationFieldLabel(issue.fieldKey),
            })
          : this.translate.instant('other.menu_admission.batch.bulk_add.validation.select_academic_year_first');
      this.showWarningToast(message);
      this.highlightInvalidField(issue.fieldKey);
      this.ref.detectChanges();
    }

    return issue.valid;
  }

  getCurrentValidationIssue(): ValidationIssue {
    if (this.activeStep === 0) {
      if (this.bulkForm.get('academic_year').invalid) {
        return { valid: false, slotIndex: -1, fieldKey: 'academic_year' };
      }

      for (let index = 0; index < this.batchSlots.length; index++) {
        const slot = this.batchSlots.at(index) as FormGroup;
        if (slot.get('batch_name').invalid) {
          return { valid: false, slotIndex: index, fieldKey: 'batch_name' };
        }
        if (slot.get('start_datetime').invalid) {
          return { valid: false, slotIndex: index, fieldKey: 'start_datetime' };
        }
        if (slot.get('end_datetime').invalid) {
          return { valid: false, slotIndex: index, fieldKey: 'end_datetime' };
        }
        if (slot.get('start_time').invalid) {
          return { valid: false, slotIndex: index, fieldKey: 'start_time' };
        }
        if (slot.get('end_time').invalid) {
          return { valid: false, slotIndex: index, fieldKey: 'end_time' };
        }
        if (!this.isSlotDateValid(slot)) {
          return { valid: false, slotIndex: index, fieldKey: 'date_range' };
        }
      }
    }

    if (this.activeStep === 1) {
      for (let index = 0; index < this.batchSlots.length; index++) {
        const slot = this.batchSlots.at(index) as FormGroup;
        const templateIssue = this.getTemplateValidationField(slot);
        if (templateIssue) {
          return { valid: false, slotIndex: index, fieldKey: templateIssue };
        }
      }
    }

    if (this.activeStep === 2) {
      for (let index = 0; index < this.batchSlots.length; index++) {
        const slot = this.batchSlots.at(index) as FormGroup;
        const paymentIssue = this.getPaymentValidationField(slot);
        if (paymentIssue) {
          return { valid: false, slotIndex: index, fieldKey: paymentIssue };
        }
      }
    }

    if (this.activeStep === 3) {
      for (let index = 0; index < this.batchSlots.length; index++) {
        const slot = this.batchSlots.at(index) as FormGroup;
        const schoolIssue = this.getSchoolValidationField(slot);
        if (schoolIssue) {
          return { valid: false, slotIndex: index, fieldKey: schoolIssue };
        }
      }
    }

    return { valid: true };
  }

  getTemplateValidationField(slot: FormGroup): string {
    this.ensureDefaultCustomForm(slot);
    const checkedSteps = this.filterSupportedSteps(this.getRegistrationSteps(slot).value).filter(
      (step) => step.checked,
    );
    const orders = checkedSteps.map((step) => +step.step_order).filter((order) => !!order);
    const uniqueOrders = new Set(orders);
    const testSchedule = checkedSteps.find((step) => step.step_name === 'Test Schedule');
    const testResult = checkedSteps.find((step) => step.step_name === 'Test Result');

    if (orders.length !== checkedSteps.length || uniqueOrders.size !== orders.length) {
      return 'step_order';
    }
    if (testSchedule && testResult && +testSchedule.step_order >= +testResult.step_order) {
      return 'step_order';
    }
    if (slot.get('custom_form_id').invalid) {
      return 'custom_form_id';
    }
    if (slot.get('form_code').invalid) {
      return 'form_code';
    }
    if (slot.get('participant_category').invalid) {
      return 'participant_category';
    }
    if (!slot.get('is_online').value && !slot.get('is_offline').value) {
      return 'registration_channel';
    }
    if (slot.get('batch_notes').invalid) {
      return 'batch_notes';
    }
    if (!this.isMasterQuotaValid(slot)) {
      return slot.get('accepted_quota').value && this.isEmptyValue(slot.get('accepted_max').value)
        ? 'accepted_max'
        : 'registration_max';
    }
    return '';
  }

  getPaymentValidationField(slot: FormGroup): string {
    if (this.isStepChecked(slot, 'Registration Payment')) {
      if (slot.get('registration_payment_amount').invalid) {
        return 'registration_payment_amount';
      }
      if (slot.get('registration_payment_date').invalid) {
        return 'registration_payment_date';
      }
    }

    if (this.isStepChecked(slot, 'Final Payment')) {
      const invalidPayment = this.getFinalPayments(slot).controls.find((payment: FormGroup) => {
        return payment.get('fee').invalid || payment.get('name').invalid || payment.get('due_date').invalid;
      }) as FormGroup;

      if (invalidPayment) {
        if (invalidPayment.get('fee').invalid) {
          return 'final_payment_fee';
        }
        if (invalidPayment.get('name').invalid) {
          return 'final_payment_name';
        }
        return 'final_payment_due_date';
      }
    }

    return '';
  }

  getSchoolValidationField(slot: FormGroup): string {
    if (!this.getSelectedSchoolCount(slot)) {
      return 'selected_school_keys';
    }
    if (slot.get('custom_form_id').invalid) {
      return 'custom_form_id';
    }
    if (slot.get('include_all_year_levels').value) {
      const quotaControls =
        slot.get('quota_mode').value === this.quotaModes.shared
          ? (this.getSharedYearLevels(slot).controls as FormGroup[])
          : this.getSchoolQuotas(slot).controls.reduce((result, schoolQuota: FormGroup) => {
              return [...result, ...(this.getSchoolQuotaYearLevels(schoolQuota).controls as FormGroup[])];
            }, []);
      const invalidQuota = quotaControls.find((quota: FormGroup) => {
        if (quota.get('year_level_is_closed').value) {
          return false;
        }
        const registrationMax = quota.get('registration_max').value;
        const acceptedMax = quota.get('accepted_max').value;
        return (
          this.isEmptyValue(registrationMax) ||
          +registrationMax < 0 ||
          (slot.get('accepted_quota').value &&
            (this.isEmptyValue(acceptedMax) || +acceptedMax < 0 || +acceptedMax > +registrationMax))
        );
      });

      if (invalidQuota) {
        return slot.get('accepted_quota').value && this.isEmptyValue(invalidQuota.get('accepted_max').value)
          ? 'year_level_accepted_max'
          : 'year_level_registration_max';
      }
    }

    if (this.isFinalPaymentYearLevelActive(slot)) {
      const paymentQuotaControls =
        slot.get('quota_mode').value === this.quotaModes.shared
          ? (this.getSharedYearLevels(slot).controls as FormGroup[])
          : this.getSchoolQuotas(slot).controls.reduce((result, schoolQuota: FormGroup) => {
              return [...result, ...(this.getSchoolQuotaYearLevels(schoolQuota).controls as FormGroup[])];
            }, []);
      const invalidPaymentQuota = paymentQuotaControls.find(
        (quota: FormGroup) => !this.isYearLevelPaymentValid(quota, slot),
      );
      if (invalidPaymentQuota) {
        return 'year_level_final_payment';
      }
    }

    return '';
  }

  getValidationFieldLabel(fieldKey: string): string {
    return this.translate.instant(`other.menu_admission.batch.bulk_add.validation.fields.${fieldKey || 'unknown'}`);
  }

  isInvalidField(fieldKey: string): boolean {
    return this.invalidFieldKey === fieldKey;
  }

  highlightInvalidField(fieldKey: string): void {
    if (this.invalidFieldTimer) {
      clearTimeout(this.invalidFieldTimer);
    }
    this.invalidFieldKey = '';
    this.ref.detectChanges();
    setTimeout(() => {
      this.invalidFieldKey = fieldKey || '';
      this.ref.detectChanges();
      this.invalidFieldTimer = setTimeout(() => {
        this.invalidFieldKey = '';
        this.ref.detectChanges();
      }, 3600);
    });
  }

  showWarningToast(message: string): void {
    const now = Date.now();
    const isDuplicate =
      this.lastWarningToast.message === message && now - this.lastWarningToast.timestamp < this.duplicateToastWindowMs;

    if (isDuplicate) {
      return;
    }

    this.lastWarningToast = {
      message,
      timestamp: now,
    };
    this.toastr.warning(message, code.warning.warning);
  }

  isSlotDateValid(slot: FormGroup): boolean {
    const hasAllValues =
      slot.get('start_datetime').value &&
      slot.get('start_time').value &&
      slot.get('end_datetime').value &&
      slot.get('end_time').value;
    const start = this.mergeDateAndTime(slot.get('start_datetime').value, slot.get('start_time').value);
    const end = this.mergeDateAndTime(slot.get('end_datetime').value, slot.get('end_time').value);
    if (hasAllValues && (!start || !end)) {
      return false;
    }
    return !start || !end || end.getTime() >= start.getTime();
  }

  isTemplateValid(slot: FormGroup): boolean {
    this.ensureDefaultCustomForm(slot);
    const checkedSteps = this.filterSupportedSteps(this.getRegistrationSteps(slot).value).filter(
      (step) => step.checked,
    );
    const hasOnlineOrOffline = slot.get('is_online').value || slot.get('is_offline').value;
    const orders = checkedSteps.map((step) => +step.step_order).filter((order) => !!order);
    const uniqueOrders = new Set(orders);
    const testSchedule = checkedSteps.find((step) => step.step_name === 'Test Schedule');
    const testResult = checkedSteps.find((step) => step.step_name === 'Test Result');
    const validTestOrder = !testSchedule || !testResult || +testSchedule.step_order < +testResult.step_order;

    return (
      checkedSteps.length > 0 &&
      orders.length === checkedSteps.length &&
      uniqueOrders.size === orders.length &&
      validTestOrder &&
      hasOnlineOrOffline &&
      slot.get('custom_form_id').valid &&
      slot.get('participant_category').valid &&
      slot.get('batch_notes').valid &&
      slot.get('form_code').valid &&
      this.isMasterQuotaValid(slot)
    );
  }

  isMasterQuotaValid(slot: FormGroup): boolean {
    const registrationMax = slot.get('registration_max').value;
    const acceptedMax = slot.get('accepted_max').value;
    const registrationValid = registrationMax !== null && registrationMax !== '' && +registrationMax >= 0;
    const acceptedValid =
      !slot.get('accepted_quota').value ||
      (acceptedMax !== null && acceptedMax !== '' && +acceptedMax >= 0 && +acceptedMax <= +registrationMax);

    return registrationValid && acceptedValid;
  }

  isPaymentValid(slot: FormGroup): boolean {
    const finalPaymentStep = this.getRegistrationSteps(slot).value.find((step) => step.step_name === 'Final Payment');
    const registrationPaymentValid =
      !this.isStepChecked(slot, 'Registration Payment') ||
      (slot.get('registration_payment_date').valid && slot.get('registration_payment_amount').valid);

    if (!registrationPaymentValid) {
      return false;
    }

    if (!finalPaymentStep || !finalPaymentStep.checked) {
      return registrationPaymentValid;
    }

    return (
      this.getFinalPayments(slot).length > 0 &&
      this.getFinalPayments(slot).controls.every((payment: FormGroup) => {
        return payment.get('fee').valid && payment.get('name').valid && payment.get('due_date').valid;
      })
    );
  }

  isSchoolAndQuotaValid(slot: FormGroup): boolean {
    if (!this.getSelectedSchoolCount(slot)) {
      return false;
    }

    let quotaValid = true;

    if (slot.get('include_all_year_levels').value) {
      const quotas =
        slot.get('quota_mode').value === this.quotaModes.shared
          ? this.getSharedYearLevels(slot).controls
          : this.getSchoolQuotas(slot).controls.reduce((result, schoolQuota: FormGroup) => {
              return [...result, ...this.getSchoolQuotaYearLevels(schoolQuota).controls];
            }, []);

      quotaValid = quotas.every((quota: FormGroup) => {
        if (quota.get('year_level_is_closed').value) {
          return true;
        }

        const registrationMax = quota.get('registration_max').value;
        const acceptedMax = quota.get('accepted_max').value;
        const registrationValid = registrationMax !== null && registrationMax !== '' && +registrationMax >= 0;
        const acceptedValid =
          !slot.get('accepted_quota').value ||
          (acceptedMax !== null && acceptedMax !== '' && +acceptedMax >= 0 && +acceptedMax <= +registrationMax);

        return registrationValid && acceptedValid;
      });
    }

    if (!quotaValid) {
      return false;
    }

    if (!this.isFinalPaymentYearLevelActive(slot)) {
      return true;
    }

    const paymentQuotas =
      slot.get('quota_mode').value === this.quotaModes.shared
        ? this.getSharedYearLevels(slot).controls
        : this.getSchoolQuotas(slot).controls.reduce((result, schoolQuota: FormGroup) => {
            return [...result, ...this.getSchoolQuotaYearLevels(schoolQuota).controls];
          }, []);

    return paymentQuotas.every((quota: FormGroup) => this.isYearLevelPaymentValid(quota as FormGroup, slot));
  }

  isYearLevelPaymentValid(yearLevelQuota: FormGroup, slot: FormGroup = this.activeSlot): boolean {
    if (this.isYearLevelQuotaClosed(yearLevelQuota, slot)) {
      return true;
    }

    const payments = this.getYearLevelFinalPayments(yearLevelQuota);
    return (
      payments.length > 0 &&
      payments.controls.every((payment: FormGroup) => {
        return payment.get('fee').valid && payment.get('name').valid && payment.get('due_date').valid;
      })
    );
  }

  markAllTouched(): void {
    this.markGroupTouched(this.bulkForm);
  }

  markGroupTouched(group: FormGroup | FormArray): void {
    Object.keys(group.controls).forEach((key) => {
      const control = group.get(key);
      if (control instanceof FormControl) {
        control.markAsTouched();
      } else if (control instanceof FormGroup || control instanceof FormArray) {
        this.markGroupTouched(control);
      }
    });
  }

  mergeDateAndTime(dateValue: any, timeValue: any): Date {
    if (!dateValue || !timeValue) {
      return null;
    }

    const date = new Date(dateValue);
    const time = this.normalizeTimeValue(timeValue);

    if (isNaN(date.getTime()) || !time) {
      return null;
    }

    date.setHours(time.hours);
    date.setMinutes(time.minutes);
    date.setSeconds(0);
    date.setMilliseconds(0);
    return date;
  }

  normalizeTimeValue(timeValue: any): { hours: number; minutes: number } {
    if (timeValue instanceof Date && !isNaN(timeValue.getTime())) {
      return {
        hours: timeValue.getHours(),
        minutes: timeValue.getMinutes(),
      };
    }

    if (timeValue && typeof timeValue === 'object') {
      const hours = timeValue.hours !== undefined ? +timeValue.hours : +timeValue.hour;
      const minutes = timeValue.minutes !== undefined ? +timeValue.minutes : +timeValue.minute;
      if (!isNaN(hours) && !isNaN(minutes) && hours >= 0 && hours <= 23 && minutes >= 0 && minutes <= 59) {
        return { hours, minutes };
      }
    }

    if (typeof timeValue === 'string') {
      const timeMatch = timeValue.match(/^(\d{1,2})[:.](\d{2})/);
      if (timeMatch) {
        const hours = +timeMatch[1];
        const minutes = +timeMatch[2];
        if (hours < 0 || hours > 23 || minutes < 0 || minutes > 59) {
          return null;
        }

        return { hours, minutes };
      }

      const parsedString = new Date(timeValue);
      if (!isNaN(parsedString.getTime())) {
        return {
          hours: parsedString.getHours(),
          minutes: parsedString.getMinutes(),
        };
      }

      return null;
    }

    const parsed = new Date(timeValue);
    if (isNaN(parsed.getTime())) {
      return null;
    }

    return {
      hours: parsed.getHours(),
      minutes: parsed.getMinutes(),
    };
  }

  coerceTimepickerValue(timeValue: any): Date {
    if (!timeValue) {
      return null;
    }

    if (timeValue instanceof Date && !isNaN(timeValue.getTime())) {
      return timeValue;
    }

    const normalized = this.normalizeTimeValue(timeValue);
    if (!normalized) {
      return null;
    }

    const date = new Date();
    date.setHours(normalized.hours);
    date.setMinutes(normalized.minutes);
    date.setSeconds(0);
    date.setMilliseconds(0);
    return date;
  }

  formatTimeForDraft(timeValue: any): string {
    const normalized = this.normalizeTimeValue(timeValue);
    if (!normalized) {
      return null;
    }

    const hours = normalized.hours < 10 ? `0${normalized.hours}` : `${normalized.hours}`;
    const minutes = normalized.minutes < 10 ? `0${normalized.minutes}` : `${normalized.minutes}`;
    return `${hours}:${minutes}`;
  }

  normalizeSlotTimepickerValues(slot: FormGroup): void {
    slot.get('start_time').setValue(this.coerceTimepickerValue(slot.get('start_time').value), { emitEvent: false });
    slot.get('end_time').setValue(this.coerceTimepickerValue(slot.get('end_time').value), { emitEvent: false });
  }

  buildPayload(): any {
    const batches = [];
    this.batchSlots.controls.forEach((slot: FormGroup, slotIndex: number) => {
      this.getSelectedSchools(slot).forEach((school) => {
        const startDate = this.mergeDateAndTime(slot.get('start_datetime').value, slot.get('start_time').value);
        const endDate = this.mergeDateAndTime(slot.get('end_datetime').value, slot.get('end_time').value);
        const yearLevels = this.getPayloadYearLevels(slot, school);
        const finalPayments = this.getPayloadFinalPayments(slot, school);

        batches.push({
          client_batch_slot_id: slot.get('client_batch_slot_id').value,
          academic_year: this.bulkForm.get('academic_year').value,
          batch_name: slot.get('batch_name').value,
          school_id: school.school_id,
          school_name: school.school_name,
          school_level_id: school.school_level_id,
          school_level_name: school.school_level_name,
          school_location_id: school.school_location_id,
          school_short_name: school.school_short_name,
          start_datetime: startDate,
          end_datetime: endDate,
          custom_form_id: slot.get('custom_form_id').value,
          registration_steps: this.filterSupportedSteps(this.getRegistrationSteps(slot).value).map((step) => {
            const { agreement_ids, ...payloadStep } = step;
            return payloadStep;
          }),
          registration_payment_date: slot.get('registration_payment_date').value,
          registration_payment_amount: slot.get('registration_payment_amount').value,
          test_result_detail: slot.get('test_result_detail').value,
          is_online: slot.get('is_online').value,
          is_offline: slot.get('is_offline').value,
          participant_category: slot.get('participant_category').value,
          batch_notes: slot.get('batch_notes').value,
          form_code: this.getRawFormCode(slot),
          payment_first: slot.get('payment_first').value,
          final_payments: finalPayments,
          accumulation: slot.get('accumulation').value,
          registration_max: slot.get('include_all_year_levels').value ? null : +slot.get('registration_max').value,
          accepted_max:
            slot.get('include_all_year_levels').value || !slot.get('accepted_quota').value
              ? null
              : +slot.get('accepted_max').value,
          accepted_quota: slot.get('accepted_quota').value,
          agreement_document: slot.get('agreement_document').value,
          total_fee: this.isStepChecked(slot, 'Final Payment') ? slot.get('total_fee').value : 0,
          include_all_year_levels: slot.get('include_all_year_levels').value,
          final_payment_year_level: this.isFinalPaymentYearLevelActive(slot),
          total_fee_per_year_level: this.getPayloadTotalFeePerYearLevel(slot, school),
          year_levels: yearLevels,
          agreements: this.getPayloadAgreements(slot),
        });
      });
    });

    const academicYear = this.bulkForm.get('academic_year').value;
    const source = 'bulk_add_registration_batch';
    const apiCalls = this.buildPayloadApiCalls(batches, academicYear, source);

    return {
      academic_year: academicYear,
      source,
      max_batches_per_api_call: this.maxBatchesPerApiCall,
      total_generated_batches: batches.length,
      total_api_calls: apiCalls.length,
      api_calls: apiCalls,
    };
  }

  buildPayloadApiCalls(batches: any[], academicYear: any, source: string): any[] {
    const calls = [];
    let currentCallBatches = [];

    const pushCurrentCall = () => {
      if (!currentCallBatches.length) {
        return;
      }

      calls.push(this.buildPayloadApiCall(calls.length + 1, currentCallBatches, academicYear, source));
      currentCallBatches = [];
    };

    this.groupPayloadBatchesBySlot(batches).forEach((slotBatches) => {
      if (slotBatches.length > this.maxBatchesPerApiCall) {
        pushCurrentCall();

        for (let index = 0; index < slotBatches.length; index += this.maxBatchesPerApiCall) {
          calls.push(
            this.buildPayloadApiCall(
              calls.length + 1,
              slotBatches.slice(index, index + this.maxBatchesPerApiCall),
              academicYear,
              source,
            ),
          );
        }
        return;
      }

      if (currentCallBatches.length + slotBatches.length > this.maxBatchesPerApiCall) {
        pushCurrentCall();
      }

      currentCallBatches = [...currentCallBatches, ...slotBatches];
    });

    pushCurrentCall();
    return calls;
  }

  buildPayloadApiCall(callIndex: number, batches: any[], academicYear: any, source: string): any {
    return {
      call_index: callIndex,
      total_batches: batches.length,
      client_batch_slot_ids: Array.from(
        new Set(batches.map((batch) => batch.client_batch_slot_id).filter((slotId) => !!slotId)),
      ),
      payload: {
        academic_year: academicYear,
        source,
        batches,
      },
    };
  }

  groupPayloadBatchesBySlot(batches: any[]): any[][] {
    const groups = [];
    let currentSlotId = null;
    let currentGroup = [];

    batches.forEach((batch) => {
      const slotId = batch.client_batch_slot_id;
      if (currentGroup.length && slotId !== currentSlotId) {
        groups.push(currentGroup);
        currentGroup = [];
      }

      currentSlotId = slotId;
      currentGroup.push(batch);
    });

    if (currentGroup.length) {
      groups.push(currentGroup);
    }

    return groups;
  }

  getPayloadYearLevels(slot: FormGroup, school: SchoolLocationRow): any[] {
    if (!slot.get('include_all_year_levels').value) {
      return [];
    }

    if (slot.get('quota_mode').value === this.quotaModes.shared) {
      const shared = this.indexQuotasBySharedYearLevel(this.getSharedYearLevels(slot).value);
      return (this.yearLevelsBySchoolKey[school.key] || []).map((yearLevel) => {
        const quota = shared[this.getYearLevelKey(yearLevel)] || {};
        return this.normalizeQuota(slot, yearLevel, quota);
      });
    }

    const schoolQuota = this.getSchoolQuotas(slot).controls.find(
      (quota: FormGroup) => quota.get('school_key').value === school.key,
    ) as FormGroup;

    return schoolQuota
      ? this.getSchoolQuotaYearLevels(schoolQuota).value.map((quota) => this.normalizeQuota(slot, quota, quota))
      : [];
  }

  normalizeQuota(slot: FormGroup, yearLevel: any, quota: any): any {
    const isClosed = this.isYearLevelQuotaClosedValue(slot, quota);
    return {
      year_level_id: +yearLevel.year_level_id,
      year_level_name: yearLevel.description || yearLevel.year_level_name || yearLevel.name,
      year_level_is_closed: isClosed,
      registration_max: isClosed ? 0 : +quota.registration_max,
      accepted_max: isClosed
        ? 0
        : quota.accepted_max === null || quota.accepted_max === ''
        ? null
        : +quota.accepted_max,
      final_payments:
        this.isFinalPaymentYearLevelActive(slot) && !isClosed
          ? this.normalizeYearLevelFinalPayments(yearLevel, quota.final_payments || [])
          : [],
    };
  }

  getPayloadFinalPayments(slot: FormGroup, school: SchoolLocationRow): any[] {
    if (!this.isStepChecked(slot, 'Final Payment')) {
      return [];
    }

    if (!this.isFinalPaymentYearLevelActive(slot)) {
      return this.getFinalPayments(slot).value.map((payment, index) => ({
        ...payment,
        priority: index + 1,
      }));
    }

    return this.getPayloadYearLevelPaymentRows(slot, school).reduce((result, item) => {
      return [...result, ...this.normalizeYearLevelFinalPayments(item.yearLevel, item.quota.final_payments || [])];
    }, []);
  }

  getPayloadTotalFeePerYearLevel(slot: FormGroup, school: SchoolLocationRow): any {
    if (!this.isFinalPaymentYearLevelActive(slot)) {
      return {};
    }

    return this.getPayloadYearLevelPaymentRows(slot, school).reduce((result, item) => {
      result[item.yearLevel.year_level_id] = this.normalizeYearLevelFinalPayments(
        item.yearLevel,
        item.quota.final_payments || [],
      )
        .map((payment) => +payment.fee || 0)
        .reduce((sum, fee) => sum + fee, 0);
      return result;
    }, {});
  }

  getPayloadYearLevelPaymentRows(slot: FormGroup, school: SchoolLocationRow): any[] {
    const includeYearLevels = !!slot.get('include_all_year_levels').value;

    if (slot.get('quota_mode').value === this.quotaModes.shared) {
      const shared = this.indexQuotasBySharedYearLevel(this.getSharedYearLevels(slot).value);
      return (this.yearLevelsBySchoolKey[school.key] || [])
        .map((yearLevel) => ({
          yearLevel,
          quota: shared[this.getYearLevelKey(yearLevel)] || {},
        }))
        .filter((item) => !includeYearLevels || !item.quota.year_level_is_closed);
    }

    const schoolQuota = this.getSchoolQuotas(slot).controls.find(
      (quota: FormGroup) => quota.get('school_key').value === school.key,
    ) as FormGroup;

    return schoolQuota
      ? this.getSchoolQuotaYearLevels(schoolQuota)
          .value.filter((quota) => !includeYearLevels || !quota.year_level_is_closed)
          .map((quota) => ({
            yearLevel: quota,
            quota,
          }))
      : [];
  }

  normalizeYearLevelFinalPayments(yearLevel: any, payments: any[]): any[] {
    return (payments || []).map((payment, index) => ({
      ...payment,
      priority: index + 1,
      year_level_id: +yearLevel.year_level_id,
      year_level_name: yearLevel.description || yearLevel.year_level_name || yearLevel.name,
    }));
  }

  getRawFormCode(slot: FormGroup): string {
    return (slot.get('form_code').value || '').toString().trim();
  }

  buildFormCode(slot: FormGroup, _school: SchoolLocationRow, _slotIndex: number): string {
    return this.getRawFormCode(slot);
  }

  sanitizeCode(value: string): string {
    return (value || '')
      .toString()
      .trim()
      .replace(/[^a-zA-Z0-9]+/g, '')
      .substring(0, 30);
  }

  refreshPreview(): void {
    this.previewBatches = this.batchSlots.controls.map((slot: FormGroup) => {
      const schools = this.getSelectedSchools(slot).map((school) => ({
        ...school,
        form_code: this.getRawFormCode(slot),
        registration_payment_active: this.isStepChecked(slot, 'Registration Payment'),
        registration_payment_amount: slot.get('registration_payment_amount').value,
        registration_payment_date: slot.get('registration_payment_date').value,
        batch_quota_total: this.getPreviewBatchQuotaTotal(slot, school),
        final_payment_active: this.isStepChecked(slot, 'Final Payment'),
        final_payment_amount: this.getPreviewFinalPaymentAmount(slot, school),
      }));

      return {
        client_batch_slot_id: slot.get('client_batch_slot_id').value,
        batch_name: slot.get('batch_name').value,
        start_datetime: this.mergeDateAndTime(slot.get('start_datetime').value, slot.get('start_time').value),
        end_datetime: this.mergeDateAndTime(slot.get('end_datetime').value, slot.get('end_time').value),
        schools,
      };
    });
  }

  getPreviewBatchQuotaTotal(slot: FormGroup, school: SchoolLocationRow): number {
    if (!slot.get('include_all_year_levels').value) {
      return +slot.get('registration_max').value || 0;
    }

    const yearLevelRows = this.getPayloadYearLevelPaymentRows(slot, school);

    if (!yearLevelRows.length) {
      return +slot.get('registration_max').value || 0;
    }

    return yearLevelRows
      .map((item) => {
        const quota = this.normalizeQuota(slot, item.yearLevel, item.quota || {});
        return +quota.registration_max || 0;
      })
      .reduce((sum, quota) => sum + quota, 0);
  }

  getPreviewFinalPaymentAmount(slot: FormGroup, school: SchoolLocationRow): number {
    if (!this.isStepChecked(slot, 'Final Payment')) {
      return 0;
    }

    if (!this.isFinalPaymentYearLevelActive(slot)) {
      return +slot.get('total_fee').value || 0;
    }

    return this.getPayloadYearLevelPaymentRows(slot, school)
      .map((item) =>
        this.normalizeYearLevelFinalPayments(item.yearLevel, item.quota.final_payments || [])
          .map((payment) => +payment.fee || 0)
          .reduce((sum, fee) => sum + fee, 0),
      )
      .reduce((sum, total) => sum + total, 0);
  }

  getTotalCreatedCount(): number {
    return this.previewBatches.map((batch) => batch.schools.length).reduce((sum, count) => sum + count, 0);
  }

  getTotalSchoolCount(): number {
    const keys = {};
    this.batchSlots.controls.forEach((slot: FormGroup) => {
      (slot.get('selected_school_keys').value || []).forEach((key) => {
        keys[key] = true;
      });
    });

    return Object.keys(keys).length;
  }

  submit(): void {
    for (let index = 0; index < 4; index++) {
      this.activeStep = index;
      if (!this.validateCurrentStep(true)) {
        return;
      }
    }

    this.activeStep = 4;
    this.refreshPreview();
    this.saveDraft();

    const payload = this.buildPayload();
    this.submitPayload(payload);
  }

  submitPayload(payload: any): void {
    const apiCalls = payload && Array.isArray(payload.api_calls) ? payload.api_calls : [];

    if (!apiCalls.length) {
      this.toastr.warning(
        this.translate.instant('other.menu_admission.batch.bulk_add.submit_no_payload'),
        code.warning.warning,
      );
      return;
    }

    if (this.subscription.save) {
      this.subscription.save.unsubscribe();
    }

    this.loading.save = true;
    this.submitProgress = {
      active: true,
      currentCall: 0,
      totalCalls: apiCalls.length,
      percent: 0,
      message: this.translate.instant('other.menu_admission.batch.bulk_add.submit_progress_title'),
      details: [],
      error: false,
    };
    this.openSubmitProgressModal();
    this.ref.detectChanges();
    this.submitPayloadChunk(payload, 0);
  }

  submitPayloadChunk(payload: any, index: number): void {
    const apiCalls = payload.api_calls || [];
    const totalCalls = apiCalls.length;
    const apiCall = apiCalls[index];

    if (!apiCall) {
      this.handleSubmitPayloadSuccess();
      return;
    }

    this.submitProgress.currentCall = index + 1;
    this.submitProgress.totalCalls = totalCalls;
    this.submitProgress.percent = index === totalCalls - 1 ? 99 : Math.floor((index / totalCalls) * 99);
    this.submitProgress.message = this.translate.instant('other.menu_admission.batch.bulk_add.submit_progress_detail', {
      current: index + 1,
      total: totalCalls,
    });
    this.submitProgress.error = false;
    this.ref.detectChanges();

    this.subscription.save = this.admissionService.batchBulkCreate(apiCall.payload).subscribe(
      (res) => {
        if (res.status) {
          if (index + 1 < totalCalls) {
            this.submitPayloadChunk(payload, index + 1);
            return;
          }

          this.handleSubmitPayloadSuccess();
          return;
        }

        this.handleSubmitPayloadError(
          res && res.message ? res.message : code.error.internal_server_error,
          index + 1,
          totalCalls,
          res,
        );
      },
      (err) => {
        this.handleSubmitPayloadError(code.error.internal_server_error, index + 1, totalCalls, err);
      },
    );
  }

  handleSubmitPayloadSuccess(): void {
    this.submitProgress.percent = 100;
    this.submitProgress.message = this.translate.instant(
      'other.menu_admission.batch.bulk_add.submit_progress_complete',
    );
    this.submitProgress.error = false;
    this.submitProgress.details = [];
    this.loading.save = false;
    this.clearDraft();
    this.admissionService.clearBatchCopySourcesCache();
    this.toastr.success(code.success.data_saved, code.success.success);
    this.ref.detectChanges();

    setTimeout(() => {
      if (this.submitProgressModalRef) {
        this.submitProgressModalRef.close();
      }
      this.router.navigate(['/pages/admission/batch']);
    }, 5000);
  }

  handleSubmitPayloadError(message: string, currentCall: number, totalCalls: number, errorResponse: any = null): void {
    const details = this.getSubmitErrorDetails(errorResponse);
    const toastMessage = details.length ? details[0] : message;

    this.loading.save = false;
    this.submitProgress.active = true;
    this.submitProgress.currentCall = currentCall;
    this.submitProgress.totalCalls = totalCalls;
    this.submitProgress.error = true;
    this.submitProgress.details = details.length ? details : [message];
    this.submitProgress.message = this.translate.instant('other.menu_admission.batch.bulk_add.submit_progress_failed', {
      current: currentCall,
      total: totalCalls,
    });
    this.toastr.danger(toastMessage, code.error.error);
    this.ref.detectChanges();
  }

  getSubmitErrorDetails(errorResponse: any): string[] {
    const body = errorResponse && errorResponse.error ? errorResponse.error : errorResponse;
    const responseData = body && body.data ? body.data : null;
    const errors = responseData && Array.isArray(responseData.errors) ? responseData.errors : [];

    if (errors.length) {
      return errors.map((item) => this.formatSubmitRecordError(item));
    }

    if (body && body.message) {
      return [body.message];
    }

    if (errorResponse && errorResponse.message) {
      return [errorResponse.message];
    }

    return [];
  }

  formatSubmitRecordError(item: any): string {
    const context = [
      item.client_batch_slot_id,
      item.batch_name,
      item.school_short_name || item.school_name,
      item.school_location_id ? `school_location_id: ${item.school_location_id}` : null,
      item.school_level_id ? `school_level_id: ${item.school_level_id}` : null,
      item.field,
    ].filter((value) => !!value);

    return context.length ? `${context.join(' | ')} - ${item.message}` : item.message;
  }

  openSubmitProgressModal(): void {
    if (!this.submitProgressModal || this.submitProgressModalRef) {
      return;
    }

    this.submitProgressModalRef = this.modalService.open(this.submitProgressModal, {
      backdrop: 'static',
      centered: true,
      keyboard: false,
      size: 'md',
    });

    this.submitProgressModalRef.result.then(
      () => {
        this.submitProgressModalRef = null;
      },
      () => {
        this.submitProgressModalRef = null;
      },
    );
  }

  closeSubmitProgressModal(): void {
    this.submitProgress.active = false;
    if (this.submitProgressModalRef) {
      this.submitProgressModalRef.close();
    }
    this.ref.detectChanges();
  }

  confirmCancel(): void {
    swal
      .fire({
        title: this.translate.instant('main.confirmation'),
        text: this.translate.instant('other.menu_admission.batch.bulk_add.confirm_cancel'),
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#f39c12',
        cancelButtonColor: '#8f9bb3',
        confirmButtonText: this.translate.instant('main.yes'),
        cancelButtonText: this.translate.instant('main.no'),
        reverseButtons: true,
      })
      .then((result) => {
        if (result.isConfirmed) {
          this.clearDraft();
          this.admissionService.clearBatchCopySourcesCache();
          this.navigateBack();
        }
      });
  }

  navigateBack(): void {
    this.router.navigate([`../`], { relativeTo: this.route });
  }
}
