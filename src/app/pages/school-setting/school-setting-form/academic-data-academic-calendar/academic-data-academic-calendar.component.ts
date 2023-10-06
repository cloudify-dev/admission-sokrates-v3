import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
} from '@angular/core';
import {NbToastrService} from '@nebular/theme';
import {FormArray, FormControl, FormGroup, Validators} from '@angular/forms';
import {DateService} from '../../../../@core/api/date.service';
import {code} from '../../../../@core/data/code';
import * as moment from 'moment';

interface PeriodGroupModel {
  group_name?: string;
  periods?: [
    {
      period_id?: bigint,
      period_name?: string,
      period_shortname?: string,
    }
  ];
}

@Component({
  selector: 'skr-academic-data-academic-calendar',
  templateUrl: './academic-data-academic-calendar.component.html',
  styleUrls: ['./academic-data-academic-calendar.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AcademicDataAcademicCalendarComponent implements OnInit, OnChanges {

  @Input()
  loading = false;

  @Input()
  resetFormTrigger = 0;

  @Input()
  periodGroup: PeriodGroupModel = {
    group_name: null,
    periods: [
      {
        period_id: null,
        period_name: null,
        period_shortname: null,
      },
    ],
  };

  @Output()
  onNext = new EventEmitter();

  @Output()
  onPrev = new EventEmitter();

  subscriber = {
    days: null,
  };

  error = null;

  academicCalendarForm: FormGroup;
  periodForm = [];
  periodFormInvalid = true;

  schoolDays = [];

  days = [];
  allSchoolDaysChecked = false;

  constructor(
    private dateService: DateService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
  ) { }

  ngOnInit(): void {
    this.initForm();
    this.getSchooldays();
  }

  getSchooldays(): void {
    if (this.subscriber.days) {
      this.subscriber.days.unsubscribe();
    }

    this.loading = true;
    this.subscriber.days =
    this
      .dateService
      .getSchoolDays()
      .subscribe(res => {
        if (res.status) {
          this.schoolDays = res.data;
          this.schoolDays.forEach(i => {
            i.is_schoolday = false;
          });
        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading = false;
        this.ref.detectChanges();
      }, err => {
        this.loading = false;
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.ref.detectChanges();
      });
  }

  initForm() {
    this.academicCalendarForm = new FormGroup({
      'school_days': new FormControl([], Validators.required),
      'periods': new FormArray([]),
      'generate_public_holiday': new FormControl(false),
      'copy_latest_competencies': new FormControl(false),
      'copy_latest_subject_data': new FormControl(false),
      'copy_latest_master_predicate': new FormControl(false),
    });
  }

  getPeriodForm(): FormArray {
    return this.academicCalendarForm.controls['periods'] as FormArray;
  }

  initPeriodForm() {
    this.periodFormInvalid = true;
    this.getPeriodForm().clear();
    for (let i = 0; i < this.periodGroup.periods.length; i++) {
      this.getPeriodForm().push(new FormGroup({
        period_id: new FormControl(this.periodGroup.periods[i].period_id),
        period_name: new FormControl(this.periodGroup.periods[i].period_name),
        period_shortname: new FormControl(this.periodGroup.periods[i].period_shortname),
        academic_start_date: new FormControl(null, Validators.required),
        academic_start_date_label: new FormControl(null),
        academic_end_date: new FormControl(null, Validators.required),
        academic_end_date_label: new FormControl(null),
        attendance_start_date: new FormControl(null, Validators.required),
        attendance_start_date_label: new FormControl(null),
        attendance_end_date: new FormControl(null, Validators.required),
        attendance_end_date_label: new FormControl(null),
        academic_dates_are_valid: new FormControl(false),
        attendance_dates_are_valid: new FormControl(false),
        academic_period_start_date_valid: new FormControl(false),
        academic_period_end_date_valid: new FormControl(false),
        attendance_period_start_date_valid: new FormControl(false),
        attendance_period_end_date_valid: new FormControl(false),
      }));
    }
  }

  onChangePeriodDate(idx, form, item) {
    const period = this.getPeriodForm().at(idx);

    if (form === 'academic_start_date') {
      period.get('academic_start_date').markAsTouched();
      period.get('academic_start_date').setValue(item);
      period.get('attendance_start_date').setValue(item);
      period.get('academic_start_date_label').setValue(moment(new Date(item)).format('MMM, DD YYYY'));
      period.get('attendance_start_date_label').setValue(moment(new Date(item)).format('MMM, DD YYYY'));
    } else if (form === 'academic_end_date') {
      period.get('academic_end_date').markAsTouched();
      period.get('academic_end_date').setValue(item);
      period.get('attendance_end_date').setValue(item);
      period.get('academic_end_date_label').setValue(moment(new Date(item)).format('MMM, DD YYYY'));
      period.get('attendance_end_date_label').setValue(moment(new Date(item)).format('MMM, DD YYYY'));
    } else if (form === 'attendance_start_date') {
      period.get('attendance_start_date').markAsTouched();
      period.get('attendance_start_date').setValue(item);
      period.get('attendance_start_date_label').setValue(moment(new Date(item)).format('MMM, DD YYYY'));
    } else if (form === 'attendance_end_date') {
      period.get('attendance_end_date').markAsTouched();
      period.get('attendance_end_date').setValue(item);
      period.get('attendance_end_date_label').setValue(moment(new Date(item)).format('MMM, DD YYYY'));
    }

    this.validateDate();
  }

  validateDate(): void {
    const periods = this.getPeriodForm();
    for (let i = 0; i < periods.length; i++) {

      periods.at(i).get('academic_dates_are_valid').setValue(this.validateAcademicDate(i));
      this.periodFormInvalid = !this.validateAcademicDate(i);

      periods.at(i).get('attendance_dates_are_valid').setValue(this.validateAttendanceDate(i));
      this.periodFormInvalid = !this.validateAttendanceDate(i);

      if (
        moment(new Date(periods.at(i).get('academic_start_date').value)).format('DD MM YYYY')
        === moment(new Date(periods.at(i).get('academic_end_date').value)).format('DD MM YYYY')
        || moment(new Date(periods.at(i).get('attendance_start_date').value)).format('DD MM YYYY')
        === moment(new Date(periods.at(i).get('attendance_end_date').value)).format('DD MM YYYY')
      ) {
        this.periodFormInvalid = false;
      }

    }
  }

  validateAcademicDate(index: number): boolean {
    const period = this.getPeriodForm().at(index);

    if (
      new Date(period.get('academic_end_date').value).getTime()
      <= new Date(period.get('academic_start_date').value).getTime()
      || new Date(period.get('academic_start_date').value).getTime()
      >= new Date(period.get('academic_end_date').value).getTime()
    ) {
      return false;
    }

    return true;
  }

  validateAttendanceDate(index: number): boolean {
    const period = this.getPeriodForm().at(index);

    if (
      new Date(period.get('attendance_end_date').value).getTime()
      <= new Date(period.get('attendance_start_date').value).getTime()
      || new Date(period.get('attendance_start_date').value).getTime()
      >= new Date(period.get('attendance_end_date').value).getTime()
    ) {
      return false;
    }

    return true;
  }

  onCheckSchoolDay(checked, name) {
    this.schoolDays.find(schoolDay => schoolDay.schoolday_name === name).is_schoolday = checked;
    this.validateCheckedSchoolDays();
  }

  onCheckAllSchoolDays(checked) {
    this.schoolDays.forEach(schoolDay => schoolDay.is_schoolday = checked);
    this.validateCheckedSchoolDays();
  }

  validateCheckedSchoolDays() {
    this.allSchoolDaysChecked = !this.schoolDays.find(schoolDay => !schoolDay.is_schoolday);

    const checkedSchoolDays = [];
    for (let i = 0; i < this.schoolDays.length; i++) {
      checkedSchoolDays.push(this.schoolDays[i]);
    }
    this.academicCalendarForm.controls['school_days'].markAsTouched();
    this.academicCalendarForm.controls['school_days'].setValue(checkedSchoolDays);
  }

  mappingPeriodForm() {
    const periods = [];
    for (let i = 0; i < this.periodForm.length; i++) {
      periods.push({
        period_id: this.periodForm[i].controls['period_id'].value,
        period_name: this.periodForm[i].controls['period_name'].value,
        period_shortname: this.periodForm[i].controls['period_shortname'].value,
        academic_start_date: this.periodForm[i].controls['academic_start_date'].value,
        academic_start_date_label: this.periodForm[i].controls['academic_start_date_label'].value,
        academic_end_date: this.periodForm[i].controls['academic_end_date'].value,
        academic_end_date_label: this.periodForm[i].controls['academic_end_date_label'].value,
        attendance_start_date: this.periodForm[i].controls['attendance_start_date'].value,
        attendance_start_date_label: this.periodForm[i].controls['attendance_start_date_label'].value,
        attendance_end_date: this.periodForm[i].controls['attendance_end_date'].value,
        attendance_end_date_label: this.periodForm[i].controls['attendance_end_date_label'].value,
      });
    }

    return periods;
  }

  onClickNext() {
    this.onNext.emit(this.academicCalendarForm.value);
  }

  onClickPrev() {
    this.onPrev.emit(null);
  }

  ngOnChanges(changes): void {
    if (changes.resetFormTrigger) {
      this.initForm();
    }

    if (this.academicCalendarForm) {
      if (
        this.getPeriodForm().length === 0 && this.periodGroup
        || changes.periodGroup && changes.periodGroup.currentValue
      ) {
        this.initPeriodForm();
      }
    }

    if (this.academicCalendarForm.value.periods.length > 0) {
      this.periodFormInvalid = false;
    }
  }
}
