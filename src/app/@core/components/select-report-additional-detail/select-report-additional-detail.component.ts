import {
  Component,
  OnInit,
  ChangeDetectionStrategy,
  Input,
  ChangeDetectorRef,
  Output,
  EventEmitter, OnChanges, SimpleChanges,
} from '@angular/core';
import {ReportCardService} from '../../api/report-card.service';
import {NbToastrService} from '@nebular/theme';
import {code} from '../../data/code';

@Component({
  selector: 'skr-select-report-additional-detail',
  templateUrl: './select-report-additional-detail.component.html',
  styleUrls: ['./select-report-additional-detail.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SelectReportAdditionalDetailComponent implements OnInit, OnChanges {

  @Input() isDisabled = false;
  @Input() placeholder = 'Select Report Additional Detail';
  @Input() reportAdditionalCategoryId = null;
  @Output() reportAdditionalDetailChanged = new EventEmitter();

  subscription = null;
  loading = false;

  items = [];
  selectedItem = null;

  constructor(
    private reportCardService: ReportCardService,
    private ref: ChangeDetectorRef,
    private toastr: NbToastrService,
  ) {
  }

  ngOnChanges(changes: SimpleChanges): void {
    this.items = [];
    this.selectedItem = null;
    if (
      changes.isDisabled
      || changes.reportAdditionalCategoryId
    ) {
      this.getReportAdditionalDetail();
    }
  }

  ngOnInit(): void {
  }

  onChangeSelected(item): void {
    this.selectedItem = item;
    this.reportAdditionalDetailChanged.emit(item);
  }

  getReportAdditionalDetail(): void {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }

    this.loading = true;
    this.subscription =
      this
        .reportCardService
        .reportAdditionalDetailSelect({
          report_additional_category_id: this.reportAdditionalCategoryId,
        })
        .subscribe(res => {
          if (res.status) {
            this.items = res.data;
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

}
