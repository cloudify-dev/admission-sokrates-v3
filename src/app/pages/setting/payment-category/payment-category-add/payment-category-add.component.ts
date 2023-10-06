import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NbToastrService } from '@nebular/theme';
import { PaymentCategoryService } from '../../../../@core/api/payment-category.service';

@Component({
  selector: 'skr-payment-category-setting-add',
  templateUrl: './payment-category-add.component.html',
  styleUrls: ['./payment-category-add.component.scss'],
})
export class PaymentCategoryAddComponent implements OnInit {

    form: FormGroup;
    isLoading = false;
    checked = false;
    type = 'offline';
    dataSet = [];
    reportCardDataMaster = [];
    error = false;
    loading = false;
    pdfSrc = null;

    constructor(
      private router: Router,
      private route: ActivatedRoute,
      private ref: ChangeDetectorRef,
      private toastr: NbToastrService,
      private paymentCategoryService: PaymentCategoryService,
    ) {
      this.form = new FormGroup({
        'payment_source_id': new FormControl(null, Validators.required),
        'category_name': new FormControl(null, Validators.required),
        'description': new FormControl(null, Validators.required),
    });
    }

    ngOnInit(): void {

    }

    save() {
      this.error = null;
      this.loading = true;
      this.ref.detectChanges();
      this.paymentCategoryService
      .createDataPaymentCategorySetting(this.form.value)
      .subscribe(res => {
        if (res.status) {
          this.toastr.success('Data Saved', 'Report Card Setting');

          this.loading = false;
          this.ref.detectChanges();

          this.router.navigate(['.'], {relativeTo: this.route.parent});
        } else {
          this.error = res.message;
          this.loading = false;
          this.ref.detectChanges();
        }
      }, err => {
          this.loading = false;
          this.ref.detectChanges();
      });
  }

  cancel() {
      this.router.navigate(['.'], {relativeTo: this.route.parent});
  }

}
