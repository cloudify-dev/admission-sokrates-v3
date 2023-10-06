import {Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {code} from '../../../../../@core/data/code';
import {ActivatedRoute, Router} from '@angular/router';
import {NbDialogService, NbToastrService} from '@nebular/theme';
import {AcademicService} from '../../../../../@core/api/academic.service';
import {AssetService} from '../../../../../@core/api/asset.service';
import {AuthService} from '../../../../../@core/api/auth.service';
import {SchoolLocationModel} from '../../../../../@core/data/school-location';

@Component({
  selector: 'skr-request-list-add-building',
  templateUrl: './request-list-add-building.component.html',
  styleUrls: ['./request-list-add-building.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RequestListAddBuildingComponent implements OnInit {
  error = null;
  buildingForm: FormGroup;
  schoolLocations: SchoolLocationModel[] = [];

  loading = {
    building : false,
    room: false,
    equipment: false,
    transportation: false,
  };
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
  }

  getSchoolLocations() {
    this.academicService.getSchoolLocations({})
      .subscribe( res => {
        if (res.status) {
          this.schoolLocations = res.data;
        }
      }, error => {
        throw Error(error);
      });
  }

  initFormBuilding() {
    this.buildingForm = new FormGroup({
      'school_location_id': new FormControl(null, Validators.required),
      'building_name': new FormControl(null, Validators.required),
      'building_area': new FormControl(null),
      'no_of_floors': new FormControl(null),
      'description': new FormControl(null),
      'status': new FormControl('ACTIVE', Validators.required),
    });
  }

  onChangeSchoolLocation(item) {
    this.buildingForm.controls['school_location_id'].markAsTouched();
    this.buildingForm.controls['school_location_id'].setValue(item ? +item.school_location_id : null);
  }

  onChangeStatus(item) {
    this.buildingForm.controls['status'].markAsTouched();
    this.buildingForm.controls['status'].setValue(item ? item.value : null);
  }

  onCancel() {
    this.router.navigate(['../'], { relativeTo: this.route });
  }

  onSubmitBuilding() {
    this.loading.building = true;
    this.assetService.buildingAdd(this.buildingForm.value)
      .subscribe(response => {
        if (response.status) {
          this.toastr.success('Building successfully added', 'Success');
          this.onCancel();
        } else {
          this.toastr.danger(response.message, 'Error');
        }
        this.loading.building = false;
      }, err => {
        this.error = code.error.internal_server_error;
        this.toastr.danger(code.error.internal_server_error, 'Error');
        this.loading.building = false;
      });
  }
}
