import {Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {FinanceService} from '../../../../@core/api/finance.service';
import {NbToastrService} from '@nebular/theme';
import {code} from '../../../../@core/data/code';

@Component({
  selector: 'skr-master-discount-edit',
  templateUrl: './master-discount-edit.component.html',
  styleUrls: ['./master-discount-edit.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MasterDiscountEditComponent implements OnInit {

  masterDiscountForm: FormGroup;

  subscription = {
    save: null,
    init: null,
  };

  loading = {
    save: null,
    init: null,
  };

  error = null;

  discountId = null;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private financeService: FinanceService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
  ) {
  }

  ngOnInit(): void {
    this.initMasterDiscountForm();
    this.route.params
      .subscribe(params => {
        this.discountId = +params.master_discount_id;
        this.getMasterDiscountDetail(this.discountId);
      });
  }

  initMasterDiscountForm() {
    this.masterDiscountForm = new FormGroup({
      discount_name: new FormControl(null, Validators.required),
      discount_value: new FormControl(null, Validators.required),
      discount_type: new FormControl(false, Validators.required),
    });
  }

  validateDiscountValue(item) {
    if (this.masterDiscountForm.get('discount_type').value === true) {
      this.masterDiscountForm.controls['discount_value'].setValidators([Validators.required, Validators.max(100),  Validators.min(0)]);
    } else {
      this.masterDiscountForm.controls['discount_value'].setValidators([Validators.required]);
    }
  }

  getMasterDiscountDetail(id: number): void {
    if (this.subscription.init) {
      this.subscription.init.unsubscribe();
    }

    this.loading.init = true;
    this.subscription.init =
      this
        .financeService
        .MasterDiscountDetail(id)
        .subscribe(res => {
          if (res.status) {
            this.patchValue(res.data);
          } else {
            this.error = res.message;
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.init = false;
          this.ref.detectChanges();
        }, err => {
          this.error = code.error.internal_server_error;
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.init = false;
          this.ref.detectChanges();
        });
  }

  patchValue(data: any): void {
    this.masterDiscountForm.patchValue({
      discount_name: data.discount_name,
      discount_value: data.discount_value,
      discount_type: data.discount_type,
    });
  }

  onSubmit(): void {
    if (this.masterDiscountForm.invalid) {
      return;
    }

    if (this.subscription.save) {
      this.subscription.save.unsubscribe();
    }

    this.subscription.save = true;
    this.subscription.save =
      this
        .financeService
        .MasterDiscountUpdate(this.discountId, this.masterDiscountForm.value)
        .subscribe(res => {
          if (res.status) {
            this.toastr.success(code.success.data_saved, code.success.success);
            this.onCancel();
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.save = false;
          this.ref.detectChanges();
        }, err => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.save = false;
          this.ref.detectChanges();
        });
  }

  onCancel(): void {
    this.router.navigate([`../../`], {relativeTo: this.route});
  }
}

