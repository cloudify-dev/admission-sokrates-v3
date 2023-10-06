import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {AcademicService} from '../../../../@core/api/academic.service';
import {code} from '../../../../@core/data/code';

@Component({
  selector: 'skr-teacher-subject-edit',
  templateUrl: './teacher-subject-edit.component.html',
  styleUrls: ['./teacher-subject-edit.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TeacherSubjectEditComponent implements OnInit {

  loading = {
    init: false,
    save: false,
  };
  subscription = {
    init: null,
    save: null,
  };
  form: FormGroup;
  error = null;
  teacherSubjectId = null;
  data = null;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private toastr: NbToastrService,
    private teacherSubjectService: AcademicService,
    private ref: ChangeDetectorRef,
  ) { }

  ngOnInit(): void {
    this.initForm();
    this.route.params
      .subscribe(params => {
        this.teacherSubjectId = +params.teacher_subject_id;
        this.getTeacherSubject(this.teacherSubjectId);
      });
  }

  initForm() {
    this.form = new FormGroup({
      'class_id': new FormControl(null, Validators.required),
      'class_name': new FormControl(null),
      'academic_year': new FormControl({value: null, disabled: true}),
      'period_id': new FormControl(null, Validators.required),
      'period_name': new FormControl({value: null, disabled: true}),
      'subject_id': new FormControl(null, Validators.required),
      'staff_id': new FormControl(null, Validators.required),
      'staff_name': new FormControl({value: null, disabled: true}),
      'school_level_id': new FormControl(null, Validators.required),
      'school_location_id': new FormControl(null, Validators.required),
      'school_short_name': new FormControl(null),
      'pathway_id': new FormControl(null, Validators.required),
      'year_level_id': new FormControl(null, Validators.required),
      'year_level_name': new FormControl(null),
      'subject_name': new FormControl(null, Validators.required),
    });
  }

  getTeacherSubject(id: number): void {
    if (this.subscription.init) {
      this.subscription.init.unsubscribe();
    }
    this.loading.init = true;
    this.subscription.init =
    this
      .teacherSubjectService
      .teacherSubjectDetail(id)
      .subscribe(response => {
        if (response.status) {
          this.data = response.data;
          this.form.patchValue({
            academic_year: this.data.academic_year,
            period_id: this.data.period_id,
            period_name: this.data.period_name,
            staff_id: this.data.staff_id,
            staff_name: this.data.staff_name,
            school_level_id: this.data.school_level_id,
            school_location_id: this.data.school_location_id,
            school_short_name: this.data.school_short_name,
            year_level_id: this.data.year_level_id,
            year_level_name: this.data.year_level_name,
            subject_id: this.data.subject_id,
            subject_name: this.data.subject_name,
            class_id: this.data.class_id,
            class_name: this.data.class_name,
            pathway_id: this.data.pathway_id,
          });
        } else {
          this.error = response.message;
          this.toastr.danger(response.message);
        }
        this.loading.init = false;
        this.ref.detectChanges();
      }, error => {
        this.loading.init = false;
        this.error = code.error.internal_server_error;
        this.toastr.danger(code.error.internal_server_error, code.error.error);
      });
  }

  onChangeSchoolLevelAndLocation(item) {
    this.form.controls['school_location_id'].markAsTouched();
    this.form.controls['school_location_id'].setValue(item ? +item.school_location_id : null);

    this.form.controls['school_level_id'].markAsTouched();
    this.form.controls['school_level_id'].setValue(item ? +item.school_level_id : null);

    if (!this.data) {
      this.form.controls['year_level_id'].setValue(null);
      this.form.controls['pathway_id'].setValue(null);
    }
  }

  onChangeYearLevel(item) {
    this.form.controls['year_level_id'].markAsTouched();
    this.form.controls['year_level_id'].setValue(item ? +item.year_level_id : null);

    this.form.controls['pathway_id'].markAsTouched();
    this.form.controls['pathway_id'].setValue(item ? +item.pathway_id : null);
  }

  onChangeSubject(item) {
    this.form.controls['subject_id'].markAsTouched();
    this.form.controls['subject_id'].setValue(item ? +item.subject_id : null);
  }

  onChangeClass(item) {
    this.form.controls['class_id'].markAsTouched();
    this.form.controls['class_id'].setValue(item ? +item.class_id : null);
  }

  onSubmit(): void {
    if (this.form.invalid)
      return;
    this.loading.save = true;
    this.subscription.save =
      this
        .teacherSubjectService
        .teacherSubjectUpdate(
          this.teacherSubjectId,
          this.form.value,
        )
        .subscribe(response => {
          if (response.status) {
            this.toastr.success(code.success.data_saved, code.success.success);
            this.onCancel();
          } else {
            this.error = response.message;
            this.toastr.danger(response.message);
          }
          this.loading.save = false;
          this.ref.detectChanges();
        }, error => {
          this.loading.save = false;
          this.error = code.error.internal_server_error;
          this.toastr.danger(code.error.internal_server_error, code.error.error);
        });
  }

  onCancel(): void {
    this.router.navigate([`../../`], {relativeTo: this.route});
  }
}
