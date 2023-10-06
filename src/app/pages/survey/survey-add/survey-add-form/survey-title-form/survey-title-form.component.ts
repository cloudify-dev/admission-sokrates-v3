import {
  Component,
  OnInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Input,
  Output,
  EventEmitter,
} from '@angular/core';
import {SurveyService} from '../../../../../@core/api/survey.service';
import {NbToastrService} from '@nebular/theme';
import {ActivatedRoute, Router} from '@angular/router';
import {CkeditorService} from '../../../../../@core/utils/ckeditor.service';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import * as moment from 'moment';
import {debounceTime} from 'rxjs/operators';

@Component({
  selector: 'skr-survey-title-form',
  templateUrl: './survey-title-form.component.html',
  styleUrls: ['./survey-title-form.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SurveyTitleFormComponent implements OnInit {

  @Input()
  titleForm: FormGroup;

  @Output()
  titleFormChange = new EventEmitter<FormGroup>();

  @Output()
  onNext = new EventEmitter();

  @Output()
  onPrev = new EventEmitter();

  type = [
    {
      label: 'Mandatory',
      value: true,
    },
    {
      label: 'Not Mandatory',
      value: false,
    },
  ];

  groupBySibling = [
    {
      label: 'Yes',
      value: true,
    },
    {
      label: 'No',
      value: false,
    },
  ];

  timeValid = true;
  dateValid = true;

  constructor(
    private surveyService: SurveyService,
    private ref: ChangeDetectorRef,
    private toastr: NbToastrService,
    private router: Router,
    private route: ActivatedRoute,
    public ckeditorService: CkeditorService,
  ) { }

  ngOnInit(): void {
    this.initTitleForm();
    this.titleForm.controls['survey_description_first_language'].valueChanges.pipe(debounceTime(1000)).subscribe(checkbox => {
      this.ref.detectChanges();
    });
    this.titleForm.controls['survey_description_second_language'].valueChanges.pipe(debounceTime(1000)).subscribe(checkbox => {
      this.ref.detectChanges();
    });
    this.titleForm.controls['survey_closing_first_language'].valueChanges.pipe(debounceTime(1000)).subscribe(checkbox => {
      this.ref.detectChanges();
    });
    this.titleForm.controls['survey_closing_second_language'].valueChanges.pipe(debounceTime(1000)).subscribe(checkbox => {
      this.ref.detectChanges();
    });

    this.titleForm.statusChanges
      .subscribe(res => {
        this.titleFormChange.emit(this.titleForm);
      });
  }

  initTitleForm() {
    this.titleForm = new FormGroup({
      'is_mandatory': new FormControl(null, Validators.required),
      'sibling_group': new FormControl(null, Validators.required),
      'survey_title_first_language': new FormControl(null, Validators.required),
      'survey_title_second_language': new FormControl(null),
      'start_date': new FormControl(null, Validators.required),
      'start_time': new FormControl(null, Validators.required),
      'end_date': new FormControl(null, Validators.required),
      'end_time': new FormControl(null, Validators.required),
      'survey_description_first_language': new FormControl(null, Validators.required),
      'survey_description_second_language': new FormControl(null),
      'survey_closing_first_language': new FormControl(null, Validators.required),
      'survey_closing_second_language': new FormControl(null),
    });
  }

  onChangeSurveyType(item) {
    this.titleForm.controls['is_mandatory'].markAsTouched();
    this.titleForm.controls['is_mandatory'].setValue(item ? item.value : null);
  }

  onChangeGroupBySibling(item) {
    this.titleForm.controls['sibling_group'].markAsTouched();
    this.titleForm.controls['sibling_group'].setValue(item ? item.value : null);
  }

  onCheckDateValid(tag, item) {
    this.ref.detectChanges();

    if (tag === 'start-date') {
      this.titleForm.controls['start_date'].markAsTouched();
      this.titleForm.controls['start_date'].setValue(new Date(item));
    } else if (tag === 'end-date') {
      this.titleForm.controls['end_date'].markAsTouched();
      this.titleForm.controls['end_date'].setValue(new Date(item));

    }

    this.ref.detectChanges();

    if (this.titleForm.controls['start_date'].value && this.titleForm.controls['end_date'].value) {
      const startDate = moment(this.titleForm.value.start_date).format('YYYY-MM-DD');
      const endDate = moment(this.titleForm.value.end_date).format('YYYY-MM-DD');

      if (startDate <= endDate) {
        this.dateValid = true;
        this.timeValid = true;
      } else {
        this.dateValid = false;
      }
    }
  }

  onCheckTimeValid(tag, item) {
    this.ref.detectChanges();

    if (tag === 'start-time') {
      this.titleForm.controls['start_time'].markAsTouched();
      // this.titleForm.controls['start_time'].setValue(moment(new Date(item.time)).format('HH:mm'));
      this.titleForm.controls['start_time'].setValue(new Date(item.time));

    } else if ( tag === 'end-time') {
      this.titleForm.controls['end_time'].markAsTouched();
      // this.titleForm.controls['end_time'].setValue(moment(new Date(item.time)).format('HH:mm'));
      this.titleForm.controls['end_time'].setValue(new Date(item.time));
    }

    this.ref.detectChanges();

    if (this.titleForm.controls['start_time'].value && this.titleForm.controls['end_time'].value) {
      const startTime = this.titleForm.controls['start_time'].value;
      const endTime = this.titleForm.controls['end_time'].value;
      const startDate = moment(this.titleForm.value.start_date).format('YYYY-MM-DD');
      const endDate = moment(this.titleForm.value.end_date).format('YYYY-MM-DD');
      if (startTime && endTime) {
        if (startDate === endDate && startTime >= endTime) {
          this.timeValid = false;
        } else {
          this.timeValid = true;
        }
      }
    }
  }

  onClickPrev() {
    this.onPrev.emit(null);
  }

  onClickNext() {
    this.onNext.emit(true);
  }
}
