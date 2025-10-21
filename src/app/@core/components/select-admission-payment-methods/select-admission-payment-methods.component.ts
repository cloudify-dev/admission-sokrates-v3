import {
  Component,
  OnInit,
  ChangeDetectionStrategy,
  Input,
  ChangeDetectorRef,
  Output,
  EventEmitter, OnChanges, SimpleChanges,
  ViewChild,
} from '@angular/core';
import { NbSelectComponent, NbToastrService } from '@nebular/theme';
import { AdmissionService } from '../../api/admission.service';
import { code } from '../../data/code';

@Component({
  selector: 'skr-select-admission-payment-methods',
  templateUrl: './select-admission-payment-methods.component.html',
  styleUrls: ['./select-admission-payment-methods.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SelectAdmissionPaymentMethodsComponent implements OnInit, OnChanges {
  @ViewChild('selectAdmissionPaymentMethods') selectAdmissionPaymentMethods: NbSelectComponent;

  @Input()
  placeholder = 'Select Payment Method';

  @Input()
  methodName = null;

  @Input()
  isDisabled = false;

  @Input()
  allowManualPayment = false;

  @Input()
  isVaNumberAvailable = false;

  @Input()
  isNonVaActive = false;

  @Input()
  anyPaymentGatewayActive = false;

  @Output()
  methodChanged = new EventEmitter();

  loading = false;
  subscription = null;
  paymentGatewayAvailable = false;

  items = [];
  item = null;

  error = null;

  constructor(
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private admissionService: AdmissionService,
  ) { }

  ngOnInit(): void {
    this.getPaymentMethods();
  }

  ngOnChanges(changes: SimpleChanges): void {
    this.item = null;

    if (
      changes.methodName
      || changes.isDisabled
    ) {
      if (changes.methodName) {
        this.methodName = changes.methodName.currentValue;
      }

      if (this.isDisabled) {
        this.getPaymentMethods();
      }

      if (this.items.length > 0) {
        this.item = this.items.find(i => i.method_name === this.methodName);
        this.onChangeSelected(this.item);
      } else {
        this.getPaymentMethods();
      }
    }
  }

  getPaymentMethods(): void {

    if (this.subscription) {
      this.subscription.unsubscribe();
    }

    const data = {
      is_va_number_available: this.isVaNumberAvailable,
      is_non_va_active: this.isNonVaActive,
      any_payment_gateway_active: this.anyPaymentGatewayActive,
    };

    this.loading = true;

    this.subscription =
      this
        .admissionService
        .getPaymentMethods(data)
        .subscribe(res => {
          if (res.status) {
            this.items = res.data;

            // kalau ngga ada akses manual payment, langsung disable aja dan hard code Payment Gateway
            if (!this.allowManualPayment) {
              this.isDisabled = true;
              this.methodName = 'Payment Gateway';
            }

            if (this.methodName) {
              this.item = this.items.find(i => i.method_name === this.methodName);
              this.onChangeSelected(this.item);
            }
          } else {
            this.error = res.message;
            this.toastr.danger(this.error, code.error.error);
          }

          this.loading = false;
          this.ref.detectChanges();
        }, err => {
          this.error = code.error.internal_server_error;
          this.toastr.danger(this.error, code.error.error);
          this.loading = false;
          this.ref.detectChanges();
        });
  }

  onChangeSelected(item: any): void {
    if (!item) {
      this.item = null;
      this.methodChanged.emit(null);
      return;
    }

    this.methodChanged.emit(item.method_name);
  }

}
