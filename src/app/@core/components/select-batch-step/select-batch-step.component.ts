import {
  Component,
  OnInit,
  ChangeDetectionStrategy,
  Input,
  ChangeDetectorRef,
  Output,
  EventEmitter,
  OnChanges,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import { AdmissionService } from '../../api/admission.service';
import { NbToastrService } from '@nebular/theme';
import { code } from '../../data/code';
import swal from 'sweetalert2';
import { timer } from 'rxjs';
import { NgSelectComponent } from '@ng-select/ng-select';

@Component({
  selector: 'skr-select-batch-step',
  templateUrl: './select-batch-step.component.html',
  styleUrls: ['./select-batch-step.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SelectBatchStepComponent implements OnInit, OnChanges {
  // Access ng-select
  @ViewChild(NgSelectComponent) selectBatch: NgSelectComponent;

  @Input()
  placeholder = 'All Batch Steps';

  @Input()
  academicYear = null;

  @Input()
  schoolLocationId = null;

  @Input()
  schoolLevelId = null;

  @Input()
  batchId = null;

  @Input()
  stepName = null;

  @Input()
  isDisabled = false;

  @Input()
  isReadOnly = false;

  @Input()
  setTimer = 0;

  @Input()
  groupBy = null;

  @Output()
  batchStepChanged = new EventEmitter();

  @Output()
  batchSteps = new EventEmitter();

  loading = false;
  subscriber = null;

  items = [];
  item = null;

  error = null;

  constructor(
    private admissionService: AdmissionService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.setTimer = +this.setTimer * 1000;

    timer(+this.setTimer).subscribe(() => {
      this.getBatchSteps();
    });
  }

  getBatchSteps(): void {
    if (this.isDisabled) {
      return;
    }

    if (this.subscriber) {
      this.subscriber.unsubscribe();
    }

    this.loading = true;
    this.subscriber = this.admissionService
      .batchSteps({
        academic_year: this.academicYear,
        school_location_id: this.schoolLocationId,
        school_level_id: this.schoolLevelId,
        batch_id: this.batchId,
      })
      .subscribe(
        (res) => {
          if (res.status) {
            this.items = res.data;

            // tambahin step Completed, a.k.a Generate NIS
            this.items.push('Completed');

            // hilangkan step Test Result
            this.items = this.items.filter((i) => i !== 'Test Result');

            this.batchSteps.emit(this.items);

            if (this.stepName) {
              this.item = this.items.find((i) => i === this.stepName);
              this.batchStepChanged.emit(this.item);
            }
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading = false;
          this.ref.detectChanges();
        },
        (err) => {
          this.loading = false;
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.ref.detectChanges();
        },
      );
  }

  onChangeBatch(item: any): void {
    if (item) {
      this.batchStepChanged.emit(item);
    } else {
      this.batchStepChanged.emit(null);
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    this.item = null;
    this.items = [];

    if (
      changes.isDisabled ||
      changes.batchId ||
      changes.academicYear ||
      changes.schoolLevelId ||
      changes.schoolLocationId ||
      changes.stepName
    ) {
      this.getBatchSteps();
    }
  }
}
