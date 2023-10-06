import {
  Component,
  OnInit,
  ChangeDetectionStrategy,
  Input,
  Output,
  EventEmitter,
  ChangeDetectorRef, ViewChild,
} from '@angular/core';
import {FormArray, FormControl, FormGroup, Validators} from '@angular/forms';
import {SurveyService} from '../../../../../@core/api/survey.service';
import {NbToastrService} from '@nebular/theme';
import {ActivatedRoute, Router} from '@angular/router';
import {CkeditorService} from '../../../../../@core/utils/ckeditor.service';
import swal from 'sweetalert2';
import {code} from '../../../../../@core/data/code';
import {SurveyModel} from '../../../../../@core/data/survey';
import {NgbModal} from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'skr-survey-edit-content-form',
  templateUrl: './survey-edit-content-form.component.html',
  styleUrls: ['./survey-edit-content-form.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SurveyEditContentFormComponent implements OnInit {

  @ViewChild('surveyPreview') modalPreview;

  @Input()
  contentForm: FormGroup;

  @Output()
  contentFormChange = new EventEmitter<FormGroup>();

  @Output()
  onNext = new EventEmitter();

  @Output()
  onPrev = new EventEmitter();

  @Input()
  surveyTitleFirst = null;

  @Input()
  surveyTitleSecond = null;

  @Input()
  surveyDescriptionFirst = null;

  @Input()
  surveyDescriptionSecond = null;

  surveyFormType = [
    {
      label: 'Linear Scale',
      value: 1,
    },
    {
      label: 'Multiple Choice',
      value: 2,
    },
    {
      label: 'Multiple Choice Grid',
      value: 3,
    },
    {
      label: 'Checkbox Choice',
      value: 4,
    },
    {
      label: 'Checkbox Choice Grid',
      value: 5,
    },
    {
      label: 'Paragraph Answer Text',
      value: 6,
    },
    {
      label: 'Checkbox and Short Answer Text',
      value: 7,
    },
    {
      label: 'Rating Scale',
      value: 8,
    },
  ];

  getForm = false;

  linearScale: FormGroup;
  multipleChoice: FormGroup;
  multipleQuestion: FormGroup;
  multipleChoiceGrid: FormGroup;
  checkboxChoice: FormGroup;
  checkboxChoiceGrid: FormGroup;
  paragraphAnswerText: FormGroup;
  checkboxShort: FormGroup;
  ratingScale: FormGroup;

  selectedForm;

  clickedQuestionSurvey = 1;
  clickedOptionSurvey = 1;
  clickedOptionsSurvey = [];
  clickedGridDescriptionSurvey = 1;

  survey_form_type: any;

  surveyId = null;
  data: SurveyModel;
  error = null;

  loading = {
    get_detail: false,
  };

  openPreview = false;

  modalRef = null;

  deleted = [];

  constructor(
    private surveyService: SurveyService,
    private ref: ChangeDetectorRef,
    private toastr: NbToastrService,
    private router: Router,
    private route: ActivatedRoute,
    private modal: NgbModal,
    public ckeditorService: CkeditorService,
  ) { }

  ngOnInit(): void {
    this.initContentForm();
    this.getParams();

    this.contentForm.statusChanges
      .subscribe(res => {
        this.contentFormChange.emit(this.contentForm);
      });
  }

  initContentForm() {
    this.contentForm = new FormGroup({
      'survey_form': new FormArray([], Validators.required),
      'deleted': new FormArray([]),
    });
  }

  onChangeSurveyForm(item) {
    this.survey_form_type = item.value;
  }

  surveyFormList(): FormArray {
    return this.contentForm.controls['survey_form'] as FormArray;
  }

  onRemoveSurveyForm(index) {
    if (this.surveyFormList().at(index).value.survey_form_id) {
      this.contentForm.get('deleted').value.push(this.surveyFormList().at(index).value.survey_form_id);
    }
    this.surveyFormList().removeAt(index);
  }

  // LINEAR SCALE
  onClickNewLinearQuestion(data: any = null): void {
    this.linearQuestionLists().push(this.newLinearQuestion(data));
  }

  onRemoveLinearQuestion(): void {
    const len = this.linearQuestionLists().length - 1;

    this.linearQuestionLists().removeAt(len);
  }

  linearQuestionLists(): FormArray {
    return this.linearScale.controls['form_question'] as FormArray;
  }

  newLinearQuestion(data: any = null): FormGroup {
    return new FormGroup({
      'survey_form_question_first_language': new FormControl(data ? data.survey_form_question_first_language : null, Validators.required),
      'survey_form_question_second_language': new FormControl(data ? data.survey_form_question_second_language : null),
    });
  }

  // MULTIPLE CHOICE
  onClickNewMultipleQuestion(data: any = null): void {
    this.multipleQuestionLists().push(this.newMultipleQuestion(data));
  }

  onRemoveMultipleQuestion(): void {
    const len = this.multipleQuestionLists().length - 1;

    this.multipleQuestionLists().removeAt(len);
  }

  multipleQuestionLists(): FormArray {
    return this.multipleChoice.controls['form_question'] as FormArray;
  }

  newMultipleQuestion(data: any = null): any {
    return new FormGroup({
      'survey_form_question_first_language': new FormControl(data ? data.survey_form_question_first_language : null, Validators.required),
      'survey_form_question_second_language': new FormControl(data ? data.survey_form_question_second_language : null),
      'form_option': new FormArray(data ? [this.newMultipleOption(data)] : [this.newMultipleOption()]),
    });
  }

  onClickNewMultipleOption(indexQuestion, data: any = null): void {
    this.multipleOptionLists(indexQuestion).push(this.newMultipleOption(data));
  }

  onRemoveMultipleOption(index): void {
    const len = this.multipleOptionLists(index).length - 1;

    this.multipleOptionLists(index).removeAt(len);
  }

  multipleOptionLists(index): FormArray {
    return this.multipleQuestionLists().at(index).get('form_option') as FormArray;
  }

  newMultipleOption(data: any = null): FormGroup {
    return new FormGroup({
      'survey_form_option_first_language': new FormControl(data ? data.survey_form_option_first_language : null, Validators.required),
      'survey_form_option_second_language': new FormControl(data ? data.survey_form_option_second_language : null),
    });
  }

  // MULTIPLE CHOICE GRID
  onClickNewMultipleGridQuestion(data: any = null): void {
    this.multipleGridQuestionLists().push(this.newMultipleGridQuestion(data));
  }

  onRemoveMultipleGridQuestion(): void {
    const len = this.multipleGridQuestionLists().length - 1;

    this.multipleGridQuestionLists().removeAt(len);
  }

  multipleGridQuestionLists(): FormArray {
    return this.multipleChoiceGrid.controls['form_question'] as FormArray;
  }

  newMultipleGridQuestion(data: any = null): FormGroup {
    return new FormGroup({
      'survey_form_question_first_language': new FormControl(data ? data.survey_form_question_first_language : null, Validators.required),
      'survey_form_question_second_language': new FormControl(data ? data.survey_form_question_second_language : null),
    });
  }

  onClickNewMultipleGridOption(data: any = null): void {
    this.multipleGridOptionLists().push(this.newMultipleGridOption(data));
  }

  onRemoveMultipleGridOption(): void {
    const len = this.multipleGridOptionLists().length - 1;

    this.multipleGridOptionLists().removeAt(len);
  }

  multipleGridOptionLists(): FormArray {
    return this.multipleChoiceGrid.controls['form_option'] as FormArray;
  }

  newMultipleGridOption(data: any = null): FormGroup {
    return new FormGroup({
      'survey_form_option_first_language': new FormControl(data ? data.survey_form_option_first_language : null, Validators.required),
      'survey_form_option_second_language': new FormControl(data ? data.survey_form_option_second_language : null),
    });
  }

  // CHECKBOX CHOICE
  onClickNewCheckboxQuestion(data: any = null): void {
    this.checkboxQuestionLists().push(this.newCheckboxQuestion(data));
  }

  onRemoveCheckboxQuestion(): void {
    const len = this.checkboxQuestionLists().length - 1;

    this.checkboxQuestionLists().removeAt(len);
  }

  checkboxQuestionLists(): FormArray {
    return this.checkboxChoice.controls['form_question'] as FormArray;
  }

  newCheckboxQuestion(data: any = null): any {
    return new FormGroup({
      'survey_form_question_first_language': new FormControl(data ? data.survey_form_question_first_language : null, Validators.required),
      'survey_form_question_second_language': new FormControl(data ? data.survey_form_question_second_language : null),
      'form_option': new FormArray(data ? [this.newCheckboxOption(data)] : [this.newCheckboxOption()]),
    });
  }

  onClickNewCheckboxOption(indexQuestion, data: any = null): void {
    this.checkboxOptionLists(indexQuestion).push(this.newCheckboxOption(data));
  }

  onRemoveCheckboxOption(index): void {
    const len = this.checkboxOptionLists(index).length - 1;

    this.checkboxOptionLists(index).removeAt(len);
  }

  checkboxOptionLists(index): FormArray {
    return this.checkboxQuestionLists().at(index).get('form_option') as FormArray;
  }

  newCheckboxOption(data: any = null): FormGroup {
    return new FormGroup({
      'survey_form_option_first_language': new FormControl(data ? data.survey_form_option_first_language : null, Validators.required),
      'survey_form_option_second_language': new FormControl(data ? data.survey_form_option_second_language : null),
    });
  }

  // CHECKBOX CHOICE GRID
  onClickNewCheckboxGridQuestion(data: any = null): void {
    this.checkboxGridQuestionLists().push(this.newCheckboxGridQuestion(data));
  }

  onRemoveCheckboxGridQuestion(): void {
    const len = this.checkboxGridQuestionLists().length - 1;

    this.checkboxGridQuestionLists().removeAt(len);
  }

  checkboxGridQuestionLists(): FormArray {
    return this.checkboxChoiceGrid.controls['form_question'] as FormArray;
  }

  newCheckboxGridQuestion(data: any = null): FormGroup {
    return new FormGroup({
      'survey_form_question_first_language': new FormControl(data ? data.survey_form_question_first_language : null, Validators.required),
      'survey_form_question_second_language': new FormControl(data ? data.survey_form_question_second_language : null),
    });
  }

  onClickNewCheckboxGridOption(data: any = null): void {
    this.checkboxGridOptionLists().push(this.newCheckboxGridOption(data));
  }

  onRemoveCheckboxGridOption(): void {
    const len = this.checkboxGridOptionLists().length - 1;

    this.checkboxGridOptionLists().removeAt(len);
  }

  checkboxGridOptionLists(): FormArray {
    return this.checkboxChoiceGrid.controls['form_option'] as FormArray;
  }

  newCheckboxGridOption(data: any = null): FormGroup {
    return new FormGroup({
      'survey_form_option_first_language': new FormControl(data ? data.survey_form_option_first_language : null, Validators.required),
      'survey_form_option_second_language': new FormControl(data ? data.survey_form_option_second_language : null),
    });
  }

  // PARAGRAPH ANSWER TEXT
  onClickNewParagraphQuestion(data: any = null): void {
    this.paragraphQuestionLists().push(this.newParagraphQuestion(data));
  }

  onRemoveParagraphQuestion(): void {
    const len = this.paragraphQuestionLists().length - 1;

    this.paragraphQuestionLists().removeAt(len);
  }

  paragraphQuestionLists(): FormArray {
    return this.paragraphAnswerText.controls['form_question'] as FormArray;
  }

  newParagraphQuestion(data: any = null): FormGroup {
    return new FormGroup({
      'survey_form_question_first_language': new FormControl(data ? data.survey_form_question_first_language : null, Validators.required),
      'survey_form_question_second_language': new FormControl(data ? data.survey_form_question_second_language : null),
    });
  }

  // CHECKBOX AND SHORT ANSWER TEXT
  onClickNewCheckboxShortQuestion(data: any = null): void {
    this.checkboxShortQuestionLists().push(this.newCheckboxShortQuestion(data));
  }

  onRemoveCheckboxShortQuestion(): void {
    const len = this.checkboxShortQuestionLists().length - 1;

    this.checkboxShortQuestionLists().removeAt(len);
  }

  checkboxShortQuestionLists(): FormArray {
    return this.checkboxShort.controls['form_question'] as FormArray;
  }

  newCheckboxShortQuestion(data: any = null): FormGroup {
    return new FormGroup({
      'survey_form_question_first_language': new FormControl(data ? data.survey_form_question_first_language : null, Validators.required),
      'survey_form_question_second_language': new FormControl(data ? data.survey_form_question_second_language : null),
    });
  }

  // RATING SCALE
  onClickNewRatingQuestion(data: any = null): void {
    this.ratingQuestionLists().push(this.newRatingQuestion(data));
  }

  onRemoveRatingQuestion(): void {
    const len = this.ratingQuestionLists().length - 1;

    this.ratingQuestionLists().removeAt(len);
  }

  ratingQuestionLists(): FormArray {
    return this.ratingScale.controls['form_question'] as FormArray;
  }

  newRatingQuestion(data: any = null): FormGroup {
    return new FormGroup({
      'survey_form_question_first_language': new FormControl(data ? data.survey_form_question_first_language : null, Validators.required),
      'survey_form_question_second_language': new FormControl(data ? data.survey_form_question_second_language : null),
    });
  }

  onViewFormExample(survey_form_type_id) {
    if (survey_form_type_id === 1) {
      swal.fire({
        imageUrl: 'https://sokratesmultitenantbucket.s3-ap-southeast-1.amazonaws.com/pri/image/Linear+Scale.png',
        showConfirmButton: true,
      });
    } else if (survey_form_type_id === 2) {
      swal.fire({
        imageUrl: 'https://sokratesmultitenantbucket.s3-ap-southeast-1.amazonaws.com/pri/image/Multiple+Choice.png',
        showConfirmButton: true,
      });
    } else if (survey_form_type_id === 3) {
      swal.fire({
        imageUrl: 'https://sokratesmultitenantbucket.s3-ap-southeast-1.amazonaws.com/pri/image/Multiple+Choice+Grid.png',
        showConfirmButton: true,
      });
    } else if (survey_form_type_id === 4) {
      swal.fire({
        imageUrl: 'https://sokratesmultitenantbucket.s3-ap-southeast-1.amazonaws.com/pri/image/Checkbox+Choice.png',
        showConfirmButton: true,
      });
    } else if (survey_form_type_id === 5) {
      swal.fire({
        imageUrl: 'https://sokratesmultitenantbucket.s3-ap-southeast-1.amazonaws.com/pri/image/Checkbox+Choice+Grid.png',
        showConfirmButton: true,
      });
    } else if (survey_form_type_id === 6) {
      swal.fire({
        imageUrl: 'https://sokratesmultitenantbucket.s3-ap-southeast-1.amazonaws.com/pri/image/Paragraph+Answer+Text.png',
        showConfirmButton: true,
      });
    } else if (survey_form_type_id === 7) {
      swal.fire({
        imageUrl: 'https://sokratesmultitenantbucket.s3-ap-southeast-1.amazonaws.com/pri/image/Checkbox+and+Short+Answer+Text.png',
        showConfirmButton: true,
      });
    } else if (survey_form_type_id === 8) {
      swal.fire({
        imageUrl: 'https://sokratesmultitenantbucket.s3-ap-southeast-1.amazonaws.com/pri/image/Rating+Scale.png',
        showConfirmButton: true,
      });
    }
  }

  onGenerateFormType() {
    const surveyForm = this.contentForm.get('survey_form') as FormArray;

    if (surveyForm.length === 0) {
      this.getForm = true;
    }

    if (this.survey_form_type === 1) {
      surveyForm.push(this.createLinearScaleForm());
      this.toastr.success('Generate survey form success', 'Success');
    } else if (this.survey_form_type === 2) {
      surveyForm.push(this.createMultipleChoiceForm());
      this.toastr.success('Generate survey form success', 'Success');
    } else if (this.survey_form_type === 3) {
      surveyForm.push(this.createMultipleChoiceGridForm());
      this.toastr.success('Generate survey form success', 'Success');
    } else if (this.survey_form_type === 4) {
      surveyForm.push(this.createCheckboxForm());
      this.toastr.success('Generate survey form success', 'Success');
    } else if (this.survey_form_type === 5) {
      surveyForm.push(this.createCheckboxGridForm());
      this.toastr.success('Generate survey form success', 'Success');
    } else if (this.survey_form_type === 6) {
      surveyForm.push(this.createParagraphForm());
      this.toastr.success('Generate survey form success', 'Success');
    } else if (this.survey_form_type === 7) {
      surveyForm.push(this.createCheckboxAndShortAnswerForm());
      this.toastr.success('Generate survey form success', 'Success');
    } else if (this.survey_form_type === 8) {
      surveyForm.push(this.createRatingForm());
      this.toastr.success('Generate survey form success', 'Success');
    }

    for (let i = 0; i < surveyForm.value.length; i++) {
      if ((surveyForm.value[i].survey_form_type_id === 2) || (surveyForm.value[i].survey_form_type_id === 4)) {
        this.clickedOptionsSurvey[i] = [];
        this.clickedOptionsSurvey[i].push(1);
      }
    }
  }

  createLinearScaleForm(data: any = null) {
    return this.linearScale = new FormGroup({
      'survey_form_type_id': new FormControl(1),
      'survey_form_type_name': new FormControl('Linear Scale'),
      'survey_form_id': new FormControl(data ? data.survey_form_id : null),
      'survey_form_title_first_language': new FormControl(data ? data.survey_form_title_first_language : null, Validators.required),
      'survey_form_title_second_language': new FormControl(data ? data.survey_form_title_second_language : null),
      'survey_form_description_first_language': new FormControl(data ? data.survey_form_description_first_language : null, Validators.required),
      'survey_form_description_second_language': new FormControl(data ? data.survey_form_description_second_language : null),
      'scale_range_minimal_score': new FormControl(data ? data.linear_scale_minimal : null, Validators.required),
      'scale_range_minimal_score_description': new FormControl(data ? data.linear_scale_minimal_description : null, Validators.required),
      'scale_range_minimal_score_description_second': new FormControl(data ? data.linear_scale_minimal_description_second : null),
      'scale_range_maximal_score': new FormControl(data ? data.linear_scale_maximal : null, Validators.required),
      'scale_range_maximal_score_description': new FormControl(data ? data.linear_scale_maximal_description : null, Validators.required),
      'scale_range_maximal_score_description_second': new FormControl(data ? data.linear_scale_maximal_description_second : null),
      'form_question': new FormArray(data ? [this.newLinearQuestion(data)] : [this.newLinearQuestion()]),
    });
  }

  createMultipleChoiceForm(data: any = null) {
    return this.multipleChoice = new FormGroup({
      'survey_form_type_id': new FormControl(2),
      'survey_form_type_name': new FormControl('Multiple Choice'),
      'survey_form_id': new FormControl(data ? data.survey_form_id : null),
      'survey_form_title_first_language': new FormControl(data ? data.survey_form_title_first_language : null, Validators.required),
      'survey_form_title_second_language': new FormControl(data ? data.survey_form_title_second_language : null),
      'survey_form_description_first_language': new FormControl(data ? data.survey_form_description_first_language : null, Validators.required),
      'survey_form_description_second_language': new FormControl(data ? data.survey_form_description_second_language : null),
      'form_question': new FormArray(data ? [this.newMultipleQuestion(data)] : [this.newMultipleQuestion()]),
    });
  }

  createMultipleChoiceGridForm(data: any = null) {
    return this.multipleChoiceGrid = new FormGroup({
      'survey_form_type_id': new FormControl(3),
      'survey_form_type_name': new FormControl('Multiple Choice Grid'),
      'survey_form_id': new FormControl(data ? data.survey_form_id : null),
      'survey_form_title_first_language': new FormControl(data ? data.survey_form_title_first_language : null, Validators.required),
      'survey_form_title_second_language': new FormControl(data ? data.survey_form_title_second_language : null),
      'survey_form_description_first_language': new FormControl(data ? data.survey_form_description_first_language : null, Validators.required),
      'survey_form_description_second_language': new FormControl(data ? data.survey_form_description_second_language : null),
      'form_question': new FormArray(data ? [this.newMultipleGridQuestion(data)] : [this.newMultipleGridQuestion()]),
      'form_option': new FormArray(data ? [this.newMultipleGridOption(data)] : [this.newMultipleGridOption()]),
    });
  }

  createCheckboxForm(data: any = null) {
    return this.checkboxChoice = new FormGroup({
      'survey_form_type_id': new FormControl(4),
      'survey_form_type_name': new FormControl('Checkbox Choice'),
      'survey_form_id': new FormControl(data ? data.survey_form_id : null),
      'survey_form_title_first_language': new FormControl(data ? data.survey_form_title_first_language : null, Validators.required),
      'survey_form_title_second_language': new FormControl(data ? data.survey_form_title_second_language : null),
      'survey_form_description_first_language': new FormControl(data ? data.survey_form_description_first_language : null, Validators.required),
      'survey_form_description_second_language': new FormControl(data ? data.survey_form_description_second_language : null),
      'form_question': new FormArray(data ? [this.newCheckboxQuestion(data)] : [this.newCheckboxQuestion()]),
    });
  }

  createCheckboxGridForm(data: any = null) {
    return this.checkboxChoiceGrid = new FormGroup({
      'survey_form_type_id': new FormControl(5),
      'survey_form_type_name': new FormControl('Checkbox Choice Grid'),
      'survey_form_id': new FormControl(data ? data.survey_form_id : null),
      'survey_form_title_first_language': new FormControl(data ? data.survey_form_title_first_language : null, Validators.required),
      'survey_form_title_second_language': new FormControl(data ? data.survey_form_title_second_language : null),
      'survey_form_description_first_language': new FormControl(data ? data.survey_form_description_first_language : null, Validators.required),
      'survey_form_description_second_language': new FormControl(data ? data.survey_form_description_second_language : null),
      'form_question': new FormArray(data ? [this.newCheckboxGridQuestion(data)] : [this.newCheckboxGridQuestion()]),
      'form_option': new FormArray(data ? [this.newCheckboxGridOption(data)] : [this.newCheckboxGridOption()]),
    });
  }

  createParagraphForm(data: any = null) {
    return this.paragraphAnswerText = new FormGroup({
      'survey_form_type_id': new FormControl(6),
      'survey_form_type_name': new FormControl('Paragraph Answer Text'),
      'survey_form_id': new FormControl(data ? data.survey_form_id : null),
      'survey_form_title_first_language': new FormControl(data ? data.survey_form_title_first_language : null, Validators.required),
      'survey_form_title_second_language': new FormControl(data ? data.survey_form_title_second_language : null),
      'survey_form_description_first_language': new FormControl(data ? data.survey_form_description_first_language : null, Validators.required),
      'survey_form_description_second_language': new FormControl(data ? data.survey_form_description_second_language : null),
      'form_question': new FormArray(data ? [this.newParagraphQuestion(data)] : [this.newParagraphQuestion()]),
    });
  }

  createCheckboxAndShortAnswerForm(data: any = null) {
    return this.checkboxShort = new FormGroup({
      'survey_form_type_id': new FormControl(7),
      'survey_form_type_name': new FormControl('Checkbox and Short Answer Text'),
      'survey_form_id': new FormControl(data ? data.survey_form_id : null),
      'survey_form_title_first_language': new FormControl(data ? data.survey_form_title_first_language : null, Validators.required),
      'survey_form_title_second_language': new FormControl(data ? data.survey_form_title_second_language : null),
      'survey_form_description_first_language': new FormControl(data ? data.survey_form_description_first_language : null, Validators.required),
      'survey_form_description_second_language': new FormControl(data ? data.survey_form_description_second_language : null),
      'survey_form_maximum_answer': new FormControl(data ? data.max_question : null, Validators.required),
      'form_question': new FormArray(data ? [this.newCheckboxShortQuestion(data)] : [this.newCheckboxShortQuestion()]),
    });
  }

  createRatingForm(data: any = null) {
    return this.ratingScale = new FormGroup({
      'survey_form_type_id': new FormControl(8),
      'survey_form_type_name': new FormControl('Rating Scale'),
      'survey_form_id': new FormControl(data ? data.survey_form_id : null),
      'survey_form_title_first_language': new FormControl(data ? data.survey_form_title_first_language : null, Validators.required),
      'survey_form_title_second_language': new FormControl(data ? data.survey_form_title_second_language : null),
      'survey_form_description_first_language': new FormControl(data ? data.survey_form_description_first_language : null, Validators.required),
      'survey_form_description_second_language': new FormControl(data ? data.survey_form_description_second_language : null),
      'scale_range_minimal_score': new FormControl(1),
      'scale_range_maximal_score': new FormControl(5),
      'form_question': new FormArray(data ? [this.newRatingQuestion(data)] : [this.newRatingQuestion()]),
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
            this.patchSurveyType(this.data);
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

  patchSurveyType(data): void {
    this.getForm = true;

    for (const form of data.form) {
      if (form.survey_form_type_id === 1) {
        this.surveyFormList().push(this.createLinearScaleForm(form));
        this.onRemoveLinearQuestion();
        for (const question of form.form_question) {
          this.onClickNewLinearQuestion(question);
        }
      } else if (form.survey_form_type_id === 2) {
        this.surveyFormList().push(this.createMultipleChoiceForm(form));
        this.onRemoveMultipleQuestion();
        for (let i = 0; i < form.form_question.length; i++) {
          this.onClickNewMultipleQuestion(form.form_question[i]);
          this.onRemoveMultipleOption(i);
          for (const option of form.form_question[i].form_option) {
            this.onClickNewMultipleOption(i, option);
          }
        }
      } else if (form.survey_form_type_id === 3) {
        this.surveyFormList().push(this.createMultipleChoiceGridForm(form));
        this.onRemoveMultipleGridQuestion();
        this.onRemoveMultipleGridOption();


        for (const question of form.form_question) {
          this.onClickNewMultipleGridQuestion(question);
        }

        for (const option of form.form_option) {
          this.onClickNewMultipleGridOption(option);
        }
      } else if (form.survey_form_type_id === 4) {
        this.surveyFormList().push(this.createCheckboxForm(form));
        this.onRemoveCheckboxQuestion();
        for (let i = 0; i < form.form_question.length; i++) {
          this.onClickNewCheckboxQuestion(form.form_question[i]);
          this.onRemoveCheckboxOption(i);
          for (const option of form.form_question[i].form_option) {
            this.onClickNewCheckboxOption(i, option);
          }
        }
      } else if (form.survey_form_type_id === 5) {
        this.surveyFormList().push(this.createCheckboxGridForm(form));
        this.onRemoveCheckboxGridQuestion();
        this.onRemoveCheckboxGridOption();


        for (const question of form.form_question) {
          this.onClickNewCheckboxGridQuestion(question);
        }

        for (const option of form.form_option) {
          this.onClickNewCheckboxGridOption(option);
        }
      } else if (form.survey_form_type_id === 6) {
        this.surveyFormList().push(this.createParagraphForm(form));
        this.onRemoveParagraphQuestion();

        for (const question of form.form_question) {
          this.onClickNewParagraphQuestion(question);
        }
      } else if (form.survey_form_type_id === 7) {
        this.surveyFormList().push(this.createCheckboxAndShortAnswerForm(form));
        this.onRemoveCheckboxShortQuestion();

        for (const question of form.form_question) {
          this.onClickNewCheckboxShortQuestion(question);
        }
      } else if (form.survey_form_type_id === 8) {
        this.surveyFormList().push(this.createRatingForm(form));
        this.onRemoveRatingQuestion();

        for (const question of form.form_question) {
          this.onClickNewRatingQuestion(question);
        }
      }
    }
  }

  onClickPreview(): void {
    this.contentForm.patchValue({
      survey_first_title: this.surveyTitleFirst,
      survey_second_title: this.surveyTitleSecond,
      survey_first_description: this.surveyDescriptionFirst,
      survey_second_description: this.surveyDescriptionSecond,
    });

    this.openPreview = true;

    this.modalRef = this.modal.open(this.modalPreview, {
      size: 'lg',
      backdrop: 'static',
      keyboard: false,
      centered: true,
    });
  }

  onClickPrev() {
    this.onPrev.emit(null);
  }

  onClickNext() {
    this.onNext.emit(true);
  }

}
