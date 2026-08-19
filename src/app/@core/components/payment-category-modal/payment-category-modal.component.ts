import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnDestroy, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { NbToastrService } from '@nebular/theme';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { TranslateService } from '@ngx-translate/core';
import swal from 'sweetalert2';
import { PaymentCategoryService } from '../../api/payment-category.service';
import { code } from '../../data/code';

@Component({
  selector: 'skr-payment-category-modal',
  templateUrl: './payment-category-modal.component.html',
  styleUrls: ['./payment-category-modal.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [PaymentCategoryService],
})
export class PaymentCategoryModalComponent implements OnInit, OnDestroy {
  paymentCategoryForm: FormGroup;
  loading = false;
  subscription: any = null;

  constructor(
    public activeModal: NgbActiveModal,
    private paymentCategoryService: PaymentCategoryService,
    private toastr: NbToastrService,
    private translate: TranslateService,
    private ref: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.paymentCategoryForm = new FormGroup({
      category_name: new FormControl(null, Validators.required),
      description: new FormControl(null),
    });
  }

  ngOnDestroy(): void {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }

  submit(): void {
    if (this.paymentCategoryForm.invalid) {
      this.paymentCategoryForm.markAllAsTouched();
      this.toastr.warning(
        this.translate.instant('other.menu_admission.batch.bulk_add.payment_category_form_incomplete'),
        this.translate.instant('other.menu_admission.batch.bulk_add.form_incomplete'),
      );
      this.ref.detectChanges();
      return;
    }

    if (this.subscription) {
      this.subscription.unsubscribe();
    }

    this.loading = true;
    const data = {
      category_name: this.paymentCategoryForm.get('category_name').value,
      description: this.paymentCategoryForm.get('description').value,
      payment_source_id: 2,
    };

    this.subscription = this.paymentCategoryService.createDataPaymentCategorySetting(data).subscribe(
      (res: any) => {
        if (res.status) {
          this.toastr.success(code.success.data_saved, code.success.success);
          this.activeModal.close(true);
        } else {
          swal.fire({
            title: 'Warning!',
            text: res.message,
            icon: 'warning',
            confirmButtonColor: '#3085d6',
            confirmButtonText: 'OK',
            allowOutsideClick: false,
          });
        }

        this.loading = false;
        this.ref.detectChanges();
      },
      () => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading = false;
        this.ref.detectChanges();
      },
    );
  }
}
