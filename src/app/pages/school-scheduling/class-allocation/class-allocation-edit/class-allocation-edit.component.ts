import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit, ViewChild} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {AcademicService} from '../../../../@core/api/academic.service';
import {code} from '../../../../@core/data/code';
import {NbToastrService} from '@nebular/theme';
import {ActivatedRoute, Router} from '@angular/router';
import swal from 'sweetalert2';

@Component({
  selector: 'skr-class-allocation-edit',
  templateUrl: './class-allocation-edit.component.html',
  styleUrls: ['./class-allocation-edit.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ClassAllocationEditComponent implements OnInit {

  @ViewChild('tableAllocatedStudent') tableAllocatedStudent: any;
  @ViewChild('tableUnallocatedStudent') tableUnallocatedStudent: any;

  loading = {
    class: false,
    first_year_level_order_numbers: false,
    students: false,
    save: false,
    class_names: false,
    delete: {},
  };

  subscriber = {
    class: null,
    first_year_level_order_numbers: null,
    student: null,
    save: null,
    class_names: null,
    delete: null,
  };

  formData = {
    academic_year: null,
    period_name: null,
    school_level_name: null,
    school_short_name: null,
    year_level_name: null,
    pathway_name: null,
  };

  form: FormGroup;

  error = null;

  students = [];
  masterStudentList = [];

  deletedStudent = [];

  oldClassName = null;

  firstYearLevelOrderNumbers = null;

  constructor(
    private academicService: AcademicService,
    private ref: ChangeDetectorRef,
    private router: Router,
    private route: ActivatedRoute,
    private toastr: NbToastrService,
  ) { }

  ngOnInit(): void {
    this.initForm();
    this.route.params
      .subscribe(params => {
        this.form.get('class_id').setValue(+params.id);
        this.getClass();
      });
  }

  initForm() {
    this.form = new FormGroup({
      'academic_calendar_id': new FormControl(null),
      'class_id': new FormControl(null, Validators.required),
      'academic_year': new FormControl(null, Validators.required),
      'period_id': new FormControl(null, Validators.required),
      'period_name': new FormControl(null, Validators.required),
      'school_id': new FormControl(null),
      'school_level_id': new FormControl(null, Validators.required),
      'school_level_name': new FormControl(null, Validators.required),
      'school_location_id': new FormControl(null, Validators.required),
      'school_short_name': new FormControl(null, Validators.required),
      'year_level_id': new FormControl(null, Validators.required),
      'year_level_name': new FormControl(null, Validators.required),
      'order_number': new FormControl(null, Validators.required),
      'pathway_id': new FormControl(null, Validators.required),
      'class_name': new FormControl(null, Validators.required),
      'room_id': new FormControl(null),
      'staff_id': new FormControl(null, Validators.required),
      'co_staff_id': new FormControl(null),
      'students': new FormControl([], Validators.required),
      'deleted_student': new FormControl(null),
      'add_all_student': new FormControl(false),
      'is_first_year_level': new FormControl(false),

      'previous_school_location_ids': new FormControl([]),

      'other_school_location_checked': new FormControl(false),
      'other_school_location_ids': new FormControl([]),
    });
  }

  getFirstYearLevelOrderNumbers(): void {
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
            if (this.firstYearLevelOrderNumbers !== undefined) {
              if (this.firstYearLevelOrderNumbers.order_number === this.form.controls['order_number'].value) {
                this.form.get('is_first_year_level').patchValue(true);
              } else {
                this.form.get('is_first_year_level').patchValue(false);
              }
            }
          } else {
            this.error = res.message;
            this.toastr.danger(this.error, code.error.error);
          }
          this.loading.first_year_level_order_numbers = false;
          this.ref.detectChanges();
        }, err => {
          this.error = code.error.internal_server_error;
          this.toastr.danger(this.error, code.error.error);
          this.loading.first_year_level_order_numbers = false;
          this.ref.detectChanges();
        });
  }

  getClass(): void {
    if (this.subscriber.class) {
      this.subscriber.class.unsubscribe();
    }
    this.loading.class = true;
    this.subscriber.class =
      this
        .academicService
        .getClassAllocationDetail(this.form.get('class_id').value)
        .subscribe(res => {
          if (res.status) {
            this.form.patchValue({
              academic_calendar_id: res.data.academic_calendar_id,
              academic_year: res.data.academic_year,
              period_id: res.data.period_id,
              period_name: res.data.period_name,
              school_id: res.data.school_id,
              order_number: res.data.order_number,
              school_level_id: res.data.school_level_id,
              school_level_name: res.data.school_level_name,
              school_location_id: res.data.school_location_id,
              school_short_name: res.data.school_short_name,
              year_level_id: res.data.year_level_id,
              year_level_name: res.data.year_level_name,
              pathway_id: res.data.pathway_id,
              class_name: res.data.class_name,
              room_id: res.data.room_id,
              staff_id: res.data.staff_id,
              co_staff_id: res.data.co_staff_id,
              students: res.data.allocated_students,
            });
            this.oldClassName = res.data.class_name;
            this.students = res.data.allocated_students;
            this.formData.academic_year = res.data.academic_year;
            this.formData.period_name = res.data.period_name;
            this.formData.school_level_name = res.data.school_level_name;
            this.formData.school_short_name = res.data.school_short_name;
            this.formData.year_level_name = res.data.year_level_name;
            this.formData.pathway_name = res.data.pathway_name;
            this.getFirstYearLevelOrderNumbers();
            this.getStudents();
          } else {
            this.error = res.message;
            this.toastr.danger(res.message, code.error.error);
          }

          this.loading.class = false;

          this.ref.detectChanges();
        }, err => {
          this.error = code.error.internal_server_error;
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.class = false;
          this.ref.detectChanges();
        });
  }

  checkClassName(): void {
    if (this.subscriber.class_names) {
      this.subscriber.class_names.unsubscribe();
    }

    this.loading.class_names = true;
    this.subscriber.class_names =
      this
        .academicService
        .classNameCheck({
          academic_calendar_id  : this.form.controls['academic_calendar_id'].value,
          class_name            : this.form.controls['class_name'].value,
        })
        .subscribe(res => {
          if (res.status) {
            const data = res.data || [];
            if (data.length > 0 && this.form.controls['class_name'].value !== this.oldClassName) {
              swal.fire({
                text: 'Class Name already exists!',
                icon: 'warning',
                confirmButtonColor: '#3085d6',
                confirmButtonText: 'OK',
              });
            } else {
              this.save();
            }
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.class_names = false;
          this.ref.detectChanges();
        }, err => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.class_names = false;
          this.ref.detectChanges();
        });
  }

  onChangeClassName() {
    this.form.controls['class_name'].markAsTouched();
  }

  onChangeRoom(item) {
    this.form.controls['room_id'].markAsTouched();
    this.form.controls['room_id'].setValue(item ? item.room_id : null);
  }

  onChangeHomeroomTeacher(item) {
    this.form.controls['staff_id'].markAsTouched();
    this.form.controls['staff_id'].setValue(item ? item.staff_id : null);
  }

  onChangeCoHomeroomTeacher(item) {
    this.form.controls['co_staff_id'].markAsTouched();
    this.form.controls['co_staff_id'].setValue(item ? item.staff_id : null);
  }

  onRemoveAllocatedStudent(studentId) {
    const index = this.students.findIndex(i => +i.student_id === +studentId);
    const masterIndex = this.masterStudentList.findIndex(i => +i.student_id === +studentId);
    if (masterIndex !== -1) {
      this.masterStudentList[masterIndex].checked = false;
    }

    if (index !== -1) {
      this.deletedStudent.push(studentId);
      this.students.splice(index, 1);
      this.form.controls['deleted_student'].setValue(this.deletedStudent);
      this.form.controls['students'].setValue(this.students);
    }
  }

  onChangePreviousSchoolLocation(item) {
    this.form.controls['previous_school_location_ids'].markAsTouched();
    this.form.controls['previous_school_location_ids'].setValue(item ? item.map(i => i.school_location_id) : []);

    if (item.length > 0) {
      const students = this.form.get('students').value;
      this.form.get('students').setValue(students.filter(i => i.class_member_id));
      this.getStudents();
    } else {
      this.masterStudentList = [];
    }
  }

  otherSchoolLocationChecked(item) {
    this.form.controls['other_school_location_checked'].markAsTouched();
    this.form.controls['other_school_location_checked'].setValue(item);
  }

  onChangeOtherSchoolLocation(item) {
    this.form.controls['other_school_location_ids'].markAsTouched();
    this.form.controls['other_school_location_ids'].setValue(item ? item.map(i => i.school_location_id) : []);

    if (item.length > 0) {
      const students = this.form.get('students').value;
      this.form.get('students').setValue(students.filter(i => i.class_member_id));
      this.getStudents();
    } else {
      this.masterStudentList = [];
    }
  }

  getStudents(): void {
    if (this.subscriber.student) {
      this.subscriber.student.unsubscribe();
    }
    this.loading.students = true;
    this.subscriber.student =
      this
        .academicService
        .generateStudents({
          academic_year: this.form.get('academic_year').value,
          periods: [this.form.get('period_id').value],
          school_level_id: this.form.get('school_level_id').value,
          school_location_id: this.form.get('school_location_id').value,
          year_level_id: this.form.get('year_level_id').value,
          pathway_id: this.form.get('pathway_id').value,
          is_edit: true,
          previous_school_location_ids: this.form.get('previous_school_location_ids').value,
          other_school_location_ids: this.form.get('other_school_location_ids').value,
          is_first_year_level: this.form.get('is_first_year_level').value,
        })
        .subscribe(res => {
          if (res.status) {
            this.masterStudentList = res.data.slice();
            this.masterStudentList.forEach(i => i.checked = false);
            for (const classMember of this.students) {
              const index = this.masterStudentList.findIndex(i => +i.student_id === +classMember.student_id);
              if (index !== -1) {
                this.masterStudentList.splice(index, 1);
              }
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

  onAddStudent(item, studentId) {
    const index = this.masterStudentList.findIndex(i => +i.student_id === +studentId);
    this.masterStudentList[index].checked = item;
    if (item) {
      const idx = this.masterStudentList.findIndex(student => student.student_id === studentId);
      this.students = [
        ...this.students,
        this.masterStudentList[idx],
      ];
    } else {
      const allocatedStudents = [];
      for (let i = 0; i < this.students.length; i++) {
        if (this.students[i].student_id !== studentId) {
          allocatedStudents.push(this.students[i]);
        }
      }
      this.students = allocatedStudents;
    }
    this.form.controls['students'].setValue(this.students);
  }

  onAddAllStudent(item) {
    this.masterStudentList.forEach(student => student.checked = item);
    this.form.get('add_all_student').setValue(item);
    this.onHandleAddAllStudent(item);
  }

  onHandleAddAllStudent(item): void {
    const students = this.students;
    if (item) {
      this.masterStudentList.forEach(i => {
        students.push({
          nis: +i.nis,
          religion_id: +i.religion_id,
          religion_name: i.religion_name,
          student_id: +i.student_id,
          student_name: i.student_name,
        });
      });
    } else {
      for (const student of this.masterStudentList) {
        const index = students.findIndex(i => +student.student_id === +i.student_id);
        if (index < 0) {
          continue;
        }
        students.splice(index, 1);
      }
    }
  }

  onCancel(): void {
    this.router.navigate(['../../'], {relativeTo: this.route});
  }

  save(): void {
    if (this.subscriber.save) {
      this.subscriber.save.unsubscribe();
    }

    this.form.controls['deleted_student'].setValue(this.deletedStudent);

    this.loading.save = true;
    this.subscriber.save =
      this
        .academicService
        .updateClass(this.form.value, this.form.value.class_id)
        .subscribe(res => {
          if (res.status) {
            this.toastr.success(code.success.data_updated, code.success.success);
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
