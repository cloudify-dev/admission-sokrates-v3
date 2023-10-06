import {
  Component,
  OnInit,
  ChangeDetectionStrategy,
  Input,
  ChangeDetectorRef,
  Output,
  EventEmitter, OnChanges, SimpleChanges,
} from '@angular/core';
import {AdmissionService} from '../../api/admission.service';
import {NbToastrService} from '@nebular/theme';
import {code} from '../../data/code';

@Component({
  selector: 'skr-select-batch-with-step',
  templateUrl: './select-batch-with-step.component.html',
  styleUrls: ['./select-batch-with-step.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SelectBatchWithStepComponent implements OnInit, OnChanges {

  @Input()
  placeholder = 'All Registration Batch';

  @Input()
  academicYear = null;

  @Input()
  schoolLevelId = null;

  @Input()
  schoolLocationId = null;

  @Input()
  step_name = null;

  @Input()
  batchId = null;

  @Input()
  status = null;

  @Input()
  isDisabled = false;

  @Output()
  batchChanged = new EventEmitter();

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
    this.getBatches();
  }

  getBatches(): void {
    if (this.isDisabled) {
      return;
    }

    this.loading = true;
    this.subscriber =
      this
        .admissionService
        .batchFiltered({
          academic_year: this.academicYear,
          school_location_id: this.schoolLocationId,
          status: this.status,
          step_name: this.step_name,
        })
        .subscribe(res => {
          if (res.status) {
            this.items = res.data;
            this.items.forEach(i => {
              i.label = `[${i.participant_category}] - ${i.batch_name}`;
            });
            if (this.batchId) {
              this.item = this.items.find(i => +i.batch_id === +this.batchId);
            }
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading = false;
          this.ref.detectChanges();
        }, err => {
          this.loading = false;
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.ref.detectChanges();
        });
  }

  onChangeBatch(item): void {
    if (!item) {
      this.item = null;
      this.batchChanged.emit(null);
      return;
    }

    this.batchChanged.emit(item);
  }

  ngOnChanges(changes: SimpleChanges): void {
    this.item = null;
    this.items = [];

    if (
      changes.isDisabled
      || changes.batchId
      || changes.academicYear
      || changes.schoolLevelId
      || changes.schoolLocationId
      || changes.status
      || changes.step_name
    ) {
      this.getBatches();
    }
  }

}
