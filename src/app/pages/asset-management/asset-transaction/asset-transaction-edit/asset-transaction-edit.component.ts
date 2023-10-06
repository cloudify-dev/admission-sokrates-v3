import {ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {NbToastrService} from '@nebular/theme';
import {ActivatedRoute, Router} from '@angular/router';
import {AssetService} from '../../../../@core/api/asset.service';
import {code} from '../../../../@core/data/code';
import {AssetTransaction} from '../../../../@core/data/asset-transaction';

@Component({
  selector: 'skr-asset-transaction-edit',
  templateUrl: './asset-transaction-edit.component.html',
  styleUrls: ['./asset-transaction-edit.component.scss'],
})
export class AssetTransactionEditComponent implements OnInit {

  transaction: AssetTransaction = null;

  transactionId = null;

  error = null;

  form: FormGroup;

  loading = {
    get_detail: false,
    approve: false,
    reject: false,
  };

  constructor(
    private toastr: NbToastrService,
    private router: Router,
    private route: ActivatedRoute,
    private assetService: AssetService,
    private ref: ChangeDetectorRef,
  ) { }

  ngOnInit(): void {
    this.initForm();
    this.getParams();
  }

  getParams(): void {
    this.route.params.subscribe(params => {
      this.transactionId = params.id;
      this.getDetail();
    });
  }

  getDetail(): void {
    this.loading.get_detail = true;
    this.assetService
      .assetTransactionDetail(this.transactionId)
      .subscribe((response) => {
        if (response.status) {
          this.transaction = response.data;
          // karena ngambil datanya langsung dari transaction jadi patchValue tidak digunakan
          // this.form.patchValue({
          //   member_id: +this.transaction.member_id,
          //   building_id: +this.transaction.building_id,
          //   school_level_id: +this.transaction.school_level_id,
          //   room_id: +this.transaction.room_id,
          //   equipment_id: +this.transaction.equipment_id,
          //   transportation_id: +this.transaction.transportation_id,
          //   room_name: this.transaction.room_name,
          //   equipment_name: this.transaction.equipment_name,
          //   transportation_name: this.transaction.transportation_name,
          //   start_date: this.transaction.start_date,
          //   end_date: this.transaction.end_date,
          //   description: this.transaction.description,
          // });

        } else {
          this.error = response.message;
          this.toastr.danger(response.message, code.error.error);
        }
        this.loading.get_detail = false;
        this.ref.detectChanges();
      }, (error) => {
        this.error = code.error.internal_server_error;
        this.loading.get_detail = false;
        this.toastr.danger(this.error, code.error.error);
      });
  }

  initForm(): void {
    this.form = new FormGroup({
      transaction_notes: new FormControl(null),
    });
  }

  onApprove(): void {
    this.loading.approve = true;
    this.assetService
      .assetTransactionApprove(this.transactionId, this.form.value)
      .subscribe((response) => {
        if (response.status) {
          this.toastr.success('Transaction Successfully Approved!', code.success.success);
          this.router.navigate(['../../'], {relativeTo: this.route});
        } else {
          this.error = response.message;
          this.toastr.danger(response.message, code.error.error);
        }
        this.loading.approve = false;
      }, (error) => {
        this.error = code.error.internal_server_error;
        this.loading.approve = false;
        this.toastr.danger(this.error, code.error.error);
      });
  }

  onReject(): void {
    this.loading.reject = true;
    this.assetService
      .assetTransactionReject(this.transactionId, this.form.value)
      .subscribe((response) => {
        if (response.status) {
          this.toastr.success('Transaction Successfully Rejected!', code.success.success);
          this.router.navigate(['../../'], {relativeTo: this.route});
        } else {
          this.error = response.message;
          this.toastr.danger(response.message, code.error.error);
        }
        this.loading.reject = false;
      }, (error) => {
        this.error = code.error.internal_server_error;
        this.loading.reject = false;
        this.toastr.danger(this.error, code.error.error);
      });
  }
}
