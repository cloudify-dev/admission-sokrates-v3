import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {FormArray, FormBuilder, FormControl, FormGroup, Validators} from '@angular/forms';
import {code} from '../../../../@core/data/code';
import {AcademicService} from '../../../../@core/api/academic.service';

@Component({
  selector: 'skr-teacher-subject-add',
  templateUrl: './teacher-subject-add.component.html',
  styleUrls: ['./teacher-subject-add.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TeacherSubjectAddComponent implements OnInit {

  loading = {
    save: false,
    periods: false,
  };

  subscription = {
    save: null,
    periods: null,
  };

  form: FormGroup;
  staffForm: FormArray;
  componentForm: FormArray;
  error = null;

  allPeriodSelected = false;

  flag = false;
  periods = [];

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private toastr: NbToastrService,
    private teacherSubjectService: AcademicService,
    private ref: ChangeDetectorRef,
    private fb: FormBuilder,
  ) { }

  ngOnInit(): void {
    this.initForm();
  }

  initForm() {
    this.form = new FormGroup({
      'academic_year': new FormControl(null, Validators.required),
      'period_id': new FormControl(null, Validators.required),
      'period_ids': new FormControl([], Validators.required),
      'staffs': this.fb.array([]),
    });
    this.staffForm = this.form.get('staffs') as FormArray;
    this.staffForm.push(this.newStaff());

    for (let iStaff = 0; iStaff < this.staffForm.length; iStaff++) {
      this.componentForm = this.staffForm.at(iStaff).get('components') as FormArray;
      this.componentForm.push(this.newComponent());
    }
  }

  newComponent() {
    return this.fb.group( {
      'school_level_relation_id': new FormControl(null, Validators.required),
      'school_location_id': new FormControl(null, Validators.required),
      'school_level_id': new FormControl(null, Validators.required),
      'year_level_id': new FormControl(null, Validators.required),
      'pathway_id': new FormControl(null, Validators.required),
      'subject_ids': new FormControl([]),
      'subjects': new FormControl([]),
      'class_ids': new FormControl([]),
      'classes': new FormControl([]),
    });
  }

  newStaff(): FormGroup {
    return new FormGroup({
      'staff_id': new FormControl(null, Validators.required),
      'components': this.fb.array([]),
    });
  }

  getComponents(i) {
    return (this.form.get('staffs') as FormArray).at(i).get('components') as FormArray;
  }

  addComponent(i) {
    this.getComponents(i).push(this.newComponent());
  }

  deleteComponent(i) {
    this.getComponents(i).removeAt(((this.form.get('staffs') as FormArray).at(i).get('components') as FormArray).length - 1);
  }

  addFieldValue() {
    this.staffForm.push(this.newStaff());
    this.componentForm = this.staffForm.at((this.staffForm.length - 1)).get('components') as FormArray;
    this.componentForm.push(this.newComponent());
  }

  deleteFieldValue() {
    this.staffForm.removeAt(this.staffForm.length - 1);
  }

  getPeriod() {
    this.periods = [];
    if (this.subscription.periods) {
      this.subscription.periods.unsubscribe();
    }

    this.loading.periods = true;
    this.subscription.periods =
      this
        .teacherSubjectService
        .getPeriodByAcademicYear({
          academic_year: this.form.get('academic_year').value,
        })
        .subscribe(response => {
          if (response.status) {
            this.periods = response.data;
          } else {
            this.error = response.message;
            this.toastr.danger(response.message);
          }
          this.loading.periods = false;
          this.ref.detectChanges();
        }, error => {
          this.loading.periods = false;
          this.error = code.error.internal_server_error;
          this.toastr.danger(code.error.internal_server_error, code.error.error);
        });
  }

  onChangeAcademicYear(item) {
    this.form.controls['academic_year'].setValue(item ? item.academic_year : null);
    this.allPeriodSelected = false;
    this.form.controls['period_ids'].setValue([]);
    if (item) {
      this.getPeriod();
    }
  }

  onCheckAllPeriod() {
    this.periods.forEach(i => {
      i.checked = this.allPeriodSelected;
    });

    this.onValidatePeriod();
  }

  periodsChecked(): boolean {
    return this.periods.filter(i => i.checked).length > 1;
  }

  onCheckPeriod() {
    this.allPeriodSelected = this.periods.filter(i => i.checked === true).length === this.periods.length;

    this.onValidatePeriod();
  }

  onValidatePeriod() {
    const isCheckedPeriod = this.periods.find(i => i.checked) || null;
    const checkedPeriod = this.periods
      .filter(i => i.checked === true)
      .map(i => {
        return {
          period_id: +i.period_id,
        };
      });

    this.form.controls['period_id'].markAsTouched();
    if (this.allPeriodSelected) {
      this.form.controls['period_id'].setValue(checkedPeriod[0].period_id);
    } else {
      this.form.controls['period_id'].setValue(isCheckedPeriod ? checkedPeriod[0].period_id : null);
    }

    this.form.controls['period_ids'].markAsTouched();
    this.form.controls['period_ids'].setValue(isCheckedPeriod ? this.periods.filter(i => i.checked === true).map(i => +i.period_id) : []);
  }

  onChangeTeacher(item, i) {
    this.staffForm.markAsTouched();
    this.staffForm.at(i).patchValue({
      staff_id: item ? +item.staff_id : null,
    });
  }

  onChangeSchoolLevelAndLocation(item, i, j) {
    this.componentForm.markAsTouched();
    const component = (this.form.get('staffs') as FormArray).at(i).get('components') as FormArray;
    if (item) {
      component.at(j).patchValue({
        school_location_id: item ? item.school_location_id : null,
        school_level_id: item ? item.school_level_id : null,
      });
    } else {
      component.at(j).patchValue({
        school_location_id: null,
        school_level_id: null,
        school_level_relation_id: null,
        year_level_id: null,
        pathway_id: null,
        subject_ids: [],
        class_ids: [],
      });
    }
  }

  onChangeYearLevel(item, i, j): void {
    this.componentForm.markAsTouched();
    const component =  (this.form.get('staffs') as FormArray).at(i).get('components') as FormArray;
    if (item) {
      component.at(j).patchValue({
        school_level_relation_id: item ? item.school_level_relation_id : null,
        year_level_id: item ? item.year_level_id : null,
        pathway_id: item ? item.pathway_id : null,
      });
    } else {
      component.at(j).patchValue({
        school_level_relation_id: null,
        year_level_id: null,
        pathway_id: null,
        subject_ids: [],
        class_ids: [],
      });
    }
  }

  onChangeSubject(item, i, j): void {
    this.componentForm.markAsTouched();
    const component =  (this.form.get('staffs') as FormArray).at(i).get('components') as FormArray;
    if (item) {
      const periodIds = this.form.get('period_ids').value;
      const subjectIds = [];
      periodIds.forEach(periodId => {
        subjectIds.push(
          ...item
            .subjects
            .filter(subject => +subject.period_id === +periodId)
            .map(subject => +subject.subject_id));
      });

      component.at(j).patchValue({
        subject_ids: subjectIds,
        subjects: item.subjects,
      });

    } else {
      component.at(j).patchValue({
        subject_ids: [],
        class_ids: [],
        subjects: [],
        classes: [],
      });
    }
  }

  onChangeClass(item, i, j): void {
    this.componentForm.markAsTouched();
    const component =  (this.form.get('staffs') as FormArray).at(i).get('components') as FormArray;
    if (item) {

      const periodIds = this.form.get('period_ids').value;
      const classIds = [];

      periodIds.forEach(periodId => {
        classIds.push(
          ...item
            .classes
            .filter(subject => +subject.period_id === +periodId)
            .map(subject => +subject.class_id));
      });

      component.at(j).patchValue({
        class_ids: classIds,
        classes: item.classes,
      });
    } else {
      component.at(j).patchValue({
        class_ids: [],
        classes: [],
      });
    }
  }

  onCancel(): void {
    this.router.navigate([`../`], {relativeTo: this.route});
  }

  onSubmit(): void {
    if (this.subscription.save) {
      this.subscription.save.unsubscribe();
    }
    this.loading.save = true;
    this.subscription.save =
      this
        .teacherSubjectService
        .teacherSubjectCreate({
          academic_year: this.form.controls['academic_year'].value,
          period_ids: this.form.controls['period_ids'].value,
          staffs: this.form.controls['staffs'].value,
        })
        .subscribe(response => {
          if (response.status) {
            this.toastr.success(code.success.data_saved, code.success.success);
            this.router.navigate(['../'], {relativeTo: this.route});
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
}
