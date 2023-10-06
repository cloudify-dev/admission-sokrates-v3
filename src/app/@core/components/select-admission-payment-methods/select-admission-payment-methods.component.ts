import {
  Component,
  OnInit,
  ChangeDetectionStrategy,
  Input,
  ChangeDetectorRef,
  Output,
  EventEmitter, OnChanges, SimpleChanges,
} from '@angular/core';
import {NbToastrService} from '@nebular/theme';
import {AdmissionService} from '../../api/admission.service';
import {code} from '../../data/code';

@Component({
  selector: 'skr-select-admission-payment-methods',
  templateUrl: './select-admission-payment-methods.component.html',
  styleUrls: ['./select-admission-payment-methods.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SelectAdmissionPaymentMethodsComponent implements OnInit, OnChanges {

  @Input()
  placeholder = 'Select Payment Method';

  @Input()
  methodName = null;

  @Input()
  isDisabled = false;

  @Output()
  methodChanged = new EventEmitter();

  loading = false;
  subscription = null;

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
    this.items = [];
    this.item = null;

    if (
      changes.methodName
      || changes.isDisabled
    ) {
      this.getPaymentMethods();
    }
  }

  getPaymentMethods(): void {

    if (this.subscription) {
      this.subscription.unsubscribe();
    }

    this.loading = true;
    this.subscription =
      this
        .admissionService
        .getPaymentMethods()
        .subscribe(res => {
          if (res.status) {
            this.items = res.data;
            if (this.methodName) {
              this.item = this.items.find(i => i.method_name === this.methodName)?.method_name;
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
