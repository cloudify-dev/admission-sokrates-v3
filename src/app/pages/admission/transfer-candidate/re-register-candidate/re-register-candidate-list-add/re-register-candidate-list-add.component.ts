import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { NbToastrService } from '@nebular/theme';
import { Router } from '@angular/router';
import { AuthService } from '../../../../../@core/api/auth.service';
import { AdmissionService } from '../../../../../@core/api/admission.service';
import { code } from '../../../../../@core/data/code';
import { TranslateService } from '@ngx-translate/core';
import Swal from 'sweetalert2';

@Component({
  selector: 'skr-re-register-candidate-list-add',
  templateUrl: './re-register-candidate-list-add.component.html',
  styleUrls: ['./re-register-candidate-list-add.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [
    `
      button {
        display: inline-flex;
        align-items: center;
      }
      button ng-icon {
        font-size: 1.2em;
        margin-right: 0.5rem;
      }
    `,
  ],
})
export class ReRegisterCandidateListAddComponent implements OnInit, OnChanges {
  constructor(
    private ref: ChangeDetectorRef,
    private router: Router,
    private toastr: NbToastrService,
    private translate: TranslateService,
    public authService: AuthService,
    private admissionService: AdmissionService,
  ) {}

  error = null;
  reRegisterForm: FormGroup;
  candidateList = [];
  item = null;
  selected = [];
  students = [];
  destinations = [];
  submitLoading = false;
  toggleAllPaymentData = false;
  selectAllCandidates = false;

  batch = null;
  batchTarget = null;
  batchFirstStep = null;
  batches = [];
  batchTargets = [];

  feeRelationsAll = [];
  feeRelationsBatch = [];
  feeRelationsBatchTarget = [];
  feeAmountBatch = 0;
  feeAmountBatchTarget = 0;

  loading = {
    batch_steps: false,
    candidates: false,
    validate_payment_data: false,
  };

  subscriber = {
    batchSteps: null,
    validatePaymentData: null,
  };

  ngOnInit(): void {
    this.loading.batch_steps = false;
    this.loading.candidates = false;
    this.submitLoading = false;
    this.initReRegisterForm();
  }

  initReRegisterForm(): void {
    this.reRegisterForm = new FormGroup({
      academic_year: new FormControl(null, Validators.required),
      academic_year_target: new FormControl(null, Validators.required),
      school_level_id: new FormControl(null, Validators.required),
      school_level_id_target: new FormControl(null, Validators.required),
      school_location_id: new FormControl(null, Validators.required),
      school_location_id_target: new FormControl(null, Validators.required),
      batch_id: new FormControl(null, Validators.required),
      batch_id_target: new FormControl(null, Validators.required),
      batch_step_target: new FormControl(null, Validators.required),
      year_level_id: new FormControl(null),
      year_level_id_target: new FormControl(null, Validators.required),
    });

    this.ref.detectChanges();
  }

  ngOnChanges(changes: SimpleChanges): void {}

  onSubmit(): void {
    this.translate
      .get([
        'other.menu_admission.waiting_list.add.add_candidate_confirm_title',
        'other.menu_admission.waiting_list.add.add_candidate_confirm_text',
        'other.menu_admission.waiting_list.add.yes',
        'other.menu_admission.waiting_list.add.cancel',
        'other.menu_admission.waiting_list.add.add_candidate_success_title',
        'other.menu_admission.waiting_list.add.add_candidate_success_text',
        'other.menu_admission.waiting_list.add.add_candidate_error_title',
        'other.menu_admission.waiting_list.add.error_text',
        'other.menu_admission.waiting_list.add.error',
      ])
      .subscribe((translations) => {
        Swal.fire({
          title: translations['other.menu_admission.waiting_list.add.add_candidate_confirm_title'],
          text: translations['other.menu_admission.waiting_list.add.add_candidate_confirm_text'],
          icon: 'warning',
          showCancelButton: true,
          confirmButtonColor: '#3085d6',
          cancelButtonColor: '#d33',
          confirmButtonText: translations['other.menu_admission.waiting_list.add.yes'],
          cancelButtonText: translations['other.menu_admission.waiting_list.add.cancel'],
          reverseButtons: true,
        }).then((result) => {
          if (result.isConfirmed) {
            // this.postponeCandidate();
            this.reRegisterCandidate();
          }
        });
      });
  }

