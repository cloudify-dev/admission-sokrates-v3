import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router, Params } from '@angular/router';
import { PaymentCategoryService } from '../../../../@core/api/payment-category.service';
import { NbToastrService } from '@nebular/theme';

@Component({
  selector: 'skr-payment-category-setting-edit',
  templateUrl: './payment-category-edit.component.html',
  styleUrls: ['./payment-category-edit.component.scss'],
})
export class PaymentCategorySettingEditComponent implements OnInit {

    form: FormGroup;
    isLoading = false;
    checked = false;
    type = 'offline';
    dataSet = [];
    reportCardDataMaster = [];
    error = false;
    loading = false;
    id: number;


    constructor(
        private router: Router,
        private route: ActivatedRoute,
        private ref: ChangeDetectorRef,
        private toastr: NbToastrService,
        private paymentCategoryService: PaymentCategoryService,
    ) {
        this.form = new FormGroup({
            'payment_source_id': new FormControl(null),
            'category_name': new FormControl(null),
            'description': new FormControl(null),
        });
    }

    ngOnInit(): void {
        this.route.params.subscribe(
          (params: Params) => {
            this.type = params['type'];
            this.id = +params['id'];
          });


        this.getDataPaymentCategorySetting();
    }

    getDataPaymentCategorySetting() {
        this.error = null;
        this.loading = true;
        this.ref.detectChanges();
        this.paymentCategoryService
        .getDataPaymentCategorySettingById(this.id)
        .subscribe(res => {
          if (res.status) {
            const schoolLevel = res.data;
            this.form.patchValue({
                payment_source_id: schoolLevel.payment_source_id,
                category_name: schoolLevel.category_name,
                description: schoolLevel.description,
            });
            this.loading = false;
            this.ref.detectChanges();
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

    save() {
        this.error = null;
        this.loading = true;
        this.ref.detectChanges();
        this.paymentCategoryService.updateDataPaymentCategorySetting(
            {
                id: this.id,
                items: this.form.value,
            },
        )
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
}
