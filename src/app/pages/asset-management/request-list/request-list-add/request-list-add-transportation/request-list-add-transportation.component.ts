import {Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {NbDialogService, NbToastrService} from '@nebular/theme';
import {AcademicService} from '../../../../../@core/api/academic.service';
import {AssetService} from '../../../../../@core/api/asset.service';
import {AuthService} from '../../../../../@core/api/auth.service';
import {BuildingModel} from '../../../../../@core/data/building';
import {code} from '../../../../../@core/data/code';

@Component({
  selector: 'skr-request-list-add-transportation',
  templateUrl: './request-list-add-transportation.component.html',
  styleUrls: ['./request-list-add-transportation.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RequestListAddTransportationComponent implements OnInit {
  error = null;
  transportationForm: FormGroup;
  buildings: BuildingModel[] = [];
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
    building : false,
    room: false,
    equipment: false,
    transportation: false,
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
      'status': new FormControl('ACTIVE', Validators.required),
      'available_borrow': new FormControl(null, Validators.required),
    });
  }

  getBuildings() {
    this.assetService.allBuilding()
      .subscribe((response) => {
        if (response.status) {
          this.buildings = response.data;
          for (const building of this.buildings) {
            building.building_id = building.building_id;
          }
        }
      }, (error) => {
        throw Error(error);
      });
  }

  onChangeStatus(item) {
    this.transportationForm.controls['status'].markAsTouched();
    this.transportationForm.controls['status'].setValue(item ? item.value : null);
  }

  onChangeTransportationPurchaseDate(item) {
    this.transportationForm.controls['purchase_date'].markAsTouched();
    this.transportationForm.controls['purchase_date'].setValue(item ? new Date(item) : null);
  }

  onChangeBuilding(item) {
    this.ref.detectChanges();

    this.transportationForm.controls['building_id'].markAsTouched();
    this.transportationForm.controls['building_id'].setValue(item ? item.building_id : null);
  }

  onChangeExpiredDate(item) {
    this.transportationForm.controls['expired_date'].markAsTouched();
    this.transportationForm.controls['expired_date'].setValue(item ? new Date(item) : null);
  }

  onChangeStatusBorrow(item) {
    this.transportationForm.controls['available_borrow'].markAsTouched();
    this.transportationForm.controls['available_borrow'].setValue(item ? item.value : null);
  }

  onCancel() {
    this.router.navigate(['../'], { relativeTo: this.route });
  }

  onSubmitTransportation() {
    this.loading.transportation = true;
    this.assetService.transportationAdd(this.transportationForm.value)
      .subscribe((response) => {
        if (response.status) {
          this.toastr.success('Transportation successfully added', 'Success');
          this.onCancel();
        } else {
          this.toastr.danger(response.message, 'Error');
        }
        this.loading.transportation = false;
      }, err => {
        this.error = code.error.internal_server_error;
        this.toastr.danger(code.error.internal_server_error, 'Error');
        this.loading.transportation = false;
      });
  }

}
