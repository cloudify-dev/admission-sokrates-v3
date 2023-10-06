import {Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef, ViewChild} from '@angular/core';
import {SurveyService} from '../../../@core/api/survey.service';
import {NbStepperComponent, NbToastrService} from '@nebular/theme';
import {ActivatedRoute, Router} from '@angular/router';
import {FormGroup} from '@angular/forms';
import {CkeditorService} from '../../../@core/utils/ckeditor.service';
import {code} from '../../../@core/data/code';
import {SurveyModel} from '../../../@core/data/survey';

@Component({
  selector: 'skr-survey-edit',
  templateUrl: './survey-edit.component.html',
  styleUrls: ['./survey-edit.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SurveyEditComponent implements OnInit {

  @ViewChild('editStep') editStep: NbStepperComponent;

  linearMode = true;

  error = null;

  userEditForm: FormGroup;
  titleEditForm: FormGroup;
  contentEditForm: FormGroup;

  surveyTitleFirst = null;
  surveyTitleSecond = null;
  surveyDescriptionFirst = null;
  surveyDescriptionSecond = null;

  loading = {
    get_detail: false,
    save: false,
  };

  surveyId = null;

  constructor(
    private surveyService: SurveyService,
    private ref: ChangeDetectorRef,
    private toastr: NbToastrService,
    private router: Router,
    private route: ActivatedRoute,
    public ckeditorService: CkeditorService,
  ) { }

  ngOnInit(): void {
    this.getParams();
  }

  getParams(): void {
    this.route.params.subscribe(params => {
      this.surveyId = params.survey_id;
    });
  }

  onClickPrev(): void {
    this.editStep.previous();
  }

  onClickNext(data, step): void {
    // if (step === 'title') {
    //   this.surveyTitleFirst = this.titleEditForm.value.survey_title_first_language;
    //   this.surveyTitleSecond = this.titleEditForm.value.survey_title_second_language;
    //   this.surveyDescriptionFirst = this.titleEditForm.value.survey_description_first_language;
    //   this.surveyDescriptionSecond = this.titleEditForm.value.survey_description_second_language;
    // }

    this.editStep.next();
  }

  onSubmit() {
    this.loading.save = true;

    const data = {
      user_data: this.userEditForm.value,
      title_data: this.titleEditForm.value,
      content_data: this.contentEditForm?.value?.survey_form || [],
      deleted: this.contentEditForm.value.deleted || null,
    };

    this.surveyService.surveyEdit(this.surveyId, data)
      .subscribe((response) => {
        if (response.status) {
          this.toastr.success('Survey sucessfully added', 'Success');
          this.router.navigate(['../../'], { relativeTo: this.route });
        } else {
          this.toastr.danger(response.message, code.error.error);
        }
        this.loading.save = false;
      }, err => {
        this.error = code.error.internal_server_error;
        this.toastr.danger(code.error.internal_server_error, 'Error');
        this.loading.save = false;

      });
  }
}
