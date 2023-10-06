import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NbDialogService, NbToastrService } from '@nebular/theme';
import { AcademicService } from '../../../../@core/api/academic.service';
import { AssetService } from '../../../../@core/api/asset.service';
import { AuthService } from '../../../../@core/api/auth.service';
import { BuildingModel } from '../../../../@core/data/building';
import { InventoryModel } from '../../../../@core/data/inventory';
import { SchoolLevelModel } from '../../../../@core/data/school-level';
import {code} from '../../../../@core/data/code';

@Component({
  selector: 'skr-inventory-edit',
  templateUrl: './inventory-edit.component.html',
  styleUrls: ['./inventory-edit.component.scss'],
})
export class InventoryEditComponent implements OnInit {

  error = null;
  inventoryForm: FormGroup;
  buildings: BuildingModel[] = [];
  schoolLevels: SchoolLevelModel[] = [];
  id: any;
  data: InventoryModel;

  status = [
    {
      label: 'ACTIVE',
      value: true,
    },
    {
      label: 'INACTIVE',
      value: false,
    },
  ];
  schoolLevelName;
  buildingName;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private dialogService: NbDialogService,
    private ref: ChangeDetectorRef,
    private academicService: AcademicService,
    private assetService: AssetService,
    private authService: AuthService,
    private toast: NbToastrService,
  ) { }

  ngOnInit(
  ): void {
    this.getParameters();
    this.getDetails();
    this.initForm();
  }

  getParameters(): void {
    this.route.params.subscribe((param) => {
      this.id = param.id;
    });
  }

  initForm() {
    this.inventoryForm = new FormGroup({
      'building_id': new FormControl(null, Validators.required),
      'school_level_id': new FormControl(null),
      'school_level_name': new FormControl(null),
      'building_name': new FormControl(null),
      'inventory_name': new FormControl(null, Validators.required),
      'inventory_code': new FormControl(null, Validators.required),
      'uom': new FormControl(null),
      'description': new FormControl(null),
      'onhand': new FormControl(null),
      'active': new FormControl(null),
      'status': new FormControl(null),
    });
  }

  getBuildings(): void {

    this.assetService.allBuilding()
    .subscribe((response) => {

      if (response.status) {
         this.buildings = response.data;
         // console.log(this.buildings);
      } else {
        this.error = response.message;
        this.toast.danger(response.message, code.error.error);
      }
    }, err => {
        this.toast.danger('Internal Server Error', 'Error');
      });
  }

  getSchoolLevels() {
    const schoolIds = [];
    this.academicService.getAllSchoolLevels({})
    .subscribe(res => {
      if (res.status) {
        this.schoolLevels = res.data;
        // console.log(this.schoolLevels);
      }
      return null;
    }, error => {
      return (error);
    });
  }

  getDetails() {
    this.assetService.inventoryGet(this.id)
    .subscribe( (res) => {
      if (res.status) {
        this.data = res.data;
        this.getBuildings();
        this.getSchoolLevels();
        if (this.data.active) {
          this.inventoryForm.controls['status'].setValue('ACTIVE');
        } else {
          this.inventoryForm.controls['status'].setValue('INACTIVE');
        }
        this.schoolLevelName = this.data.school_level_name;
        this.buildingName = this.data.building_name;
        this.inventoryForm.patchValue({
          building_id: this.data.building_id,
          building_name: this.data.building_name,
          school_level_id: this.data.school_level_id,
          school_level_name: this.data.school_level_name,
          inventory_name: this.data.inventory_name,
          inventory_code: this.data.inventory_code,
          uom: this.data.uom,
          description: this.data.description,
          onhand: this.data.onhand,
          active: this.data.active,
        });
      }
    },
    error => {
      this.toast.danger('could not load inventory', error);
    });
  }


  onChangeStatus(item) {
    this.inventoryForm.controls['active'].setValue(item.value);
    if (item === 'true') {
      this.inventoryForm.controls['status'].setValue(item.label);
    } else {
      this.inventoryForm.controls['status'].setValue(item.label);
    }
  }

  onCancel() {
    this.router.navigate(['../../'], { relativeTo: this.route });
  }

  onSubmit() {
    this.assetService.inventoryUpdate(this.id, this.inventoryForm.value)
    .subscribe((response) => {
      if (response.status) {
        this.toast.success('Inventory Updated', 'saved');
        this.onCancel();
      } else {
        this.toast.warning(response.message);
      }
    }, err => {
      this.toast.danger('Internal Server Error', 'Error');
    });
  }

  onChangeBuilding(item) {
    this.inventoryForm.controls['building_id'].markAsTouched();
    this.inventoryForm.controls['building_id'].setValue(item ? item.building_id : null);
    this.schoolLevelName = item.school_level_name;

    this.inventoryForm.controls['school_level_id'].markAsTouched();
    this.inventoryForm.controls['school_level_id'].setValue(item ? item.school_level_id : null);
  }

  onChangeSchoolLevel(item) {

  }
}