  onChangeAcademicYear(item: any): void {
    this.candidateList = [];
    this.reRegisterForm.controls['academic_year'].markAsTouched();
    this.reRegisterForm.controls['academic_year'].setValue(item ? item.academic_year_val : null);
    this.reRegisterForm.controls['school_location_id'].setValue(null);
    this.reRegisterForm.controls['school_level_id'].setValue(null);
    this.reRegisterForm.controls['batch_id'].setValue(null);
    this.item = null;

    this.ref.detectChanges();
  }

  onChangeAcademicYearTarget(item: any): void {
    this.reRegisterForm.controls['academic_year_target'].markAsTouched();
    this.reRegisterForm.controls['academic_year_target'].setValue(item ? item.academic_year_val : null);
    this.reRegisterForm.controls['school_location_id_target'].setValue(null);
    this.reRegisterForm.controls['school_level_id_target'].setValue(null);
    this.reRegisterForm.controls['batch_id_target'].setValue(null);
    this.reRegisterForm.controls['year_level_id_target'].setValue(null);
    this.reRegisterForm.controls['batch_step_target'].setValue(null);
    this.item = null;

    this.ref.detectChanges();
  }

  onChangeSchoolLevelAndLocation(item: any): void {
    this.candidateList = [];
    this.reRegisterForm.controls['school_location_id'].markAsTouched();
    this.reRegisterForm.controls['school_location_id'].setValue(item ? +item.school_location_id : null);

    this.reRegisterForm.controls['school_level_id'].markAsTouched();
    this.reRegisterForm.controls['school_level_id'].setValue(item ? +item.school_level_id : null);

    this.destinations = [];
    this.students = [];
    this.candidateList = [];
    this.selected = [];
    this.item = null;

    this.ref.detectChanges();
  }

  onChangeSchoolLevelAndLocationTarget(item: any): void {
    this.reRegisterForm.controls['school_level_id_target'].markAsTouched();
    this.reRegisterForm.controls['school_level_id_target'].setValue(item ? +item.school_level_id : null);

    this.reRegisterForm.controls['school_location_id_target'].markAsTouched();
    this.reRegisterForm.controls['school_location_id_target'].setValue(item ? +item.school_location_id : null);

    this.reRegisterForm.controls['batch_id_target'].setValue(null);
    this.reRegisterForm.controls['year_level_id_target'].setValue(null);
    this.reRegisterForm.controls['batch_step_target'].setValue(null);

    this.destinations = [];
    this.students = [];
    this.selected = [];
    this.item = null;

    this.ref.detectChanges();
  }

  onChangeBatch(item: any): void {
    this.reRegisterForm.controls['batch_id'].setValue(item ? +item.batch_id : null);
    this.batch = item;
    this.batchFirstStep = null;
    this.candidateList = [];

    if (item) {
      this.getBatchSteps();

      if (this.batchTarget && this.batch) {
        this.getFeeRelationsByBatches();
      }

      this.updateCandidatePaymentDataMoved();

      if (item.fee_relation_year_levels.length === 0) {
        this.loading.candidates = true;
        this.reRegisterForm.controls['year_level_id'].setValue(null);
        this.reRegisterForm.controls['year_level_id'].clearValidators();
        this.ref.detectChanges();

        this.admissionService.getReRegisterCancelledCandidateList(this.reRegisterForm.value).subscribe(
          (res: any) => {
            if (res.status) {
              this.candidateList = (res.data || []).map((candidate) => ({
                ...candidate,
                formatted_status: this.formatStatus(candidate.current_status),
                is_payment_data_moved: this.getDefaultPaymentDataMovedValue(),
              }));
              this.updateToggleAllStatus();
              this.updateSelectAllStatus();
            } else {
              this.toastr.danger(res.message, code.error.error);
              this.candidateList = [];
            }
            this.loading.candidates = false;
            this.ref.detectChanges();
          },
          (error) => {
            this.toastr.danger(code.error.internal_server_error, code.error.error);
            this.loading.candidates = false;
            this.ref.detectChanges();
          },
        );
      } else {
        this.reRegisterForm.controls['year_level_id'].setValidators(Validators.required);
        this.reRegisterForm.controls['year_level_id'].setValue(null);
      }
    }
  }

