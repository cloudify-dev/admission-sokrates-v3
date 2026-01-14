import {Component, OnInit, ChangeDetectionStrategy, ViewChild, Input, ChangeDetectorRef} from '@angular/core';
import {FormArray, FormControl, FormGroup, Validators} from '@angular/forms';
import {NbStepperComponent, NbToastrService} from '@nebular/theme';
import {SurveyService} from '../../api/survey.service';
import {ActivatedRoute, Router} from '@angular/router';
import {CkeditorService} from '../../utils/ckeditor.service';
import {NgbModal, NgbRatingConfig} from '@ng-bootstrap/ng-bootstrap';
import {code} from '../../data/code';
import { AuthService } from '../../api/auth.service';

@Component({
  selector: 'skr-survey-preview-answer',
  templateUrl: './survey-preview-answer.component.html',
  styleUrls: ['./survey-preview-answer.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SurveyPreviewAnswerComponent implements OnInit {

  @ViewChild('previewStep') previewStep: NbStepperComponent;

  @Input() surveyId: any;

  @Input() list = false;

  surveyData = null;
  surveyForm = null;

  preview_question = false;

  linearMode = true;

  loading = {
    get_detail: true,
    save: false,
  };

  subscriber = {
    auth: null,
  };

  error = null;

  contentForm: FormGroup;
  answer: FormGroup;

  currentUser = null;

  // changeEvent = null;

  constructor(
    private surveyService: SurveyService,
    private ref: ChangeDetectorRef,
    private toastr: NbToastrService,
    private router: Router,
    private route: ActivatedRoute,
    public ckeditorService: CkeditorService,
    private modal: NgbModal,
    private authService: AuthService,
    public ratingConfig: NgbRatingConfig,
  ) { }

  ngOnInit(): void {
    this.getDetail(this.surveyId, this.list);
    this.initContentForm();
    this.getCurrentUser();
  }


  initContentForm() {
    this.contentForm = new FormGroup({
      'survey_answers': new FormArray([], Validators.required),
    });
  }

  answerFormList(): FormArray {
    return this.contentForm.controls['survey_answers'] as FormArray;
  }

  createAnswerForm(form) {
    return this.answer = new FormGroup({
      'survey_question_answer_description': new FormControl(null),
      'survey_form_id': new FormControl(form.survey_form_id),
    });
  }

  getDetail(surveyId, list) {
    this.loading.get_detail = true;

    this.surveyService
      .surveyDetail(surveyId, list)
      .subscribe( res => {
          if (res.status) {
            this.surveyData = res.data.survey;
            this.surveyForm = res.data.form;
            this.loading.get_detail = false;

            for (const form of this.surveyForm) {
              this.answerFormList().push(this.createAnswerForm(form));
            }
          } else {
            this.toastr.danger(res.message, 'Error');
            this.loading.get_detail = false;
          }
        },
        (error) => {
          this.loading.get_detail = false;
          this.error = code.error.internal_server_error;
          this.toastr.danger(this.error, 'Error');
        });
  }

  close(): void {
    this.preview_question = false;
    this.modal.dismissAll();
  }

  onPreviewQuestion(): void {
    this.preview_question = true;
  }

  createRange(min, max) {
    const items: number[] = [];
    for (let i = min; i <= max; i++) {
      items.push(i);
    }
    return items;
  }


  onClickNextPreview(): void {
    this.previewStep.next();
  }

  onClickPrevPreview(): void {
    this.previewStep.previous();
  }

  getCurrentUser(): void {

    if (this.subscriber.auth) {
      this.subscriber.auth.unsubscribe();
    }

    this.subscriber.auth =
      this
        .authService
        .check('survey-preview-answer')
        .subscribe(res => {
          if (res.status) {
            this.currentUser = res.data;
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.ref.detectChanges();
        }, err => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.ref.detectChanges();
        });
  }

  checkboxCheck() {
    for (const form of this.surveyForm) {
      if (form.survey_form_type_id === 5) {
        for (const question of form.form_question) {
          const tempAnswer = [];
          for (const answer of form.form_option) {
            if (answer.selected === true) {
              tempAnswer.push(answer.survey_form_option_first_language);
            }
          }
          question.answer = tempAnswer;
        }
      }
      if (form.survey_form_type_id === 4) {
        for (const question of form.form_question) {
          const tempAnswer = [];
          for (const answer of question.form_option) {
            if (answer.selected === true) {
              tempAnswer.push(answer.survey_form_option_first_language);
            }
          }
          question.answer = tempAnswer;
        }
      }
      if (form.survey_form_type_id === 7) {
        for (const question of form.form_question) {
          if (question.selected === true) {
            question.answer = question.tempAnswer;
          }
        }
      }
    }
  }

  onSubmitSurvey() {
    this.loading.save = true;
    this.checkboxCheck();
    const data = {
      form: this.surveyForm,
      user: this.currentUser,
      survey: this.surveyData,
    };
    this.surveyService.surveySubmitAnswer(data)
      .subscribe((response) => {
        if (response.status) {
          this.toastr.success('Survey Successfully Filled', 'Success');
          // this.router.navigate(['../'], { relativeTo: this.route });
          this.close();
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
