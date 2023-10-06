import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NbDialogService, NbToastrService } from '@nebular/theme';
import { AcademicService } from '../../../../@core/api/academic.service';
import { AssetService } from '../../../../@core/api/asset.service';
import { AuthService } from '../../../../@core/api/auth.service';
import { InventoryModel } from '../../../../@core/data/inventory';
import {code} from '../../../../@core/data/code';

@Component({
  selector: 'skr-inventory-transaction-add',
  templateUrl: './inventory-transaction-add.component.html',
  styleUrls: ['./inventory-transaction-add.component.scss'],
})
export class InventoryTransactionAddComponent implements OnInit {

  error = null;

  inventoryForm: FormGroup;
  inventoryList: InventoryModel[];
  inventoryId = null;

  transactionType = [
    'Add',
    'Take',
    'Audit',
  ];

  loading = {
    get_inventory_list: false,
    save: false,
  };

  subscriber = {
    get_inventory_list: null,
    save: null,
  };

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private dialogService: NbDialogService,
    private ref: ChangeDetectorRef,
    private academicService: AcademicService,
    private assetService: AssetService,
    private authService: AuthService,
    private toastr: NbToastrService,
  ) { }

  ngOnInit(): void {
    this.initForm();
    this.getInventories();
  }

  initForm() {
    this.inventoryForm = new FormGroup({
      'inventory_id': new FormControl(null, Validators.required),
      'transaction_type': new FormControl(null, Validators.required),
      'qty_input': new FormControl(null, Validators.required),
      'price': new FormControl(null, Validators.required),
      'description': new FormControl(null),
      'uom': new FormControl(null),
      'onhand': new FormControl(null),
    });
  }

  getInventories() {
    this.loading.get_inventory_list = true;

    if (this.subscriber.get_inventory_list) {
      this.subscriber.get_inventory_list.unsubscribe();
    }

    this.subscriber.get_inventory_list = this.assetService.inventoryList({})
    .subscribe( response => {
      if (response.status) {
        this.inventoryList = response.data;
      } else {
        this.error = response.message;
        this.toastr.danger(response.message, code.error.error);
      }

      this.loading.get_inventory_list = false;
      this.ref.detectChanges();
    }, error => {
      this.error = code.error.internal_server_error;
      this.toastr.danger(this.error, code.error.error);
      this.loading.get_inventory_list = false;
      this.ref.detectChanges();
    });
  }

  onChangeInventory($event) {
    if ($event) {
      this.inventoryId = $event;
      this.inventoryForm.controls['inventory_id'].setValue($event);

      this.inventoryForm.controls['inventory_id'].markAsTouched();

      const inventory = this.inventoryList.find( x => x.inventory_id === $event);
      this.inventoryForm.controls['uom'].setValue(inventory.uom ?? null);
      this.inventoryForm.controls['onhand'].setValue(inventory.onhand ?? null);
    } else {
      this.inventoryForm.controls['inventory_id'].setValue(null);
      this.inventoryForm.controls['uom'].setValue(null);
      this.inventoryForm.controls['onhand'].setValue(null);
    }
  }

  onChangeTransactionType($event) {
    this.inventoryForm.controls['transaction_type'].setValue($event);
    this.inventoryForm.controls['transaction_type'].markAsTouched();
  }

  onCancel(): void {
    this.router.navigate(['../'], { relativeTo: this.route });
  }

  onSubmit(): void {
    this.loading.save = true;

    if (this.subscriber.save) {
      this.subscriber.save.unsubscribe();
    }

    this.subscriber.save = this.assetService.inventoryTransactionAdd(this.inventoryForm.value)
    .subscribe((response) => {
      if (response.status) {
        this.toastr.success('Transaction added', code.success.success);
        this.onCancel();
      } else {
        this.toastr.danger(response.message, code.error.error);
      }

      this.loading.save = false;
      this.ref.detectChanges();
    }, err => {
      this.toastr.danger(code.error.internal_server_error, code.error.error);
      this.loading.save = false;
      this.ref.detectChanges();
    });

    this.loading.save = false;
    this.ref.detectChanges();
  }


}
