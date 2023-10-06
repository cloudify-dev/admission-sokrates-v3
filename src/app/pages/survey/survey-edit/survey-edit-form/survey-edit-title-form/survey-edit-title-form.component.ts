import {
  Component,
  OnInit,
  ChangeDetectionStrategy,
  Input,
  Output,
  EventEmitter,
  ChangeDetectorRef,
} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {SurveyService} from '../../../../../@core/api/survey.service';
import {NbToastrService} from '@nebular/theme';
import {ActivatedRoute, Router} from '@angular/router';
import {CkeditorService} from '../../../../../@core/utils/ckeditor.service';
import {debounceTime} from 'rxjs/operators';
import * as moment from 'moment';
import {code} from '../../../../../@core/data/code';
import {SurveyModel} from '../../../../../@core/data/survey';

@Component({
  selector: 'skr-survey-edit-title-form',
  templateUrl: './survey-edit-title-form.component.html',
  styleUrls: ['./survey-edit-title-form.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SurveyEditTitleFormComponent implements OnInit {

  @Input()
  titleEditForm: FormGroup;

  @Output()
  titleEditFormChange = new EventEmitter<FormGroup>();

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

  surveyId = null;
  error = null;
  data: SurveyModel;

  loading = {
    get_detail: false,
  };

  startDate = null;
  endDate = null;
  startTime = null;
  endTime = null;

  constructor(
    private surveyService: SurveyService,
    private ref: ChangeDetectorRef,
    private toastr: NbToastrService,
    private router: Router,
    private route: ActivatedRoute,
    public ckeditorService: CkeditorService,
  ) { }

  ngOnInit(): void {
    this.initTitleEditForm();
    this.getParams();

    this.titleEditForm.controls['survey_description_first_language'].valueChanges.pipe(debounceTime(1000)).subscribe(checkbox => {
      this.ref.detectChanges();
    });
    this.titleEditForm.controls['survey_description_second_language'].valueChanges.pipe(debounceTime(1000)).subscribe(checkbox => {
      this.ref.detectChanges();
    });
    this.titleEditForm.controls['survey_closing_first_language'].valueChanges.pipe(debounceTime(1000)).subscribe(checkbox => {
      this.ref.detectChanges();
    });
    this.titleEditForm.controls['survey_closing_second_language'].valueChanges.pipe(debounceTime(1000)).subscribe(checkbox => {
      this.ref.detectChanges();
    });

    this.titleEditForm.statusChanges
      .subscribe(res => {
        this.titleEditFormChange.emit(this.titleEditForm);
      });
  }

  getParams(): void {
    this.route.params.subscribe(params => {
      this.surveyId = params.survey_id;
      this.getDetail();
    });
  }

  getDetail() {
    this.loading.get_detail = true;
    this.surveyService
      .surveyDetail(this.surveyId)
      .subscribe( res => {
          if (res.status) {
            this.data = res.data;
            this.titleEditForm.patchValue({
              is_mandatory: this.data.survey.is_mandatory,
              sibling_group: this.data.survey.sibling_group,
              survey_title_first_language: this.data.survey.survey_title_first_language,
              survey_title_second_language: this.data.survey.survey_title_first_language,
              survey_description_first_language: this.data.survey.survey_description_first_language,
              survey_description_second_language: this.data.survey.survey_description_second_language,
              survey_closing_first_language: this.data.survey.survey_closing_first_language,
              survey_closing_second_language: this.data.survey.survey_closing_second_language,
              start_date: this.data.survey.start_date,
              end_date: this.data.survey.end_date,
              start_time: this.data.survey.start_date,
              end_time: this.data.survey.end_date,
            });
            this.startTime = moment(new Date(this.data.survey.start_date)).format('h:mm');
            this.endTime = moment(new Date(this.data.survey.end_date)).format('h:mm');
            this.startDate = moment(new Date(this.data.survey.start_date)).format('MMM DD, YYYY');
            this.endDate = moment(new Date(this.data.survey.end_date)).format('MMM DD, YYYY');
          } else {
            this.toastr.danger(res.message, 'Error');
          }
          this.loading.get_detail = false;
        },
        (error) => {
          this.loading.get_detail = false;
          this.error = code.error.internal_server_error;
          this.toastr.danger(this.error, 'Error');
        });
  }

  initTitleEditForm() {
    this.titleEditForm = new FormGroup({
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
    this.titleEditForm.controls['is_mandatory'].markAsTouched();
    this.titleEditForm.controls['is_mandatory'].setValue(item ? item.value : null);
  }

  onChangeGroupBySibling(item) {
    this.titleEditForm.controls['sibling_group'].markAsTouched();
    this.titleEditForm.controls['sibling_group'].setValue(item ? item.value : null);
  }

  onCheckDateValid(tag, item) {
    if (tag === 'start-date') {
      this.titleEditForm.controls['start_date'].markAsTouched();
      this.titleEditForm.controls['start_date'].setValue(moment(new Date(item)).toISOString());
    } else if (tag === 'end-date') {
      this.titleEditForm.controls['end_date'].markAsTouched();
      this.titleEditForm.controls['end_date'].setValue(moment(new Date(item)).toISOString());
    }

    if (this.titleEditForm.controls['start_date'].value && this.titleEditForm.controls['end_date'].value) {
      const startDate = moment(this.titleEditForm.value.start_date).format('YYYY-MM-DD');
      const endDate = moment(this.titleEditForm.value.end_date).format('YYYY-MM-DD');

      if (startDate <= endDate) {
        this.dateValid = true;
      } else {
        this.dateValid = false;
      }
    }
  }

  onCheckTimeValid(tag, item) {
    if (tag === 'start-time') {
      this.titleEditForm.controls['start_time'].markAsTouched();
      // this.titleEditForm.controls['start_time'].setValue(moment(new Date(item.time)).format('HH:mm'));
      this.titleEditForm.controls['start_time'].setValue(new Date(item.time));
      // this.titleEditForm.controls['start_time_label'].setValue(moment(new Date(item.time)).format('h:mm'));

    } else if ( tag === 'end-time') {
      this.titleEditForm.controls['end_time'].markAsTouched();
      // this.titleEditForm.controls['end_time'].setValue(moment(new Date(item.time)).format('HH:mm'));
      this.titleEditForm.controls['end_time'].setValue(new Date(item.time));
      // this.titleEditForm.controls['end_time_label'].setValue(moment(new Date(item.time)).format('h:mm'));
    }

    if (this.titleEditForm.controls['start_time'].value && this.titleEditForm.controls['end_time'].value) {
      const startTime = this.titleEditForm.controls['start_time'].value;
      const endTime = this.titleEditForm.controls['end_time'].value;
      const startDate = moment(this.titleEditForm.value.start_date).format('YYYY-MM-DD');
      const endDate = moment(this.titleEditForm.value.end_date).format('YYYY-MM-DD');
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
