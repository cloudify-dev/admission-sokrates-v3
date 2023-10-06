import {Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef} from '@angular/core';
import {FormArray, FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {StoreService} from '../../../../../@core/api/store.service';
import {CurrencyPipe} from '@angular/common';
import {ApiModel} from '../../../../../@core/data/api';
import {code} from '../../../../../@core/data/code';
import {StationeryModel} from '../../../../../@core/data/store-stationery';
import {FileService} from '../../../../../@core/utils/file.service';

@Component({
  selector: 'skr-stationery-add-data',
  templateUrl: './stationery-add-data.component.html',
  styleUrls: ['./stationery-add-data.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StationeryAddDataComponent implements OnInit {

  storeForm: FormGroup;
  stationeryTypes = [];
  colSize = 6;

  loading = {
    get_stationery_types: false,
    save: false,
    upload: false,
  };

  subscriber = {
    get_stationery_types: null,
  };

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private storeService: StoreService,
    private currencyPipe: CurrencyPipe,
    private fileService: FileService,
  ) {
  }

  ngOnInit(): void {
    this.getStationeryTypes();
    this.initForm();
  }

  initForm(): void {
    this.storeForm = new FormGroup({
      school_level_ids: new FormControl([]),
      school_location_ids: new FormControl([]),
      stationery_types: new FormArray([]),
      min_sell: new FormControl(null),
      max_sell: new FormControl(null),
    });

    const stationery_types = this.onGetStationeryTypes();
    stationery_types.push(this.onPushStationeryTypes());

    const stationeries = this.onGetStationeries(0);
    stationeries.push(this.onPushStationeries());

    stationeries.at(0).valueChanges.subscribe(form => {
      if (form.purchase_price) {
        stationeries.at(0).patchValue({
          purchase_price: this.currencyPipe.transform(form.purchase_price.replace(/\D/g, ''), 'Rp. ', 'symbol', '1.0-0', 'id'),
        }, {emitEvent: false});
      }
      if (form.sell_price) {
        stationeries.at(0).patchValue({
          sell_price: this.currencyPipe.transform(form.sell_price.replace(/\D/g, ''), 'Rp. ', 'symbol', '1.0-0', 'id'),
        }, {emitEvent: false});
      }
    });
  }

  getStationeryTypes(): void {
    this.loading.get_stationery_types = true;

    if (this.subscriber.get_stationery_types) {
      this.subscriber.get_stationery_types.unsubscribe();
    }

    this.subscriber.get_stationery_types = this.storeService.getStationeryTypeList(null).subscribe(response => {
      if (response.status) {
        this.stationeryTypes = response.data;
      } else {
        this.toastr.danger(response.message, code.error.error);
      }
      this.loading.get_stationery_types = false;
      this.ref.detectChanges();
    }, error => {
      this.loading.get_stationery_types = false;
      this.ref.detectChanges();
    });
  }

  onChangeSchoolLevelAndLocation(item): void {
    if (item) {
      const schoolLevelIds = item.map(i => i.school_level_id);
      const schoolLocationIds = item.map(i => i.school_location_id);

      this.storeForm.get('school_level_ids').setValue(schoolLevelIds.length === 0 ? [] : schoolLevelIds);
      this.storeForm.get('school_location_ids').setValue(schoolLocationIds.length === 0 ? [] : schoolLocationIds);
    }
  }

  onChangeStationeryType(stationeryTypeIndex, item): void {
    this.onGetStationeryTypes().at(stationeryTypeIndex).get('stationery_type_id').markAsTouched();
    this.onGetStationeryTypes().at(stationeryTypeIndex).get('stationery_type').markAsTouched();

    this.onGetStationeryTypes().at(stationeryTypeIndex).get('stationery_type_id').setValue(item ? item.stationery_type_id : null);
    this.onGetStationeryTypes().at(stationeryTypeIndex).get('stationery_type').setValue(item ? item.stationery_type : null);

    if (this.onGetStationeryTypes().at(stationeryTypeIndex).get('stationery_type_id')
      && this.onGetStationeryTypes().at(stationeryTypeIndex).get('stationery_type_id').value !== null) {
      this.onGetStationeryTypes().at(stationeryTypeIndex).get('select_status').setValue(true);
      this.onGetStationeryTypes().at(stationeryTypeIndex).get('col_size').setValue(12);
    } else {
      this.onGetStationeryTypes().at(stationeryTypeIndex).get('select_status').setValue(false);
      this.onGetStationeryTypes().at(stationeryTypeIndex).get('col_size').setValue(6);
    }
    this.ref.detectChanges();
  }

  onInputStationeryType(stationeryTypeIndex): void {
    if (this.onGetStationeryTypes().at(stationeryTypeIndex).get('stationery_type')
      && this.onGetStationeryTypes().at(stationeryTypeIndex).get('stationery_type').value !== '') {
      this.onGetStationeryTypes().at(stationeryTypeIndex).get('input_status').setValue(true);
      this.onGetStationeryTypes().at(stationeryTypeIndex).get('col_size').setValue(12);
    } else {
      this.onGetStationeryTypes().at(stationeryTypeIndex).get('input_status').setValue(false);
      this.onGetStationeryTypes().at(stationeryTypeIndex).get('col_size').setValue(6);
    }
    this.ref.detectChanges();
  }

  patchCurrencyType(stationeryTypeIndex: number): void {
    const index = this.onGetStationeries(stationeryTypeIndex).length - 1;
    this.onGetStationeries(stationeryTypeIndex).at(index).valueChanges.subscribe(form => {
      if (form.purchase_price) {
        this.onGetStationeries(stationeryTypeIndex).at(index).patchValue({
          purchase_price: this.currencyPipe.transform(form.purchase_price.replace(/\D/g, ''), 'Rp. ', 'symbol', '1.0-0', 'id'),
        }, {emitEvent: false});
      }
      if (form.sell_price) {
        this.onGetStationeries(stationeryTypeIndex).at(index).patchValue({
          sell_price: this.currencyPipe.transform(form.sell_price.replace(/\D/g, ''), 'Rp. ', 'symbol', '1.0-0', 'id'),
        }, {emitEvent: false});
      }
    });
  }

  onGetStationeryTypes(): FormArray {
    return this.storeForm.get('stationery_types') as FormArray;
  }

  onPushStationeryTypes(): FormGroup {
    return new FormGroup({
      select_status: new FormControl(false),
      input_status: new FormControl(false),
      stationery_type_id: new FormControl(null),
      stationery_type: new FormControl(null, Validators.required),
      col_size: new FormControl(6),
      stationeries: new FormArray([]),
    });
  }

  onGetStationeries(stationeryTypeIndex: number): FormArray {
    return this.onGetStationeryTypes().at(stationeryTypeIndex).get('stationeries') as FormArray;
  }

  onPushStationeries(): FormGroup {
    return new FormGroup({
      image: new FormControl(null),
      file: new FormControl(null),
      product_name: new FormControl(null, Validators.required),
      product_code: new FormControl(null),
      brand: new FormControl(null),
      description: new FormControl(null),
      purchase_price: new FormControl(null),
      sell_price: new FormControl(null),
    });
  }

  onClickAddNewStationery(stationeryTypeIndex: number): void {
    this.onGetStationeries(stationeryTypeIndex).push(this.onPushStationeries());
    this.patchCurrencyType(stationeryTypeIndex);
  }

  onClickRemoveStationery(stationeryTypeIndex: number): void {
    const stationeriesLength = this.onGetStationeries(stationeryTypeIndex).length;
    this.onGetStationeries(stationeryTypeIndex).removeAt(stationeriesLength - 1);
  }

  onClickAddNewStationeryType(): void {
    this.onGetStationeryTypes().push(this.onPushStationeryTypes());

    const stationeryTypesLength = this.onGetStationeryTypes().length;
    this.onClickAddNewStationery(stationeryTypesLength - 1);
  }

  onClickRemoveStationeryType(): void {
    const stationeryTypesLength = this.onGetStationeryTypes().length;
    this.onGetStationeryTypes().removeAt(stationeryTypesLength - 1);
  }

  onAddPhoto(event, stationeryIndex, stationeryTypeIndex): void {
    if (event.target.files.length > 0) {
      const name = event.target.files[0].name;
      const params = {name: name, type: event.target.files[0].type };
      this.onGetStationeries(stationeryTypeIndex).at(stationeryIndex).get('file').setValue(event.target.files[0]);
      this.onGetStationeries(stationeryTypeIndex).at(stationeryIndex).get('image').setValue(params);
    } else {
      this.onGetStationeries(stationeryTypeIndex).at(stationeryIndex).get('file').setValue(null);
    }
  }

  onCancel(): void {
    this.router.navigate(['../'], {relativeTo: this.route});
  }

  onSubmit(): void {
    this.loading.save = true;
    // for (let stationeryTypeIndex = 0; stationeryTypeIndex < this.onGetStationeryTypes().length; stationeryTypeIndex++) {
    //   for (let stationeryIndex = 0; stationeryIndex < this.onGetStationeries(stationeryTypeIndex).length; stationeryIndex++) {
    //     this.onGetStationeries(stationeryTypeIndex).at(stationeryIndex).value.purchase_price = +this.onGetStationeries(stationeryTypeIndex).at(stationeryIndex).value.purchase_price.replace(/\D/g, '');
    //     this.onGetStationeries(stationeryTypeIndex).at(stationeryIndex).value.sell_price = +this.onGetStationeries(stationeryTypeIndex).at(stationeryIndex).value.sell_price.replace(/\D/g, '');
    //   }
    // }

    this.storeService.addStationery(this.storeForm.value).subscribe(async (response: ApiModel<StationeryModel>) => {
      if (response.status) {
        const toast = this.toastr.info(code.info.running_in_background, 'Uploading Attachments', {
          destroyByClick: false,
          duration: 0,
          icon: 'square',
          toastClass: 'bg-none',
          hasIcon: true,
        });
        let isError = false;
        try {
          let link = 0;
          for (let i = 0; i < this.onGetStationeryTypes().length; i++) {
            for (let j = 0; j < this.onGetStationeries(i).length; j++) {
              if (this.onGetStationeries(i).at(j).get('file').value) {
                await this.fileService.uploadFile(response.data[link], this.onGetStationeries(i).at(j).get('file').value).toPromise();
                link++;
              }
            }
          }
        } catch (e) {
          isError = true;
          this.loading.upload = false;
          toast.close();
          this.toastr.danger(code.error.file_upload_error, code.error.error);
        } if (!isError) {
          toast.close();
          this.toastr.success('[Stationery] Added!', code.success.success);
          this.onCancel();
        }
      } else {
        this.toastr.danger(response.message, code.error.error);
      }
      this.loading.save = false;
    }, (error) => {
      this.toastr.danger(code.error.internal_server_error, code.error.error);
      this.loading.save = false;
    });
    this.loading.save = false;
  }
}
