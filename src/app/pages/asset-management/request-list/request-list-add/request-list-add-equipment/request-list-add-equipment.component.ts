import {Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {BuildingModel} from '../../../../../@core/data/building';
import {SchoolLocationModel} from '../../../../../@core/data/school-location';
import {ActivatedRoute, Router} from '@angular/router';
import {NbDialogService, NbToastrService} from '@nebular/theme';
import {AcademicService} from '../../../../../@core/api/academic.service';
import {AssetService} from '../../../../../@core/api/asset.service';
import {AuthService} from '../../../../../@core/api/auth.service';
import {code} from '../../../../../@core/data/code';
import {RoomModel} from '../../../../../@core/data/room';

@Component({
  selector: 'skr-request-list-add-equipment',
  templateUrl: './request-list-add-equipment.component.html',
  styleUrls: ['./request-list-add-equipment.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RequestListAddEquipmentComponent implements OnInit {
  error = null;
  equipmentForm: FormGroup;
  buildings: BuildingModel[] = [];
  schoolLocations: SchoolLocationModel[] = [];
  buildingId: any;
  rooms: RoomModel[] = [];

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

  equipment_type = [
    {
      label: 'Furniture',
      value: 'Furniture',
    },
    {
      label: 'Electronic',
      value: 'Electronic',
    },
    {
      label: 'Other',
      value: 'Other',
    },
  ];

  room_type = [
    {
      label: 'Classroom',
      value: 'Classroom',
    },
    {
      label: 'Teacher Room',
      value: 'Teacher Room',
    },
    {
      label: 'Auditorium',
      value: 'Auditorium',
    },
    {
      label: 'Storage',
      value: 'Storage',
    },
    {
      label: 'Laboratory',
      value: 'Laboratory',
    },
    {
      label: 'Field',
      value: 'Field',
    },
    {
      label: 'Library',
      value: 'Library',
    },
    {
      label: 'School Medical Room',
      value: 'School Medical Room',
    },
    {
      label: 'Other',
      value: 'Other',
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
  check = {
    building_name: true,
    room_type: true,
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

  initFormEquipment() {
    this.equipmentForm = new FormGroup({
      'building_id': new FormControl(null, Validators.required),
      'room_type': new FormControl(null, Validators.required),
      'room_id': new FormControl(null, Validators.required),
      'equipment_type': new FormControl(null, Validators.required),
      'equipment_name': new FormControl(null, Validators.required),
      'equipment_code': new FormControl(null),
      'quantity': new FormControl(null, Validators.required),
      'status': new FormControl('ACTIVE', Validators.required),
      'available_borrow': new FormControl(null, Validators.required),
      'price': new FormControl(null),
      'description': new FormControl(null),
      'purchase_date': new FormControl(null),
    });
  }

  ngOnInit(): void {
    this.initFormEquipment();

    this.getBuildings();
  }

  onChangeRoomType(item) {
    this.equipmentForm.controls['room_type'].markAsTouched();
    this.equipmentForm.controls['room_type'].setValue(item ? item.value : null);
    if (this.equipmentForm.get('room_type').value) {
      this.check.room_type = false;
    } else {
      this.check.room_type = true;
    }

    this.ref.detectChanges();

    // this.getRoomName(item.value);
  }

  onChangeRoom(item) {
    this.equipmentForm.controls['room_id'].markAsTouched();
    this.equipmentForm.controls['room_id'].setValue(item ? +item.room_id : null);
  }

  onChangeBuilding(item) {
    this.buildingId = item.building_id;

    this.equipmentForm.controls['building_id'].markAsTouched();
    this.equipmentForm.controls['building_id'].setValue(item ? +item.building_id : null);
    this.check.building_name = !this.equipmentForm.get('building_id').value;

    this.ref.detectChanges();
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

  onChangeStatus(item): void {
    this.equipmentForm.controls['status'].markAsTouched();
    this.equipmentForm.controls['status'].setValue(item ? item.value : null);
  }

  onChangeEquipmentType(item): void {
    this.equipmentForm.controls['equipment_type'].markAsTouched();
    this.equipmentForm.controls['equipment_type'].setValue(item ? item.value : null);
  }

  onChangeEquipmentPurchaseDate(item): void {
    this.equipmentForm.controls['purchase_date'].markAsTouched();
    this.equipmentForm.controls['purchase_date'].setValue(item ? new Date(item) : null);
  }

  onChangeStatusBorrow(item): void {
    this.equipmentForm.controls['available_borrow'].markAsTouched();
    this.equipmentForm.controls['available_borrow'].setValue(item ? item.value : null);
  }

  onCancel(): void {
    this.router.navigate(['../'], { relativeTo: this.route });
  }

  onSubmitEquipment(): void {
    this.loading.equipment = true;
    this.assetService.equipmentAdd(this.equipmentForm.value)
      .subscribe((response) => {
        if (response.status) {
          this.toastr.success('Equipment successfully added', 'Success');
          this.onCancel();
        } else {
          this.toastr.danger(response.message, 'Error');
        }
        this.loading.equipment = false;
      }, err => {
        this.error = code.error.internal_server_error;
        this.toastr.danger(code.error.internal_server_error, 'Error');
        this.loading.equipment = false;
      });
  }

}
