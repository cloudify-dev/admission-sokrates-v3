import {
  Component,
  OnInit,
  ChangeDetectionStrategy,
  Input,
  Output,
  EventEmitter,
  ChangeDetectorRef, OnChanges, SimpleChanges,
} from '@angular/core';
import {AdmissionService} from '../../api/admission.service';
import {NbToastrService} from '@nebular/theme';
import {code} from '../../data/code';

@Component({
  selector: 'skr-select-assessment',
  templateUrl: './select-assessment.component.html',
  styleUrls: ['./select-assessment.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SelectAssessmentComponent implements OnInit, OnChanges {

  @Input()
  placeholder = 'Select Assessment';

  @Input()
  criteriaId = null;

  @Input()
  assessmentId = null;

  @Input()
  isDisabled = false;

  @Output()
  assessmentChanged = new EventEmitter();

  loading = false;
  subscriber = null;

  items = [];
  item = null;

  error = null;

  constructor(
    private admissionService: AdmissionService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
  ) { }

  ngOnInit(): void {
    this.getAssessments();
  }

  ngOnChanges(changes: SimpleChanges): void {
    this.items = [];
    this.item = null;

    if (
      changes.assessmentId
      || changes.isDisabled
      || changes.criteriaId
    ) {
      this.getAssessments();
    }
  }

  getAssessments(): void {
    if (this.isDisabled) {
      return;
    }

    this.loading = true;
    this.subscriber =
      this
        .admissionService
        .assessmentsSelect({
          criteria_id: this.criteriaId,
        })
        .subscribe(res => {
          if (res.status) {
            this.items = res.data;
            if (this.assessmentId) {
              this.item = this.items.find(i => +i.assessment_id === +this.assessmentId) || null;
            }
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading = false;
          this.ref.detectChanges();
        }, err => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading = false;
          this.ref.detectChanges();
        });
  }

  onChangeSelected(item): void {
    if (!item) {
      this.item = null;
      this.assessmentChanged.emit(null);
      return;
    }

    this.assessmentChanged.emit(item);
  }

}
