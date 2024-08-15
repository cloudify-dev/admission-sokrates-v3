import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NbToastrService } from '@nebular/theme';
import { SortType } from '@swimlane/ngx-datatable';
import swal from 'sweetalert2';
import { AdmissionService } from '../../../@core/api/admission.service';
import { AuthService } from '../../../@core/api/auth.service';
import { code } from '../../../@core/data/code';
import { PERMISSION_ADMISSION_INTERNAL, PERMISSION_ADMISSION_PARENT_REGISTRATION } from '../../../@core/data/permissions';

@Component({
  selector: 'skr-student-registration',
  templateUrl: './student-registration.component.html',
  styleUrls: ['./student-registration.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StudentRegistrationComponent implements OnInit {
  @ViewChild('tableCandidateList') table: any;

  permissions = {
    internal: PERMISSION_ADMISSION_INTERNAL,
    parent_registration: PERMISSION_ADMISSION_PARENT_REGISTRATION,
  };

  loading = {
    save: false,
    page: false,
    internal: false,
    profile: false,
  };

  subscriber = {
    students: null,
    save: null,
    internal: null,
    me: null,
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

  profile = null;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private toastr: NbToastrService,
    private admissionService: AdmissionService,
    private ref: ChangeDetectorRef,
    public authService: AuthService,
  ) { }

  ngOnInit(): void {
    this.me();
    this.initInternalForm();
  }

  me(): void {
    this.loading.profile = true;

    if (this.subscriber.me) {
      this.subscriber.me.unsubscribe();
    }

    this.subscriber.me = this.authService.check().subscribe((res) => {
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
      batch_id: new FormControl(null, Validators.required),
      label: new FormControl(null), // ini buat ng-select
    });
  }

  onSelectCandidate(item: any): void {
    this.selected.splice(0, this.selected.length);
    this.selected.push(...item.selected);
  }

  onChangeAcademicYear(item: any): void {
    this.internalForm.controls['academic_year'].markAsTouched();
    this.internalForm.controls['academic_year'].setValue(item ? item.academic_year_val : null);

    this.internalForm.controls['school_location_id'].setValue(null);
    this.internalForm.controls['school_level_id'].setValue(null);

    this.internalForm.controls['batch_id'].setValue(null);
    this.internalForm.controls['destination_school_level_id'].setValue(null);
    this.internalForm.controls['destination_school_location_id'].setValue(null);
    this.internalForm.controls['label'].setValue(null);
    this.item = null;

    this.ref.detectChanges();
  }

  onChangeSchoolLevelAndLocation(item: any): void {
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
    this.internalForm.controls['batch_id'].setValue(null);
    this.internalForm.controls['label'].setValue(null);

    this.ref.detectChanges();

    this.getStudentInternal();
  }

  onChangeDestinationSchool(item: any): void {
    this.internalForm.controls['destination_school_level_id'].markAsTouched();
    this.internalForm.controls['destination_school_level_id'].setValue(item ? +item.school_level_id : null);

    this.internalForm.controls['destination_school_location_id'].markAsTouched();
    this.internalForm.controls['destination_school_location_id'].setValue(item ? +item.school_location_id : null);

    this.internalForm.controls['label'].markAsTouched();
    this.internalForm.controls['label'].setValue(item ? item.label : null);

    this.internalForm.controls['batch_id'].markAsTouched();
    this.internalForm.controls['batch_id'].setValue(item ? +item.batch_id : null);

    this.ref.detectChanges();
  }

  getStudentInternal(): void {
    if (
      !this.internalForm.controls['school_location_id'].value ||
      !this.internalForm.controls['school_level_id'].value
    ) {
      return;
    }

    if (this.subscriber.internal) {
      this.subscriber.internal.unsubscribe();
    }

    this.loading.internal = true;
    this.subscriber.internal = this.admissionService
      .studentInternalParent({
        academic_year: this.internalForm.value.academic_year,
        school_level_id: this.internalForm.value.school_level_id,
        school_location_id: this.internalForm.value.school_location_id,
        candidates: this.selected,
        profile: this.profile,
      })
      .subscribe(
        (res) => {
          if (res.status) {
            this.destinations = res.data.destinations;
            if (this.destinations) {
              this.destinations = this.destinations.filter((i) => i.participant_category === 'Internal');
              this.destinations.forEach((i) => {
                i.label = `${i.school_location_name} - [${i.participant_category}] ${i.batch_name}`;
              });
            }
            this.students = res.data.students;
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.internal = false;
          this.ref.detectChanges();
        },
        (err) => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.internal = false;
          this.ref.detectChanges();
        },
      );
  }

  toggleExpandRow(row: any) {
    this.table.rowDetail.toggleExpandRow(row);
  }

  onCancel(): void {
    this.router.navigate([`../`], { relativeTo: this.route });
  }

  onSubmitInternalForm(): void {
    if (this.subscriber.save) {
      this.subscriber.save.unsubscribe();
    }

    this.loading.save = false;

    this.subscriber.save = this.admissionService
      .candidateInternalCreate({
        ...this.internalForm.value,
        candidates: this.selected,
      })
      .subscribe(
        (response) => {
          if (response.status) {
            this.toastr.success(code.success.data_saved, code.success.success);
            this.router.navigate(['../'], { relativeTo: this.route });
          } else {
            this.error = response.message;

            swal.fire({
              title: 'Error',
              html: `<div>${response.message}</div>`,
              icon: 'error',
              confirmButtonColor: '#3085d6',
              allowOutsideClick: false,
              allowEscapeKey: false,
            });

            // this.toastr.danger(response.message);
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
