import {
  Component,
  OnInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Input,
  Output,
  EventEmitter, ViewChild, AfterViewInit, ContentChild,
} from '@angular/core';
import {SurveyService} from '../../../../../@core/api/survey.service';
import {NbStepperComponent, NbToastrService} from '@nebular/theme';
import {ActivatedRoute, Router} from '@angular/router';
import {CkeditorService} from '../../../../../@core/utils/ckeditor.service';
import {FormArray, FormControl, FormGroup, Validators} from '@angular/forms';
import swal from 'sweetalert2';
import {NgbModal, NgbRatingConfig} from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'skr-survey-content-form',
  templateUrl: './survey-content-form.component.html',
  styleUrls: ['./survey-content-form.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [NgbRatingConfig],
})
export class SurveyContentFormComponent implements OnInit {

  @ViewChild('surveyPreview') modalPreview;

  openPreview = false;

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

  modalRef = null;

  // MODAL
  // LINEAR
  scoreCounter = 0;

  constructor(
    private surveyService: SurveyService,
    private ref: ChangeDetectorRef,
    private toastr: NbToastrService,
    private router: Router,
    private route: ActivatedRoute,
    public ckeditorService: CkeditorService,
    private modal: NgbModal,
    public ratingConfig: NgbRatingConfig,
  ) {
    ratingConfig.max = 5;
  }

  ngOnInit(): void {
    this.initContentForm();

    this.contentForm.statusChanges
      .subscribe(res => {
        this.contentFormChange.emit(this.contentForm);
      });
  }

  initContentForm() {
    this.contentForm = new FormGroup({
      'survey_first_title': new FormControl(null),
      'survey_second_title': new FormControl(null),
      'survey_first_description': new FormControl(null),
      'survey_second_description': new FormControl(null),
      'survey_form': new FormArray([], Validators.required),
    });
  }

  onChangeSurveyForm(item) {
    this.survey_form_type = item.value;
  }

  // onClickGenerate() {
  //   this.selectedForm = this.contentForm.get('survey_form').value;
  //   this.getForm = true;
  // }

  surveyFormList(): FormArray {
    return this.contentForm.controls['survey_form'] as FormArray;
  }

  onRemoveSurveyForm(index) {
    this.surveyFormList().removeAt(index);
  }

  // LINEAR SCALE
  onClickNewLinearQuestion(): void {
    this.linearQuestionLists().push(this.newLinearQuestion());
  }

  onRemoveLinearQuestion(): void {
    const len = this.linearQuestionLists().length - 1;

    this.linearQuestionLists().removeAt(len);
  }

  linearQuestionLists(): FormArray {
    return this.linearScale.controls['form_question'] as FormArray;
  }

  newLinearQuestion(): FormGroup {
    return new FormGroup({
      'survey_form_question_first_language': new FormControl(null, Validators.required),
      'survey_form_question_second_language': new FormControl(null),
    });
  }

  // MULTIPLE CHOICE
  onClickNewMultipleQuestion(): void {
    this.multipleQuestionLists().push(this.newMultipleQuestion());
  }

  onRemoveMultipleQuestion(): void {
    const len = this.multipleQuestionLists().length - 1;

    this.multipleQuestionLists().removeAt(len);
  }

  multipleQuestionLists(): FormArray {
    return this.multipleChoice.controls['form_question'] as FormArray;
  }

  newMultipleQuestion(): any {
    return new FormGroup({
      'survey_form_question_first_language': new FormControl(null, Validators.required),
      'survey_form_question_second_language': new FormControl(null),
      'form_option': new FormArray([
        new FormGroup({
          'survey_form_option_first_language': new FormControl(null, Validators.required),
          'survey_form_option_second_language': new FormControl(null),
        }),
      ], Validators.required),
    });
  }

  onClickNewMultipleOption(indexQuestion): void {
    this.multipleOptionLists(indexQuestion).push(this.newMultipleOption());
  }

  onRemoveMultipleOption(index): void {
    const len = this.multipleOptionLists(index).length - 1;

    this.multipleOptionLists(index).removeAt(len);
  }

  multipleOptionLists(index): FormArray {
    return this.multipleQuestionLists().at(index).get('form_option') as FormArray;
  }

  newMultipleOption(): FormGroup {
    return new FormGroup({
      'survey_form_option_first_language': new FormControl(null, Validators.required),
      'survey_form_option_second_language': new FormControl(null),
    });
  }

