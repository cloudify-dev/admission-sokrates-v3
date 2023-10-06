import {ChangeDetectionStrategy, ChangeDetectorRef, Component, Input, OnChanges, OnInit, Output} from '@angular/core';
import {AcademicService} from '../../../../@core/api/academic.service';
import {NbToastrService} from '@nebular/theme';
import { EventEmitter } from '@angular/core';
import {FormControl, FormGroup} from '@angular/forms';
import {PeriodGroupModel} from '../../../../@core/data/period-group';

@Component({
  selector: 'skr-academic-data-period-setup',
  templateUrl: './academic-data-period-setup.component.html',
  styleUrls: ['./academic-data-period-setup.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AcademicDataPeriodSetupComponent implements OnInit, OnChanges {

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

  periodForm = [];
  periodFormInvalid = true;

  error = null;

  periodSetupForm: FormGroup;

  constructor(
    private academicService: AcademicService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
  ) { }

  ngOnInit(): void {
    this.initForm();
  }

  initForm() {
    this.periodSetupForm = new FormGroup({
      periods: new FormControl([]),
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
        academic_score_start_date: {
          value: null,
          touched: false,
        },
        academic_score_end_date: {
          value: null,
          touched: false,
        },
        teacher_comment_start_date: {
          value: null,
          touched: false,
        },
        teacher_comment_end_date: {
          value: null,
          touched: false,
        },
        report_card_start_date: {
          value: null,
          touched: false,
        },
        report_card_end_date: {
          value: null,
          touched: false,
        },
        academic_score_dates_are_valid: false,
        teacher_comment_dates_are_valid: false,
        report_card_dates_are_valid: false,
      });
    }
  }

  onChangeDate(idx, form) {
    if (form === 'academic_score_start_date') {
      this.periodForm[idx].academic_score_start_date.touched = true;
    } else if (form === 'academic_score_end_date') {
      this.periodForm[idx].academic_score_end_date.touched = true;
    } else if (form === 'teacher_comment_start_date') {
      this.periodForm[idx].teacher_comment_start_date.touched = true;
    } else if (form === 'teacher_comment_end_date') {
      this.periodForm[idx].teacher_comment_end_date.touched = true;
    } else if (form === 'report_card_start_date') {
      this.periodForm[idx].report_card_start_date.touched = true;
    } else if (form === 'report_card_end_date') {
      this.periodForm[idx].report_card_end_date.touched = true;
    }

    // Validate all period form
    let valid = true;
    for (let i = 0; i < this.periodForm.length; i++) {
      // Not null
      if (
        !this.periodForm[i].academic_score_start_date.value ||
        !this.periodForm[i].academic_score_end_date.value ||
        !this.periodForm[i].teacher_comment_start_date.value ||
        !this.periodForm[i].teacher_comment_end_date.value ||
        !this.periodForm[i].report_card_start_date.value ||
        !this.periodForm[i].report_card_end_date.value
      ) {
        valid = false;
      }

      // Academic score start date must be lower than end date
      if (this.periodForm[i].academic_score_start_date.value <= this.periodForm[i].academic_score_end_date.value) {
        this.periodForm[i].academic_score_dates_are_valid = true;
      } else {
        this.periodForm[i].academic_score_dates_are_valid = false;
        valid = false;
      }

      // Teacher Comment start date must be lower than end date
      if (this.periodForm[i].teacher_comment_start_date.value <= this.periodForm[i].teacher_comment_end_date.value) {
        this.periodForm[i].teacher_comment_dates_are_valid = true;
      } else {
        this.periodForm[i].teacher_comment_dates_are_valid = false;
        valid = false;
      }

      // Report card start date must be lower than end date
      if (this.periodForm[i].report_card_start_date.value <= this.periodForm[i].report_card_end_date.value) {
        this.periodForm[i].report_card_dates_are_valid = true;
      } else {
        this.periodForm[i].report_card_dates_are_valid = false;
        valid = false;
      }
    }
    this.periodFormInvalid = !valid;

    this.ref.detectChanges();
  }

  mappingPeriodForm() {
    const periods = [];
    for (let i = 0; i < this.periodForm.length; i++) {
      periods.push({
        period_id: this.periodForm[i].period_id,
        period_name: this.periodForm[i].period_name,
        period_shortname: this.periodForm[i].period_shortname,
        academic_score_start_date: this.periodForm[i].academic_score_start_date.value,
        academic_score_end_date: this.periodForm[i].academic_score_end_date.value,
        teacher_comment_start_date: this.periodForm[i].teacher_comment_start_date.value,
        teacher_comment_end_date: this.periodForm[i].teacher_comment_end_date.value,
        report_card_start_date: this.periodForm[i].report_card_start_date.value,
        report_card_end_date: this.periodForm[i].report_card_end_date.value,
      });
    }

    return periods;
  }

  onClickNext() {
    const periods = this.mappingPeriodForm();
    this.periodSetupForm.controls['periods'].setValue(periods);

    this.onNext.emit(this.periodSetupForm.value);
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
