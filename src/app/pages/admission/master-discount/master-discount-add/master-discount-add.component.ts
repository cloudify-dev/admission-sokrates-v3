import {Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {code} from '../../../../@core/data/code';
import {FinanceService} from '../../../../@core/api/finance.service';

@Component({
  selector: 'skr-master-discount-add',
  templateUrl: './master-discount-add.component.html',
  styleUrls: ['./master-discount-add.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MasterDiscountAddComponent implements OnInit {

  masterDiscountForm: FormGroup;

  subscription = {
    save: null,
  };

  loading = {
    save: null,
  };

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
  }

  initMasterDiscountForm() {
    this.masterDiscountForm = new FormGroup({
      master_discount_name: new FormControl(null, Validators.required),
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
        .addMasterDiscount(this.masterDiscountForm.value)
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
    this.router.navigate([`../`], {relativeTo: this.route});
  }
}