  // MULTIPLE CHOICE GRID
  onClickNewMultipleGridQuestion(): void {
    this.multipleGridQuestionLists().push(this.newMultipleGridQuestion());
  }

  onRemoveMultipleGridQuestion(): void {
    const len = this.multipleGridQuestionLists().length - 1;

    this.multipleGridQuestionLists().removeAt(len);
  }

  multipleGridQuestionLists(): FormArray {
    return this.multipleChoiceGrid.controls['form_question'] as FormArray;
  }

  newMultipleGridQuestion(): FormGroup {
    return new FormGroup({
      'survey_form_question_first_language': new FormControl(null, Validators.required),
      'survey_form_question_second_language': new FormControl(null),
    });
  }

  onClickNewMultipleGridOption(): void {
    this.multipleGridOptionLists().push(this.newMultipleGridOption());
  }

  onRemoveMultipleGridOption(): void {
    const len = this.multipleGridOptionLists().length - 1;

    this.multipleGridOptionLists().removeAt(len);
  }

  multipleGridOptionLists(): FormArray {
    return this.multipleChoiceGrid.controls['form_option'] as FormArray;
  }

  newMultipleGridOption(): FormGroup {
    return new FormGroup({
      'survey_form_option_first_language': new FormControl(null, Validators.required),
      'survey_form_option_second_language': new FormControl(null),
    });
  }

  // CHECKBOX CHOICE
  onClickNewCheckboxQuestion(): void {
    this.checkboxQuestionLists().push(this.newCheckboxQuestion());
  }

  onRemoveCheckboxQuestion(): void {
    const len = this.checkboxQuestionLists().length - 1;

    this.checkboxQuestionLists().removeAt(len);
  }

  checkboxQuestionLists(): FormArray {
    return this.checkboxChoice.controls['form_question'] as FormArray;
  }

  newCheckboxQuestion(): any {
    return new FormGroup({
      'survey_form_question_first_language': new FormControl(null, Validators.required),
      'survey_form_question_second_language': new FormControl(null),
      'form_option': new FormArray([
        new FormGroup({
          'survey_form_option_first_language': new FormControl(null, Validators.required),
          'survey_form_option_second_language': new FormControl(null),
        }),
      ], Validators.required),
    });
  }

  onClickNewCheckboxOption(indexQuestion): void {
    this.checkboxOptionLists(indexQuestion).push(this.newCheckboxOption());
  }

  onRemoveCheckboxOption(index): void {
    const len = this.checkboxOptionLists(index).length - 1;

    this.checkboxOptionLists(index).removeAt(len);
  }

  checkboxOptionLists(index): FormArray {
    return this.checkboxQuestionLists().at(index).get('form_option') as FormArray;
  }

  newCheckboxOption(): FormGroup {
    return new FormGroup({
      'survey_form_option_first_language': new FormControl(null, Validators.required),
      'survey_form_option_second_language': new FormControl(null),
    });
  }

  // CHECKBOX CHOICE GRID
  onClickNewCheckboxGridQuestion(): void {
    this.checkboxGridQuestionLists().push(this.newCheckboxGridQuestion());
  }

  onRemoveCheckboxGridQuestion(): void {
    const len = this.checkboxGridQuestionLists().length - 1;

    this.checkboxGridQuestionLists().removeAt(len);
  }

  checkboxGridQuestionLists(): FormArray {
    return this.checkboxChoiceGrid.controls['form_question'] as FormArray;
  }

  newCheckboxGridQuestion(): FormGroup {
    return new FormGroup({
      'survey_form_question_first_language': new FormControl(null, Validators.required),
      'survey_form_question_second_language': new FormControl(null),
    });
  }

  onClickNewCheckboxGridOption(): void {
    this.checkboxGridOptionLists().push(this.newCheckboxGridOption());
  }

  onRemoveCheckboxGridOption(): void {
    const len = this.checkboxGridOptionLists().length - 1;

    this.checkboxGridOptionLists().removeAt(len);
  }

  checkboxGridOptionLists(): FormArray {
    return this.checkboxChoiceGrid.controls['form_option'] as FormArray;
  }

  newCheckboxGridOption(): FormGroup {
    return new FormGroup({
      'survey_form_option_first_language': new FormControl(null, Validators.required),
      'survey_form_option_second_language': new FormControl(null),
    });
  }

  // PARAGRAPH ANSWER TEXT
  onClickNewParagraphQuestion(): void {
    this.paragraphQuestionLists().push(this.newParagraphQuestion());
  }

