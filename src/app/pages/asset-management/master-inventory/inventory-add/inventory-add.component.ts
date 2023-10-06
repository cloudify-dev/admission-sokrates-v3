import {ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {NbDialogService, NbToastrService} from '@nebular/theme';
import {AcademicService} from '../../../../@core/api/academic.service';
import {AssetService} from '../../../../@core/api/asset.service';
import {AuthService} from '../../../../@core/api/auth.service';
import {BuildingModel} from '../../../../@core/data/building';
import {SchoolLevelModel} from '../../../../@core/data/school-level';
import {code} from '../../../../@core/data/code';

@Component({
  selector: 'skr-inventory-add',
  templateUrl: './inventory-add.component.html',
  styleUrls: ['./inventory-add.component.scss'],
})
export class InventoryAddComponent implements OnInit {

  error = null;
  inventoryForm: FormGroup;
  buildings: BuildingModel[] = [];
  building: BuildingModel;
  schoolLevels: SchoolLevelModel[] = [];

  status = [
    {
      status_value: true,
      status_label: 'ACTIVE',
    },
    {
      status_value: false,
      status_label: 'INACTIVE',
    },
  ];

  schoolLevelName: string;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private dialogService: NbDialogService,
    private ref: ChangeDetectorRef,
    private academicService: AcademicService,
    private assetService: AssetService,
    private authService: AuthService,
    private toastr: NbToastrService,
  ) {
  }

  ngOnInit(): void {
    this.initForm();
    this.getBuildings();
    // this.getSchoolLevels();
    this.inventoryForm.controls['active'].setValue(true);
  }

  initForm() {
    this.inventoryForm = new FormGroup({
      'building_id': new FormControl(null, Validators.required),
      'school_level_id': new FormControl(null),
      'school_level_name': new FormControl(null),
      'inventory_name': new FormControl(null, Validators.required),
      'inventory_code': new FormControl(null, Validators.required),
      'uom': new FormControl(null),
      'description': new FormControl(null),
      'onhand': new FormControl(null),
      'active': new FormControl(null, Validators.required),
    });
  }

  getBuildings() {
    this.assetService.allBuilding()
      .subscribe((response) => {

        if (response.status) {
          this.buildings = response.data;
        }
      }, err => {
        this.toastr.danger('Internal Server Error', 'Error');
      });
  }

  // getSchoolLevels() {
  //   this.academicService.getAllSchoolLevels({})
  //     .subscribe(res => {
  //       if (res.status) {
  //         this.schoolLevels = res.data;
  //       }
  //       return null;
  //     }, error => {
  //       return (error);
  //     });
  // }

  onChangeStatus(item) {
    this.inventoryForm.controls['active'].setValue(item.status_value);
  }

  // onChangeSchoolLevel($event) {
  //   this.inventoryForm.controls['school_level_id'].setValue($event);
  // }

  onChangeBuilding(item) {
    if (item) {
      this.inventoryForm.controls['building_id'].setValue(item.building_id);

      this.inventoryForm.controls['school_level_id'].markAsTouched();
      this.inventoryForm.controls['school_level_id'].setValue(item ? item.school_level_id : null);
      this.inventoryForm.controls['school_level_name'].setValue(item ? item.school_level_name : null);
    }
  }

  onCancel() {
    this.router.navigate(['../'], {relativeTo: this.route});
  }

  onSubmit() {
    this.assetService.inventoryAdd(this.inventoryForm.value)
      .subscribe((response) => {
        if (response.status) {
          this.toastr.success('Inventory added', code.success.success);
          this.onCancel();
        } else {
          this.toastr.danger(response.message, code.error.error);
        }
      }, err => {
        this.toastr.danger('Internal Server Error', 'Error');
      });
  }
}
