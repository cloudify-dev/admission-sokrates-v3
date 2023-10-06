import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {FormArray, FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Params, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {AssetService} from '../../../../@core/api/asset.service';
import {code} from '../../../../@core/data/code';
import {ApiModel} from '../../../../@core/data/api';

@Component({
  selector: 'skr-purchase-requisition-edit',
  templateUrl: './purchase-requisition-edit.component.html',
  styleUrls: ['./purchase-requisition-edit.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PurchaseRequisitionEditComponent implements OnInit {

  requisitionLoading = {
    get_detail: false,
    on_save: false,
  };

  requisitionSubscriber = {
    get_detail: null,
    on_save: null,
  };

  form: FormGroup;
  error = null;
  data = {
    school_location_id: undefined,
    school_location_name: undefined,
    asset_type: undefined,
    purpose: undefined,
    description: undefined,
    item_name: undefined,
  };

  requisitionId;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private ref: ChangeDetectorRef,
    private toast: NbToastrService,
    private assetService: AssetService,
  ) { }

  ngOnInit(): void {
    this.initForm();
    this.getParameters();
  }

  initForm(): void {
    this.form = new FormGroup({
      school_location_id: new FormControl(null),
      school_location_name: new FormControl(null),
      asset_type: new FormControl(null),
      item_name: new FormControl(null, Validators.required),
      description: new FormControl(null, Validators.required),
      purpose: new FormControl(null, Validators.required),
      requisition_id: new FormControl(null),
    });
  }

  getParameters(): void {
    this.route.params.subscribe((param: Params): void => {
      this.requisitionId = param.id;
      this.getRequisitionDetail(this.requisitionId);
    });
  }

  getRequisitionDetail(id): void {
    this.requisitionLoading.get_detail = true;

    if (this.requisitionSubscriber.get_detail) {
      this.requisitionSubscriber.get_detail.unsubscribe();
    }

    this.requisitionSubscriber.get_detail = this.assetService.purchaseRequisitionDetail(id).subscribe((responses: ApiModel<any>): void => {
        if (responses.status) {
          this.data = responses.data;
          this.form.patchValue({
            school_location_id: this.data.school_location_id,
            school_location_name: this.data.school_location_name,
            asset_type: this.data.asset_type,
            item_name: this.data.item_name,
            purpose: this.data.purpose,
            description: this.data.description,
            requisition_id: id,
          });
          } else {
          this.error = responses.message;
          this.toast.danger(this.error, code.error.error);
        }
        this.requisitionLoading.get_detail = false;
        this.ref.detectChanges();
      },
      () => {
        this.requisitionLoading.get_detail = false;
        this.error = code.error.internal_server_error;
        this.toast.danger(this.error, code.error.error);
        this.ref.detectChanges();
      },
    );
  }

  onSave(): void {
    this.requisitionLoading.on_save = true;

    if (this.requisitionSubscriber.on_save) {
      this.requisitionSubscriber.on_save.unsubscribe();
    }

    this.requisitionSubscriber.on_save = this.assetService.purchaseRequisitionUpdate(+this.requisitionId, this.form.value).subscribe((responses: ApiModel<any>): void => {
        if (responses.status) {
          this.router.navigate(['../../'], {relativeTo: this.route});
        } else {
          this.error = responses.message;
          this.toast.danger(this.error, code.error.error);
        }
        this.requisitionLoading.on_save = false;
        this.ref.detectChanges();
      },
      () => {
        this.requisitionLoading.on_save = false;
        this.error = code.error.internal_server_error;
        this.toast.danger(this.error, code.error.error);
        this.ref.detectChanges();
      },
    );
  }
}
