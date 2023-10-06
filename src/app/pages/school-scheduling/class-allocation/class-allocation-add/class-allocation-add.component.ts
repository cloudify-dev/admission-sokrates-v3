import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit, ViewChild} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {NbToastrService} from '@nebular/theme';
import {ActivatedRoute, Router} from '@angular/router';
import {AcademicService} from '../../../../@core/api/academic.service';
import {ReligionService} from '../../../../@core/api/religion.service';
import {code} from '../../../../@core/data/code';

@Component({
  selector: 'skr-class-allocation-add',
  templateUrl: './class-allocation-add.component.html',
  styleUrls: ['./class-allocation-add.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ClassAllocationAddComponent implements OnInit {

  @ViewChild('tableStudentList') table: any;

  loading = {
    period: false,
    religion: false,
    first_year_level_order_numbers: false,
    classes: false,
    save: false,
    students: false,
  };

  subscriber = {
    period: null,
    religion: null,
    first_year_level_order_numbers: null,
    classes: null,
    save: null,
    students: null,
  };

  validation = {
    class: false,
  };

  form: FormGroup;

  allPeriodsChecked = false;
  periods = [];

  masterStudentList = [];
  masterClassList = [];
  allClassesValid = false;
  numberOfClass = null;

  firstYearLevelOrderNumbers = null;
  religions = [];

  constructor(
    private academicService: AcademicService,
    private ref: ChangeDetectorRef,
    private router: Router,
    private route: ActivatedRoute,
    private toastr: NbToastrService,
    private religionService: ReligionService,
  ) { }

  ngOnInit(): void {
    this.initForm();
    // this.getReligions();
  }

  initForm(): void {
    this.form = new FormGroup({
      'academic_year': new FormControl(null, Validators.required),
      'angkatan': new FormControl(null),
      'periods': new FormControl([], Validators.required),
      'period_ids': new FormControl([]),
      'school_level_relation_id': new FormControl(null),
      'school_id': new FormControl(null),
      'order_number': new FormControl(null),
      'school_location_id': new FormControl(null, Validators.required),
      'school_level_id': new FormControl(null, Validators.required),
      'year_level_id': new FormControl(null, Validators.required),
      'pathway_id': new FormControl(null, Validators.required),

      'is_first_year_level': new FormControl(false),

      'previous_school_location_ids': new FormControl([]),

      'other_school_location_checked': new FormControl(false),
      'other_school_location_ids': new FormControl([]),

      'number_of_class': new FormControl(null, Validators.compose([Validators.min(1), Validators.required])),

      'classes': new FormControl([], Validators.required),

      'rules_religion_checked': new FormControl(false, Validators.required),
      'rules_gender_checked': new FormControl(false, Validators.required),
      'rules_sibling_checked': new FormControl(false, Validators.required),
    });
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
              i.checked = true;
            });
            this.form.get('periods').setValue(this.periods);
            this.form.get('period_ids').setValue(this.periods.map(i => +i.period_id));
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

  getFirstYearLevelOrderNumbers(): void {

    if (
      !this.form.controls['school_level_id'].value
      || !this.form.controls['school_location_id'].value
    ) {
      return;
    }

    if (this.subscriber.first_year_level_order_numbers) {
      this.subscriber.first_year_level_order_numbers.unsubscribe();
    }
    this.loading.first_year_level_order_numbers = true;
    this.subscriber.first_year_level_order_numbers =
      this
        .academicService
        .getFirstYearLevelOrderNumbers(
          {
            school_level_id: this.form.controls['school_level_id'].value,
            school_location_id: this.form.controls['school_location_id'].value,
          },
        )
        .subscribe(res => {
          if (res.status) {
            this.firstYearLevelOrderNumbers = res.data;
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.first_year_level_order_numbers = false;
          this.ref.detectChanges();
        }, err => {
          this.loading.first_year_level_order_numbers = false;
          this.toastr.danger(code.error.internal_server_error);
          this.ref.detectChanges();
        });
  }

  getReligions(): void {
    if (this.subscriber.religion) {
      this.subscriber.religion.unsubscribe();
    }
    this.loading.religion = true;
    this.subscriber.religion =
      this
        .religionService
        .getReligions()
        .subscribe(res => {
          if (res.status) {
            this.religions = res.data.slice();
            for (let i = 0; i < this.religions.length; i++) {
              this.religions[i].checked = false;
              this.religions[i].max = 0;
            }
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.religion = false;
          this.ref.detectChanges();
        }, err => {
          this.loading.religion = false;
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.ref.detectChanges();
        });
  }

  onCheckReligion(item, index): void {
    this.religions[index].max = 0;
  }

  onChangeAcademicYear(item): void {
    this.form.controls['academic_year'].markAsTouched();
    this.form.controls['academic_year'].setValue(item ? item.academic_year : null);

    this.form.controls['angkatan'].markAsTouched();
    this.form.controls['angkatan'].setValue(item ? item.angkatan : null);

    this.getPeriodByAcademicYear();

    this.resetPeriods();
    this.form.controls['school_level_relation_id'].setValue(null);
    this.form.controls['school_id'].setValue(null);
    this.form.controls['school_level_id'].setValue(null);
    this.form.controls['school_location_id'].setValue(null);
    this.form.controls['year_level_id'].setValue(null);
    this.form.controls['pathway_id'].setValue(null);
    this.form.controls['is_first_year_level'].setValue(false);
    this.form.controls['number_of_class'].setValue(null);
    this.form.controls['classes'].setValue([]);
  }

  resetPeriods(): void {
    this.form.controls['periods'].setValue([]);

    this.allPeriodsChecked = false;
    this.periods = [];
  }

  onCheckAllPeriods(checked): void {
    this.periods.forEach(period => period.checked = checked);
    this.form.get('period_ids').setValue(this.periods.filter(period => period.checked === true).map(period => +period.period_id));
    this.validateCheckedPeriods();
  }

  onCheckPeriod(checked, id): void {
    this.periods.find(period => period.period_id === id).checked = checked;
    this.form.get('period_ids').setValue(this.periods.filter(period => period.checked === true).map(period => +period.period_id));
    this.validateCheckedPeriods();
  }

  validateCheckedPeriods(): void {
    const checkedPeriods = this.periods.filter(period => period.checked === true);
    this.allPeriodsChecked = this.periods.length === checkedPeriods.length;

    this.form.controls['periods'].markAsTouched();
    this.form.controls['periods'].setValue(checkedPeriods);

    if (checkedPeriods.length === 0) {
      this.form.controls['school_level_relation_id'].setValue(null);
      this.form.controls['school_id'].setValue(null);
      this.form.controls['school_level_id'].setValue(null);
      this.form.controls['school_location_id'].setValue(null);
      this.form.controls['year_level_id'].setValue(null);
      this.form.controls['pathway_id'].setValue(null);
      this.form.controls['is_first_year_level'].setValue(false);
      this.form.controls['number_of_class'].setValue(null);
      this.form.controls['classes'].setValue([]);
    }
  }

  onChangeSchoolLevelAndLocation(item): void {
    this.form.controls['school_level_id'].markAsTouched();
    this.form.controls['school_level_id'].setValue(item ? item.school_level_id : null);

    this.form.controls['school_location_id'].markAsTouched();
    this.form.controls['school_location_id'].setValue(item ? item.school_location_id : null);

    this.form.controls['school_level_relation_id'].markAsTouched();
    this.form.controls['school_level_relation_id'].setValue(item ? item.school_level_relation_id : null);

    this.form.controls['school_id'].markAsTouched();
    this.form.controls['school_id'].setValue(item ? item.school_id : null);

    this.form.controls['year_level_id'].setValue(null);
    this.form.controls['pathway_id'].setValue(null);
    this.form.controls['is_first_year_level'].setValue(false);
    this.form.controls['number_of_class'].setValue(null);
    this.form.controls['classes'].setValue([]);
    this.getFirstYearLevelOrderNumbers();
  }

  onChangeYearLevel(item): void {
    this.form.controls['year_level_id'].markAsTouched();
    this.form.controls['year_level_id'].setValue(item ? item.year_level_id : null);

    this.form.controls['pathway_id'].markAsTouched();
    this.form.controls['pathway_id'].setValue(item ? item.pathway_id : null);

    this.form.controls['order_number'].markAsTouched();
    this.form.controls['order_number'].setValue(item ? +item.order_number : null);

    if (item) {
      if (this.firstYearLevelOrderNumbers.order_number === +item.order_number) {
        this.form.controls['is_first_year_level'].setValue(true);
      } else {
        this.form.controls['is_first_year_level'].setValue(false);
      }
    }

    this.form.controls['number_of_class'].setValue(null);
    this.form.controls['classes'].setValue([]);
  }

  onChangePreviousSchoolLocation(item): void {
    this.form.controls['previous_school_location_ids'].markAsTouched();
    this.form.controls['previous_school_location_ids'].setValue(item ? item.map(i => i.school_location_id) : []);

    this.form.controls['number_of_class'].setValue(null);
    this.form.controls['classes'].setValue([]);
  }

  otherSchoolLocationChecked(item): void {
    this.form.controls['other_school_location_checked'].markAsTouched();
    this.form.controls['other_school_location_checked'].setValue(item);
  }

  onChangeOtherSchoolLocation(item): void {
    this.form.controls['other_school_location_ids'].markAsTouched();
    this.form.controls['other_school_location_ids'].setValue(item ? item.map(i => i.school_location_id) : []);

    this.form.controls['number_of_class'].setValue(null);
    this.form.controls['classes'].setValue([]);
  }

  onInputNumberOfClass(): void {
    this.form.controls['number_of_class'].setValue(this.numberOfClass);
  }

  getClasses(): void {
    if (this.subscriber.classes) {
      this.subscriber.classes.unsubscribe();
    }

    this.loading.classes = true;
    this.subscriber.classes =
      this
        .academicService
        .getClasses({
          academic_year: this.form.get('academic_year').value,
          periods: this.form.get('periods').value,
          school_level_id: this.form.get('school_level_id').value,
          school_location_id: this.form.get('school_location_id').value,
          year_level_id: this.form.get('year_level_id').value,
        })
        .subscribe(res => {
          if (res.status) {
            this.masterClassList = res.data.slice();
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.classes = false;
          this.ref.detectChanges();
        }, err => {
          this.loading.classes = false;
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.ref.detectChanges();
        });
  }

  onGenerateClasses(): void {
    if (this.subscriber.students) {
      this.subscriber.students.unsubscribe();
    }
    this.loading.students = true;
    this.subscriber.students =
      this
        .academicService
        .generateStudents({
          academic_year: this.form.value.academic_year,
          periods: this.form.value.periods.map(i => i.period_id),
          school_level_id: this.form.value.school_level_id,
          school_location_id: this.form.value.school_location_id,
          year_level_id: this.form.value.year_level_id,
          pathway_id: this.form.value.pathway_id,
          previous_school_location_ids: this.form.value.previous_school_location_ids,
          other_school_location_ids: this.form.value.other_school_location_ids,
          is_first_year_level: this.form.value.is_first_year_level,
          number_of_class: this.form.value.number_of_class,
          is_edit: false,

          rules_religion_checked: this.form.value.rules_religion_checked,
          rules_max_religions: this.religions,
          rules_gender_checked: this.form.value.rules_gender_checked,
          rules_sibling_checked: this.form.value.rules_sibling_checked,
        })
        .subscribe(res => {
          if (res.status) {

            this.resetClass();
            this.masterStudentList = res.data;

            const classes = [];
            for (let i = 0; i < this.form.get('number_of_class').value; i++) {
              classes.push(this.newClass(i + 1));
              for (const student of this.masterStudentList) {
                classes[i].value.students.push({
                  class_id: student.class_id,
                  class_name: student.class_name,
                  class_member_id: student.class_member_id,
                  nis: student.nis,
                  gender: student.gender,
                  religion_id: student.religion_id,
                  religion_name: student.religion_name,
                  student_id: student.student_id,
                  student_name: student.student_name,
                  checked: false,
                  disabled: false,
                });
              }
            }

            this.form.controls['classes'].setValue(classes);
            this.getClasses();
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.students = false;
          this.ref.detectChanges();
        }, err => {
          this.loading.students = false;
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.ref.detectChanges();
        });
  }

  newClass(generatedClassIdx): FormGroup {
    return new FormGroup({
      'generated_class_id': new FormControl(generatedClassIdx),
      'class_name': new FormControl(null, Validators.required),
      'room_id': new FormControl(null),
      'staff_id': new FormControl(null, Validators.required),
      'co_staff_id': new FormControl(null),
      'all_students_checked': new FormControl(false),
      'disabled': new FormControl(false),
      'students': new FormControl([]),
    });
  }

  onCheckRulesReligion(item): void {
    this.form.controls['rules_religion_checked'].markAsTouched();
    this.form.controls['rules_religion_checked'].setValue(item);
  }

  onCheckRulesGender(item): void {
    this.form.controls['rules_gender_checked'].markAsTouched();
    this.form.controls['rules_gender_checked'].setValue(item);
  }

  onCheckRulesSibling(item): void {
    this.form.controls['rules_sibling_checked'].markAsTouched();
    this.form.controls['rules_sibling_checked'].setValue(item);
  }

  resetClass(): void {
    const classLength = this.form.get('classes').value;
    if (classLength > 0) {
      for (let idx = 0; idx < classLength; idx++) {
        for (let i = 0; i < this.masterStudentList.length; i++) {
          if (this.masterStudentList[i].generated_class_id === this.form.get('classes').value[idx].get('generated_class_id').value) {
            this.masterStudentList[i].generated_class_id = null;
          }
        }
        this.form.get('classes').value.splice(idx, 1);
      }
    }
  }

  onClickRemoveClass(idx): void {
    for (let i = 0; i < this.masterStudentList.length; i++) {
      if (this.masterStudentList[i].generated_class_id === this.form.get('classes').value[idx].get('generated_class_id').value) {
        this.masterStudentList[i].generated_class_id = null;
      }
    }
    this.form.get('classes').value.splice(idx, 1);

  }

  onValidateClass(): void {
    const classes = this.form.controls['classes'].value;
    for (const c of classes) {
      const students = c.controls['students'].value.filter(i => i.checked === true);
      if (c.invalid || students.length === 0) {
        this.validation.class = false;
        break;
      }
      this.validation.class = true;
    }
    this.ref.detectChanges();
  }

  onChangeClassName(item, idx): void {
    this.validateClasses(idx);
    this.onValidateClass();
  }

  onChangeRoom(item, idx): void {
    this.form.get('classes').value[idx].controls['room_id'].markAsTouched();
    this.form.get('classes').value[idx].controls['room_id'].setValue(item ? +item.room_id : null);

    this.validateClasses(idx);
    this.onValidateClass();
  }

  onChangeHomeroomTeacher(item, idx): void {
    this.form.get('classes').value[idx].controls['staff_id'].markAsTouched();
    this.form.get('classes').value[idx].controls['staff_id'].setValue(item ? +item.staff_id : null);

    this.validateClasses(idx);
    this.onValidateClass();
  }

  onChangeCoHomeroomTeacher(item, idx): void {
    this.form.get('classes').value[idx].controls['co_staff_id'].markAsTouched();
    this.form.get('classes').value[idx].controls['co_staff_id'].setValue(item ? +item.staff_id : null);

    this.validateClasses(idx);
    this.onValidateClass();
  }

  onCheckAllStudents(item, generatedClassId, classIndex): void {
    const classes = this.form.get('classes').value;
    const currentClass = classes[classIndex].value;
    if (item) {
      for (let i = 0; i < currentClass.students.length; i++) {
        currentClass.students[i].generated_class_id = generatedClassId;
        currentClass.students[i].checked = true;
      }
    } else {
      for (let i = 0; i < currentClass.students.length; i++) {
        currentClass.students[i].generated_class_id = null;
        currentClass.students[i].checked = false;
      }
    }
    currentClass.all_students_checked = item;
    for (let i = 0; i < classes.length; i++) {
      if (i !== classIndex) {
        classes[i].value.disabled = item;
        this.ref.detectChanges();
        const students = classes[i].value.students;
        for (let j = 0; j < students.length; j++) {
          students[j].disabled = item;
        }
      }
    }
    this.onValidateClass();
    this.ref.detectChanges();
  }

  onCheckStudent(item, generatedClassId, classIndex, studentIndex): void {
    const classes = this.form.value.classes[classIndex].value;
    if (classes.generated_class_id === generatedClassId) {
      classes.students[studentIndex].generated_class_id = generatedClassId;
      classes.students[studentIndex].checked = item;
    } else {
      classes.students[studentIndex].generated_class_id = null;
      classes.students[studentIndex].checked = item;
    }
    this.validateClasses(classIndex, studentIndex);
    this.onValidateClass();
  }

  validateClasses(classIndex: number, studentIndex: number = null): void {
    const classes = this.form.get('classes').value;
    for (let i = 0; i < classes.length; i++) {
      // validate checked student
      if (studentIndex !== null) {
        const students = classes[i].value.students;
        for (let j = 0; j < students.length; j++) {
          if (students[j] === students[studentIndex] && i !== classIndex) {
            if (classes[classIndex].value.students[j].checked === true) {
              students[j].disabled = true;
            } else if (classes[classIndex].value.students[j].checked === false) {
              students[j].disabled = false;
            }
          }
        }
      }
    }

    for (let i = 0; i < classes.length; i++) {
      // validate class_name and homeroom_teacher
      const index = this.masterClassList.findIndex(j =>
        j.class_name === classes[i].value.class_name &&
        +j.staff_id === +classes[i].value.staff_id);

      if (index > 0) {
        this.allClassesValid = false;
        this.toastr.warning('Class Name & Homeroom Teacher Already Exists!', code.warning.warning);
        return;
      }

      for (let j = 0; j < classes.length; j++) {
        if (i === j) {
          continue;
        }
        if (
          classes[i].value.class_name === classes[j].value.class_name
          && +classes[i].value.staff_id === +classes[j].value.staff_id
          && classes[i].value.class_name !== null
          && classes[j].value.class_name !== null
          && classes[i].value.staff_id
          && classes[j].value.staff_id
        ) {
          this.allClassesValid = false;
          this.toastr.warning('Duplicated Class Name & Homeroom Teacher!', code.warning.warning);
          return;
        }
      }

      this.allClassesValid = true;
    }

    this.ref.detectChanges();
  }

  onCancel(): void {
    this.router.navigate(['../'], {relativeTo: this.route});
  }

  validateCheckedStudent(): boolean {
    const classes = this.form.get('classes').value;
    for (let i = 0; i < classes.length; i++) {
      const checkedStudents = classes[i].value.students.filter(j => j.checked === true);
      if (checkedStudents.length <= 0) {
        return false;
      }
    }
    return true;
  }

  checkedAllPeriod(): boolean {
    return this.periods.filter(i => i.checked === true).length === this.periods.length;
  }

  submit(): void {

    if (!this.validateCheckedStudent()) {
      this.toastr.warning('Please select at least 1 student(s)!', code.warning.warning);
      return;
    }

    const classes = this.form.value.classes;

    const classData = [];

    for (let i = 0; i < classes.length; i++) {
      classes[i].value.students = classes[i].value.students.filter(j => j.checked === true && j.disabled === false);
      classData.push(classes[i].value);
    }

    if (this.subscriber.save) {
      this.subscriber.save.unsubscribe();
    }

    this.loading.save = true;
    this.subscriber.save =
      this
        .academicService
        .saveClass({
          academic_year: this.form.get('academic_year').value,
          periods: this.form.get('periods').value,
          school_level_relation_id: this.form.get('school_level_relation_id').value,
          school_location_id: this.form.get('school_location_id').value,
          school_level_id: this.form.get('school_level_id').value,
          year_level_id: this.form.get('year_level_id').value,
          pathway_id: this.form.get('pathway_id').value,
          number_of_class: this.form.get('number_of_class').value,

          classes: classData,
        })
        .subscribe(res => {
          if (res.status) {
            this.toastr.success('Class successfully created', 'Success');
            this.onCancel();
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.save = false;
          this.ref.detectChanges();
        }, err => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.save = false;
          this.ref.detectChanges();
        });
  }
}
