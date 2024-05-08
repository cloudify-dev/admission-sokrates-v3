import {
  Component,
  OnInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Input,
  Output,
  EventEmitter,
  OnChanges,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import { code } from '../../data/code';
import { AdmissionService } from '../../api/admission.service';
import { NbToastrService } from '@nebular/theme';
import { timer } from 'rxjs';
import swal from 'sweetalert2';
import { NgSelectComponent } from '@ng-select/ng-select';

@Component({
  selector: 'skr-select-year-level-batch-quota-authless',
  templateUrl: './select-year-level-batch-quota-authless.component.html',
  styleUrls: ['./select-year-level-batch-quota-authless.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SelectYearLevelBatchQuotaAuthlessComponent implements OnInit, OnChanges {
  // Access ng-select
  @ViewChild(NgSelectComponent) selectBatchQuotaYearLevel: NgSelectComponent;

  // @Input() schoolLevelId = null;
  // @Input() schoolLocationId = null;
  @Input() batchId = null;
  @Input() yearLevelId = null;
  @Input() setTimer = 0;
  @Input() tenantUuid = null;
  @Input() isDisabled = false;
  @Input() placeholder = 'Select Year Level';

  @Output() yearLevelBatchQuotaChanged = new EventEmitter();

  subscription = {
    year_levels: null,
  };

  items = {
    year_level: null,
    year_levels: [],
  };

  loading = {
    year_levels: false,
  };

  constructor(
    private admissionService: AdmissionService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.setTimer = +this.setTimer * 1000;

    timer(+this.setTimer).subscribe(() => {
      this.getYearLevelBatchQuota();
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    this.items.year_levels = [];
    this.items.year_level = null;

    if (changes.batchId || changes.yearLevelId) {
      this.getYearLevelBatchQuota();
    }
  }

  onChangeYearLevel(item: any): void {
    if (item) {
      if (item.year_level_batch_full) {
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
            this.selectBatchQuotaYearLevel.handleClearClick();
            return;
          });
      }

      this.items.year_level = item;
      this.yearLevelBatchQuotaChanged.emit(item);
    } else {
      this.items.year_level = null;
      this.yearLevelBatchQuotaChanged.emit(null);
    }
  }

  getYearLevelBatchQuota(): void {
    if (this.subscription.year_levels) {
      this.subscription.year_levels.unsubscribe();
    }

    if (this.isDisabled) {
      return;
    }

    this.loading.year_levels = true;
    this.subscription.year_levels = this.admissionService
      .getAdmissionAuthlessYearLevelBatchQuota({
        tenant_uuid: this.tenantUuid,
        // school_location_id: this.schoolLocationId,
        // school_level_id: this.schoolLevelId,
        batch_id: this.batchId,
      })
      .subscribe(
        (res) => {
          if (res.status) {
            this.items.year_levels = res.data;

            if (this.yearLevelId) {
              const yearLevels = [];
              this.items.year_levels.forEach((yearLevel) => {
                yearLevels.push(yearLevel);
              });
              this.items.year_level = yearLevels.find((yearLevel) => +yearLevel.year_level_id === +this.yearLevelId);
            }
          } else {
            this.toastr.danger(res.message, code.error.error);
          }

          this.loading.year_levels = false;
          this.ref.detectChanges();
        },
        (err) => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.year_levels = false;
          this.ref.detectChanges();
        },
      );
  }
}
