import {Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef, Input, ViewChild} from '@angular/core';
import {SurveyService} from '../../api/survey.service';
import {NbStepperComponent, NbToastrService} from '@nebular/theme';
import {ActivatedRoute, Router} from '@angular/router';
import {CkeditorService} from '../../utils/ckeditor.service';
import {NgbModal, NgbRatingConfig} from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'skr-survey-preview',
  templateUrl: './survey-preview.component.html',
  styleUrls: ['./survey-preview.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SurveyPreviewComponent implements OnInit {

  @ViewChild('previewStep') previewStep: NbStepperComponent;

  @Input() surveyData: any;

  preview_question = false;

  linearMode = true;

  constructor(
    private surveyService: SurveyService,
    private ref: ChangeDetectorRef,
    private toastr: NbToastrService,
    private router: Router,
    private route: ActivatedRoute,
    public ckeditorService: CkeditorService,
    private modal: NgbModal,
    public ratingConfig: NgbRatingConfig,
  ) { }

  ngOnInit(): void {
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
}
