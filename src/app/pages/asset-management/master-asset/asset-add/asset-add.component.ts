import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NbDialogService, NbToastrService } from '@nebular/theme';
import { AcademicService } from '../../../../@core/api/academic.service';
import { AssetService } from '../../../../@core/api/asset.service';
import { AuthService } from '../../../../@core/api/auth.service';
import { BuildingModel } from '../../../../@core/data/building';
import { RoomModel } from '../../../../@core/data/room';
import { SchoolLocationModel } from '../../../../@core/data/school-location';
import {code} from '../../../../@core/data/code';

@Component({
  selector: 'skr-asset-add',
  templateUrl: './asset-add.component.html',
  styleUrls: ['./asset-add.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AssetAddComponent implements OnInit {

  error = null;

  buildingForm: FormGroup;
  roomForm: FormGroup;
  equipmentForm: FormGroup;
  transportationForm: FormGroup;

  rooms: RoomModel[] = [];
  buildings: BuildingModel[] = [];
  schoolLocations: SchoolLocationModel[] = [];
  buildingId: any;
  roomType: any;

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

  loading = {
    building : false,
    room: false,
    equipment: false,
    transportation: false,
  };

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

  ngOnInit(): void {
    this.initFormBuilding();
    this.initFormEquipment();
    this.initFormRoom();
    this.initFormTransportation();

    this.getBuildings();
    this.getSchoolLocations();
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

  initFormRoom() {
    this.roomForm = new FormGroup({
      'building_id': new FormControl(null, Validators.required),
      'room_type': new FormControl(null, Validators.required),
      'room_name': new FormControl(null, Validators.required),
      'floor': new FormControl(null),
      'capacity': new FormControl(null),
      'room_description': new FormControl(null),
      'area': new FormControl(null),
      'status': new FormControl('ACTIVE', Validators.required),
    });
  }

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

  getRoomName(roomType: string) {
    const data = {
      roomTypeData: roomType,
    };

    this.assetService.getRoomName(this.buildingId, data)
    .subscribe((response) => {

      if (response.status) {
         this.rooms = response.data;
      }
    }, err => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
      });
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


  onChangeSchoolLocation(item) {
    this.buildingForm.controls['school_location_id'].markAsTouched();
    this.buildingForm.controls['school_location_id'].setValue(item ? +item.school_location_id : null);
  }

  onChangeBuilding(item) {
    this.buildingId = item.building_id;

    this.roomForm.controls['building_id'].markAsTouched();
    this.roomForm.controls['building_id'].setValue(item ? item.building_id : null);

    this.equipmentForm.controls['building_id'].markAsTouched();
    this.equipmentForm.controls['building_id'].setValue(item ? item.building_id : null);
    if (this.equipmentForm.get('building_id').value) {
      this.check.building_name = false;
    } else {
      this.check.building_name = true;
    }

    this.ref.detectChanges();

    this.transportationForm.controls['building_id'].markAsTouched();
    this.transportationForm.controls['building_id'].setValue(item ? item.building_id : null);
  }

  onChangeRoomType(item) {
    this.roomType = item.value;

    this.roomForm.controls['room_type'].markAsTouched();
    this.roomForm.controls['room_type'].setValue(item ? item.value : null);

    this.equipmentForm.controls['room_type'].markAsTouched();
    this.equipmentForm.controls['room_type'].setValue(item ? item.value : null);
    if (this.equipmentForm.get('room_type').value) {
      this.check.room_type = false;
    } else {
      this.check.room_type = true;
    }

    this.ref.detectChanges();

    this.getRoomName(item.value);
  }

  onChangeEquipmentType(item) {
    this.equipmentForm.controls['equipment_type'].markAsTouched();
    this.equipmentForm.controls['equipment_type'].setValue(item ? item.value : null);
  }

  onChangeEquipmentPurchaseDate(item) {
    this.equipmentForm.controls['purchase_date'].markAsTouched();
    this.equipmentForm.controls['purchase_date'].setValue(item ? new Date(item) : null);
  }

  onChangeTransportationPurchaseDate(item) {
    this.transportationForm.controls['purchase_date'].markAsTouched();
    this.transportationForm.controls['purchase_date'].setValue(item ? new Date(item) : null);
  }

  onChangeExpiredDate(item) {
    this.transportationForm.controls['expired_date'].markAsTouched();
    this.transportationForm.controls['expired_date'].setValue(item ? new Date(item) : null);
  }

  onChangeRoom(item) {
    this.equipmentForm.controls['room_id'].markAsTouched();
    this.equipmentForm.controls['room_id'].setValue(item ? +item.room_id : null);
  }

  onChangeStatus(item) {
    this.buildingForm.controls['status'].markAsTouched();
    this.buildingForm.controls['status'].setValue(item ? item.value : null);

    this.roomForm.controls['status'].markAsTouched();
    this.roomForm.controls['status'].setValue(item ? item.value : null);

    this.equipmentForm.controls['status'].markAsTouched();
    this.equipmentForm.controls['status'].setValue(item ? item.value : null);

    this.transportationForm.controls['status'].markAsTouched();
    this.transportationForm.controls['status'].setValue(item ? item.value : null);
  }

  onChangeStatusBorrow(item) {
    this.equipmentForm.controls['available_borrow'].markAsTouched();
    this.equipmentForm.controls['available_borrow'].setValue(item ? item.value : null);

    this.transportationForm.controls['available_borrow'].markAsTouched();
    this.transportationForm.controls['available_borrow'].setValue(item ? item.value : null);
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

  onSubmitRoom() {
    // console.log(this.roomForm.value);
    this.loading.room = true;
    this.assetService.roomAdd(this.roomForm.value)
    .subscribe((response) => {
      if (response.status) {
        this.toastr.success('Room successfully added', 'Success');
        this.onCancel();
      } else {
        this.toastr.danger(response.message, 'Error');
      }
      this.loading.room = false;
    }, err => {
      this.error = code.error.internal_server_error;
      this.toastr.danger(code.error.internal_server_error, 'Error');
      this.loading.room = false;
    });
  }

  onSubmitEquipment() {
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

  onSubmitTransportation() {
    // console.log(this.transportationForm.value);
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