  onChangeBatchTarget(item: any): void {
    this.reRegisterForm.controls['batch_id_target'].setValue(item ? +item.batch_id : null);
    this.batchTarget = item;

    if (this.batchTarget && this.batch) {
      this.getFeeRelationsByBatches();
    }

    if (item.fee_relation_year_levels.length === 0) {
      this.reRegisterForm.controls['year_level_id_target'].setValue(null);
      this.reRegisterForm.controls['year_level_id_target'].clearValidators();
      this.ref.detectChanges();
    } else {
      this.reRegisterForm.controls['year_level_id_target'].setValidators(Validators.required);
      this.reRegisterForm.controls['year_level_id_target'].setValue(null);
    }

    this.reRegisterForm.controls['year_level_id_target'].setValue(null);
    this.reRegisterForm.controls['batch_step_target'].setValue(null);
    this.updateCandidatePaymentDataMoved();
  }

  onChangeYearLevel(item: any): void {
    this.reRegisterForm.controls['year_level_id'].markAsTouched();
    this.reRegisterForm.controls['year_level_id'].setValue(item ? item.year_level_id : null);

    if (item) {
      this.loading.candidates = true;
      this.ref.detectChanges();

      this.filterFeeRelations();

      this.admissionService.getReRegisterCancelledCandidateList(this.reRegisterForm.value).subscribe(
        (res: any) => {
          if (res.status) {
            this.candidateList = (res.data || []).map((candidate) => ({
              ...candidate,
              formatted_status: this.formatStatus(candidate.current_status),
              is_payment_data_moved: this.getDefaultPaymentDataMovedValue(),
            }));
            this.updateToggleAllStatus();
            this.updateSelectAllStatus();
          } else {
            this.toastr.danger(res.message, code.error.error);
            this.candidateList = [];
          }
          this.loading.candidates = false;
          this.ref.detectChanges();
        },
        (error) => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.candidates = false;
          this.ref.detectChanges();
        },
      );
    }
  }

  onChangeYearLevelTarget(item: any): void {
    this.reRegisterForm.controls['year_level_id_target'].markAsTouched();
    this.reRegisterForm.controls['year_level_id_target'].setValue(item ? item.year_level_id : null);

    if (item) {
      this.filterFeeRelations();
    }

    this.updateCandidatePaymentDataMoved();
  }

  onChangeBatchStepTarget(item: any): void {
    this.reRegisterForm.controls['batch_step_target'].setValue(item ? item : null);
    this.updateCandidatePaymentDataMoved();
  }

  private formatStatus(status: string): string {
    if (!status) return '';
    return status
      .split('_')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(' ');
  }

  getBatchSteps(): void {
    if (this.subscriber.batchSteps) {
      this.subscriber.batchSteps.unsubscribe();
    }

    this.loading.batch_steps = true;
    this.subscriber.batchSteps = this.admissionService
      .batchSteps({
        academic_year: this.reRegisterForm.get('academic_year').value,
        school_location_id: this.reRegisterForm.get('school_location_id').value,
        school_level_id: this.reRegisterForm.get('school_level_id').value,
        batch_id: this.reRegisterForm.get('batch_id').value,
      })
      .subscribe(
        (res) => {
          if (res.status) {
            this.batchFirstStep = res.data[0];
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.batch_steps = false;
          this.ref.detectChanges();
        },
        (err) => {
          this.loading.batch_steps = false;
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.ref.detectChanges();
        },
      );
  }

  reRegisterCandidate(): void {
    this.submitLoading = true;
    this.ref.detectChanges();
    try {
      const selectedCandidates = this.candidateList.filter((candidate) => candidate.selected === true);
      const submittedData = {
        candidates: selectedCandidates.map((candidate) => ({
          candidate_id: candidate.candidate_id,
          is_payment_data_moved: candidate.is_payment_data_moved !== undefined ? candidate.is_payment_data_moved : true,
        })),
        filters: this.reRegisterForm.value,
      };

      this.admissionService.reRegisterCandidates(submittedData).subscribe(
        (res: any) => {
          if (res.status) {
            this.toastr.success(res.message, code.success.success);
            this.submitLoading = false;
            this.ref.detectChanges();

            this.router.navigate(['/pages/admission/re-register-candidate']);
          } else {
            this.toastr.danger(res.message, code.error.error);
            this.submitLoading = false;
            this.ref.detectChanges();
          }
        },
        (error) => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.submitLoading = false;
          this.ref.detectChanges();
        },
      );
    } catch (error) {
      this.toastr.danger(code.error.internal_server_error, code.error.error);
      this.submitLoading = false;
      this.ref.detectChanges();
    }
  }

  get isSubmitButtonEnabled(): boolean {
    const batchTargetControl = this.reRegisterForm.get('batch_id_target');
    const batchTargetSelected = batchTargetControl?.value != null;
    const atLeastOneCandidateSelected = this.candidateList.some((candidate) => candidate.selected);
    return batchTargetSelected && atLeastOneCandidateSelected && !this.submitLoading;
  }

  onGetBatches(batches: any) {
    if (this.batches.length === 0) {
      this.batches = batches;
    }

    this.ref.detectChanges();
  }

  onGetBatchTargets(batchTargets: any) {
    if (this.batchTargets.length === 0) {
      this.batchTargets = batchTargets;
    }

    this.ref.detectChanges();
  }

  getFeeRelationsByBatches(): void {
    if (this.subscriber.validatePaymentData) {
      this.subscriber.validatePaymentData.unsubscribe();
    }

    this.loading.validate_payment_data = true;
    this.subscriber.validatePaymentData = this.admissionService
      .batchesFeeRelations({
        ids: [this.batch.batch_id, this.batchTarget.batch_id],
      })
      .subscribe(
        (res) => {
          if (res.status) {
            this.feeRelationsAll = res.data;
            this.filterFeeRelations();
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.validate_payment_data = false;
          this.ref.detectChanges();
        },
        (err) => {
          this.loading.validate_payment_data = false;
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.ref.detectChanges();
        },
      );
  }

  filterFeeRelations(): void {
    this.feeRelationsBatch = [];
    this.feeRelationsBatchTarget = [];
    this.feeAmountBatch = 0;
    this.feeAmountBatchTarget = 0;

    if (this.batch) {
      if (this.batch.fee_relation_year_levels.length > 0 && this.reRegisterForm.get('year_level_id').value) {
        this.feeRelationsBatch = this.feeRelationsAll.filter(
          (item) =>
            +item.batch_id === +this.batch.batch_id &&
            +item.year_level_id === +this.reRegisterForm.get('year_level_id').value &&
            item.fee_name !== 'Registration Form',
        );
        this.feeAmountBatch = this.feeRelationsBatch.reduce((acc, item) => acc + +item.fee_amount, 0);
      } else if (this.batch && this.batch.fee_relation_year_levels.length === 0 && this.reRegisterForm.get('batch_id').value) {
        this.feeRelationsBatch = this.feeRelationsAll.filter(
          (item) => +item.batch_id === +this.batch.batch_id && item.fee_name !== 'Registration Form',
        );
        this.feeAmountBatch = this.feeRelationsBatch.reduce((acc, item) => acc + +item.fee_amount, 0);
      }
    }

    if (this.batchTarget) {
      if (this.batchTarget.fee_relation_year_levels.length > 0 && this.reRegisterForm.get('year_level_id_target').value) {
        this.feeRelationsBatchTarget = this.feeRelationsAll.filter(
          (item) =>
            +item.batch_id === +this.batchTarget.batch_id &&
            +item.year_level_id === +this.reRegisterForm.get('year_level_id_target').value &&
            item.fee_name !== 'Registration Form',
        );
        this.feeAmountBatchTarget = this.feeRelationsBatchTarget.reduce((acc, item) => acc + +item.fee_amount, 0);
      } else if (
        this.batchTarget &&
        this.batchTarget.fee_relation_year_levels.length === 0 &&
        this.reRegisterForm.get('batch_id_target').value
      ) {
        this.feeRelationsBatchTarget = this.feeRelationsAll.filter(
          (item) => +item.batch_id === +this.batchTarget.batch_id && item.fee_name !== 'Registration Form',
        );
        this.feeAmountBatchTarget = this.feeRelationsBatchTarget.reduce((acc, item) => acc + +item.fee_amount, 0);
      }
    }
  }

  getDefaultPaymentDataMovedValue(): boolean {
    if (!this.reRegisterForm.get('batch_step_target').value) {
      return false;
    }

    if (!this.batch || !this.batchTarget) {
      return false;
    }

    if (
      this.reRegisterForm.get('batch_step_target').value === 'Registration Payment' &&
      +this.batch.registration_payment_amount !== +this.batchTarget.registration_payment_amount
    ) {
      return false;
    }

    if (
      this.reRegisterForm.get('batch_step_target').value === 'Final Payment' &&
      +this.feeAmountBatch > +this.feeAmountBatchTarget
    ) {
      return false;
    }

    if (
      this.batch.fee_relation_year_levels.length > 0 &&
      !this.reRegisterForm.get('year_level_id').value &&
      this.batchTarget.fee_relation_year_levels.length > 0 &&
      !this.reRegisterForm.get('year_level_id_target').value
    ) {
      return false;
    }

    if (
      this.batch.fee_relation_year_levels.length === 0 &&
      !this.reRegisterForm.get('batch_id').value &&
      this.batchTarget.fee_relation_year_levels.length === 0 &&
      !this.reRegisterForm.get('batch_id_target').value
    ) {
      return false;
    }

    return true;
  }

  updateCandidatePaymentDataMoved(): void {
    const defaultValue = this.getDefaultPaymentDataMovedValue();
    this.candidateList.forEach((candidate) => {
      candidate.is_payment_data_moved = defaultValue;
    });
    this.updateToggleAllStatus();
    this.ref.detectChanges();
  }

  onToggleAllPaymentData(value: boolean): void {
    this.candidateList.forEach((candidate) => {
      candidate.is_payment_data_moved = value;
    });
    this.ref.detectChanges();
  }

  onCandidatePaymentDataChanged(): void {
    this.updateToggleAllStatus();
  }

  updateToggleAllStatus(): void {
    if (this.candidateList.length === 0) {
      this.toggleAllPaymentData = false;
      return;
    }

    // Checkbox "Toggle All" hanya checked jika SEMUA kandidat ter-toggle (true)
    // Jika ada minimal 1 kandidat yang false, maka checkbox menjadi false
    const allTrue = this.candidateList.every((candidate) => candidate.is_payment_data_moved === true);
    this.toggleAllPaymentData = allTrue;
  }

  onSelectAllCandidates(value: boolean): void {
    this.candidateList.forEach((candidate) => {
      candidate.selected = value;
    });
    this.ref.detectChanges();
  }

  onCandidateSelectionChanged(): void {
    this.updateSelectAllStatus();
  }

  updateSelectAllStatus(): void {
    if (this.candidateList.length === 0) {
      this.selectAllCandidates = false;
      return;
    }

    // Checkbox "Select All" hanya checked jika SEMUA kandidat ter-select (true)
    // Jika ada minimal 1 kandidat yang false, maka checkbox menjadi false
    const allSelected = this.candidateList.every((candidate) => candidate.selected === true);
    this.selectAllCandidates = allSelected;
  }
}
