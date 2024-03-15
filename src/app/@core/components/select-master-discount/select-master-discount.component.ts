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
import swal from 'sweetalert2';
import {timer} from 'rxjs';
import {FinanceService} from '../../api/finance.service';

@Component({
  selector: 'skr-select-master-discount',
  templateUrl: './select-master-discount.component.html',
  styleUrls: ['./select-master-discount.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SelectMasterDiscountComponent implements OnInit, OnChanges {

  @Input()
  placeholder = 'All Registration Batch';

  @Input()
  discountId = null;

  @Input()
  isMultiple = false;

  @Input()
  isDisabled = false;

  @Output()
  discountChanged = new EventEmitter();

  loading = false;
  subscriber = null;

  items = [];
  item = null;

  error = null;

  constructor(
    private financeService: FinanceService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
  ) { }

  ngOnInit(): void {
    this.getMasterDiscount();
  }

  getMasterDiscount(): void {
    if (this.isDisabled) {
      return;
    }

    if (this.subscriber) {
      this.subscriber.unsubscribe();
    }

    this.loading = true;
    this.subscriber =
      this
        .financeService
        .admissionDiscountSelectList()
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

  onChangeMasterDiscount(item): void {
    if (!this.item) {
      this.item = null;
      this.discountChanged.emit(null);
      return;
    }

    this.discountChanged.emit(item);
  }

  ngOnChanges(changes: SimpleChanges): void {
    this.item = null;
    this.items = [];

    if (
      changes.isDisabled
      || changes.discountId
    ) {
      this.getMasterDiscount();
    }
  }
}