  onRemoveParagraphQuestion(): void {
    const len = this.paragraphQuestionLists().length - 1;

    this.paragraphQuestionLists().removeAt(len);
  }

  paragraphQuestionLists(): FormArray {
    return this.paragraphAnswerText.controls['form_question'] as FormArray;
  }

  newParagraphQuestion(): FormGroup {
    return new FormGroup({
      'survey_form_question_first_language': new FormControl(null, Validators.required),
      'survey_form_question_second_language': new FormControl(null),
    });
  }

  // CHECKBOX AND SHORT ANSWER TEXT
  onClickNewCheckboxShortQuestion(): void {
    this.checkboxShortQuestionLists().push(this.newCheckboxShortQuestion());
  }

  onRemoveCheckboxShortQuestion(): void {
    const len = this.checkboxShortQuestionLists().length - 1;

    this.checkboxShortQuestionLists().removeAt(len);
  }

  checkboxShortQuestionLists(): FormArray {
    return this.checkboxShort.controls['form_question'] as FormArray;
  }

  newCheckboxShortQuestion(): FormGroup {
    return new FormGroup({
      'survey_form_question_first_language': new FormControl(null, Validators.required),
      'survey_form_question_second_language': new FormControl(null),
    });
  }

  // RATING SCALE
  onClickNewRatingQuestion(): void {
    this.ratingQuestionLists().push(this.newRatingQuestion());
  }

  onRemoveRatingQuestion(): void {
    const len = this.ratingQuestionLists().length - 1;

    this.ratingQuestionLists().removeAt(len);
  }

  ratingQuestionLists(): FormArray {
    return this.ratingScale.controls['form_question'] as FormArray;
  }

