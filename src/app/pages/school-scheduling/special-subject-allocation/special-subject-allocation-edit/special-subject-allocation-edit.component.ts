import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {AcademicService} from '../../../../@core/api/academic.service';
import {NbToastrService} from '@nebular/theme';
import {code} from '../../../../@core/data/code';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {TranslateService} from '@ngx-translate/core';

@Component({
  selector: 'skr-special-subject-allocation-edit',
  templateUrl: './special-subject-allocation-edit.component.html',
  styleUrls: ['./special-subject-allocation-edit.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SpecialSubjectAllocationEditComponent implements OnInit {

  form: FormGroup;

  loading = {
    save: false,
    init: false,
    students: false,
  };

  subscriber = {
    save: null,
    init: null,
    students: null,
  };

  params = {
    staff_id: null,
    subject_id: null,
    class_name: null,
  };

  items = null;
  error = null;

  selected = 0;
  unselected = 0;

  classes = null;
  students = [];

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private academicService: AcademicService,
    private ref: ChangeDetectorRef,
    private toastr: NbToastrService,
    private translateService: TranslateService,
  ) { }

  ngOnInit(): void {
    this.getParams();
    this.initForm();
    this.getSpecialSubjectAllocationDetail();
  }

  getParams(): void {
    this.params.staff_id = this.route.snapshot.paramMap.get('staff_id');
    this.params.subject_id = this.route.snapshot.paramMap.get('subject_id');
    this.params.class_name = encodeURIComponent(this.route.snapshot.paramMap.get('class_name'));
  }

  getSpecialSubjectAllocationDetail(): void {
    if (this.subscriber.init) {
      this.subscriber.init.unsubscribe();
    }
    this.loading.init = true;
    this.subscriber.init =
      this
        .academicService
        .getSpecialSubjectAllocationDetail(this.params)
        .subscribe(res => {
          if (res.status) {
            this.items = res.data;
            this.patchFormValue();
          } else {
            this.error = res.message;
            this.toastr.danger(this.error, code.error.error);
          }
          this.loading.init = false;
          this.ref.detectChanges();
        }, err => {
          this.loading.init = false;
          this.error = code.error.internal_server_error;
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.ref.detectChanges();
        });
  }

  initForm(): void {
    this.form = new FormGroup({
      academic_year: new FormControl(null, Validators.required),
      period_id: new FormControl(null, Validators.required),
      period_name: new FormControl(null, Validators.required),
      school_name: new FormControl(null, Validators.required),
      school_level_id: new FormControl(null, Validators.required),
      school_level_name: new FormControl(null, Validators.required),
      school_location_id: new FormControl(null, Validators.required),
      school_location_name: new FormControl(null, Validators.required),
      pathway_id: new FormControl(null, Validators.required),
      year_level_id: new FormControl(null, Validators.required),
      year_level_name: new FormControl(null, Validators.required),
      subject_id: new FormControl(this.params.subject_id, Validators.required),
      subject_name: new FormControl(null, Validators.required),
      class_name: new FormControl(null, Validators.required),
      room_id: new FormControl(null),
      staff_id: new FormControl(null, Validators.required),
      is_checked_all: new FormControl(false, Validators.required),
      class_ids: new FormControl(null),
      classes: new FormControl([]),
    });
  }

  patchFormValue(): void {
    this.form.patchValue({
      academic_year: this.items ? this.items.academic_year : null,
      period_id: this.items ? this.items.period_id : null,
      period_name: this.items ? this.items.period_name : null,
      school_name: this.items ? this.items.school_name : null,
      school_level_id: this.items ? this.items.school_level_id : null,
      school_level_name: this.items ? this.items.school_level_name : null,
      school_location_id: this.items ? this.items.school_location_id : null,
      school_location_name: this.items ? this.items.school_location_name : null,
      pathway_id: this.items ? this.items.pathway_id : null,
      year_level_id: this.items ? this.items.year_level_id : null,
      year_level_name: this.items ? this.items.year_level_name : null,
      subject_id: this.items ? this.items.subject_id : null,
      subject_name: this.items ? this.items.subject_name : null,
      class_name: this.items ? this.items.class_name : null,
      staff_id: this.items ? this.items.staff_id : null,
      room_id: this.items ? this.items.room_id : null,
      class_ids: this.items ? this.items.classes.map(i => +i.class_id) : null,
      classes: this.items ? this.items.classes : [],
    });
    this.items.classes.forEach(i => {
      i.students.forEach(j => {
        j.is_checked = true;
        this.students.push(j);
      });
    });
    this.getStudents();
  }

  onChangeRoom(item): void {
    this.form.get('room_id').setValue(item ? +item.room_id : null);
  }

  onChangeTeacher(item): void {
    this.form.get('staff_id').setValue(item ? +item.staff_id : null);
  }

  // Eko 2 May 23, balikin ke normal
  onChangeClass(item): void {

    const classes = item.length > 0 ? [...new Set(item.map(i => i.classes).flat())] : [];
    const classIds = [];
    const periodId = this.form.get('period_id').value;
    if (classes.length > 0) {
      classIds.push(...classes
        .filter((i: {period_id: number, class_id: number}) => +i.period_id === +periodId)
        .map((i: {period_id: number, class_id: number})  => +i.class_id));
    }

    this.form.get('class_ids').setValue(classIds);
    this.getStudents();
  }

  getStudents(): void {
    if (this.subscriber.students) {
      this.subscriber.students.unsubscribe();
    }
    this.loading.students = true;
    this.subscriber.students =
      this
        .academicService
        .generateStudentsForSpecialSubjectAllocation({
          academic_year: this.form.value.academic_year,
          period_id: [this.form.value.period_id],
          school_level_id: this.form.value.school_level_id,
          school_location_id: this.form.value.school_location_id,
          pathway_id: this.form.value.pathway_id,
          year_level_id: this.form.value.year_level_id,
          class_ids: this.form.value.class_ids,
        })
        .subscribe(res => {
          if (res.status) {
            this.students = res.data;

            this.selected = 0;
            this.unselected = res.data.length;

            this.onValidateChecked();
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

  onValidateChecked(): void {
    const classes = this.form.value.classes;

    for (let i = 0; i < classes.length; i++) {

      const students = classes[i].students;

      for (let j = 0; j < this.students.length; j++) {
        const index = students.findIndex(k => +k.student_id === +this.students[j].student_id);
        if (index < 0) {
          // Eko 12 May 23, push diganti unshift karena urutan index checkbox
          // ketika menambahkan kelas lain
          // dimulai dari atas
          // sedangkan push dimulai dari bawah
          students.unshift({
            class_member_id: this.students[j].class_member_id,
            deleted_at: this.students[j].deleted_at,
            gender: this.students[j].gender,
            is_checked: false,
            nis: this.students[j].nis,
            religion_id: this.students[j].religion_id,
            religion_name: this.students[j].religion_name,
            student_id: this.students[j].student_id,
            student_name: this.students[j].student_name,
            is_new: true,
            class_name: this.students[j].class_name,
          });
        } else {
          students[index].is_checked = true;
          this.students[j].is_checked = true;
        }
      }

    }

    const checked = this.students.filter(i => i.is_checked === true);

    this.selected = checked.length;
    this.unselected = this.students.length - checked.length;

    if (checked.length === this.students.length) {
      this.form.get('is_checked_all').setValue(true);
    }
  }

  onCheckAllStudent(value): void {
    const classes = this.form.value.classes;

    for (let i = 0; i < classes.length; i++) {
      const students = classes[i].students;
      for (let j = 0; j < students.length; j++) {
        students[j].is_checked = value;
      }
    }

    for (let i = 0; i < this.students.length; i++) {
      this.students[i].is_checked = value;
    }

    if (value) {
      this.selected = this.students.length;
      this.unselected = 0;
    } else {
      this.selected = 0;
      this.unselected = this.students.length;
    }

  }

  onCheckStudent(item, classIndex, studentIndex): void {
    const classes = this.form.value.classes[classIndex];
    const student = classes.students[studentIndex];

    this.students[studentIndex].is_checked = item;

    const checked = this.students.filter(i => i.is_checked === true);

    if (checked.length === this.students.length) {
      this.form.get('is_checked_all').setValue(true);
    } else {
      this.form.get('is_checked_all').setValue(false);
    }

    student.is_checked = item;

    if (item) {
      this.selected++;
      this.unselected--;
    } else {
      this.selected--;
      this.unselected++;
    }

  }

  onClickCancel(): void {
    this.router.navigate(['../../../../'], {relativeTo: this.route});
  }

  onClickSave(): void {
    const checked = this.students.filter(i => i.is_checked === true);

    if (checked.length === 0) {
      this.toastr.warning('Please input at least 1 student!', 'WARNING');
      return;
    }

    if (this.subscriber.save) {
      this.subscriber.save.unsubscribe();
    }

    this.loading.save = true;
    this.subscriber.save =
      this
        .academicService
        .updateSpecialSubjectAllocation(
          this.form.value,
          this.params,
        )
        .subscribe(res => {
          if (res.status) {
            this.translateService.get('other.special_subject')
              .subscribe(text => {
                this.toastr.success(text.edit_data_success, code.success.success);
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
