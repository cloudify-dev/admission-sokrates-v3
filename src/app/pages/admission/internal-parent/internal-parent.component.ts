import {Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef} from '@angular/core';
import {NbToastrService} from '@nebular/theme';
import {AuthService} from '../../../@core/api/auth.service';
import {PERMISSION_ADMISSION_INTERNAL} from '../../../@core/data/permissions';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {StudentService} from '../../../@core/api/student.service';
import {AcademicService} from '../../../@core/api/academic.service';
import {code} from '../../../@core/data/code';
import {AdmissionService} from '../../../@core/api/admission.service';
import {ActivatedRoute, Router} from '@angular/router';

@Component({
  selector: 'skr-internal-parent',
  templateUrl: './internal-parent.component.html',
  styleUrls: ['./internal-parent.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InternalParentComponent implements OnInit {

  permissions = {
    internal: PERMISSION_ADMISSION_INTERNAL,
  };

  loading = {
    students: false,
    schools: false,
    submit: false,
  };

  subscription = {
    students: null,
    schools: null,
    submit: null,
    check: null,
  };

  items = {
    students: [],
    schools: [],
  };

  form: FormGroup;
  isParent = true;

  constructor(
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    public authService: AuthService,
    private studentService: StudentService,
    private academicService: AcademicService,
    private admissionService: AdmissionService,
    private router: Router,
    private route: ActivatedRoute,
  ) { }

  ngOnInit(): void {
    this.initForm();
    this.check();
  }

  check(): void {
    if (this.subscription.check) {
      this.subscription.check.unsubscribe();
    }
    this.subscription.check =
      this
        .authService
        .check()
        .subscribe(res => {
          if (res.status) {
            this.isParent = res.data.roles.includes('ORANGTUA');
            this.getStudents();
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.ref.detectChanges();
        }, err => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.ref.detectChanges();
        });
  }

  initForm(): void {
    this.form = new FormGroup({
      student_id: new FormControl(null, Validators.required),
      academic_year: new FormControl(null, Validators.required),
      school_level_id: new FormControl(null, Validators.required),
      school_location_id: new FormControl(null, Validators.required),
      batch_id: new FormControl(null, Validators.required),
      form_code: new FormControl(null, Validators.required),
    });
  }

  getStudents(): void {
    if (this.subscription.students) {
      this.subscription.students.unsubscribe();
    }

    this.loading.students = true;
    this.subscription.students =
      this
        .studentService
        .admissionStudentInternal()
        .subscribe(res => {
          if (res.status) {
            this.items.students = res.data;
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.students = false;
          this.ref.detectChanges();
        }, err => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.students = false;
          this.ref.detectChanges();
        });
  }

  getSchools(): void {
    if (this.subscription.schools) {
      this.subscription.schools.unsubscribe();
    }

    this.loading.schools = true;
    this.subscription.schools =
      this
        .academicService
        .admissionSchoolDestinations()
        .subscribe(res => {
          if (res.status) {
            this.items.schools = res.data;
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.schools = false;
          this.ref.detectChanges();
        }, err => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.students = false;
          this.ref.detectChanges();
        });
  }

  onChangeStudent(item: any): void {
    this.form.controls['student_id'].setValue(item ? +item.student_id : null);

    if (item) {
      this.getSchools();
    }
  }

  onChangeSchoolDestination(item: any): void {
    this.form.controls['academic_year'].setValue(item ? item.academic_year_val : null);
    this.form.controls['school_level_id'].setValue(item ? +item.school_level_id : null);
    this.form.controls['school_location_id'].setValue(item ? +item.school_location_id : null);
    this.form.controls['batch_id'].setValue(item ? +item.batch_id : null);
    this.form.controls['form_code'].setValue(item ? item.form_code : null);
  }

  onSubmit(): void {
    if (this.subscription.submit) {
      this.subscription.submit.unsubscribe();
    }
    this.loading.submit = true;
    this.subscription.submit =
      this
        .admissionService
        .candidateInternalCreate({
          batch_id: this.form.value.batch_id,
          candidates: [{student_id: this.form.value.student_id}],
        })
        .subscribe(res => {
          if (res.status) {
            this.toastr.success(code.success.data_saved, code.success.success);
            this.router.navigate(['../information'], {relativeTo: this.route});
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.submit = false;
          this.ref.detectChanges();
        }, err => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.submit = false;
          this.ref.detectChanges();
        });
  }
}
