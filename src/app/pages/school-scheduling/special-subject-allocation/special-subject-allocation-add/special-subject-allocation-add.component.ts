import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {FormArray, FormControl, FormGroup, Validators} from '@angular/forms';
import {AcademicService} from '../../../../@core/api/academic.service';
import {NbToastrService} from '@nebular/theme';
import {code} from '../../../../@core/data/code';
import {ActivatedRoute, Router} from '@angular/router';
import {LocalStorageService} from '../../../../@core/utils/local-storage.service';
import {TranslateService} from '@ngx-translate/core';
@Component({
  selector: 'skr-special-subject-allocation-add',
  templateUrl: './special-subject-allocation-add.component.html',
  styleUrls: ['./special-subject-allocation-add.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SpecialSubjectAllocationAddComponent implements OnInit {

  form: FormGroup;

  validation = {
    is_generated: false,
    is_selected: false,
    is_valid: true,
    period: false,
  };

  loading = {
    save: false,
    students: false,
    period: false,
  };

  subscriber = {
    save: null,
    students: null,
    period: null,
  };

  isAllPeriod = false;

  subjects = [];
  students = [];
  periods = [];
  specialSubjectList = [];
  allPeriodsChecked = false;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private academicService: AcademicService,
    private ref: ChangeDetectorRef,
    private toastr: NbToastrService,
    private localStorageService: LocalStorageService,
    private translateService: TranslateService,
  ) { }

  ngOnInit(): void {
    this.initForm();
  }

  initForm(): void {
    this.form = new FormGroup({
      academic_year: new FormControl(null, Validators.required),
      periods: new FormControl([], Validators.required),
      period_ids: new FormControl([]),
      school_id: new FormControl(null, Validators.required),
      school_level_id: new FormControl(null, Validators.required),
      school_location_id: new FormControl(null, Validators.required),
      year_level_id: new FormControl(null, Validators.required),
      pathway_id: new FormControl(null, Validators.required),
      subjects: new FormControl(null, Validators.required),
      number_of_class: new FormControl({value: null, disabled: true}, Validators.required),
      classes: new FormArray([]),
      is_add_from_existing: new FormControl(false),
    });
  }

  onChangeAcademicYear(item): void {
    this.form.get('academic_year').markAsTouched();
    this.form.get('academic_year').setValue(item ? item.academic_year : null);

    this.form.get('periods').setValue([]);
    this.periods = [];

    // Eko 2 May 23, ditambahkan karena ketika ganti academic year, malah jadi bugs
    this.validation.period = false;

    this.getPeriodByAcademicYear();

    this.form.get('school_id').setValue(null);
    this.form.get('school_level_id').setValue(null);
    this.form.get('school_location_id').setValue(null);
    this.form.get('year_level_id').setValue(null);
    this.form.get('pathway_id').setValue(null);
    this.form.get('subjects').setValue([]);
    this.form.get('number_of_class').setValue(null);
    this.onGetClassForm().clear();
    this.allPeriodsChecked = false;
  }

  onCheckAllPeriods(checked): void {
    this.periods.forEach(period => period.checked = checked);
    this.validation.period = this.periods.filter(i => i.checked === true).length > 0;
    this.validateCheckedPeriods();
  }

  onCheckPeriod(checked, id): void {
    this.periods.find(period => period.period_id === id).checked = checked;
    this.validation.period = this.periods.filter(i => i.checked === true).length > 0;
    this.validateCheckedPeriods();
  }

  validateCheckedPeriods(): void {
    const checkedPeriods = this.periods.filter(period => period.checked === true);
    this.allPeriodsChecked = this.periods.length === checkedPeriods.length;

    this.form.controls['periods'].markAsTouched();
    this.form.controls['periods'].setValue(checkedPeriods);

    this.form.controls['period_ids'].setValue(checkedPeriods.map(period => +period.period_id));

    if (checkedPeriods.length === 0) {
      this.form.controls['school_id'].setValue(null);
      this.form.controls['school_level_id'].setValue(null);
      this.form.controls['school_location_id'].setValue(null);
      this.form.controls['year_level_id'].setValue(null);
      this.form.controls['pathway_id'].setValue(null);
      this.form.controls['subjects'].setValue([]);
      this.form.get('number_of_class').setValue(null);
      this.onGetClassForm().clear();
    }
  }

  onChangeSchoolLevelAndLocation(item): void {
    this.form.get('school_id').markAsTouched();
    this.form.get('school_id').setValue(item ? item.school_id : null);

    this.form.get('school_level_id').markAsTouched();
    this.form.get('school_level_id').setValue(item ? item.school_level_id : null);

    this.form.get('school_location_id').markAsTouched();
    this.form.get('school_location_id').setValue(item ? item.school_location_id : null);

    this.form.get('year_level_id').setValue(null);
    this.form.get('pathway_id').setValue(null);
    this.form.get('subjects').setValue([]);
    this.form.get('number_of_class').setValue(null);
    this.onGetClassForm().clear();
  }

  onChangeYearLevel(item): void {
    this.form.get('pathway_id').markAsTouched();
    this.form.get('pathway_id').setValue(item ? +item.pathway_id : null);

    this.form.get('year_level_id').markAsTouched();
    this.form.get('year_level_id').setValue(item ? item.year_level_id : null);

    this.form.get('subjects').setValue([]);
    this.form.get('number_of_class').setValue(null);
    this.onGetClassForm().clear();
  }

  onChangeSpecialSubject(item): void {
    this.subjects = item;
    this.form.get('subjects').setValue(item || []);
    item.length === 0 ? this.form.get('number_of_class').disable() : this.form.get('number_of_class').enable();
    this.form.get('number_of_class').setValue(null);
    this.onGetClassForm().clear();
  }

  onGenerateClasses(): void {
    this.onGetClassForm().clear();
    for (let i = 0; i < this.subjects.length; i++) {
      for (let j = 0; j < this.form.controls['number_of_class'].value; j++) {
        this.onPushClass(this.subjects[i]);
      }
    }
  }

  onGetClassForm(): FormArray {
    return this.form.controls['classes'] as FormArray;
  }

  getPeriodByAcademicYear(): void {
    if (this.subscriber.period) {
      this.subscriber.period.unsubscribe();
    }
    this.loading.period = true;
    this.subscriber.period =
      this
        .academicService
        .getPeriodByAcademicYear({
          academic_year: this.form.value.academic_year,
        })
        .subscribe(res => {
          if (res.status) {
            this.periods = res.data;
            this.periods.forEach(i => {
              i.checked = false;
            });
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.period = false;
          this.ref.detectChanges();
        }, err => {
          this.loading.period = false;
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.ref.detectChanges();
        });
  }

  onPushClass(subject: any): void {
    this.onGetClassForm().push(new FormGroup({
      subject_id: new FormControl(subject.subject_id),
      subject_master_id: new FormControl(subject.subject_master_id),
      subject_code: new FormControl(subject.subject_code),
      subject_name: new FormControl(subject.subject_name),
      class_name: new FormControl(null, Validators.required),
      room_id: new FormControl(null),
      staff_id: new FormControl(null, Validators.required),
      class_ids: new FormControl([]),
      students: new FormControl([]),
      selected_students: new FormControl([], Validators.required),
      selected: new FormControl(null),
      unselected: new FormControl(null),
      is_selected: new FormControl(false),
      is_checked_all: new FormControl(false),
    }));
  }

  onPopClass(index: number): void {
    this.onGetClassForm().removeAt(index);
  }

  getStudents(index): void {
    if (
      this.onGetClassForm().at(index).get('class_ids').value.length === 0
    ) {
      this.onGetClassForm().at(index).get('students').setValue([]);
      return;
    }

    if (this.subscriber.students) {
      this.subscriber.students.unsubscribe();
    }
    this.loading.students = true;
    this.subscriber.students =
      this
        .academicService
        .generateStudentsForSpecialSubjectAllocation({
          academic_year: this.form.value.academic_year,
          period_id: this.form.value.period_ids || [],
          school_level_id: this.form.value.school_level_id,
          school_location_id: this.form.value.school_location_id,
          year_level_id: this.form.value.year_level_id,
          pathway_id: this.form.value.pathway_id,
          class_ids: this.onGetClassForm().at(index).get('class_ids').value,
        })
        .subscribe(res => {
          if (res.status) {
            this.onGetClassForm().at(index).patchValue({
              selected: 0,
              unselected: res.data.length || 0,
              students: res.data,
            });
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

  onChangeRoom(item: any, index: number): void {
    this.onGetClassForm().at(index).get('room_id').setValue(item ? item.room_id : null);
  }

  onChangeClass(item: any, index: number): void {
    const classes = item.length > 0 ? [...new Set(item.map(i => i.classes).flat())] : [];
    const classIds = [];
    const periodIds = this.form.get('period_ids').value;
    if (classes.length > 0) {
      periodIds.forEach(periodId => {
        classIds.push(...classes
          .filter((i: {period_id: number, class_id: number}) => +i.period_id === +periodId)
          .map((i: {period_id: number, class_id: number})  => +i.class_id));
      });
    }

    this.onGetClassForm().at(index).get('class_ids').setValue(classIds);
    this.isAllPeriod = this.form.controls['periods'].value.length === this.periods.length;
    this.getStudents(index);
  }

  onChangeTeacher(item: any, index: number): void {
    this.onGetClassForm().at(index).get('staff_id').setValue(item ? item.staff_id : null);
  }

  onCheckAllStudent(item: any, index: number): void {
    const students = this.onGetClassForm().at(index).get('students').value;
    students.forEach(i => {
      i.is_checked = item;
    });
    this.onGetClassForm().at(index).get('selected_students').setValue(students.filter(i => i.is_checked === true));
    this.onGetClassForm().at(index).get('selected').setValue(students.filter(i => i.is_checked === true).length);
    this.onGetClassForm().at(index).get('unselected').setValue(students.filter(i => i.is_checked === false).length);
  }

  onCheckStudent(item: any, classIndex: number, studentIndex: number): void {
    const students = this.onGetClassForm().at(classIndex).get('students').value;
    students[studentIndex].is_checked = item;
    this.onGetClassForm().at(classIndex).get('selected_students').setValue(students.filter(i => i.is_checked === true));
    this.onGetClassForm().at(classIndex).get('selected').setValue(students.filter(i => i.is_checked === true).length);
    this.onGetClassForm().at(classIndex).get('unselected').setValue(students.filter(i => i.is_checked === false).length);
    this.onGetClassForm().at(classIndex).get('is_checked_all').setValue(students.filter(i => i.is_checked === true).length === students.length);
  }

  onClickCancel(): void {
    this.router.navigate(['../'], {relativeTo: this.route});
  }

  onClickSave(): void {
    if (this.subscriber.save) {
      this.subscriber.save.unsubscribe();
    }
    this.loading.save = true;
    this.subscriber.save =
      this
        .academicService
        .createSpecialSubjectAllocation(this.form.value)
        .subscribe(res => {
          if (res.status) {
            this.translateService.get('other.special_subject')
              .subscribe(text => {
                this.toastr.success(text.add_data_success, code.success.success);
                this.onClickCancel();
              });
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.save = false;
          this.ref.detectChanges();
        }, err => {
          this.loading.save = false;
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.ref.detectChanges();
        });
  }

}

