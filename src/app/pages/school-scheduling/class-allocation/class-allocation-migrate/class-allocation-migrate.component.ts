import {
  Component,
  OnInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  TemplateRef,
} from '@angular/core';
import {NbDialogService, NbToastrService} from '@nebular/theme';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {AcademicService} from '../../../../@core/api/academic.service';
import {code} from '../../../../@core/data/code';
import {ActivatedRoute, Router} from '@angular/router';

@Component({
  selector: 'skr-class-allocation-migrate',
  templateUrl: './class-allocation-migrate.component.html',
  styleUrls: ['./class-allocation-migrate.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ClassAllocationMigrateComponent implements OnInit {

  form: FormGroup;
  newClassForm: FormGroup;

  color = null;

  classes = [];
  masterStudentList = [];
  allocatedStudentList = [];

  saveDisabled = true;

  loading = {
    save: false,
    students: false,
  };

  subscriber = {
    save: null,
    students: null,
  };

  disabled = {
    old_class: true,
    new_class: true,
    old_students: true,
    new_students: true,
  };

  constructor(
    private dialogService: NbDialogService,
    private ref: ChangeDetectorRef,
    private toastr: NbToastrService,
    private academicService: AcademicService,
    private router: Router,
    private route: ActivatedRoute,
  ) { }

  ngOnInit(): void {
    this.initForm();
    this.initNewClassForm();
  }

  getStudents(classIds: Array<number>): void {
    if (this.subscriber.students) {
      this.subscriber.students.unsubscribe();
    }
    this.loading.students = true;
    this.subscriber.students =
      this
        .academicService
        .classesGetStudents({
          class_ids: classIds,
        })
        .subscribe(res => {
          if (res.status) {
            this.masterStudentList = res.data;
            for (const student of this.masterStudentList) {
              student.selected = false;
            }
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

  initForm(): void {
    this.form = new FormGroup({
      academic_year: new FormControl(null, Validators.required),
      period_id: new FormControl(null, Validators.required),
      school_level_id: new FormControl(null, Validators.required),
      school_location_id: new FormControl(null, Validators.required),
      old_year_levels: new FormControl([], Validators.required),
      new_year_levels: new FormControl([], Validators.required),
      students: new FormControl([]),
      classes: new FormControl([]),
      transfer_student_scores: new FormControl(true, Validators.required),
      unallocate_student_score_from_old_class: new FormControl(true, Validators.required),
    });
  }

  initNewClassForm(): void {
    this.newClassForm = new FormGroup({
      year_level_id: new FormControl(null, Validators.required),
      staff_id: new FormControl(null, Validators.required),
      staff_name: new FormControl(null, Validators.required),
      class_name: new FormControl(null, Validators.required),
      is_new_class: new FormControl(true),
      students: new FormControl([]),
    });
  }

  onChangeAcademicYear(item): void {
    if (!item) {
      this.form.get('school_level_id').setValue(null);
      this.form.get('school_location_id').setValue(null);
    }
    this.onClearAndDisabled(item);

    this.form.get('academic_year').setValue(item ? item.academic_year : null);
    this.form.get('period_id').setValue(item ? item.period_id : null);
  }

  onChangeSchoolLevelAndLocation(item): void {
    this.onClearAndDisabled(item);

    this.form.get('school_level_id').setValue(item ? item.school_level_id : null);
    this.form.get('school_location_id').setValue(item ? item.school_location_id : null);
  }

  onChangeYearLevel(formName: string, item: any): void {
    switch (formName) {
      case 'old_year_levels':
        this.disabled.old_students = true;
        this.validateOldYearLevels(formName, item);
        break;
      case 'new_year_levels':
        this.validateNewYearLevels(formName, item);
        break;
      case 'add_new_class':
        this.validateNewClassYearLevels(formName, item);
        break;
    }
    this.classes = [];
    this.saveDisabled = true;
  }

  validateOldYearLevels(formName, item): void {
    if (!item || item.length <= 0) {
      this.disabled.old_class = true;
    } else if (item.length > 0) {
      this.disabled.old_class = false;
      this.classes.forEach(i => i.students = []);
      if (this.masterStudentList.length > 0) {
        this.masterStudentList = [];
      }
      this.form.get(formName).setValue(item.map(i => i.year_level_id));
    }
  }

  validateNewYearLevels(formName, item): void {
    this.saveDisabled = true;
    if (!item || item.length <= 0) {
      this.disabled.old_students = true;
      this.disabled.new_class = true;
      this.classes = [];
    } else if (item.length > 0) {
      this.disabled.new_class = false;
      this.filterClassData();
      this.form.get(formName).setValue(item.map(i => i.year_level_id));
    }
  }

  validateNewClassYearLevels(formName, item): void {
    this.newClassForm.get('year_level_id').setValue(item ? item.year_level_id : null);
    this.disabled.new_students = true;
  }

  filterClassData(): void {
    if (this.classes.length > 0) {
      const classData = this.classes.filter(i => i.is_new_class === true);
      this.classes.forEach(i => i.pop());
      this.classes = classData;
    }
  }

  onChangeClass(formName: string, item: any): void {
    this.saveDisabled = true;
    this.classes = this.classes.filter(i => i.is_new_class === true);
    if (formName === 'old_classes') {
      item.length > 0 || !item ? this.disabled.old_students = false : this.disabled.old_students = true;
      if (this.classes.length > 0) {
        this.classes.forEach(i => i.students = []);
      }
      this.getStudents(item.map(i => i.class_id));
    } else if (formName === 'new_classes') {
      if (item.length > 0) {
        this.disabled.new_students = false;
        for (let i = 0; i < item.length; i++) {
          item[i].is_new_class = false;
          item[i].students = [];

          const index = this.classes.findIndex(j => j.class_id === item[i].class_id);
          if (index < 0) {
            this.classes.push(item[i]);
          }
        }
      } else {
        if (this.classes.length > 0) {
          this.disabled.new_students = false;
          if (item.length === 0) {
            const newClass = this.classes.filter(i => i.is_new_class === true);

            for (let i = 0; i < this.classes.length; i++) {
              this.classes.pop();
            }

            this.classes = newClass;
          }
        } else {
          this.disabled.new_students = true;
        }
      }
    }
  }

  onChangeStaff(item): void {
    this.newClassForm.get('staff_id').setValue(item ? +item.staff_id : null);
    this.newClassForm.get('staff_name').setValue(item ? item.staff_name : null);
  }

  onClearAndDisabled(item): void {
    if (!item) {
      this.disabled.old_class = true;
      this.disabled.new_class = true;
      this.disabled.old_students = true;
      this.disabled.new_students = true;
      this.classes = [];
    }
  }

  onAddClass(): void {
    this.classes.push({
      academic_year: this.form.value.academic_year,
      period_id: this.form.value.period_id,
      school_level_id: this.form.value.school_level_id,
      school_location_id: this.form.value.school_location_id,
      year_level_id: this.newClassForm.value.year_level_id,
      staff_id: this.newClassForm.value.staff_id,
      staff_name: this.newClassForm.value.staff_name,
      class_name: this.newClassForm.value.class_name,
      is_new_class: true,
      students: [],
    });
    this.disabled.new_students = false;
    this.ref.detectChanges();
  }

  onDeleteClass(classIndex: number): void {
    this.classes.splice(classIndex, 1);
  }

  onSelectStudent(index: number): void {
    this.masterStudentList[index].selected = this.masterStudentList[index].selected !== true;
  }

  onSelectNewStudent(item, classIndex, studentIndex): void {
    this.classes[classIndex].students[studentIndex].selected = this.classes[classIndex].students[studentIndex].selected !== true;
  }

  checkMovedStudentsNumber() {
    for (let i = 0; i < this.classes.length; i++) {
      if (this.classes[i].students.length === 0) {
        this.saveDisabled = true;
        break;
      } else {
        this.saveDisabled = false;
      }
    }
  }

  onAllocateStudent(classIndex: number): void {
    let studentData = null;
    if (this.masterStudentList.length > 0) {
      for (let i = 0; i < this.masterStudentList.length; i++) {
        studentData = this.masterStudentList.filter(j => j.selected === true);
        for (let j = 0; j < studentData.length; j++) {

          this.classes[classIndex].students.push(studentData[j]);

          const index = this.masterStudentList.findIndex(k => +k.student_id === +studentData[j].student_id);
          if (index < 0) {
            continue;
          }
          this.masterStudentList.splice(index, 1);
        }
      }
    }

    this.checkMovedStudentsNumber();
  }

  onRemoveStudent(classIndex: number): void {
    const students = this.classes[classIndex].students.filter(i => i.selected === false);
    for (let i = 0; i < students.length; i++) {
      this.masterStudentList.push(students[i]);
      const studentIndex = this.classes[classIndex].students.findIndex(j => j.student_id === students[i].student_id);
      if (studentIndex < 0) {
        continue;
      }
      this.classes[classIndex].students.splice(studentIndex, 1);
    }

    if (this.classes[classIndex].students.length === 0) {
      this.saveDisabled = true;
    }
  }

  onClickSave(): void {
    this.allocatedStudentList = [];
    this.classes.forEach(i =>  {
      i.students.forEach(j => {
        this.allocatedStudentList.push(j);
      });
    });
    this.form.get('students').setValue(this.allocatedStudentList);
    this.form.get('classes').setValue(this.classes);

    if (this.subscriber.save) {
      this.subscriber.save.unsubscribe();
    }

    this.loading.save = true;
    this.subscriber.save =
      this
        .academicService
        .classMigrate(this.form.value)
        .subscribe(res => {
          if (res.status) {
            this.toastr.success(null, code.success.success.toUpperCase());
            this.router.navigate(['../'], {relativeTo: this.route});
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

  onCheckSetting(formName, item): void {
    this.form.get(formName).setValue(item);
  }

  onAddNewClassDialog(dialog: TemplateRef<any>): void {
    this.dialogService.open(dialog);
  }

}
