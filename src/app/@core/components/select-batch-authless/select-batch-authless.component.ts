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
  selector: 'skr-select-batch-authless',
  templateUrl: './select-batch-authless.component.html',
  styleUrls: ['./select-batch-authless.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SelectBatchAuthlessComponent implements OnInit, OnChanges {
  // Access ng-select
  @ViewChild(NgSelectComponent) selectBatch: NgSelectComponent;

  @Input()
  placeholder = 'All Registration Batch';

  @Input()
  academicYear = null;

  @Input()
  schoolLevelId = null;

  @Input()
  schoolLocationId = null;

  @Input()
  isReadOnly = null;

  @Input()
  batchId = null;

  @Input()
  status = null;

  @Input()
  stepName = null;

  @Input()
  isDisabled = false;

  @Input()
  filterBatchId = null;

  // @Input()
  // quotaReached = false;

  @Input()
  setTimer = 0;

  @Input()
  tenantUuid = null;

  @Input()
  filterStartEndDatetime = false;

  @Input()
  yearLevelId = null;

  @Input()
  menu = null;

  @Output()
  batchChanged = new EventEmitter();

  @Output()
  batches = new EventEmitter();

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
    this.setTimer = +this.setTimer * 1000;

    timer(+this.setTimer).subscribe(() => {
      this.getBatches();
    });
  }

  getBatches(): void {
    if (this.isDisabled && this.menu !== 'register_ppdb_parent') {
      return;
    }

    if (this.subscriber) {
      this.subscriber.unsubscribe();
    }

    this.loading = true;
    this.subscriber = this.admissionService
      .batchAuthlessFiltered({
        tenant_uuid: this.tenantUuid,
        school_level_id: this.schoolLevelId,
        school_location_id: this.schoolLocationId,
        filter_start_end_datetime: this.filterStartEndDatetime,
        year_level_id: this.yearLevelId,
      })
      .subscribe(
        (res) => {
          if (res.status) {
            this.items = res.data;
            this.batches.emit(this.items);

            const index = this.items.findIndex((i) => +i.batch_id === +this.filterBatchId);
            if (index !== -1) {
              this.items.splice(index, 1);
            }

            if (this.batchId) {
              this.item = this.items.find((i) => +i.batch_id === +this.batchId);
              this.onChangeBatch(this.item);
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
      if (item.batch_full) {
        swal
          .fire({
            title: 'Batch is Full',
            text: 'Please Select Another Batch',
            icon: 'warning',
            confirmButtonColor: '#3085d6',
            confirmButtonText: 'OK',
            allowOutsideClick: false,
          })
          .then((result) => {
            this.selectBatch.handleClearClick();
            return;
          });
      }

      this.batchChanged.emit(item);
    } else {
      this.batchChanged.emit(null);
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
      changes.status ||
      changes.stepName ||
      changes.filterBatchId ||
      changes.yearLevelId
    ) {
      this.getBatches();
    }
  }
}
