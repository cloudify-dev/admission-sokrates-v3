import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import 'rxjs/add/operator/debounceTime';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {ClassModel} from '../../../../../@core/data/classes';
import {StudentService} from '../../../../../@core/api/student.service';
import {Student} from '../../../../../@core/data/student';
import {code} from '../../../../../@core/data/code';
import * as moment from 'moment/moment';
import {TranslateService} from '@ngx-translate/core';

@Component({
  selector: 'skr-organization-history-add',
  templateUrl: './organization-history-add.component.html',
  styleUrls: ['./organization-history-add.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OrganizationHistoryAddComponent implements OnInit {

  form: FormGroup;
  dateControl: FormControl;
  classCounter: number[] = [];
  studentCounter: number[][] = [];
  nextStudentCounter: number[][] = [];
  organizationNames: string[][] = [];
  positions: string[][] = [];
  classes: ClassModel[] = [];
  students: Student[][] = [];
  now: Date;

  loading = {
    save: false,
  };

  error = null;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private toastr: NbToastrService,
    private studentService: StudentService,
    private ref: ChangeDetectorRef,
    private translateService: TranslateService,
  ) { }

  ngOnInit() {
    this.onAddClass();
    this.initForm();
  }

  initForm() {
    this.form = new FormGroup({
      'academic_year': new FormControl(null, Validators.required),
      'period_id': new FormControl(null, Validators.required),
      'school_location_id': new FormControl(null, Validators.required),
      'school_level_id': new FormControl(null,  Validators.required),
      'join_date': new FormControl(null, Validators.required),
      'end_date': new FormControl(null, Validators.required),
    });
    this.dateControl = new FormControl(null);
  }

  onChangeAcademicYear(item) {
    this.form.controls['academic_year'].markAsTouched();
    this.form.controls['academic_year'].setValue(item ? item.academic_year : null);

    this.form.controls['period_id'].markAsTouched();
    this.form.controls['period_id'].setValue(item ? item.period_id : null);

    this.form.controls['school_location_id'].setValue(null);
    this.form.controls['school_level_id'].setValue(null);
  }

  onChangeSchoolLevelAndLocation(item) {
    this.form.controls['school_location_id'].markAsTouched();
    this.form.controls['school_location_id'].setValue(item ? item.school_location_id : null);

    this.form.controls['school_level_id'].markAsTouched();
    this.form.controls['school_level_id'].setValue(item ? item.school_level_id : null);

    if (item) {
      this.classCounter = Array(1).fill(0);
      this.studentCounter[0] = Array(1).fill(0);
      this.nextStudentCounter = [];
      this.organizationNames[0] = [];
      this.positions[0] = [];
      this.students[0] = [];
    }
  }

  onChangeDateRange(item) {
    this.form.controls['join_date'].setValue(item.start);
    this.form.controls['end_date'].setValue(item.end);
  }

  onChangeClass(item, i) {
    this.classes[i] = item ? item : null;
    if (item == null) {
      this.students[i] = [];
    }
  }

  onAddClass() {
    const length = this.classCounter.length;
    this.classCounter = Array(length + 1).fill(0);
    this.studentCounter[length] = Array(1).fill(0);
    this.nextStudentCounter[length] = [];
    this.organizationNames[length] = [];
    this.positions[length] = [];
    this.students[length] = [];
  }

  onRemoveClass() {
    const length = this.classCounter.length;
    this.classCounter = Array(length - 1).fill(0);
    this.studentCounter[length] = [];
    this.nextStudentCounter[length] = [];
    this.organizationNames[length - 1] = [];
    this.positions[length - 1] = [];
    this.students[length - 1] = [];
  }

  onChangeStudent(item, i, k) {
    this.students[i][k] = item ? item : null;
  }

  onAddStudent(i) {
    const length = this.studentCounter[i].length;
    this.studentCounter[i] = Array(length + 1).fill(0);
    this.nextStudentCounter[i] = length > 0 ? Array(length).fill(0) : [];
  }

  onRemoveStudent(i) {
    const length = this.studentCounter[i].length;
    this.studentCounter[i] = Array(length - 1).fill(0);
    this.nextStudentCounter[i] = length > 2 ? Array(length - 2).fill(0) : [];
    this.organizationNames[i][length - 1] = null;
    this.positions[i][length - 1] = null;
    this.students[i][length - 1] = null;
  }

  onCancel() {
    this.router.navigate(['../'], {relativeTo: this.route});
  }

  onSubmit() {
    this.loading.save = true;
    const value = this.form.value;
    if (value.join_date.year) {
      value.join_date = moment(this.dateControl.value.start).format('YYYY-MM-DD');
    }

    if (value.end_date.year) {
      value.end_date = moment(this.dateControl.value.end).format('YYYY-MM-DD');
    }

    const realValue = [];
    for (let j = 0, l = 0; j < this.classes.length; j++) {
      for (let k = 0; k < this.students[j].length; k++) {
        if (this.students[j][k] !== null) {
          realValue[l] = {
            academic_year: value.academic_year,
            period_id: value.period_id,
            school_location_id: value.school_location_id,
            class_id: this.classes[j].class_id,
            student_id: this.students[j][k].student_id,
            organization_name: this.organizationNames[j][k],
            position: this.positions[j][k],
            join_date: value.join_date,
            end_date: value.end_date,
          };
          l++;
        }
      }
    }

    if (realValue.length > 0) {
      this.studentService.organizationHistoryCreate(realValue)
        .subscribe(response => {
          if (response.status) {
            this.loading.save = false;
            this.translateService.get('menu_student_additional_data.organization_history_add')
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
          this.toastr.danger(code.error.internal_server_error, code.error.error);
        });
    } else {
      this.loading.save = false;
      this.toastr.warning('You didn\'t make any changes!', 'Warning');
    }
  }
}
