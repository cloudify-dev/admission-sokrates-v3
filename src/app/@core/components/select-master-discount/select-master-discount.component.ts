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
export class SelectMasterDiscountComponent implements OnInit {

  @Input()
  placeholder = 'All Registration Batch';

  @Input()
  discountId = [];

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

            if (this.items.length <= 0) {
              this.items = [];
              this.loading = false;
              this.ref.detectChanges();
              return;
            }

            if (!this.discountId) {
              this.item = this.items.find(i => i.discount_id === +this.discountId);
              this.onChangeMasterDiscount(this.item);
            }

            //
            // if (this.isMultiple) {
            //   if (this.discountId.length > 0) {
            //     const selectedItems = [];
            //     let indexes = [];
            //     this.items.forEach((i, iIndex) => {
            //       const discountIds = this.items.map(j => j.discount_id);
            //       discountIds.forEach(j => {
            //         const index = this.discountId.findIndex(discountId => +discountId === +j);
            //         if (index !== -1) {
            //           indexes.push(iIndex);
            //         }
            //       });
            //     });
            //     indexes = [...new Set(indexes)];
            //     indexes.forEach(index => {
            //       selectedItems.push(this.items[index]);
            //     });
            //     this.item = selectedItems;
            //   }
            //
            // }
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

  // ngOnChanges(changes: SimpleChanges): void {
  //   this.item = null;
  //   this.items = [];
  //
  //   if (
  //     changes.isDisabled
  //     || changes.discountId
  //   ) {
  //     this.getMasterDiscount();
  //   }
  // }
}
