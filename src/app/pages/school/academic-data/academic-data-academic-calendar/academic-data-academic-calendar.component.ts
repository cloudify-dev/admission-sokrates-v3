import {ChangeDetectionStrategy, ChangeDetectorRef, Component, Input, OnChanges, OnInit, Output} from '@angular/core';
import {code} from '../../../../@core/data/code';
import {NbToastrService} from '@nebular/theme';
import { EventEmitter } from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {DateService} from '../../../../@core/api/date.service';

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

  error = null;

  academicCalendarForm: FormGroup;
  periodForm = [];
  periodFormInvalid = true;

  schoolDays = [];
  allSchoolDaysChecked = false;

  constructor(
    private dateService: DateService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
  ) { }

  ngOnInit(): void {
    this.initForm();
    this.getSchoolDays();
  }

  initForm() {
    this.academicCalendarForm = new FormGroup({
      'school_days': new FormControl([], Validators.required),
      'periods': new FormControl([]),
      'generate_public_holiday': new FormControl(false),
      'copy_latest_competencies': new FormControl(false),
      'copy_latest_subject_data': new FormControl(false),
      'copy_latest_master_predicate': new FormControl(false),
    });
  }

  initPeriodForm() {
    this.periodFormInvalid = true;
    this.periodForm = [];
    for (let i = 0; i < this.periodGroup.periods.length; i++) {
      this.periodForm.push({
        period_id: this.periodGroup.periods[i].period_id,
        period_name: this.periodGroup.periods[i].period_name,
        period_shortname: this.periodGroup.periods[i].period_shortname,
        academic_start_date: {
          value: null,
          touched: false,
        },
        academic_end_date: {
          value: null,
          touched: false,
        },
        attendance_start_date: {
          value: null,
          touched: false,
        },
        attendance_end_date: {
          value: null,
          touched: false,
        },
        academic_dates_are_valid: false,
        attendance_dates_are_valid: false,
      });
    }
  }

  onChangePeriodDate(idx, form) {
    if (form === 'academic_start_date') {
      this.periodForm[idx].academic_start_date.touched = true;
    } else if (form === 'academic_end_date') {
      this.periodForm[idx].academic_end_date.touched = true;
    } else if (form === 'attendance_start_date') {
      this.periodForm[idx].attendance_start_date.touched = true;
    } else if (form === 'attendance_end_date') {
      this.periodForm[idx].attendance_end_date.touched = true;
    }

    // Validate all period form
    let valid = true;
    for (let i = 0; i < this.periodForm.length; i++) {
      // Not null
      if (
        !this.periodForm[i].academic_start_date.value ||
        !this.periodForm[i].academic_end_date.value ||
        !this.periodForm[i].attendance_start_date.value ||
        !this.periodForm[i].attendance_end_date.value
      ) {
        valid = false;
      }

      // Academic start date must be lower than end date
      if (this.periodForm[i].academic_start_date.value <= this.periodForm[i].academic_end_date.value) {
        this.periodForm[i].academic_dates_are_valid = true;
      } else {
        this.periodForm[i].academic_dates_are_valid = false;
        valid = false;
      }

      // Attendance start date must be lower than end date
      if (this.periodForm[i].attendance_start_date.value <= this.periodForm[i].attendance_end_date.value) {
        this.periodForm[i].attendance_dates_are_valid = true;
      } else {
        this.periodForm[i].attendance_dates_are_valid = false;
        valid = false;
      }
    }
    this.periodFormInvalid = !valid;

    this.ref.detectChanges();
  }

  getSchoolDays() {
    this.loading = true;
    this.dateService.getSchoolDays()
      .subscribe(res => {
        if (res.status) {
          this.schoolDays = res.data.slice();

          for (let i = 0; i < this.schoolDays.length; i++) {
            this.schoolDays[i].checked = false;
          }

        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading = false;
        this.ref.detectChanges();
      }, err => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading = false;
        this.ref.detectChanges();
      });
  }

  onCheckSchoolDay(checked, id) {
    this.schoolDays.find(schoolDay => schoolDay.schoolday_id === id).checked = checked;
    this.validateCheckedSchoolDays();
  }

  onCheckAllSchoolDays(checked) {
    this.schoolDays.forEach(schoolDay => schoolDay.checked = checked);
    this.validateCheckedSchoolDays();
  }

  validateCheckedSchoolDays() {
    this.allSchoolDaysChecked = !this.schoolDays.find(schoolDay => !schoolDay.checked);

    const checkedSchoolDays = [];
    for (let i = 0; i < this.schoolDays.length; i++) {
      if (this.schoolDays[i].checked) {
        checkedSchoolDays.push(this.schoolDays[i]);
      }
    }
    this.academicCalendarForm.controls['school_days'].markAsTouched();
    this.academicCalendarForm.controls['school_days'].setValue(checkedSchoolDays);
  }

  mappingPeriodForm() {
    const periods = [];
    for (let i = 0; i < this.periodForm.length; i++) {
      periods.push({
        period_id: this.periodForm[i].period_id,
        period_name: this.periodForm[i].period_name,
        period_shortname: this.periodForm[i].period_shortname,
        academic_start_date: this.periodForm[i].academic_start_date.value,
        academic_end_date: this.periodForm[i].academic_end_date.value,
        attendance_start_date: this.periodForm[i].attendance_start_date.value,
        attendance_end_date: this.periodForm[i].attendance_end_date.value,
      });
    }

    return periods;
  }

  onClickNext() {
    const periods = this.mappingPeriodForm();
    this.academicCalendarForm.controls['periods'].setValue(periods);

    this.onNext.emit(this.academicCalendarForm.value);
  }

  onClickPrev() {
    this.onPrev.emit(null);
  }

  ngOnChanges(changes): void {
    if (changes.resetFormTrigger) {
      this.initForm();
    }

    if (this.periodGroup !== null) {
      this.initPeriodForm();
    }
  }
}
