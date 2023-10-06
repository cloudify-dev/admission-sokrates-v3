import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NbDialogService, NbToastrService } from '@nebular/theme';
import { AcademicService } from '../../../../../@core/api/academic.service';
import { AssetService } from '../../../../../@core/api/asset.service';
import { AuthService } from '../../../../../@core/api/auth.service';
import { BuildingModel } from '../../../../../@core/data/building';
import { EquipmentModel } from '../../../../../@core/data/equipment';
import { RoomModel } from '../../../../../@core/data/room';
import {code} from '../../../../../@core/data/code';

@Component({
  selector: 'skr-asset-edit-equipment',
  templateUrl: './asset-edit-equipment.component.html',
  styleUrls: ['./asset-edit-equipment.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AssetEditEquipmentComponent implements OnInit {

  error = null;

  equipmentId: null;
  equipmentForm: FormGroup;
  buildings: BuildingModel[];
  buildingId: any;
  rooms: RoomModel[];
  data: EquipmentModel;
  roomType: string;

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
    ) {}

  ngOnInit(): void {
    this.initFormEquipment();
    this.getBuildings();
    this.getDetail();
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
      'status': new FormControl(null, Validators.required),
      'available_borrow': new FormControl(null, Validators.required),
      'price': new FormControl(null),
      'description': new FormControl(null),
      'purchase_date': new FormControl(null),
    });
  }

  getBuildings() {
    this.loading.get_detail = true;
    this.assetService.allBuilding()
      .subscribe((response) => {
        if (response.status) {
          this.buildings = response.data;

          for (const building of this.buildings) {
            building.building_id = +building.building_id;
          }
          this.loading.get_detail = false;
          this.getParams();
        }
      }, (error) => {
        throw Error(error);
        this.loading.get_detail = false;
      });
  }

  getParams() {
    this.route.params.subscribe(params => {
      this.equipmentId = params.equipment_id;
      this.getDetail();
    });
  }

  getDetail() {
    this.assetService
      .getEquipmentDetail(this.equipmentId)
      .subscribe( res => {
        if (res.status) {
          this.data = res.data;
          this.buildingId = this.data.building_id;
          this.roomType = this.data.room_type;
          this.equipmentForm.patchValue({
            building_id: +this.data.building_id,
            room_type: this.data.room_type,
            room_id: +this.data.room_id,
            equipment_type: this.data.equipment_type,
            equipment_name: this.data.equipment_name,
            equipment_code: this.data.equipment_code,
            quantity: this.data.quantity,
            status: this.data.status,
            available_borrow: this.data.available_borrow,
            price: this.data.price,
            description: this.data.description,
            purchase_date: this.data.purchase_date,
          });
          this.getRoomName(this.data.room_type);
        }
          this.ref.detectChanges();
      },
  (error) => {
        throw Error(error);
    });
  }

  getRoomName(roomType: string) {
    this.loading.get_detail = true;
    const data = {
      roomTypeData: roomType,
    };

    this.assetService.getRoomName(this.buildingId, data)
    .subscribe((response) => {

      if (response.status) {
         this.rooms = response.data;

        for (const room of this.rooms) {
          room.room_id = +room.room_id;
        }
      }
      this.loading.get_detail = false;
      this.ref.detectChanges();
    }, (error) => {
        this.loading.get_detail = false;
        this.toastr.danger(code.error.internal_server_error, 'Error');
      });
  }

  onChangeRoomType(item) {
    this.equipmentForm.controls['room_type'].markAsTouched();
    this.equipmentForm.controls['room_type'].setValue(item ? item.value : null);

    this.getRoomName(item.value);
  }

  onChangeRoom(item) {
    this.equipmentForm.controls['room_id'].markAsTouched();
    this.equipmentForm.controls['room_id'].setValue(item ? +item.room_id : null);
  }

  onChangeEquipmentType(item) {
    this.equipmentForm.controls['equipment_type'].markAsTouched();
    this.equipmentForm.controls['equipment_type'].setValue(item ? item.value : null);
  }

  onChangeBuilding(item) {
    this.buildingId = item.building_id;

    this.equipmentForm.controls['building_id'].markAsTouched();
    this.equipmentForm.controls['building_id'].setValue(item ? +item.building_id : null);
  }

  onChangeStatus(item) {
    this.equipmentForm.controls['status'].markAsTouched();
    this.equipmentForm.controls['status'].setValue(item ? item.value : null);
  }

  onChangeStatusBorrow(item) {
    this.equipmentForm.controls['available_borrow'].markAsTouched();
    this.equipmentForm.controls['available_borrow'].setValue(item ? item.value : null);
  }

  onChangePurchaseDate(item) {
    this.equipmentForm.controls['purchase_date'].markAsTouched();
    this.equipmentForm.controls['purchase_date'].setValue(item ? new Date(item) : null);
  }

  onCancel() {
    this.router.navigate(['../../'], { relativeTo: this.route });
  }

  onSubmitEquipment() {
    this.loading.save = true;
    this.assetService.equipmentUpdate(this.equipmentId, this.equipmentForm.value)
    .subscribe((response) => {
      if (response.status) {
        this.toastr.success('Equipment Successfully Updated', 'Success');
        this.onCancel();
      } else {
        this.toastr.danger(response.message, 'Error');
      }
      this.loading.save = false;
    }, err => {
      this.loading.save = false;
      this.toastr.danger(code.error.internal_server_error, 'Error');
    });
  }

}
