import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NbSelectComponent, NbToastrService } from '@nebular/theme';
import { SortType } from '@swimlane/ngx-datatable';
import { code } from '../../../../../@core/data/code';
import { AdmissionService } from '../../../../../@core/api/admission.service';
import { PERMISSION_ADMISSION_INTERNAL } from '../../../../../@core/data/permissions';
import { AuthService } from '../../../../../@core/api/auth.service';
import swal from 'sweetalert2';

@Component({
  selector: 'skr-candidate-v2-add-internal',
  templateUrl: './candidate-v2-add-internal.component.html',
  styleUrls: ['./candidate-v2-add-internal.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CandidateV2AddInternalComponent implements OnInit {
  @ViewChild('tableCandidateList') table: any;
  @ViewChild('selectSchoolDestination') selectSchoolDestination: NbSelectComponent;

  permissions = {
    internal: PERMISSION_ADMISSION_INTERNAL,
  };

  loading = {
    save: false,
    page: false,
    batch_internal: false,
    student_internal: false,
  };

  subscriber = {
    students: null,
    save: null,
    batch_internal: null,
    student_internal: null,
  };

  internalForm: FormGroup;
  sortType = SortType;

  candidate = false;
  cache = {};
  error = null;
  rows: Array<any> = [];

  item = null;
  selected = [];
  students = [];
  destinations = [];

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private toastr: NbToastrService,
    private admissionService: AdmissionService,
    private ref: ChangeDetectorRef,
    public authService: AuthService,
  ) {}

  ngOnInit(): void {
    this.initInternalForm();
  }

  initInternalForm(): void {
    this.internalForm = new FormGroup({
      academic_year: new FormControl(null, Validators.required),
      academic_year_batch: new FormControl(null, Validators.required),
      school_level_id: new FormControl(null, Validators.required),
      school_location_id: new FormControl(null, Validators.required),
      destination_school_level_id: new FormControl(null, Validators.required),
      destination_school_location_id: new FormControl(null, Validators.required),
      destination_school_label: new FormControl(null),
      batch_id: new FormControl(null, Validators.required),
    });
  }

  onSelectCandidate(item): void {
    this.selected.splice(0, this.selected.length);
    this.selected.push(...item.selected);
  }

  onChangeAcademicYear(item): void {
    this.internalForm.controls['academic_year'].markAsTouched();
    this.internalForm.controls['academic_year'].setValue(item ? item.academic_year_val : null);

    this.internalForm.controls['school_location_id'].setValue(null);
    this.internalForm.controls['school_level_id'].setValue(null);
    this.internalForm.controls['batch_id'].setValue(null);
    this.internalForm.controls['destination_school_level_id'].setValue(null);
    this.internalForm.controls['destination_school_location_id'].setValue(null);
    this.internalForm.controls['destination_school_label'].setValue(null);
    this.item = null;
  }

  
  onChangeAcademicYearBatch(item): void {
    this.internalForm.controls['academic_year_batch'].markAsTouched();
    this.internalForm.controls['academic_year_batch'].setValue(item ? item.academic_year_val : null);
    this.internalForm.controls['batch_id'].setValue(null);
    this.internalForm.controls['destination_school_level_id'].setValue(null);
    this.internalForm.controls['destination_school_location_id'].setValue(null);
    this.internalForm.controls['destination_school_label'].setValue(null);
    this.item = null;

    this.getBatchInternal();
  }

  onChangeSchoolLevelAndLocation(item): void {
    this.internalForm.controls['school_location_id'].markAsTouched();
    this.internalForm.controls['school_location_id'].setValue(item ? +item.school_location_id : null);

    this.internalForm.controls['school_level_id'].markAsTouched();
    this.internalForm.controls['school_level_id'].setValue(item ? +item.school_level_id : null);

    this.destinations = [];
    this.students = [];
    this.selected = [];
    this.item = null;
    this.internalForm.controls['destination_school_level_id'].setValue(null);
    this.internalForm.controls['destination_school_location_id'].setValue(null);
    this.internalForm.controls['destination_school_label'].setValue(null);
    // this.getStudentInternal();
    this.getBatchInternal();
  }

  onChangeDestinationSchool(item: any): void {
    this.internalForm.controls['destination_school_level_id'].markAsTouched();
    this.internalForm.controls['destination_school_level_id'].setValue(item ? +item.school_level_id : null);

    this.internalForm.controls['destination_school_location_id'].markAsTouched();
    this.internalForm.controls['destination_school_location_id'].setValue(item ? +item.school_location_id : null);

    this.internalForm.controls['destination_school_label'].markAsTouched();
    this.internalForm.controls['destination_school_label'].setValue(item ? item.label : null);

    this.internalForm.controls['batch_id'].markAsTouched();
    this.internalForm.controls['batch_id'].setValue(item ? +item.batch_id : null);

    this.getStudentInternal();
  }

  getBatchInternal(): void {
    if (
      !this.internalForm.controls['school_location_id'].value ||
      !this.internalForm.controls['school_level_id'].value
    ) {
      return;
    }

    if (this.subscriber.batch_internal) {
      this.subscriber.batch_internal.unsubscribe();
    }

    this.loading.batch_internal = true;
    this.subscriber.batch_internal = this.admissionService
      .batchInternal({
        academic_year: this.internalForm.value.academic_year,
        academic_year_batch: this.internalForm.value.academic_year_batch,
        school_level_id: this.internalForm.value.school_level_id,
        school_location_id: this.internalForm.value.school_location_id,
        candidates: this.selected,
      })
      .subscribe(
        (res) => {
          if (res.status) {
            this.destinations = res.data;
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.batch_internal = false;
          this.ref.detectChanges();
        },
        (err) => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.batch_internal = false;
          this.ref.detectChanges();
        },
      );
  }

  getStudentInternal(): void {
    if (
      !this.internalForm.controls['school_location_id'].value ||
      !this.internalForm.controls['school_level_id'].value ||
      !this.internalForm.controls['destination_school_location_id'].value
    ) {
      return;
    }

    if (this.subscriber.student_internal) {
      this.subscriber.student_internal.unsubscribe();
    }

    this.loading.student_internal = true;
    this.subscriber.student_internal = this.admissionService
      .studentInternal({
        academic_year: this.internalForm.value.academic_year,
        school_level_id: this.internalForm.value.school_level_id,
        school_location_id: this.internalForm.value.school_location_id,
        destination_school_location_id: this.internalForm.value.destination_school_location_id,
        candidates: this.selected,
      })
      .subscribe(
        (res) => {
          if (res.status) {
            // this.destinations = res.data.destinations;
            this.students = res.data.students;
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.student_internal = false;
          this.ref.detectChanges();
        },
        (err) => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.student_internal = false;
          this.ref.detectChanges();
        },
      );
  }

  toggleExpandRow(row) {
    this.table.rowDetail.toggleExpandRow(row);
  }

  onCancel(): void {
    this.router.navigate([`../`], { relativeTo: this.route });
  }

  async onSubmitInternalForm(): Promise<void> {
    if (this.subscriber.save) {
      this.subscriber.save.unsubscribe();
    }

    this.loading.save = true;

    this.subscriber.save = (
      await this.admissionService.candidateInternalCreateMonolith({
        ...this.internalForm.value,
        candidates: this.selected,
      })
    ).subscribe(
      (response) => {
        if (response.error === 0) {
          const result = response.result;

          if (result.status) {
            this.toastr.success(code.success.data_saved, code.success.success);
            this.router.navigate(['../'], { relativeTo: this.route });
          } else {
            this.error = result.message;

            swal.fire({
              title: 'Error',
              html: `<div>${result.message}</div>`,
              icon: 'error',
              confirmButtonColor: '#3085d6',
              allowOutsideClick: false,
              allowEscapeKey: false,
            });

            // this.toastr.danger(result.message);
          }
        }

        this.loading.save = false;
        this.ref.detectChanges();
      },
      (error) => {
        this.loading.save = false;
        this.error = code.error.internal_server_error;

        swal.fire({
          title: code.error.error,
          html: `<div>${code.error.internal_server_error}</div>`,
          icon: 'error',
          confirmButtonColor: '#3085d6',
          allowOutsideClick: false,
          allowEscapeKey: false,
        });

        // this.toastr.danger(code.error.internal_server_error, code.error.error);;
        this.ref.detectChanges();
      },
    );
  }
}
