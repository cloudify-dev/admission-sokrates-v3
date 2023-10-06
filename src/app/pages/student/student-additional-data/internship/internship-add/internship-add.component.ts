import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnDestroy, OnInit} from '@angular/core';
import 'rxjs/add/operator/debounceTime';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {StudentService} from '../../../../../@core/api/student.service';
import {code} from '../../../../../@core/data/code';
import {TranslateService} from '@ngx-translate/core';

@Component({
  selector: 'skr-internship-add',
  templateUrl: './internship-add.component.html',
  styleUrls: ['./internship-add.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InternshipAddComponent implements OnInit , OnDestroy {

  form: FormGroup;
  dateControl: FormControl;
  classes: Array<any>;
  showTable: boolean;
  years: Array<any>;
  error = null;

  loading = {
    init: false,
    save: false,
  };

  constructor(
    private studentService: StudentService,
    private router: Router,
    private route: ActivatedRoute,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private translateService: TranslateService,
  ) {
  }

  ngOnInit() {
    this.initForm();
    this.getYear();
    this.dateControl = new FormControl(new Date());
  }

  ngOnDestroy() {
  }

  initForm() {
    this.form = new FormGroup({
      'academic_year': new FormControl(null, Validators.required),
      'period_id': new FormControl(null, Validators.required),
      'school_location_id': new FormControl(null, Validators.required),
      'school_level_id': new FormControl(null ,  Validators.required),
      'year_level_id': new FormControl(null ,  Validators.required),
      'pathway_id': new FormControl(null ,  Validators.required),
      'class_id': new FormControl(null, Validators.required),
    });
  }

  getYear() {
    this.years = [];
    const getYear = new Date();
    const year = getYear.getFullYear();
    for (let i = year; i >= 1999; i--) {
      this.years.push(String(i));
    }
  }

  onChangeAcademicYear(item) {
    this.form.controls['academic_year'].markAsTouched();
    this.form.controls['academic_year'].setValue(item ? item.academic_year : null);

    this.form.controls['period_id'].markAsTouched();
    this.form.controls['period_id'].setValue(item ? item.period_id : null);

    this.form.controls['school_location_id'].setValue(null);
    this.form.controls['school_level_id'].setValue(null);
    this.form.controls['pathway_id'].setValue(null);
    this.form.controls['year_level_id'].setValue(null);
  }

  onChangeSchoolLevelRelation(item) {
    this.form.controls['school_location_id'].markAsTouched();
    this.form.controls['school_location_id'].setValue(item ? item.school_location_id : null);

    this.form.controls['school_level_id'].markAsTouched();
    this.form.controls['school_level_id'].setValue(item ? item.school_level_id : null);

    this.form.controls['pathway_id'].setValue(null);
    this.form.controls['year_level_id'].setValue(null);

    if (item) {
      this.showTable = true;
      this.classes = [];
      this.onPushClass();
    } else {
      this.showTable = false;
    }
  }

  onChangeYearLevel(item) {
    this.form.controls['year_level_id'].markAsTouched();
    this.form.controls['year_level_id'].setValue(item ? item.year_level_id : null);
    this.form.controls['pathway_id'].markAsTouched();
    this.form.controls['pathway_id'].setValue(item ? item.pathway_id : null);
  }

  onPushClass() {
    this.classes.push({
      class_id: null,
      students: [{
        academic_year: this.form.get('academic_year').value,
        period_id: this.form.get('period_id').value,
        student_id: null,
        achievement_year: null,
        internship_place: null,
        internship_location: null,
        duration: null,
        internship_score: null,
        internship_description: null,
      }],
    });
  }

  onPopClass() {
    this.classes.pop();
  }

  onChangeClass(item, classIndex) {
    this.classes[classIndex].class_id = item ? item.class_id : null;
  }

  onChangeStudent(item, classIndex, studentIndex) {
    this.classes[classIndex].students[studentIndex].student_id = item ? +item.student_id : null;
  }

  onPushStudent(classIndex) {
    this.classes[classIndex].students.push({
      academic_year: this.form.get('academic_year').value,
      period_id: this.form.get('period_id').value,
      student_id: null,
      achievement_year: null,
      internship_place: null,
      internship_location: null,
      duration: null,
      internship_score: null,
      internship_description: null,
    });
  }

  onPopStudent(classIndex) {
    this.classes[classIndex].students.pop();
  }

  onCancel() {
    this.router.navigate(['../'], {relativeTo: this.route});
  }

  onSubmit($event): void {
    if ($event) {
      this.loading.save = true;
      this.studentService.internshipCreate(this.classes)
        .subscribe(response => {
          if (response.status) {
            this.loading.save = false;
            this.translateService.get('menu_student_additional_data.internship_add')
              .subscribe(text => {
                this.toastr.success(text.add_data_success, code.success.success, {
                  destroyByClick: true,
                  duration: 2000,
                  icon: 'checkmark-circle-outline',
                });
                this.onCancel();
              });
          } else {
            this.loading.save = false;
            this.error = response.message;
            this.toastr.danger(response.message);
          }
          this.loading.save = false;
          this.ref.detectChanges();
        }, error => {
          this.loading.save = false;
          this.error = code.error.internal_server_error;
          this.toastr.danger(code.error.internal_server_error);
        });
    }
  }
}
