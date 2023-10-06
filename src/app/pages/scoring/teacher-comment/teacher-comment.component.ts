import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnDestroy, OnInit, TemplateRef} from '@angular/core';
import {FormArray, FormControl, FormGroup, Validators} from '@angular/forms';
import {code} from '../../../@core/data/code';
import {ActivatedRoute, Router} from '@angular/router';
import { NbToastrService, NbDialogService } from '@nebular/theme';
import {ScoringService} from '../../../@core/api/scoring.service';
import {AcademicService} from '../../../@core/api/academic.service';
import {LocalStorageService} from '../../../@core/utils/local-storage.service';
import {saveAs} from 'file-saver';

@Component({
  selector: 'skr-teacher-comment',
  templateUrl: './teacher-comment.component.html',
  styleUrls: ['./teacher-comment.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TeacherCommentComponent implements OnInit, OnDestroy {

  form: FormGroup;
  formStudent: FormGroup;

  loading = {
    generate: false,
    classes: false,
    students: false,
    comments: false,
    save: false,
    subjects: false,
    export_excel: false,
  };

  subscription = {
    subjects: null,
    generate: null,
    form_status: null,
    classes: null,
    students: null,
    comments: null,
    export_excel: null,
  };

  items = {
    subjects: [],
    students: [],
    comments: [],
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private ref: ChangeDetectorRef,
    private toastr: NbToastrService,
    private localStorageService: LocalStorageService,
    private scoringService: ScoringService,
    private academicService: AcademicService,
    private dialogService: NbDialogService,
  ) {
    this.form = new FormGroup({
      academic_year: new FormControl(null, Validators.required),
      period_id: new FormControl(null, Validators.required),
      angkatan: new FormControl(null),
      // school_location_id: new FormControl(null, Validators.required),
      // school_level_id: new FormControl(null, Validators.required),
      // year_level_id: new FormControl(null, Validators.required),
      // pathway_id: new FormControl(null, Validators.required),
      class: new FormControl(null),
      pathway_name: new FormControl(null),
      class_id: new FormControl(null, Validators.required),
      staff_id: new FormControl(null),
      class_name: new FormControl(null),
      class_subject_id: new FormControl(null),
      //
      subject_id: new FormControl(null), // comment by subject
      subject_ids: new FormControl([]), // parameter select competencies
      competency_name: new FormControl(null), // comment by competency
      competency_id: new FormControl(null),
      is_special: new FormControl(false),
      //
      comment_by: new FormControl(null, Validators.required),
      comment_type: new FormControl(null, Validators.required),
      //
    });

    this.formStudent = new FormGroup({
      is_update: new FormControl(false, Validators.required),
      students: new FormArray([]),
      limit: new FormControl(3500),
    });
  }

  ngOnInit(): void {

    this.localStorageService
      .getItem('client.teacher_comment.comment_by')
      .subscribe((commentBy: string | null) => {
        if (!commentBy) {
          return;
        }

        this.form.controls['comment_by'].setValue(commentBy);

        this.onChangeCommentBy(commentBy);
      });

    this.localStorageService
      .getItem('client.teacher_comment.comment_type')
      .subscribe((commentType: string | null) => {
        if (!commentType) {
          return;
        }

        this.form.controls['comment_type'].setValue(commentType);
        this.onChangeCommentType(commentType);
      });

    this.subscription.form_status = this.form.valueChanges
      .subscribe(res => {
        if (this.form.invalid) {
          return;
        }

        this.getStudents();
      });
  }

  ngOnDestroy() {
    if (this.subscription.form_status) {
      this.subscription.form_status.unsubscribe();
    }
  }

  onChangeAcademicYear(item) {
    this.form.controls['academic_year'].setValue(item ? item.academic_year : null);
    this.form.controls['period_id'].setValue(item ? item.period_id : null);
    this.form.controls['angkatan'].setValue(item ? item.angkatan : null);

    this.form.controls['class_id'].setValue(null);
    this.form.controls['class_name'].setValue(null);
    this.form.controls['class_subject_id'].setValue(null);
    this.form.controls['staff_id'].setValue(null);
    this.form.controls['class'].setValue(null);
    this.form.controls['pathway_name'].setValue(null);
    this.form.controls['class_id'].setValue(null);
    this.form.controls['staff_id'].setValue(null);
    this.form.controls['class_name'].setValue(null);
    this.form.controls['class_subject_id'].setValue(null);
    this.form.controls['subject_id'].setValue(null);
    this.form.controls['subject_ids'].setValue(null);
    this.form.controls['competency_name'].setValue(null);
    this.form.controls['competency_id'].setValue(null);
    this.form.controls['is_special'].setValue(false);
    this.form.controls['comment_by'].setValue(null);
    this.form.controls['comment_type'].setValue(null);
  }

  onChangeCommentBy(item) {
    this.localStorageService
      .setItem('client.teacher_comment.comment_by', item ? item : null)
      .subscribe();

    this.form.controls['class_id'].setValue(null);
    this.form.controls['class'].setValue(null);
    this.form.controls['pathway_name'].setValue(null);
    this.form.controls['staff_id'].setValue(null);
    this.form.controls['class_name'].setValue(null);
    this.form.controls['class_subject_id'].setValue(null);
    this.form.controls['subject_id'].setValue(null);
    this.form.controls['subject_ids'].setValue(null);
    this.form.controls['competency_name'].setValue(null);
    this.form.controls['competency_id'].setValue(null);
    this.form.controls['is_special'].setValue(false);
    this.form.controls['comment_type'].setValue(null);


    if (
      !item
      || item === 'student'
    ) {
      this.form.controls['subject_id'].clearValidators();
      this.form.controls['subject_id'].updateValueAndValidity();

      this.form.controls['competency_name'].clearValidators();
      this.form.controls['competency_name'].updateValueAndValidity();

      return;
    }

    // validasi setiap type
    if (item === 'subject' || item === 'competency') {
      this.form.controls['subject_id'].addValidators(Validators.required);
      this.form.controls['subject_id'].updateValueAndValidity();

      if (item === 'competency') {
        this.form.controls['competency_name'].addValidators(Validators.required);
        this.form.controls['competency_name'].updateValueAndValidity();
      }
    }
  }

  onChangeClass(item) {
    this.localStorageService
      .setItem('client.teacher_comment.class_id', item ? item.class_id : null)
      .subscribe();

    this.form.controls['class_id'].setValue(null);
    this.form.controls['class'].setValue(null);

    this.form.controls['class_id'].setValue(item ? item.class_id : null);
    this.form.controls['staff_id'].setValue(item ? item.staff_id : null);

    if (item) {
      this.getSubjects();
    }

    this.form.controls['pathway_name'].setValue(null);
    this.form.controls['class_name'].setValue(null);
    this.form.controls['class_subject_id'].setValue(null);
    this.form.controls['subject_id'].setValue(null);
    this.form.controls['subject_ids'].setValue(null);
    this.form.controls['competency_name'].setValue(null);
    this.form.controls['competency_id'].setValue(null);
    this.form.controls['is_special'].setValue(false);
    this.form.controls['comment_type'].setValue(null);
  }

  onChangeCommentType(item) {
    this.localStorageService
      .setItem('client.teacher_comment.comment_type', item ? item : null)
      .subscribe();
  }

  onChangeSubject(item) {
    this.form.controls['is_special'].setValue(item ? (item.subject_category === 'SPECIAL') : false);
    this.form.controls['subject_id'].setValue(item ? item.subject_id : null);
    this.form.controls['subject_ids'].setValue(item ? [item.subject_id] : []);

    this.form.controls['competency_name'].setValue(null);
    this.form.controls['competency_id'].setValue(null);
    this.form.controls['comment_type'].setValue(null);
  }

  onChangeCompetency(item) {
    this.form.controls['competency_name'].setValue(item ? item.competency_name : null);
    this.form.controls['competency_id'].setValue(item ? item.competency_id : null);

    this.form.controls['comment_type'].setValue(null);
  }

  getSubjects(): void {
    if (this.subscription.subjects) {
      this.subscription.subjects.unsubscribe();
    }

    this.loading.subjects = true;
    this.subscription.subjects =
      this
        .academicService
        .teacherCommentSubjects({
          academic_year: this.form.value.academic_year,
          period_id: this.form.value.period_id,
          class_id: this.form.value.class_id,
        })
        .subscribe(res => {
          if (res.status) {
            this.items.subjects = res.data;
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.subjects = false;
          this.ref.detectChanges();
        }, err => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.subjects = false;
          this.ref.detectChanges();
        });
  }

  formStudents(): FormArray {
    return this.formStudent.controls['students'] as FormArray;
  }

  getSpecialStudents() {
    this.subscription.students = this.academicService
      .getSpecialSubjectStudents({
        class_name: this.form.value.class_name,
        subject_id: this.form.value.class_subject_id,
        staff_id: this.form.value.staff_id,
        is_active: true,
      })
      .subscribe(res => {

        if (res.status) {
          this.items.students = res.data;

          for (const student of this.items.students) {
            this.formStudents()
              .push(
                new FormGroup({
                  student_id: new FormControl(+student.student_id, Validators.required),
                  nis: new FormControl(student.nis),
                  student_name: new FormControl(student.student_name),
                  comment: new FormControl(null),
                  score: new FormControl(null),
                  predicate: new FormControl(null),
                }),
              );
          }

          this.getComments();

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

  getStudents() {

    this.formStudent = new FormGroup({
      is_update: new FormControl(false, Validators.required),
      students: new FormArray([]),
      limit: new FormControl(3500),
    });

    this.items.students = [];

    if (this.form.invalid) {
      return;
    }

    if (this.subscription.students && !this.subscription.students.closed) {
      this.subscription.students.unsubscribe();
    }

    this.loading.students = true;

    this.subscription.students = this.academicService
      .scoringTeacherCommentStudents({
        academic_year: this.form.get('academic_year').value,
        period_id: this.form.get('period_id').value,
        subject_id: this.form.get('subject_id').value,
        class_id: this.form.get('class_id').value,
        is_special: this.form.get('is_special').value,
      })
      .subscribe(res => {

        if (res.status) {
          this.items.students = res.data;

          for (const student of this.items.students) {
            this.formStudents()
              .push(
                new FormGroup({
                  student_id: new FormControl(+student.student_id, Validators.required),
                  nis: new FormControl(student.nis),
                  student_name: new FormControl(student.student_name),
                  comment: new FormControl(null),
                  score: new FormControl(null),
                  predicate: new FormControl(null),
                }),
              );
          }

          this.getComments();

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

  getComments() {
    this.items.comments = [];

    if (this.form.invalid) {
      return;
    }

    if (this.subscription.comments && !this.subscription.comments.closed) {
      this.subscription.comments.unsubscribe();
    }

    this.loading.comments = true;
    this.ref.detectChanges();

    const value = this.form.value;

    this.subscription.comments = this.scoringService
      .teacherCommentGet({
        student_ids: this.items.students.map(i => i.student_id),
        class_id: value.class_id,
        comment_by: value.comment_by,
        comment_type: value.comment_type,
        //
        subject_id: value.subject_id,
        competency_name: value.competency_name,
      })
      .subscribe(res => {

        if (res.status) {
          this.ref.detach();

          this.items.comments = res.data;

          this.items.students.forEach((item, idx) => {

            if (res.meta?.is_update) {
              (this.formStudents().at(idx) as FormGroup).addControl('comment_update', new FormControl(null));

              (this.formStudents().at(idx) as FormGroup).addControl('reason', new FormControl(null));

              this.formStudents().at(idx).get('comment').disable();
            }

            const found = this.items.comments.find(i => +i.student_id === +item.student_id);

            if (found) {
              this.formStudents().at(idx).get('comment').setValue(found?.comment);
              this.formStudents().at(idx).get('score').setValue(found?.score);
              this.formStudents().at(idx).get('predicate').setValue(found?.predicate);
            }
          });

          this.formStudent.get('limit').setValue(res.data.length ? (res.data[0].limit || 3500) : 3500);
          if (res.meta?.is_update) {
            this.formStudent.controls['is_update'].setValue(res.meta.is_update);
          }

          this.ref.reattach();

        } else {
          this.toastr.danger(res.message, code.error.error);
        }

        this.loading.comments = false;
        this.ref.detectChanges();
      }, err => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);

        this.loading.comments = false;
        this.ref.detectChanges();
      });
  }

  open(dialog: TemplateRef<any>) {
    this.dialogService.open(dialog);
  }

  generateComment(comment, ref) {
    for (let idx = 0; idx < this.formStudents().value.length; idx++) {
      this.formStudents().at(idx).get('comment').setValue(comment);
    }
    ref.close();
    this.ref.detectChanges();
  }

  limitCharacter(limit, ref) {
    this.formStudent.get('limit').setValue(limit);
    ref.close();
    this.ref.detectChanges();
  }

  setDefaultLimitCharacter(ref) {
    this.formStudent.get('limit').setValue(3500);
    ref.close();
    this.ref.detectChanges();
  }

  onSubmit() {
    if (
      this.form.invalid
      || this.formStudent.invalid
      || this.loading.save
    ) {
      return;
    }

    this.loading.save = true;
    this.ref.detectChanges();

    this.scoringService
      .teacherCommentSave({
        ...this.form.value,
        ...this.formStudent.value,
      })
      .subscribe(res => {
        if (res.status) {
          this.loading.save = false;
          this.toastr.success(code.success.data_saved, code.success.success);

          this.getStudents();
        } else {
          this.toastr.danger(res.message || code.error.internal_server_error, code.error.error);
          this.loading.save = false;
        }
        this.ref.detectChanges();
      }, err => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.save = false;
        this.ref.detectChanges();
      });
  }

  generateTeacherComment(): void {
    if (this.subscription.generate) {
      this.subscription.generate.unsubscribe();
    }
    this.loading.generate = true;
    this.subscription.generate =
      this
        .scoringService
        .teacherCommentGenerate({
          student_ids: this.items.students.map(i => i.student_id),
          comment_type: this.form.value.comment_by,
          class_id: this.form.value.class_id,
          subject_id: this.form.value.subject_id,
          competency_name: this.form.value.competency_name,
          competency_id: this.form.value.competency_id,
        })
        .subscribe(res => {
          if (res.status) {
            const students = res.data;
            for (let i = 0; i < this.formStudents().length; i++) {
              const index = students.findIndex(j => +j.student_id === +this.formStudents().at(i).value.student_id);
              this.formStudents().at(i).get('comment').setValue(index !== -1 ? students[index].comment : null);
            }
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.generate = false;
          this.ref.detectChanges();
        }, err => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.generate = false;
          this.ref.detectChanges();
        });
  }

  onClickExport() {

    if (this.subscription.export_excel && !this.subscription.export_excel.closed) {
      return;
    }

    this.loading.export_excel = true;
    const value = this.form.value;
    this.subscription.export_excel = this.scoringService.teacherCommentExcel({
      student_ids: this.items.students.map(i => i.student_id),
        class_id: value.class_id,
        comment_by: value.comment_by,
        comment_type: value.comment_type,
        //
        subject_id: value.subject_id,
        competency_name: value.competency_name,
    }).subscribe(res => {
      saveAs(res, 'Scoring - Teacher Comment.xlsx');

      this.loading.export_excel = false;
      this.ref.markForCheck();
    }, err => {
      this.toastr.danger(code.error.internal_server_error, code.error.error);

      this.loading.export_excel = false;
      this.ref.markForCheck();
    });
  }
}