  newRatingQuestion(): FormGroup {
    return new FormGroup({
      'survey_form_question_first_language': new FormControl(null, Validators.required),
      'survey_form_question_second_language': new FormControl(null),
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

  createLinearScaleForm() {
    return this.linearScale = new FormGroup({
      'survey_form_type_id': new FormControl(1),
      'survey_form_type_name': new FormControl('Linear Scale'),
      'survey_form_title_first_language': new FormControl(null, Validators.required),
      'survey_form_title_second_language': new FormControl(null),
      'survey_form_description_first_language': new FormControl(null, Validators.required),
      'survey_form_description_second_language': new FormControl(null),
      'scale_range_minimal_score': new FormControl(null, Validators.required),
      'scale_range_minimal_score_description': new FormControl(null, Validators.required),
      'scale_range_minimal_score_description_second': new FormControl(null),
      'scale_range_maximal_score': new FormControl(null, Validators.required),
      'scale_range_maximal_score_description': new FormControl(null, Validators.required),
      'scale_range_maximal_score_description_second': new FormControl(null),
      'form_question': new FormArray([
        new FormGroup({
          'survey_form_question_first_language': new FormControl(null, Validators.required),
          'survey_form_question_second_language': new FormControl(null),
        }),
      ], Validators.required),
    });
  }

  createMultipleChoiceForm() {
    return this.multipleChoice = new FormGroup({
      'survey_form_type_id': new FormControl(2),
      'survey_form_type_name': new FormControl('Multiple Choice'),
      'survey_form_title_first_language': new FormControl(null, Validators.required),
      'survey_form_title_second_language': new FormControl(null),
      'survey_form_description_first_language': new FormControl(null, Validators.required),
      'survey_form_description_second_language': new FormControl(null),
      'form_question': new FormArray([
        new FormGroup({
          'survey_form_question_first_language': new FormControl(null, Validators.required),
          'survey_form_question_second_language': new FormControl(null),
          'form_option': new FormArray([
            new FormGroup({
              'survey_form_option_first_language': new FormControl(null, Validators.required),
              'survey_form_option_second_language': new FormControl(null),
            }),
          ], Validators.required),
        }),
      ], Validators.required),
    });
  }

  createMultipleChoiceGridForm() {
    return this.multipleChoiceGrid = new FormGroup({
      'survey_form_type_id': new FormControl(3),
      'survey_form_type_name': new FormControl('Multiple Choice Grid'),
      'survey_form_title_first_language': new FormControl(null, Validators.required),
      'survey_form_title_second_language': new FormControl(null),
      'survey_form_description_first_language': new FormControl(null, Validators.required),
      'survey_form_description_second_language': new FormControl(null),
      'form_question': new FormArray([
        new FormGroup({
          'survey_form_question_first_language': new FormControl(null, Validators.required),
          'survey_form_question_second_language': new FormControl(null),
        }),
      ], Validators.required),
      'form_option': new FormArray([
        new FormGroup({
          'survey_form_option_first_language': new FormControl(null, Validators.required),
          'survey_form_option_second_language': new FormControl(null),
        }),
      ], Validators.required),
    });
  }

  createCheckboxForm() {
    return this.checkboxChoice = new FormGroup({
      'survey_form_type_id': new FormControl(4),
      'survey_form_type_name': new FormControl('Checkbox Choice'),
      'survey_form_title_first_language': new FormControl(null, Validators.required),
      'survey_form_title_second_language': new FormControl(null),
      'survey_form_description_first_language': new FormControl(null, Validators.required),
      'survey_form_description_second_language': new FormControl(null),
      'form_question': new FormArray([
        new FormGroup({
          'survey_form_question_first_language': new FormControl(null, Validators.required),
          'survey_form_question_second_language': new FormControl(null),
          'form_option': new FormArray([
            new FormGroup({
              'survey_form_option_first_language': new FormControl(null, Validators.required),
              'survey_form_option_second_language': new FormControl(null),
            }),
          ], Validators.required),
        }),
      ], Validators.required),
    });
  }

  createCheckboxGridForm() {
    return this.checkboxChoiceGrid = new FormGroup({
      'survey_form_type_id': new FormControl(5),
      'survey_form_type_name': new FormControl('Checkbox Choice Grid'),
      'survey_form_title_first_language': new FormControl(null, Validators.required),
      'survey_form_title_second_language': new FormControl(null),
      'survey_form_description_first_language': new FormControl(null, Validators.required),
      'survey_form_description_second_language': new FormControl(null),
      'form_question': new FormArray([
        new FormGroup({
          'survey_form_question_first_language': new FormControl(null, Validators.required),
          'survey_form_question_second_language': new FormControl(null),
        }),
      ], Validators.required),
      'form_option': new FormArray([
        new FormGroup({
          'survey_form_option_first_language': new FormControl(null, Validators.required),
          'survey_form_option_second_language': new FormControl(null),
        }),
      ], Validators.required),
    });
  }

  createParagraphForm() {
    return this.paragraphAnswerText = new FormGroup({
      'survey_form_type_id': new FormControl(6),
      'survey_form_type_name': new FormControl('Paragraph Answer Text'),
      'survey_form_title_first_language': new FormControl(null, Validators.required),
      'survey_form_title_second_language': new FormControl(null),
      'survey_form_description_first_language': new FormControl(null, Validators.required),
      'survey_form_description_second_language': new FormControl(null),
      'form_question': new FormArray([
        new FormGroup({
          'survey_form_question_first_language': new FormControl(null, Validators.required),
          'survey_form_question_second_language': new FormControl(null),
        }),
      ], Validators.required),
    });
  }

  createCheckboxAndShortAnswerForm() {
    return this.checkboxShort = new FormGroup({
      'survey_form_type_id': new FormControl(7),
      'survey_form_type_name': new FormControl('Checkbox and Short Answer Text'),
      'survey_form_title_first_language': new FormControl(null, Validators.required),
      'survey_form_title_second_language': new FormControl(null),
      'survey_form_description_first_language': new FormControl(null, Validators.required),
      'survey_form_description_second_language': new FormControl(null),
      'survey_form_maximum_answer': new FormControl(null, Validators.required),
      'form_question': new FormArray([
        new FormGroup({
          'survey_form_question_first_language': new FormControl(null, Validators.required),
          'survey_form_question_second_language': new FormControl(null),
        }),
      ], Validators.required),
    });
  }

  createRatingForm() {
    return this.ratingScale = new FormGroup({
      'survey_form_type_id': new FormControl(8),
      'survey_form_type_name': new FormControl('Rating Scale'),
      'survey_form_title_first_language': new FormControl(null, Validators.required),
      'survey_form_title_second_language': new FormControl(null),
      'survey_form_description_first_language': new FormControl(null, Validators.required),
      'survey_form_description_second_language': new FormControl(null),
      'scale_range_minimal_score': new FormControl(1),
      'scale_range_maximal_score': new FormControl(5),
      'form_question': new FormArray([
        new FormGroup({
          'survey_form_question_first_language': new FormControl(null, Validators.required),
          'survey_form_question_second_language': new FormControl(null),
        }),
      ], Validators.required),
    });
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
