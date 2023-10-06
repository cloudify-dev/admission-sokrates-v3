import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NbDialogService, NbToastrService } from '@nebular/theme';
import { AcademicService } from '../../../../../@core/api/academic.service';
import { AssetService } from '../../../../../@core/api/asset.service';
import { AuthService } from '../../../../../@core/api/auth.service';
import { BuildingModel } from '../../../../../@core/data/building';
import {code} from '../../../../../@core/data/code';

@Component({
  selector: 'skr-asset-edit-building',
  templateUrl: './asset-edit-building.component.html',
  styleUrls: ['./asset-edit-building.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AssetEditBuildingComponent implements OnInit {

  error = null;

  loading = {
    get_detail: false,
    save: false,
  };

  buildingId: null;
  buildingForm: FormGroup;
  schoolLocations = [];
  data: BuildingModel;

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
    this.initFormBuilding();
    this.getSchoolLocations();
    this.getParams();
  }

  initFormBuilding() {
    this.buildingForm = new FormGroup({
      school_location_id: new FormControl(null, Validators.required),
      building_name: new FormControl(null, Validators.required),
      building_area: new FormControl(null),
      no_of_floors: new FormControl(null),
      description: new FormControl(null),
      status: new FormControl(null, Validators.required),
    });
  }

  getSchoolLocations() {
    this.academicService.getSchoolLocations({})
      .subscribe(res => {
        if (res.status) {
          this.schoolLocations = res.data;
        }
      }, error => {
        throw Error(error);
      });
  }

  getParams(): void {
    this.route.params.subscribe(params => {
      this.buildingId = params.building_id;
      this.getDetail();
    });
  }

  getDetail() {
    this.loading.get_detail = true;
    this.assetService
      .getBuildingDetail(this.buildingId)
      .subscribe( res => {
      if (res.status) {
        this.data = res.data;
        this.buildingForm.patchValue({
          school_location_id: +this.data.school_location_id,
          building_name: this.data.building_name,
          building_area: this.data.building_area,
          no_of_floors: this.data.no_of_floors,
          description: this.data.description,
          status: this.data.status,
        });
      } else {
        this.toastr.danger(res.message, 'Error');
      }
      this.loading.get_detail = false;
    },
    (error) => {
      this.loading.get_detail = false;
      this.error = code.error.internal_server_error;
      this.toastr.danger(this.error, 'Error');
    });
  }

  onChangeStatus(item) {
    this.buildingForm.controls['status'].markAsTouched();
    this.buildingForm.controls['status'].setValue(item ? item.value : null);
  }

  onChangeSchoolLocation(item) {
    this.buildingForm.controls['school_location_id'].markAsTouched();
    this.buildingForm.controls['school_location_id'].setValue(item ? +item.school_location_id : null);
  }

  onCancel() {
    this.router.navigate(['../../'], { relativeTo: this.route });
  }

  onSubmitBuilding() {
    this.loading.save = true;
    this.assetService.buildingUpdate(this.buildingId, this.buildingForm.value)
    .subscribe((response) => {
      if (response.status) {
        this.toastr.success('Building sucessfully edited', 'Success');
        this.loading.save = false;
        this.onCancel();
      } else {
        this.toastr.danger(response.message, 'Error');
      }
    }, err => {
      this.loading.save = false;
      this.error = code.error.internal_server_error;
      this.toastr.danger(code.error.internal_server_error, 'Error');
    });
  }
}
