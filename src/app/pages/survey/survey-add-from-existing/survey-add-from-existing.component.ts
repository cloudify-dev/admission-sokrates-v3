import {Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef} from '@angular/core';
import {SurveyService} from '../../../@core/api/survey.service';
import {NbToastrService} from '@nebular/theme';
import {ActivatedRoute, Router} from '@angular/router';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import * as moment from 'moment';

@Component({
  selector: 'skr-survey-add-from-existing',
  templateUrl: './survey-add-from-existing.component.html',
  styleUrls: ['./survey-add-from-existing.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SurveyAddFromExistingComponent implements OnInit {

  existingForm: FormGroup;

  timeValid = true;
  dateValid = true;

  check = {
    school: true,
  };

  params = {
    academic_year: null,
    school_location_id: null,
    school_level_id: null,
  };

  constructor(
    private surveyService: SurveyService,
    private ref: ChangeDetectorRef,
    private toastr: NbToastrService,
    private router: Router,
    private route: ActivatedRoute,
  ) { }

  ngOnInit(): void {
    this.initExistingForm();
  }

  initExistingForm() {
    this.existingForm = new FormGroup({
      'old_academic_year': new FormControl(null, Validators.required),
      'old_school_level_id': new FormControl(null, Validators.required),
      'old_school_location_id': new FormControl(null, Validators.required),
      'new_academic_year': new FormControl(null, Validators.required),
      'new_school_level_id': new FormControl(null, Validators.required),
      'new_school_location_id': new FormControl(null, Validators.required),
      'start_date': new FormControl(null, Validators.required),
      'start_time': new FormControl(null, Validators.required),
      'end_date': new FormControl(null, Validators.required),
      'end_time': new FormControl(null, Validators.required),
    });
  }

  onCheckDateValid(tag, item) {
    this.ref.detectChanges();

    if (tag === 'start-date') {
      this.existingForm.controls['start_date'].markAsTouched();
      this.existingForm.controls['start_date'].setValue(moment(new Date(item)).format('MMM DD, YYYY'));
    } else if (tag === 'end-date') {
      this.existingForm.controls['end_date'].markAsTouched();
      this.existingForm.controls['end_date'].setValue(moment(new Date(item)).format('MMM DD, YYYY'));
    }

    this.ref.detectChanges();

    if (this.existingForm.controls['start_date'].value && this.existingForm.controls['end_date'].value) {
      const startDate = moment(this.existingForm.value.start_date).format('YYYY-MM-DD');
      const endDate = moment(this.existingForm.value.end_date).format('YYYY-MM-DD');

      if (startDate <= endDate) {
        this.dateValid = true;
      } else {
        this.dateValid = false;
      }
    }
  }

  onCheckTimeValid(tag, item) {
    this.ref.detectChanges();

    if (tag === 'start-time') {
      this.existingForm.controls['start_time'].markAsTouched();
      this.existingForm.controls['start_time'].setValue(moment(new Date(item.time)).format('HH:mm'));
    } else if ( tag === 'end-time') {
      this.existingForm.controls['end_time'].markAsTouched();
      this.existingForm.controls['end_time'].setValue(moment(new Date(item.time)).format('HH:mm'));
    }

    this.ref.detectChanges();

    if (this.existingForm.controls['start_time'].value && this.existingForm.controls['end_time'].value) {
      const startTime = this.existingForm.controls['start_time'].value;
      const endTime = this.existingForm.controls['end_time'].value;
      if (startTime && endTime) {
        if ( startTime <= endTime) {
          this.timeValid = true;
        } else {
          this.timeValid = false;
        }
      }
    }
  }

  onChangeOldAcademicYear(item) {
    this.existingForm.controls['old_academic_year'].setValue(item ? item.academic_year : null);

    this.params.academic_year = this.existingForm.get('academic_year').value;
  }

  onChangeOldSchool(item) {
    this.existingForm.controls['old_school_level_id'].setValue(item ? item.school_level_id : null);
    this.existingForm.controls['old_school_location_id'].setValue(item ? item.school_location_id : null);

    this.params.school_level_id = this.existingForm.get('old_school_level_id').value;
    this.params.school_location_id = this.existingForm.get('old_school_location_id').value;

    this.check.school = false;
  }

  onChangeNewAcademicYear(item) {
    this.existingForm.controls['new_academic_year'].setValue(item ? item.academic_year : null);
  }

  onChangeNewSchool(item) {
    this.existingForm.controls['new_school_level_id'].setValue(item ? item.new_school_level_id : null);
  }
}
