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
  selector: 'skr-request-list-add-room',
  templateUrl: './request-list-add-room.component.html',
  styleUrls: ['./request-list-add-room.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RequestListAddRoomComponent implements OnInit {
  roomForm: FormGroup;
  error = null;
  buildings: BuildingModel[] = [];

  loading = {
    building : false,
    room: false,
    equipment: false,
    transportation: false,
  };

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
    this.initFormRoom();

    this.getBuildings();
  }

  onChangeBuilding(item) {
    // this.buildingId = item.building_id;

    this.roomForm.controls['building_id'].markAsTouched();
    this.roomForm.controls['building_id'].setValue(item ? item.building_id : null);

    this.ref.detectChanges();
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

  getBuildings() {
    this.assetService.allBuilding()
      .subscribe((response) => {
        if (response.status) {
          this.buildings = response.data;
          for (const building of this.buildings) {
            building.building_id = +building.building_id;
          }
        }
      }, (error) => {
        throw Error(error);
      });
  }

  onChangeRoomType(item) {
    // this.roomType = item.value;

    this.roomForm.controls['room_type'].markAsTouched();
    this.roomForm.controls['room_type'].setValue(item ? item.value : null);

    this.ref.detectChanges();

    // this.getRoomName(item.value);
  }

  onChangeStatus(item) {
    this.roomForm.controls['status'].markAsTouched();
    this.roomForm.controls['status'].setValue(item ? item.value : null);
  }

  onCancel() {
    this.router.navigate(['../'], { relativeTo: this.route });
  }

  onSubmitRoom() {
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

}
