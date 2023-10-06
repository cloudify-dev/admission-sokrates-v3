import {ChangeDetectionStrategy, Component, OnInit} from '@angular/core';
import {FormArray, FormControl, FormGroup, Validators} from '@angular/forms';
import {NbToastrService} from '@nebular/theme';
import {ActivatedRoute, Router} from '@angular/router';
import {AssetService} from '../../../../@core/api/asset.service';
import {code} from '../../../../@core/data/code';
import {BuildingModel} from '../../../../@core/data/building';
import {AuthService} from '../../../../@core/api/auth.service';
import {Me} from '../../../../@core/data/me';
import * as moment from 'moment/moment';

@Component({
  selector: 'skr-asset-transaction-add',
  templateUrl: './asset-transaction-add.component.html',
  styleUrls: ['./asset-transaction-add.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AssetTransactionAddComponent implements OnInit {

  assets = [
    {
      label: 'Room',
      value: 'Room',
    },
    {
      label: 'Equipment',
      value: 'Equipment',
    },
    {
      label: 'Transportation',
      value: 'Transportation',
    },
  ];

  form: FormGroup;
  buildingList: BuildingModel[];
  me: Me;
  schoolLevelName: string;

  loading = {
    save: false,
  };

  validation = {
    asset_type: false,
    is_date_valid: true,
    is_time_valid: true,
    is_asset_name_exist: false,
    is_date_same: false,
  };

  constructor(
    private toastr: NbToastrService,
    private router: Router,
    private route: ActivatedRoute,
    private assetService: AssetService,
    private authService: AuthService,
  ) {
  }

  ngOnInit(): void {
    this.initForm();
    this.getMember();
    this.getBuildingList();
  }

  initForm(): void {
    this.form = new FormGroup({
      user_id: new FormControl(null),
      name_label: new FormControl({value: null, disabled: true}),
      name: new FormControl(null),
      building_id: new FormControl(null, Validators.required),
      school_level_id: new FormControl(null),
      asset_list: new FormArray([]),
    });

    this.onPushNewAsset();
  }

  getMember() {
    this.authService.check()
      .subscribe(res => {
        if (res.status) {
          this.me = res.data;
          this.form.patchValue({
            user_id: +this.me.user_id,
            name_label: this.me.name,
            name: this.me.name,
          });
        }
      }, error => {
        throw Error(error);
      });
  }

  getBuildingList() {

    this.assetService.allBuilding()
      .subscribe(res => {
        if (res.status) {
          this.buildingList = res.data.filter(j => typeof j.school_level_name !== 'undefined');
        }
      }, error => {
        throw Error(error);
      });
  }

  onChangeBuildingName(item): void {
    this.form.controls['building_id'].markAsTouched();
    this.form.controls['building_id'].setValue(item ? item.building_id : null);
    this.schoolLevelName = item.school_level_name;

    this.form.controls['school_level_id'].markAsTouched();
    this.form.controls['school_level_id'].setValue(item ? item.school_level_id : null);
  }

  onChangeAssetType(item, index): void {
    this.onGetAssetLists().at(index).get('asset_types').setValue(item ? item.value : null);
  }

  onChangeRoom(item, index): void {
    this.onGetAssetLists().at(index).get('room_id').setValue(item ? item.room_id : null);
    this.validation.is_asset_name_exist = !!item;
  }

  onChangeEquipment(item, index): void {
    this.onGetAssetLists().at(index).get('equipment_id').setValue(item ? item.equipment_id : null);
    this.validation.is_asset_name_exist = !!item;
  }

  onChangeTransportation(item, index): void {
    this.onGetAssetLists().at(index).get('transportation_id').setValue(item ? item.transportation_id : null);
    this.validation.is_asset_name_exist = !!item;
  }

  onChangeStartDate(item, index): void {
    this.onGetAssetLists().at(index).get('start_day').setValue(item);
    this.dateValidation(index);
  }

  onChangeEndDate(item, index): void {
    this.onGetAssetLists().at(index).get('end_day').setValue(item);
    this.dateValidation(index);
  }

  onChangeStartTime(index): void {
    this.timeValidation(index);
  }

  onChangeEndTime(index): void {
    this.timeValidation(index);
  }

  dateValidation(index): void {
    if (
      this.onGetAssetLists().at(index).get('start_day').value
      &&
      this.onGetAssetLists().at(index).get('end_day').value
    ) {
      const startDate = new Date(this.onGetAssetLists().at(index).get('start_day').value).getTime();
      const endDate = new Date(this.onGetAssetLists().at(index).get('end_day').value).getTime();

      if (startDate === endDate) {
        this.validation.is_date_valid = true;
        this.validation.is_date_same = true;
      } else if (startDate < endDate) {
        this.validation.is_date_valid = true;
        this.validation.is_date_same = false;
      } else {
        this.validation.is_date_valid = false;
        this.validation.is_date_same = false;
      }
    }
  }
  onGetAssetLists(): FormArray {
    return this.form.controls['asset_list'] as FormArray;
  }

  timeValidation(index): void {
    if (
      this.onGetAssetLists().at(index).get('start_time').value
      &&
      this.onGetAssetLists().at(index).get('end_time').value
      &&
      this.validation.is_date_same === true
    ) {
      const startTime = moment(this.onGetAssetLists().at(index).get('start_time').value).format('HH:MM:SS');
      const endTime = moment(this.onGetAssetLists().at(index).get('end_time').value).format('HH:MM:SS');
      this.validation.is_time_valid = startTime < endTime;
    }

  }

  onAddNewAsset(): FormGroup {
    return new FormGroup({
      start_day: new FormControl(null, Validators.required),
      start_time: new FormControl(null, Validators.required),
      end_day: new FormControl(null, Validators.required),
      end_time: new FormControl(null, Validators.required),
      asset_types: new FormControl(null, Validators.required),
      room_id: new FormControl(null),
      equipment_id: new FormControl(null),
      transportation_id: new FormControl(null),
      description: new FormControl(null),
    });
  }

  onPushNewAsset(): void {
    this.onGetAssetLists().push(this.onAddNewAsset());
  }

  onRemoveAssetLists(): void {
    const len = this.onGetAssetLists().length - 1;

    this.onGetAssetLists().removeAt(len);
  }

  onSave(): void {
    this.loading.save = true;
    this.assetService
      .assetTransactionAdd(this.form.value)
      .subscribe((response) => {
        if (response.status) {
          this.toastr.success('Data Successfully Added!', code.success.success);
          this.router.navigate(['../'], {relativeTo: this.route});
        } else {
          this.toastr.danger(response.message, code.error.error);
        }
        this.loading.save = false;
      }, (error) => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.save = false;
      });
  }

  onTouchStartDate(index): void {
    const startDate = this.onGetAssetLists().at(index).get('start_date') || null;
    if (startDate != null) {
      startDate.markAsTouched();
    }
  }

  onTouchEndDate(index): void {
    const endDate = this.onGetAssetLists().at(index).get('end_date') || null;
    if (endDate != null) {
      endDate.markAsTouched();
    }
  }

  onTouchStartTime(index): void {
    if (this.onGetAssetLists().at(index).get('start_time').untouched) {
      this.onGetAssetLists().at(index).get('start_time').markAsTouched();
    }
  }

  onTouchEndTime(index): void {
    if (this.onGetAssetLists().at(index).get('end_time').untouched) {
      this.onGetAssetLists().at(index).get('end_time').markAsTouched();
    }
  }
}
