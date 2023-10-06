import {ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {NbToastrService} from '@nebular/theme';
import {ActivatedRoute, Params, Router} from '@angular/router';
import {AssetService} from '../../../../@core/api/asset.service';
import {InventoryTransactionModel} from '../../../../@core/data/inventory-transaction';
import {ApiModel} from '../../../../@core/data/api';
import {code} from '../../../../@core/data/code';
import {FormControl, FormGroup} from '@angular/forms';

@Component({
  selector: 'skr-inventory-transaction-edit',
  templateUrl: './inventory-transaction-edit.component.html',
  styleUrls: ['./inventory-transaction-edit.component.scss'],
})
export class InventoryTransactionEditComponent implements OnInit {

  inventoryTransactionLoading = {
    get_detail: false,
    inventory_transaction_save: false,
    approve_button: false,
    reject_button: false,
  };

  inventoryTransactionSubscriber = {
    get_detail: null,
    inventory_transaction_save: null,
    approve_button: null,
    reject_button: null,
  };

  error = null;
  data: InventoryTransactionModel = null;
  trAssetInventoryId: number;
  form: any;

  constructor(
    private toast: NbToastrService,
    private assetService: AssetService,
    private router: Router,
    private route: ActivatedRoute,
    private ref: ChangeDetectorRef,
  ) { }

  ngOnInit(): void {
    this.initForm();
    this.getParameters();
  }

  initForm(): void {
    this.form = new FormGroup({});
  }

  getParameters(): void {
    this.route.params.subscribe((param: Params): void => {
      this.trAssetInventoryId = param.tr_asset_inventory_id;
      this.getDetail();
    });
  }

  getDetail(): void {
    this.inventoryTransactionLoading.get_detail = true;

    if (this.inventoryTransactionSubscriber.get_detail) {
      this.inventoryTransactionSubscriber.get_detail.unsubscribe();
    }

    this.inventoryTransactionSubscriber.get_detail = this.assetService.inventoryTransactionGet(this.trAssetInventoryId).subscribe(
      (responses: ApiModel<InventoryTransactionModel>): void => {
        if (responses.status) {
          this.data = responses.data;
        } else {
          this.error = responses.message;
          this.toast.danger(responses.message, code.error.error);
        }
        this.inventoryTransactionLoading.get_detail = false;
        this.ref.detectChanges();
      },
    );
  }

  onReject(): void {
    this.inventoryTransactionLoading.reject_button = true;

    if (this.inventoryTransactionSubscriber.reject_button) {
      this.inventoryTransactionSubscriber.reject_button.unsubscribe();
    }

    this.inventoryTransactionSubscriber.reject_button = this.assetService.inventoryTransactionReject(this.trAssetInventoryId, this.form.value).subscribe(
      (responses: ApiModel<InventoryTransactionModel>): void => {
        if (responses.status) {
          this.toast.success('Transaction Successfully Rejected!', code.success.success);
          this.router.navigate(['../../'], {relativeTo: this.route});
        } else {
          this.error = responses.message;
          this.toast.danger(responses.message, code.error.error);
        }
        this.inventoryTransactionLoading.reject_button = false;
        this.ref.detectChanges();
      }, (error) => {
        this.error = code.error.internal_server_error;
        this.inventoryTransactionLoading.reject_button = false;
        this.toast.danger(this.error, code.error.error);
        this.ref.detectChanges();
      });
  }

  onApprove(): void {
    this.inventoryTransactionLoading.approve_button = true;

    if (this.inventoryTransactionSubscriber.approve_button) {
      this.inventoryTransactionSubscriber.approve_button.unsubscribe();
    }

    this.inventoryTransactionSubscriber.approve_button = this.assetService.inventoryTransactionApprove(this.trAssetInventoryId, this.form.value).subscribe(
      (responses: ApiModel<InventoryTransactionModel>): void => {
        if (responses.status) {
          this.toast.success('Transaction Successfully Approved!', code.success.success);
          this.router.navigate(['../../'], {relativeTo: this.route});
        } else {
          this.error = responses.message;
          this.toast.danger(responses.message, code.error.error);
        }
        this.inventoryTransactionLoading.approve_button = false;
        this.ref.detectChanges();
      }, (error) => {
        this.error = code.error.internal_server_error;
        this.inventoryTransactionLoading.approve_button = false;
        this.toast.danger(this.error, code.error.error);
        this.ref.detectChanges();
      });
  }

  onCancel(): void {
    this.router.navigate(['../../'], {relativeTo: this.route});
  }
}
