import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NbDialogService, NbToastrService } from '@nebular/theme';
import { AcademicService } from '../../../../../@core/api/academic.service';
import { AssetService } from '../../../../../@core/api/asset.service';
import { AuthService } from '../../../../../@core/api/auth.service';
import { RoomModel } from '../../../../../@core/data/room';
import {code} from '../../../../../@core/data/code';

@Component({
  selector: 'skr-asset-edit-room',
  templateUrl: './asset-edit-room.component.html',
  styleUrls: ['./asset-edit-room.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AssetEditRoomComponent implements OnInit {

  error = null;

  loading = {
    get_detail: false,
    save: false,
  };

  roomId: null;
  roomForm: FormGroup;
  buildings = [];
  data: RoomModel;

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
    this.initFormRoom();
    this.getBuildings();
  }

  initFormRoom() {
    this.roomForm = new FormGroup({
      building_id: new FormControl(null, Validators.required),
      room_type: new FormControl(null, Validators.required),
      room_name: new FormControl(null, Validators.required),
      floor: new FormControl(null),
      capacity: new FormControl(null),
      room_description: new FormControl(null),
      area: new FormControl(null),
      status: new FormControl(null, Validators.required),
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

        this.getParams();
      }
      this.loading.get_detail = false;
    }, (error) => {
        this.loading.get_detail = false;
        throw Error(error);
      });
  }

  getParams() {
    this.route.params.subscribe(params => {
      this.roomId = params.room_id;
      this.getDetail();
    });
  }

  getDetail() {
    this.assetService
      .getRoomDetail(this.roomId)
      .subscribe( res => {
      if (res.status) {
        this.data = res.data;
        this.roomForm.patchValue({
          building_id: +this.data.building_id,
          building_name: this.data.building_name,
          room_type: this.data.room_type,
          room_name: this.data.room_name,
          floor: this.data.floor,
          capacity: this.data.capacity,
          area: this.data.area,
          room_description: this.data.room_description,
          status: this.data.status,
        });
      } else {
        this.toastr.danger(res.message, 'Error');
      }
    },
    (error) => {
      this.error = code.error.internal_server_error;
      this.toastr.danger(this.error, 'Error');
    });
  }

  onChangeBuilding(item) {
    this.roomForm.controls['building_id'].markAsTouched();
    this.roomForm.controls['building_id'].setValue(item ? +item.building_id : null);
  }

  onChangeRoomType(item) {
    this.roomForm.controls['room_type'].markAsTouched();
    this.roomForm.controls['room_type'].setValue(item ? item.room_type : null);
  }

  onChangeStatus(item) {
    this.roomForm.controls['status'].markAsTouched();
    this.roomForm.controls['status'].setValue(item ? item.value : null);
  }

  onCancel() {
    this.router.navigate(['../../'], { relativeTo: this.route });
  }

  onSubmitRoom() {
    this.loading.save = true;
    this.assetService.roomUpdate(this.roomId, this.roomForm.value)
    .subscribe((response) => {
      if (response.status) {
        this.toastr.success('Room Successfully Updated', 'Success');
        this.onCancel();
      } else {
        this.toastr.danger(response.message, 'Error');
      }
      this.loading.save = false;
    }, (error) => {
      this.error = code.error.internal_server_error;
      this.toastr.danger(code.error.internal_server_error, 'Error');
      this.loading.save = false;
    });
  }

}
