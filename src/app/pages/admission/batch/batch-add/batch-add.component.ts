import { Component, OnInit, ChangeDetectionStrategy, TemplateRef, ChangeDetectorRef, ViewChild } from '@angular/core';
import { FormArray, FormControl, FormGroup, Validators, AbstractControl } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NbToastrService } from '@nebular/theme';
import { CkeditorService } from '../../../../@core/utils/ckeditor.service';
import { AdmissionService } from '../../../../@core/api/admission.service';
import { AcademicService } from '../../../../@core/api/academic.service';
import { code } from '../../../../@core/data/code';
import swal from 'sweetalert2';

import { PaymentCategoryService } from '../../../../@core/api/payment-category.service';
import { NgbModal, NgbModalRef, NgbModalOptions } from '@ng-bootstrap/ng-bootstrap';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'skr-batch-add',
  templateUrl: './batch-add.component.html',
  styleUrls: ['./batch-add.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BatchAddComponent implements OnInit {
  @ViewChild('paymentCategoryModal', { static: false }) paymentCategoryModal: TemplateRef<any>;
  @ViewChild('modalAddStepDocument') modalAddStepDocument: any;
  @ViewChild('modalEditAgreement') modalEditAgreement: any;

  categories = ['Internal', 'External'];
  steps = ['Registration', 'Registration Payment', 'Test Schedule', 'Test Result', 'Store', 'Final Payment'];

  loading = {
    save: false,
    category: false,
    addPaymentCategory: false,
    getPaymentSource: false,
    yearLevel: false,
    add: {
      agreement: {},
    },
    edit: {},
    submit: false,
  };

  subscription = {
    save: null,
    category: null,
    addPaymentCategory: null,
    getPaymentSource: null,
    yearLevel: null,
    agreement: null,
  };

  validation = {
    date: false,
  };

  isAgreementDocument = false;

  ngbModalOptions: NgbModalOptions = {
    backdrop: 'static',
    keyboard: false,
    size: 'xl',
  };

  batchForm: FormGroup;
  paymentCategoryForm: FormGroup;
  batchQuotaForm: FormGroup;
  editAgreementForm: FormGroup;
  error = null;
  allRegistrationStep = false;
  feeCategories = [];
  isAcceptedMaxWarning = false;
  modalRef: NgbModalRef;
  paymentSource = null;
  yearLevels = [];
  agreementData = null;
  activeModalAddDocumentStep = null;
  agreementSteps = [];
  agreementMasterId = null;
  isFinalPaymentYearLevel = false;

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
    this.initBatchForm();
    this.initBatchQuotaForm();
    this.getDataPaymentCategorySetting();
    this.getAgreements();
    this.initEditForm();
  }

  initBatchForm() {
    this.batchForm = new FormGroup({
      academic_year: new FormControl(null, Validators.required),
      school_level_id: new FormControl(null, Validators.required),
      school_location_id: new FormControl(null, Validators.required),

      batch_name: new FormControl(null, Validators.required),

      registration_max: new FormControl(null, Validators.required),
      accepted_max: new FormControl({ value: null, disabled: true }, Validators.required),
      year_level_is_closed: new FormControl(null),

      start_datetime: new FormControl(null, Validators.required),
      end_datetime: new FormControl(null, Validators.required),

      start_time: new FormControl(null, Validators.required),
      end_time: new FormControl(null, Validators.required),

      custom_form_id: new FormControl(null, Validators.required),

      registration_steps: new FormArray([]),

      registration_payment_date: new FormControl(null),
      registration_payment_amount: new FormControl(null),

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
      agreement_document: new FormControl(false),
      total_fee: new FormControl(0),
      include_all_year_levels: new FormControl(false),
      final_payment_year_level: new FormControl(false),
      total_fee_per_year_level: new FormControl({}),
    });
    this.initRegistrationStep();
  }

  initPaymentCategoryForm() {
    this.paymentCategoryForm = new FormGroup({
      category_name: new FormControl(null, Validators.required),
      description: new FormControl(null),
      // payment_source_id: new FormControl(null, Validators.required),
    });
  }

  initBatchQuotaForm() {
    this.batchQuotaForm = new FormGroup({
      year_levels: new FormArray([]),
    });
  }

  initEditForm() {
    this.editAgreementForm = new FormGroup({
      title: new FormControl(null),
      agreement_content: new FormControl(null),
    });
  }

  onChangeParticipantCategory(participantCategory: any) {
    if (participantCategory === 'Internal') {
      this.batchForm.get('include_all_year_levels').disable();
      this.batchForm.get('final_payment_year_level').disable();
    } else {
      this.batchForm.get('include_all_year_levels').enable();
      this.batchForm.get('final_payment_year_level').enable();
    }
  }

  onChangeYearLevelIsClosed(event: any, yearLevelIndex: number) {
    this.onGetYearLevels().at(yearLevelIndex).get('year_level_is_closed').setValue(event);
    this.ref.detectChanges();
    if (event) {
      let indexAccepted = 0;
      this.onGetYearLevels().value.forEach((yearLevel: any) => {
        if (yearLevel.year_level_is_closed) {
          this.onGetYearLevels().at(indexAccepted).get('registration_max').disable();
          // if (this.batchForm.get('accepted_max').value) {
          this.onGetYearLevels().at(indexAccepted).get('accepted_max').disable();
          // }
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
    this.ref.detectChanges();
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
    } else {
      this.batchForm.get('accepted_max').disable();

      let indexAccepted = 0;
      this.onGetYearLevels().value.forEach((yearLevel: any) => {
        this.onGetYearLevels().at(indexAccepted).get('accepted_max').disable();
        indexAccepted++;
      });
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

  onGetYearLevels(): FormArray {
    return this.batchQuotaForm.get('year_levels') as FormArray;
  }

  onPushYearLevel(): FormGroup {
    // semua input di sini required
    return new FormGroup({
      year_level_id: new FormControl(null),
      year_level_name: new FormControl(null),
      registration_max: new FormControl({ value: null, disabled: true }, Validators.required),
      year_level_is_closed: new FormControl(false),
      accepted_max: new FormControl({ value: null, disabled: true }, Validators.required),
    });
  }

  onAddNewYearLevel(): void {
    this.onGetYearLevels().push(this.onPushYearLevel());
  }

  onChangeTestResult(item): void {
    this.batchForm.get('test_result_detail').setValue(item);
  }

  getFinalPayments(): FormArray {
    return this.batchForm.controls['final_payments'] as FormArray;
  }

  addFinalPayment(): void {
    this.getFinalPayments().push(this.newFinalPayment());
  }

  removeFinalPayment(index: number): void {
    this.getFinalPayments().removeAt(index);
    this.calculateTotalFee();
  }

  newFinalPayment(): FormGroup {
    if (this.isFinalPaymentYearLevel) {
      return new FormGroup({
        priority: new FormControl(null),
        fee: new FormControl(null, Validators.required),
        name: new FormControl(null, Validators.required),
        due_date: new FormControl(null, Validators.required),
        year_level_id: new FormControl(null, Validators.required),
      });
    } else {
      return new FormGroup({
        priority: new FormControl(null),
        fee: new FormControl(null, Validators.required),
        name: new FormControl(null, Validators.required),
        due_date: new FormControl(null, Validators.required),
      });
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

  getYearLevelName(yearLevelId: string): string {
    const yearLevel = this.yearLevels.find((yl) => +yl.year_level_id === +yearLevelId);

    return yearLevel ? yearLevel.description : 'Unknown Year Level';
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

  onChangeAcademicYear(item): void {
    this.batchForm.controls['academic_year'].markAsTouched();
    this.batchForm.controls['academic_year'].setValue(item ? item.academic_year_val : null);
    // this.batchForm.controls['academic_year_id'].setValue(item ? item.academic_year_id : null);

    this.batchForm.controls['school_location_id'].setValue(null);
    this.batchForm.controls['school_level_id'].setValue(null);
  }

  onChangeCustomForm(item): void {
    this.batchForm.controls['custom_form_id'].markAsTouched();
    this.batchForm.controls['custom_form_id'].setValue(item ? item.custom_registration_form_id : null);
  }

  onChangeSchoolLevelAndLocation(item): void {
    this.batchForm.controls['school_location_id'].markAsTouched();
    this.batchForm.controls['school_location_id'].setValue(item ? item.school_location_id : null);

    this.batchForm.controls['school_level_id'].markAsTouched();
    this.batchForm.controls['school_level_id'].setValue(item ? item.school_level_id : null);

    if (!item) {
      this.batchForm.get('include_all_year_levels').disable();
      this.onChangeIncludeAllYearLevel(false);
    } else {
      this.batchForm.get('include_all_year_levels').enable();
    }

    while (this.onGetYearLevels().value.length !== 0) {
      this.onGetYearLevels().removeAt(0);
    }

    setTimeout(() => {
      this.getFilteredYearLevels();
    }, 100);
  }

  getFilteredYearLevels() {
    this.loading.yearLevel = true;

    if (this.subscription.yearLevel) {
      this.subscription.yearLevel.unsubscribe();
    }

    this.subscription.yearLevel = this.admissionService
      .getFilteredYearLevels({
        academic_year: null, // buat null aja biar ngga kefilter by academic_year
        period_id: null,
        is_all_period: false,
        is_multiple_period: false,
        period_ids: [],
        angkatan: null,
        school_level_id: +this.batchForm.controls['school_level_id'].value,
        school_location_id: +this.batchForm.controls['school_location_id'].value,
        group_by_pathway: true,
      })
      .subscribe(
        async (res) => {
          if (res.status) {
            this.yearLevels = res.data;

            this.generateAllYearLevelInput();
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.yearLevel = false;
          this.ref.detectChanges();
        },
        (err) => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.yearLevel = false;
          this.ref.detectChanges();
        },
      );
  }

  generateAllYearLevelInput() {
    let index = 0;
    this.yearLevels.forEach((yearLevel: any) => {
      this.onAddNewYearLevel();
      this.onGetYearLevels().at(index).get('year_level_id').setValue(yearLevel.year_level_id);
      this.onGetYearLevels().at(index).get('year_level_name').setValue(yearLevel.description);
      index++;
    });

    this.onChangeIncludeAllYearLevel(this.batchForm.get('include_all_year_levels').value);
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

  onGetRegistrationStep(): FormArray {
    return this.batchForm.controls['registration_steps'] as FormArray;
  }

  initRegistrationStep(): void {
    for (let i = 0; i < this.steps.length; i++) {
      this.onGetRegistrationStep().push(
        new FormGroup({
          checked: new FormControl(this.steps[i] === 'Registration'),
          step_name: new FormControl(this.steps[i]),
          step_order: new FormControl({ value: null, disabled: this.steps[i] !== 'Registration' }, Validators.required),
          step_notes: new FormControl({ value: null, disabled: this.steps[i] !== 'Registration' }),
        }),
      );
    }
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

  onChangeDate(tag: string, date): void {
    if (tag === 'start_datetime') {
      this.batchForm.controls['start_datetime'].setValue(new Date(date));
      this.validateDatetime();
      return;
    }

    this.batchForm.controls['end_datetime'].setValue(new Date(date));
    this.validateDatetime();
  }

  onChangeTime(tag: string, { time }): void {
    if (tag === 'start_time') {
      this.batchForm.controls['start_time'].setValue(new Date(time));
      this.validateDatetime();
      return;
    }

    this.batchForm.controls['end_time'].setValue(new Date(time));
    this.validateDatetime();
  }

  onChangeIncludeAgreementDocument(item): void {
    this.isAgreementDocument = item;

    this.ref.detectChanges();
  }

  validateDatetime(): void {
    const startDate = new Date(this.batchForm.controls['start_datetime'].value);
    const endDate = new Date(this.batchForm.controls['end_datetime'].value);

    const startTime = new Date(this.batchForm.controls['start_time'].value);
    const endTime = new Date(this.batchForm.controls['end_time'].value);

    if (this.batchForm.controls['start_datetime'].value && this.batchForm.controls['start_time'].value) {
      startDate.setHours(startTime.getHours());
      startDate.setMinutes(startTime.getMinutes());
    }

    if (this.batchForm.controls['end_datetime'].value && this.batchForm.controls['end_time'].value) {
      endDate.setHours(endTime.getHours());
      endDate.setMinutes(endTime.getMinutes());
    }

    if (this.batchForm.controls['start_datetime'].value && this.batchForm.controls['start_time'].value) {
      this.validation.date = !(startDate.getTime() > endDate.getTime() || endDate.getTime() < startDate.getTime());
    }
  }

  onCancel(): void {
    this.router.navigate([`../`], { relativeTo: this.route });
  }

  processData(): void {
    const startTime = new Date(this.batchForm.controls['start_time'].value);
    const endTime = new Date(this.batchForm.controls['end_time'].value);

    const startDate = new Date(this.batchForm.controls['start_datetime'].value);
    startDate.setHours(startTime.getHours());
    startDate.setMinutes(startTime.getMinutes());

    const endDate = new Date(this.batchForm.controls['end_datetime'].value);
    endDate.setHours(endTime.getHours());
    endDate.setMinutes(endTime.getMinutes());

    this.batchForm.controls['start_datetime'].setValue(startDate);
    this.batchForm.controls['end_datetime'].setValue(endDate);
  }

  validateSteps(): boolean {
    return (
      this.onGetRegistrationStep().value.filter((i) => i.checked === false).length ===
      this.onGetRegistrationStep().length
    );
  }

  onSubmit(): void {
    let allowSubmit = true;
    if (this.validateSteps()) {
      swal.fire({
        text: 'Steps must be selected!',
        icon: 'warning',
        confirmButtonColor: '#3085d6',
        confirmButtonText: 'Submit',
      });

      return;
    }
    if (this.subscription.save) {
      this.subscription.save.unsubscribe();
    }
    this.processData();
    this.loading.save = true;

    // Jika menggunakan kuota diterima
    if (this.batchForm.controls['accepted_quota'].value) {
      if (!this.batchForm.controls['include_all_year_levels'].value) {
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
            ((!this.onGetYearLevels().at(index).get('registration_max').disabled ||
              !this.onGetYearLevels().at(index).get('accepted_max').disabled) &&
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
      if (!this.batchForm.controls['include_all_year_levels'].value) {
        if (
          this.batchForm.controls['registration_max'].value < 0 ||
          this.batchForm.controls['registration_max'].value === null
        ) {
          allowSubmit = false;
        }
      } else {
        let index = 0;
        for (const yearLevelForm of this.onGetYearLevels().value) {
          if (
            (!this.onGetYearLevels().at(index).get('registration_max').disabled ||
              !this.onGetYearLevels().at(index).get('accepted_max').disabled) &&
            (this.onGetYearLevels().at(index).get('registration_max').value < 0 ||
              this.onGetYearLevels().at(index).get('registration_max').value === null)
          ) {
            allowSubmit = false;
            break;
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
      const dataSelectedAgreement = {
        agreements: this.agreementSteps,
      };

      this.subscription.save = this.admissionService
        .batchCreate({
          ...this.batchForm.value,
          ...this.batchQuotaForm.value,
          ...dataSelectedAgreement,
        })
        .subscribe(
          (res) => {
            if (res.status) {
              this.toastr.success(code.success.data_saved, code.success.success);
              this.onCancel();
            } else {
              this.toastr.danger(res.message, code.error.error);
              if (res.data && res.data.pop_up) {
                swal.fire({
                  icon: 'error',
                  title: 'Oops...',
                  text: res.message,
                  // footer: '<a href>Why do I have this issue?</a>'
                });
              }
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
          this.getDataPaymentCategorySetting();
          this.modalRef.close();
        } else {
          // this.toastr.danger(res.message, code.error.error);
          swal.fire({
            title: 'Warning!',
            text: res.message,
            icon: 'warning',
            confirmButtonColor: '#3085d6',
            confirmButtonText: 'OK',
            allowOutsideClick: false,
          });
        }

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

  getAgreements() {
    try {
      this.subscription.agreement = this.admissionService.agreementListByStatus({ status: 'PUBLISHED' }).subscribe(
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

  submitStepAgreement(step: string) {
    this.loading.add.agreement[step] = false;
    this.activeModalAddDocumentStep = null;
    this.modalService.dismissAll();
    this.ref.detectChanges();
  }

  getAgreementStepDocument(stepName: string) {
    return this.agreementSteps.some((step) => step.step_name === stepName);
  }

  getDetailedAgreementStepDocument(stepName: string, id: number) {
    return this.agreementSteps.find((step) => step.step_name === stepName && step.agreement_master_id === id);
  }

  deleteAgreementDocument(stepName: string, id: number) {
    this.agreementSteps
      .filter((step) => step.step_name === stepName && step.agreement_master_id === id)
      .forEach((step) => {
        this.agreementSteps.splice(this.agreementSteps.indexOf(step), 1);
      });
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

  onChangeFinalPaymentYearLevel(index: number, yearLevel: any) {
    try {
      const finalPaymentFormGroup = this.getFinalPayments().at(index) as FormGroup;

      if (!finalPaymentFormGroup.get('year_level_id')) {
        finalPaymentFormGroup.addControl('year_level_id', new FormControl(null, Validators.required));
      }

      finalPaymentFormGroup.get('year_level_id').setValue(yearLevel.year_level_id);

      // Cek apakah year level sudah ada di this.yearLevels
      const existingYearLevel = this.yearLevels.find((yl) => yl.year_level_id === yearLevel.year_level_id);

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

  // async getPaymentSource() {
  //   this.loading.getPaymentSource = true;

  //   if (this.subscription.getPaymentSource) {
  //     this.subscription.getPaymentSource.unsubscribe();
  //   }

  //   this.subscription.getPaymentSource = this.paymentCategoryService
  //   .getPaymentSourceList()
  //     .subscribe((res: any) => {
  //       if (res.status) {
  //         this.paymentSource = res.data;
  //       } else {
  //         this.toastr.danger(code.error.internal_server_error, code.error.error);
  //       }
  //       this.loading.getPaymentSource = false;
  //       this.ref.detectChanges();
  //     }, (e) => {
  //       this.toastr.danger(code.error.internal_server_error, code.error.error);
  //       this.loading.getPaymentSource = false;
  //       this.ref.detectChanges();
  //     });
  // }
}
