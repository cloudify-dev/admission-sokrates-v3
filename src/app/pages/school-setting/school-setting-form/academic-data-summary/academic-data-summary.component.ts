import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  Input,
  OnChanges,
  OnInit,
  Output,
} from '@angular/core';
import {AcademicService} from '../../../../@core/api/academic.service';
import {NbToastrService} from '@nebular/theme';
import { EventEmitter } from '@angular/core';
import {FormGroup} from '@angular/forms';

@Component({
  selector: 'skr-academic-data-summary',
  templateUrl: './academic-data-summary.component.html',
  styleUrls: ['./academic-data-summary.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AcademicDataSummaryComponent implements OnInit, OnChanges {

  @Input()
  academicDataForm: FormGroup = null;

  @Input()
  loading = false;

  @Input()
  resetFormTrigger = 0;

  @Input()
  initSummary = 0;

  @Output()
  onNext = new EventEmitter();

  @Output()
  onPrev = new EventEmitter();

  summary = {};

  error = null;

  constructor(
    private academicService: AcademicService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
  ) { }

  ngOnInit(): void {
    this.initSummaryData();
  }

  initSummaryData() {
    this.summary = {
      school_level_string: null,
      school_string: null,
      angkatan: null,
      school_day_string: null,
      generate_public_holiday: null,
      copy_latest_competencies: null,
      copy_latest_subject_data: null,
      copy_latest_master_predicate: null,
    };
  }

  onClickPrev() {
    this.onPrev.emit(null);
  }

  ngOnChanges(changes): void {

    if (changes.resetFormTrigger) {
      this.initSummaryData();
      return;
    }

    if (!this.summary) {
      this.initSummaryData();
    }

    this.summary = {
      angkatan: this.academicDataForm.get('setting_form').get('angkatan').value,
      school_level_string: Array.prototype
        .map.call(this.academicDataForm.get('setting_form').get('school_levels').value, s => s.school_level_name).toString(),
      school_string: Array.prototype
        .map.call(this.academicDataForm.get('setting_form').get('schools').value, s => s.school_name).toString(),
      school_day_string: Array.prototype
        .map.call(this.academicDataForm.get('academic_calendar_form').get('school_days').value.filter(i => i.is_schoolday === true), s => s.schoolday_name).toString(),
      generate_public_holiday: this.academicDataForm.get('academic_calendar_form').get('generate_public_holiday').value,
      copy_latest_competencies: this.academicDataForm.get('academic_calendar_form').get('copy_latest_competencies').value,
      copy_latest_subject_data: this.academicDataForm.get('academic_calendar_form').get('copy_latest_subject_data').value,
      copy_latest_master_predicate: this.academicDataForm.get('academic_calendar_form').get('copy_latest_master_predicate').value,
    };
  }

  onSubmit() {
    this.onNext.emit(null);
  }
}
