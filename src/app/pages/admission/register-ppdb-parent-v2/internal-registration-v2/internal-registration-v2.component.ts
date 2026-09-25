import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NbToastrService } from '@nebular/theme';
import swal from 'sweetalert2';
import { AdmissionService } from '../../../../@core/api/admission.service';
import { AuthService } from '../../../../@core/api/auth.service';
import { code } from '../../../../@core/data/code';
import {
  PERMISSION_ADMISSION_INTERNAL,
  PERMISSION_ADMISSION_PARENT_REGISTRATION,
} from '../../../../@core/data/permissions';

@Component({
  selector: 'skr-internal-registration-v2',
  templateUrl: './internal-registration-v2.component.html',
  styleUrls: ['./internal-registration-v2.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InternalRegistrationV2Component implements OnInit {
  permissions = {
    internal: PERMISSION_ADMISSION_INTERNAL,
    parent_registration: PERMISSION_ADMISSION_PARENT_REGISTRATION,
  };

  loading = {
    save: false,
    page: false,
    internal: false,
    profile: false,
    students: false,
    batches: false,
  };

  subscriber = {
    students: null,
    save: null,
    internal: null,
    me: null,
    batches: null,
  };

  internalForm: FormGroup;

  candidate = false;
  cache = {};
  error = null;
  rows: Array<any> = [];

  item = null;
  selected = [];
  students = [];
  // destinations = [];

  profile = null;

  batches = [];
  schoolDestinations = [];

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
    this.me();
  }

  me(): void {
    this.loading.profile = true;

    if (this.subscriber.me) {
      this.subscriber.me.unsubscribe();
    }

    this.subscriber.me = this.authService.check('register-ppdb-parent-v2-internal-registration').subscribe((res) => {
      if (res.status) {
        this.profile = res.data;
      } else {
        this.toastr.danger(res.message, code.error.error);
      }

      this.loading.profile = false;
      this.ref.detectChanges();
    });
  }

  initInternalForm(): void {
    this.internalForm = new FormGroup({
      academic_year: new FormControl(null, Validators.required),
      school_level_id: new FormControl(null, Validators.required),
      school_location_id: new FormControl(null, Validators.required),
      destination_school_level_id: new FormControl(null, Validators.required),
      destination_school_location_id: new FormControl(null, Validators.required),
      batch_id: new FormControl({ value: null, disabled: true }, Validators.required),
      label_batch: new FormControl(null), // ini buat ng-select batch
      label_school_destination: new FormControl(null), // ini buat ng-select school destinations
      student_name: new FormControl({ value: null, disabled: true }), // ini buat ng-select students
    });
  }

  onChangeAcademicYear(item: any): void {
    this.internalForm.controls['academic_year'].markAsTouched();
    this.internalForm.controls['academic_year'].setValue(item ? item.academic_year_val : null);

    this.internalForm.controls['school_level_id'].setValue(null);
    this.internalForm.controls['school_location_id'].setValue(null);
    this.internalForm.controls['destination_school_level_id'].setValue(null);
    this.internalForm.controls['destination_school_location_id'].setValue(null);
    this.internalForm.controls['batch_id'].setValue(null);
    this.internalForm.controls['label_batch'].setValue(null);
    this.internalForm.controls['label_school_destination'].setValue(null);
    this.internalForm.controls['student_name'].setValue(null);
    this.students = [];
    this.selected = [];
    this.batches = [];
    this.schoolDestinations = [];
    this.internalForm.controls['student_name'].disable();
    this.internalForm.controls['batch_id'].disable();

    if (item) {
      this.internalForm.controls['student_name'].enable();
      this.getStudentsNgSelect();
    }

    this.ref.detectChanges();
  }

  getStudentsNgSelect(): void {
    if (!this.internalForm.value.academic_year) {
      this.students = [];
      this.selected = [];
      return;
    }

    if (this.subscriber.students) {
      this.subscriber.students.unsubscribe();
    }

    this.loading.students = true;

    this.subscriber.students = this.admissionService
      .studentSelectOptionParent({
        academic_year: this.internalForm.value.academic_year,
      })
      .subscribe(
        (res) => {
          if (res.status) {
            this.students = res.data;
            // formatnya harusnya kaya gini :
            // [
            //   {
            //     "student_id": "1508",
            //     "nis": "4891",
            //     "student_name": "MATTHEW WILLIAM HADIYANTO",
            //     "email": "matthew_william_1@sokrates.co.id",
            //     "gender": "M",
            //     "date_of_birth": "2013-02-06T17:00:00.000Z",
            //     "class_name": "6A",
            //     "academic_year": "2024-2025",
            //     "yl_desc": "VI",
            //     "school_address": "Jalan Puri Kembang Barat Raya-Blok M, Puri Indah, Jakarta Barat 11610",
            //     "school_short_address": "SD Notredame Puri",
            //     "school_location_id": "2",
            //     "school_level_id": "2",
            //     "year_level_id": "10",
            //     "school_level_relation_id": "14",
            //     "selected": false
            //   }
            // ]
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.students = false;
          this.ref.detectChanges();
        },
        (err) => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.students = false;
          this.ref.detectChanges();
        },
      );
  }

  onChangeStudent(item: any): void {
    this.selected = item ? [item] : [];

    this.internalForm.controls['student_name'].markAsTouched();
    this.internalForm.controls['student_name'].setValue(item ? item.student_name : null);

    this.internalForm.controls['school_level_id'].markAsTouched();
    this.internalForm.controls['school_level_id'].setValue(item ? +item.school_level_id : null);

    this.internalForm.controls['school_location_id'].markAsTouched();
    this.internalForm.controls['school_location_id'].setValue(item ? +item.school_location_id : null);

    this.internalForm.controls['destination_school_level_id'].setValue(null);
    this.internalForm.controls['destination_school_location_id'].setValue(null);
    this.internalForm.controls['batch_id'].setValue(null);
    this.internalForm.controls['label_batch'].setValue(null);
    this.internalForm.controls['label_school_destination'].setValue(null);
    this.batches = [];
    this.schoolDestinations = [];
    this.internalForm.controls['batch_id'].disable();

    if (item) {
      this.internalForm.controls['batch_id'].enable();
      this.getAvailableBatch();
    }

    this.ref.detectChanges();
  }

  getAvailableBatch(): void {
    if (!this.internalForm.value.academic_year || !this.internalForm.value.school_location_id) {
      this.batches = [];
      this.schoolDestinations = [];
      return;
    }

    if (this.subscriber.batches) {
      this.subscriber.batches.unsubscribe();
    }

    this.loading.batches = true;
    this.ref.detectChanges();
    this.subscriber.batches = this.admissionService
      .getAvailableBatchInternalParent({
        academic_year: this.internalForm.value.academic_year,
        school_level_id: this.internalForm.value.school_level_id,
        school_location_id: this.internalForm.value.school_location_id,
      })
      .subscribe(
        (res) => {
          this.loading.batches = false;
          this.ref.detectChanges();
          if (res.status) {
            this.batches = res.data.batches;
            this.schoolDestinations = res.data.school_destinations;
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.ref.detectChanges();
        },
        (err) => {
          this.loading.batches = false;
          this.toastr.danger(err.message, code.error.error);
          this.ref.detectChanges();
        },
      );
  }

  onChangeDestinationSchool(item: any): void {
    this.internalForm.controls['destination_school_level_id'].markAsTouched();
    this.internalForm.controls['destination_school_level_id'].setValue(item ? +item.school_level_id : null);

    this.internalForm.controls['destination_school_location_id'].markAsTouched();
    this.internalForm.controls['destination_school_location_id'].setValue(item ? +item.school_location_id : null);

    this.internalForm.controls['label_school_destination'].markAsTouched();
    this.internalForm.controls['label_school_destination'].setValue(item ? item.school_short_name : null);

    // this.filterBatchBySchoolLocationId(item);

    this.ref.detectChanges();
  }

  // filterBatchBySchoolLocationId(schoolLocationItem: any) {
  //   this.batches = this.batches.filter((batch: any) => +batch.school_location_id === +schoolLocationItem.school_location_id);
  // }

  onChangeBatch(item: any): void {
    this.internalForm.controls['label_batch'].markAsTouched();
    this.internalForm.controls['label_batch'].setValue(item ? item.batch_name : null);

    this.internalForm.controls['batch_id'].markAsTouched();
    this.internalForm.controls['batch_id'].setValue(item ? +item.batch_id : null);

    this.internalForm.controls['destination_school_level_id'].markAsTouched();
    this.internalForm.controls['destination_school_level_id'].setValue(item ? +item.school_level_id : null);

    this.internalForm.controls['destination_school_location_id'].markAsTouched();
    this.internalForm.controls['destination_school_location_id'].setValue(item ? +item.school_location_id : null);

    this.internalForm.controls['label_school_destination'].markAsTouched();
    this.internalForm.controls['label_school_destination'].setValue(item ? item.school_short_name : null);

    this.ref.detectChanges();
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
        ...this.internalForm.getRawValue(),
        candidates: this.selected,
      })
    ).subscribe(
      (response) => {
        if (response.error === 0) {
          const result = response.result;

          if (result.status === true) {
            this.loading.save = false;
            this.toastr.success(code.success.data_saved, code.success.success);
            this.router.navigate(['pages/admission/registration/ppdb/parent'], { relativeTo: this.route });
          } else {
            this.loading.save = false;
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
        } else {
          this.error = code.error.internal_server_error;

          swal.fire({
            title: code.error.error,
            html: `<div>${response.message ?? code.error.internal_server_error}. Please contact support.</div>`,
            icon: 'error',
            confirmButtonColor: '#3085d6',
            allowOutsideClick: false,
            allowEscapeKey: false,
          });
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
