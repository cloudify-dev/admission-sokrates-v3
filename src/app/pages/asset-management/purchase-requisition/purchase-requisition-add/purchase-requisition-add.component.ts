import {Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef} from '@angular/core';
import {FormArray, FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {code} from '../../../../@core/data/code';
import {AssetService} from '../../../../@core/api/asset.service';
import {ApiModel} from '../../../../@core/data/api';

@Component({
  selector: 'skr-purchase-requisition-add',
  templateUrl: './purchase-requisition-add.component.html',
  styleUrls: ['./purchase-requisition-add.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PurchaseRequisitionAddComponent implements OnInit {

  loading = {
    requisition_save: false,
  };

  subscription = {
    requisition_save: null,
  };

  assets = [
    {
      label: 'Building',
      value: 'Building',
    },
    {
      label: 'Room',
      value: 'Room',
    },
    {
      label: 'Equipment',
      value: 'Equipment',
    },
    {
      label: 'Transportation',
      value: 'Transportation',
    },
    {
      label: 'Inventory',
      value: 'Inventory',
    },
  ];

  form: FormGroup;
  error = null;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private ref: ChangeDetectorRef,
    private toast: NbToastrService,
    private assetService: AssetService,
  ) { }

  ngOnInit(): void {
    this.initForm();
  }

  initForm(): void {
    this.form = new FormGroup({
      school_location_ids: new FormControl([], Validators.required),
      asset_types: new FormArray([]),
    });
    this.pushAssetType();
  }

  getAssetTypes(): FormArray {
    return this.form.controls['asset_types'] as FormArray;
  }

  getAsset(index: number): FormArray {
    return this.getAssetTypes().at(index).get('assets') as FormArray;
  }

  newAssetType(item: any = null): FormGroup {
    return new FormGroup({
      asset_type: new FormControl(item ? item.asset_type : null),
      assets: new FormArray([]),
    }, Validators.required);
  }

  newAsset(item: any = null): FormGroup {
    return new FormGroup({
      item_name: new FormControl(item ? item.item_name : null),
      description: new FormControl(item ? item.description : null),
      purpose: new FormControl(item ? item.purpose : null),
    });
  }

  pushAssetType(item: any = null): void {
    this.getAssetTypes().push(this.newAssetType());
    this.pushAsset(null, this.getAssetTypes().length - 1);
  }

  pushAsset(item: any = null, index: number): void {
    this.getAsset(index).push(this.newAsset(item));
  }

  removeAssetType(index: number): void {
    this.getAssetTypes().removeAt(index);
  }

  removeAsset(assetTypeIndex: number, assetIndex: number): void {
    this.getAsset(assetTypeIndex).removeAt(assetIndex);
  }

  onChangeSchoolLocation(item: any): void {
    this.form.controls['school_location_ids'].setValue(item ? item.map(i => i.school_location_id) : []);
  }

  onChangeAssetType(item: any, index: number): void {
    this.getAssetTypes().at(index).get('asset_type').setValue(item.value);
  }

  onSave(): void {
    this.loading.requisition_save = true;

    if (this.subscription.requisition_save) {
      this.subscription.requisition_save.unsubscribe();
    }

    this.ref.detectChanges();
    this.subscription.requisition_save = this.assetService.purchaseRequisitionAdd(this.form.value).subscribe(
      (responses: ApiModel<any>): void => {
        if (responses.status) {
          this.toast.success('New Purchase Successfully Added', code.success.success);
          this.router.navigate(['../'], { relativeTo: this.route });
        } else {
          this.toast.danger(responses.message, code.error.error);
        }
        this.loading.requisition_save = false;
      },
      (error) => {
        this.toast.danger(code.error.internal_server_error, code.error.error);
        this.loading.requisition_save = false;
      },
    );
  }

  onCancel() {
    this.router.navigate(['../'], { relativeTo: this.route });
  }
}
