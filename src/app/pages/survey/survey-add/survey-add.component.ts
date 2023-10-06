import {Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef, ViewChild} from '@angular/core';
import {SurveyService} from '../../../@core/api/survey.service';
import {NbStepperComponent, NbToastrService} from '@nebular/theme';
import {ActivatedRoute, Router} from '@angular/router';
import {FormGroup} from '@angular/forms';
import {CkeditorService} from '../../../@core/utils/ckeditor.service';
import {code} from '../../../@core/data/code';

@Component({
  selector: 'skr-survey-add',
  templateUrl: './survey-add.component.html',
  styleUrls: ['./survey-add.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SurveyAddComponent implements OnInit {

  @ViewChild('createStep') createStep: NbStepperComponent;

  linearMode = true;

  usersAddForm: FormGroup;
  titleAddForm: FormGroup;
  contentAddForm: FormGroup;

  loading_save = false;

  error = null;

  surveyTitleFirst = null;
  surveyTitleSecond = null;
  surveyDescriptionFirst = null;
  surveyDescriptionSecond = null;

  constructor(
    private surveyService: SurveyService,
    private ref: ChangeDetectorRef,
    private toastr: NbToastrService,
    private router: Router,
    private route: ActivatedRoute,
    public ckeditorService: CkeditorService,
  ) { }

  ngOnInit(): void {
  }

  onClickPrev() {
    this.createStep.previous();
  }

  onClickNext(data, step) {
    if (step === 'title') {
      this.surveyTitleFirst = this.titleAddForm.value.survey_title_first_language;
      this.surveyTitleSecond = this.titleAddForm.value.survey_title_second_language;
      this.surveyDescriptionFirst = this.titleAddForm.value.survey_description_first_language;
      this.surveyDescriptionSecond = this.titleAddForm.value.survey_description_second_language;
    }

    this.createStep.next();
  }

  onSave() {
    this.loading_save = true;

    const data = {
      user_data: this.usersAddForm.value,
      title_data: this.titleAddForm.value,
      content_data: this.contentAddForm?.value?.survey_form || [],
    };

    this.surveyService.surveyAdd(data)
      .subscribe((response) => {
        if (response.status) {
          this.toastr.success('Survey sucessfully added', 'Success');
          this.router.navigate(['../'], { relativeTo: this.route });
        } else {
          this.toastr.danger(response.message, code.error.error);
        }
        this.loading_save = false;
      }, err => {
        this.error = code.error.internal_server_error;
        this.toastr.danger(code.error.internal_server_error, 'Error');
        this.loading_save = false;

      });

  }
}
