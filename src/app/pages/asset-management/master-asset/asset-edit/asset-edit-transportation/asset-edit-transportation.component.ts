import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NbDialogService, NbToastrService } from '@nebular/theme';
import { AcademicService } from '../../../../../@core/api/academic.service';
import { AssetService } from '../../../../../@core/api/asset.service';
import { AuthService } from '../../../../../@core/api/auth.service';
import { BuildingModel } from '../../../../../@core/data/building';
import { TransportationModel } from '../../../../../@core/data/transportation';
import {code} from '../../../../../@core/data/code';

@Component({
  selector: 'skr-asset-edit-transportation',
  templateUrl: './asset-edit-transportation.component.html',
  styleUrls: ['./asset-edit-transportation.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AssetEditTransportationComponent implements OnInit {

  error = null;

  transportationForm: FormGroup;
  transportationId: null;
  buildings: BuildingModel[];
  data: TransportationModel;

  status = [
    {
      label: 'ACTIVE',
      value: 'ACTIVE',
    },
    {
      label: 'INACTIVE',
      value: 'INACTIVE',
    },
  ];

  available_borrow = [
    {
      label: 'Yes',
      value: 'Yes',
    },
    {
      label: 'No',
      value: 'No',
    },
  ];

  loading = {
    get_detail: false,
    save: false,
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
    this.initFormTransportation();
    this.getBuildings();
  }

  initFormTransportation() {
    this.transportationForm = new FormGroup({
      'building_id': new FormControl(null, Validators.required),
      'police_number': new FormControl(null),
      'purchase_date': new FormControl(null),
      'expired_date': new FormControl(null),
      'price': new FormControl(null),
      'description': new FormControl(null),
      'transportation_name': new FormControl(null, Validators.required),
      'status': new FormControl(null, Validators.required),
      'available_borrow': new FormControl(null, Validators.required),
    });
  }

  getBuildings() {
    this.assetService.allBuilding()
    .subscribe((response) => {
      if (response.status) {
         this.buildings = response.data;

        for (const building of this.buildings) {
          building.building_id = +building.building_id;
        }
        this.getParams();
      }
    }, (error) => {
        this.toastr.danger(code.error.internal_server_error, 'Error');
      });
  }

  getParams() {
    this.route.params.subscribe(params => {
      this.transportationId = params.transportation_id;
      this.getDetail();
    });
  }

  getDetail() {
    this.loading.get_detail = true;
    this.assetService.getTransportationDetail(this.transportationId)
    .subscribe( res => {
      if (res.status) {
        this.data = res.data;
        this.transportationForm.patchValue({
          building_id: +this.data.building_id,
          police_number: this.data.police_number,
          purchase_date: this.data.purchase_date,
          expired_date: this.data.expired_date,
          price: this.data.price,
          description: this.data.description,
          transportation_name: this.data.transportation_name,
          status: this.data.status,
          available_borrow: this.data.available_borrow,
        });
      }
        this.loading.get_detail = false;
    },
    (error) => {
      this.loading.get_detail = false;
      throw Error(error);
    });
  }

  onChangeBuilding(item) {
    this.transportationForm.controls['building_id'].markAsTouched();
    this.transportationForm.controls['building_id'].setValue(item ? +item.building_id : null);
  }

  onChangeStatus(item) {
    this.transportationForm.controls['status'].markAsTouched();
    this.transportationForm.controls['status'].setValue(item ? item.value : null);
  }

  onChangeStatusBorrow(item) {
    this.transportationForm.controls['available_borrow'].markAsTouched();
    this.transportationForm.controls['available_borrow'].setValue(item ? item.value : null);
  }

  onChangePurchaseDate(item) {
    this.transportationForm.controls['purchase_date'].markAsTouched();
    this.transportationForm.controls['purchase_date'].setValue(item ? new Date(item) : null);
  }

  onChangeExpiredDate(item) {
    this.transportationForm.controls['expired_date'].markAsTouched();
    this.transportationForm.controls['expired_date'].setValue(item ? new Date(item) : null);
  }

  onCancel() {
    this.router.navigate(['../../'], { relativeTo: this.route });
  }

  onSubmitTransportation() {
    this.loading.save = true;
    this.assetService.transportationUpdate(this.transportationId, this.transportationForm.value)
    .subscribe((response) => {
      if (response.status) {
        this.toastr.success('Transport Successfully Updated', 'Success');
        this.onCancel();
      } else {
        this.toastr.warning(response.message, 'Error');
      }
      this.loading.save = false;
    }, err => {
      this.loading.save = false;
      this.toastr.danger(code.error.internal_server_error, 'Error');
    });
  }

}
