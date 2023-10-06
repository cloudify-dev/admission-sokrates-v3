import {Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef} from '@angular/core';
import {FormArray, FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {StoreService} from '../../../../../@core/api/store.service';
import {NbToastrService} from '@nebular/theme';
import {CurrencyPipe} from '@angular/common';
import {ApiModel} from '../../../../../@core/data/api';
import {code} from '../../../../../@core/data/code';
import {UniformModel} from '../../../../../@core/data/store-uniform';
import {FileService} from '../../../../../@core/utils/file.service';

@Component({
  selector: 'skr-uniform-edit',
  templateUrl: './uniform-edit.component.html',
  styleUrls: ['./uniform-edit.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UniformEditComponent implements OnInit {

  storeForm: FormGroup;
  uniformId = null;
  error = null;
  uniform: UniformModel;
  allUniformSizesChecked = false;
  deletedSizes = [];
  deletedMeasurementCategories = [];

  photo = null;
  file: any;

  loading = {
    get_detail: false,
    save: false,
    upload: false,
  };

  attachment = {
    url: null,
  };

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private storeService: StoreService,
    private toastr: NbToastrService,
    private currencyPipe: CurrencyPipe,
    private ref: ChangeDetectorRef,
    private fileService: FileService,
  ) {
  }

  ngOnInit(): void {
    this.initForm();
    this.getParams();
  }

  initForm(): void {
    this.storeForm = new FormGroup({
      school_level_ids: new FormControl([]),
      school_location_ids: new FormControl([]),
      school_level_name: new FormControl({value: [], disabled: true}),
      school_location_name: new FormControl({value: [], disabled: true}),
      uniform_type_id: new FormControl({value: null, disabled: true}),
      uniform_type: new FormControl({value: null, disabled: true}, Validators.required),
      gender: new FormControl({value: null, disabled: true}),
      image:  new FormControl(null),
      product_name: new FormControl(null, Validators.required),
      uniform_sizes: new FormArray(
        [
          new FormGroup({
            size: new FormControl('XS'),
            is_checked: new FormControl(false),
            is_set_same_price: new FormControl(false),
            size_in_number: new FormControl(null),
            is_last: new FormControl(false),
            price: new FormControl(null),
          }),
          new FormGroup({
            size: new FormControl('S'),
            is_checked: new FormControl(false),
            is_set_same_price: new FormControl(false),
            size_in_number: new FormControl(null),
            is_last: new FormControl(false),
            price: new FormControl(null),
          }),
          new FormGroup({
            size: new FormControl('M'),
            is_checked: new FormControl(false),
            is_set_same_price: new FormControl(false),
            size_in_number: new FormControl(null),
            is_last: new FormControl(false),
            price: new FormControl(null),
          }),
          new FormGroup({
            size: new FormControl('L'),
            is_checked: new FormControl(false),
            is_set_same_price: new FormControl(false),
            size_in_number: new FormControl(null),
            is_last: new FormControl(false),
            price: new FormControl(null),
          }),
          new FormGroup({
            size: new FormControl('XL'),
            is_checked: new FormControl(false),
            is_set_same_price: new FormControl(false),
            size_in_number: new FormControl(null),
            is_last: new FormControl(false),
            price: new FormControl(null),
          }),
          new FormGroup({
            size: new FormControl('2XL'),
            is_checked: new FormControl(false),
            is_set_same_price: new FormControl(false),
            size_in_number: new FormControl(null),
            is_last: new FormControl(false),
            price: new FormControl(null),
          }),
          new FormGroup({
            size: new FormControl('3XL'),
            is_checked: new FormControl(false),
            is_set_same_price: new FormControl(false),
            size_in_number: new FormControl(null),
            is_last: new FormControl(false),
            price: new FormControl(null),
          }),
          new FormGroup({
            size: new FormControl('4XL'),
            is_checked: new FormControl(false),
            is_set_same_price: new FormControl(false),
            size_in_number: new FormControl(null),
            is_last: new FormControl(false),
            price: new FormControl(null),
          }),
          new FormGroup({
            size: new FormControl('5XL'),
            is_checked: new FormControl(false),
            is_set_same_price: new FormControl(false),
            size_in_number: new FormControl(null),
            is_last: new FormControl(false),
            price: new FormControl(null),
          }),
        ]),
      measurement_categories: new FormArray([]),
      min_sell: new FormControl(null),
      max_sell: new FormControl(null),
    });

    const measurement_categories = this.onGetMeasurementCategories();
    measurement_categories.push(this.onPushMeasurementCategories());
  }

  getParams(): void {
    this.route.params.subscribe(params => {
      this.uniformId = params.uniform_id;
      this.getUniformDetail();
    });
  }

  getUniformDetail(): void {
    this.loading.get_detail = true;
    this.storeService.getUniformDetail(this.uniformId).subscribe((response: ApiModel<UniformModel>) => {
      if (response.status) {
        this.uniform = response.data;

        for (const uniformSize of this.uniform.uniform_sizes) {
          for (let i = 0; i < this.storeForm.get('uniform_sizes').value.length; i++) {
            if (this.storeForm.get('uniform_sizes').value[i].size === uniformSize.size) {
              let newPrice = null;
              if (uniformSize.price) {
                newPrice = this.currencyPipe.transform(uniformSize.price.toString().replace(/\D/g, ''), 'Rp. ', 'symbol', '1.0-0', 'id');
              }

              this.storeForm.get('uniform_sizes').value[i].size = uniformSize.size;
              this.storeForm.get('uniform_sizes').value[i].size_in_number = uniformSize.size_in_number;
              this.storeForm.get('uniform_sizes').value[i].price = newPrice;
              this.storeForm.get('uniform_sizes').value[i].is_checked = true;
            }
          }
        }

        const measurement_category = [];
        let index = 0;
        for (const measurementCategory of this.uniform.measurement_categories) {
          measurement_category[index] = measurementCategory.measurement_category;
          index++;
        }

        const unique_categories = measurement_category.filter((item, numberIndex, arr) => arr.indexOf(item) === numberIndex);
        for (let j = 1; j < unique_categories.length; j++) {
          this.onClickAddNewMeasureCategory();
        }

        let measureCategoryIndex = 0;
        for (const unique_category of unique_categories) {
          for (const measurementCategory of this.uniform.measurement_categories) {
            for (let j = 0; j < this.storeForm.get('uniform_sizes').value.length; j++) {
              if (measurementCategory.measurement_category === unique_category) {
                this.onGetMeasurementCategories().at(measureCategoryIndex).get('measurement_category').setValue(measurementCategory.measurement_category);
                if (this.storeForm.get('uniform_sizes').value[j].is_checked === true) {
                  if (measurementCategory.size === 'XS') {
                    this.onGetMeasurementCategories().at(measureCategoryIndex).get('uniform_size_measurement_id_XS').setValue(measurementCategory.uniform_size_measurement_id);
                    this.onGetMeasurementCategories().at(measureCategoryIndex).get('measure_size_XS').setValue(measurementCategory.measurement_in_number);
                  }
                  if (measurementCategory.size === 'S') {
                    this.onGetMeasurementCategories().at(measureCategoryIndex).get('uniform_size_measurement_id_S').setValue(measurementCategory.uniform_size_measurement_id);
                    this.onGetMeasurementCategories().at(measureCategoryIndex).get('measure_size_S').setValue(measurementCategory.measurement_in_number);
                  }
                  if (measurementCategory.size === 'M') {
                    this.onGetMeasurementCategories().at(measureCategoryIndex).get('uniform_size_measurement_id_M').setValue(measurementCategory.uniform_size_measurement_id);
                    this.onGetMeasurementCategories().at(measureCategoryIndex).get('measure_size_M').setValue(measurementCategory.measurement_in_number);
                  }
                  if (measurementCategory.size === 'L') {
                    this.onGetMeasurementCategories().at(measureCategoryIndex).get('uniform_size_measurement_id_L').setValue(measurementCategory.uniform_size_measurement_id);
                    this.onGetMeasurementCategories().at(measureCategoryIndex).get('measure_size_L').setValue(measurementCategory.measurement_in_number);
                  }
                  if (measurementCategory.size === 'XL') {
                    this.onGetMeasurementCategories().at(measureCategoryIndex).get('uniform_size_measurement_id_XL').setValue(measurementCategory.uniform_size_measurement_id);
                    this.onGetMeasurementCategories().at(measureCategoryIndex).get('measure_size_XL').setValue(measurementCategory.measurement_in_number);
                  }
                  if (measurementCategory.size === '2XL') {
                    this.onGetMeasurementCategories().at(measureCategoryIndex).get('uniform_size_measurement_id_2XL').setValue(measurementCategory.uniform_size_measurement_id);
                    this.onGetMeasurementCategories().at(measureCategoryIndex).get('measure_size_2XL').setValue(measurementCategory.measurement_in_number);
                  }
                  if (measurementCategory.size === '3XL') {
                    this.onGetMeasurementCategories().at(measureCategoryIndex).get('uniform_size_measurement_id_3XL').setValue(measurementCategory.uniform_size_measurement_id);
                    this.onGetMeasurementCategories().at(measureCategoryIndex).get('measure_size_3XL').setValue(measurementCategory.measurement_in_number);
                  }
                  if (measurementCategory.size === '4XL') {
                    this.onGetMeasurementCategories().at(measureCategoryIndex).get('uniform_size_measurement_id_4XL').setValue(measurementCategory.uniform_size_measurement_id);
                    this.onGetMeasurementCategories().at(measureCategoryIndex).get('measure_size_4XL').setValue(measurementCategory.measurement_in_number);
                  }
                  if (measurementCategory.size === '5XL') {
                    this.onGetMeasurementCategories().at(measureCategoryIndex).get('uniform_size_measurement_id_5XL').setValue(measurementCategory.uniform_size_measurement_id);
                    this.onGetMeasurementCategories().at(measureCategoryIndex).get('measure_size_5XL').setValue(measurementCategory.measurement_in_number);
                  }
                }
              }
            }
          }
          measureCategoryIndex++;
        }

        this.storeForm.patchValue({
          image: this.uniform.image,
          school_level_ids: this.uniform.school_level_ids,
          school_location_ids: this.uniform.school_location_ids,
          school_level_name: this.uniform.school_level_name,
          school_location_name: this.uniform.school_location_name,
          uniform_type: this.uniform.uniform_type,
          gender: this.uniform.gender,
          product_name: this.uniform.product_name,
          min_sell: this.uniform.min_sell,
          max_sell: this.uniform.max_sell,
        });

        if (this.uniform.attachment) {
          this.photo = this.uniform.attachment;
        }
      } else {
        this.error = response.message;
        this.toastr.danger(response.message, code.error.error);
      }
      this.loading.get_detail = false;
      this.ref.detectChanges();
    }, (error) => {
      this.error = code.error.internal_server_error;
      this.loading.get_detail = false;
      this.toastr.danger(this.error, code.error.error);
      this.ref.detectChanges();
    });
  }

  onGetMeasurementCategories(): FormArray {
    return this.storeForm.get('measurement_categories') as FormArray;
  }

  onPushMeasurementCategories(): FormGroup {
    return new FormGroup({
      measurement_category: new FormControl(null),
      measure_size_XS: new FormControl(null),
      uniform_size_measurement_id_XS: new FormControl(null),
      measure_size_S: new FormControl(null),
      uniform_size_measurement_id_S: new FormControl(null),
      measure_size_M: new FormControl(null),
      uniform_size_measurement_id_M: new FormControl(null),
      measure_size_L: new FormControl(null),
      uniform_size_measurement_id_L: new FormControl(null),
      measure_size_XL: new FormControl(null),
      uniform_size_measurement_id_XL: new FormControl(null),
      measure_size_2XL: new FormControl(null),
      uniform_size_measurement_id_2XL: new FormControl(null),
      measure_size_3XL: new FormControl(null),
      uniform_size_measurement_id_3XL: new FormControl(null),
      measure_size_4XL: new FormControl(null),
      uniform_size_measurement_id_4XL: new FormControl(null),
      measure_size_5XL: new FormControl(null),
      uniform_size_measurement_id_5XL: new FormControl(null),
    });
  }

  onClickAddNewMeasureCategory(): void {
    this.onGetMeasurementCategories().push(this.onPushMeasurementCategories());
  }

  onClickRemoveMeasureCategory(measureCategoryIndex): void {
    this.deletedMeasurementCategories.push(this.onGetMeasurementCategories().at(measureCategoryIndex).value);
    this.onGetMeasurementCategories().removeAt(measureCategoryIndex);
  }

  validateCheckedUniformSizes(): void {
    this.allUniformSizesChecked = !this.storeForm.get('uniform_sizes').value.find(uniformSize => !uniformSize.is_checked);

    const checkedUniformSizes = [];
    for (let i = 0; i < this.storeForm.get('uniform_sizes').value.length; i++) {
      checkedUniformSizes.push(this.storeForm.get('uniform_sizes').value[i]);
    }
    this.storeForm.get('uniform_sizes').markAsTouched();
    this.storeForm.get('uniform_sizes').setValue(checkedUniformSizes);
  }

  onCheckUniformSize(checked, name): void {
    this.storeForm.get('uniform_sizes').value.find(uniformSize => uniformSize.size === name).is_checked = checked;
    this.validateCheckedUniformSizes();
  }

  onCheckAllUniformSizes(checked): void {
    this.storeForm.get('uniform_sizes').value.forEach(uniformSize => uniformSize.is_checked = checked);
    this.validateCheckedUniformSizes();
  }

  onInputData(uniformSizeIndex): void {
    for (let i = 0; i < this.storeForm.get('uniform_sizes').value.length; i++) {
      if (this.storeForm.get('uniform_sizes').value[i].is_last) {
        this.storeForm.get('uniform_sizes').value[i].is_last = false;
        break;
      }
    }

    this.storeForm.get('uniform_sizes').value[uniformSizeIndex].is_last = true;
  }

  onInputRealTime(uniformSizeIndex): void {
    const price = this.storeForm.get('uniform_sizes').value[uniformSizeIndex].price;

    if (price) {
      this.storeForm.get('uniform_sizes').value[uniformSizeIndex].price = this.currencyPipe.transform(price.replace(/\D/g, ''), 'Rp. ', 'symbol', '1.0-0', 'id');

      this.ref.detectChanges();

    }
  }

  onSetSamePrice(checked): void {
    this.storeForm.get('uniform_sizes').value.forEach(uniformPrice => uniformPrice.is_set_same_price = checked);

    let setSamePrice = 0;
    for (let i = 0; i < this.storeForm.get('uniform_sizes').value.length; i++) {
      if (this.storeForm.get('uniform_sizes').value[i].is_checked
        && this.storeForm.get('uniform_sizes').value[i].is_last) {
        setSamePrice = this.storeForm.get('uniform_sizes').value[i].price;
        break;
      }
    }

    for (let i = 0; i < this.storeForm.get('uniform_sizes').value.length; i++) {
      if (this.storeForm.get('uniform_sizes').value[i].is_checked) {
        this.storeForm.get('uniform_sizes').value[i].price = setSamePrice;
      }
    }
  }

  onChangePhoto(event): void {
    if (event.target.files.length > 0) {
      const file = event.target.files[0];
      const name = event.target.files[0].name;
      const params = {name: name, type: event.target.files[0].type };
      this.storeForm.controls['image'].setValue(params);
      const reader = new FileReader();

      reader.onload = (item: any) => {
        this.attachment.url = item.target.result;
      };
      reader.readAsDataURL(file);
      this.photo = this.attachment.url;
      this.ref.detectChanges();
      this.file = event.target.files[0];
    } else {
      this.photo = null;
    }
  }

  onCancel(): void {
    this.router.navigate(['../../'], {relativeTo: this.route});
  }

  onSubmit(): void {
    this.loading.save = true;

    // pas mau submit ubah dulu tipe data purchase_price sama sell_price jadi integer
    // this.storeForm.value.purchase_price = +this.storeForm.value.purchase_price.replace(/\D/g, '');
    // this.storeForm.value.sell_price = +this.storeForm.value.sell_price.replace(/\D/g, '');

    const data = {
      ...this.storeForm.value,
      deleted_measurement_categories: this.deletedMeasurementCategories,
    };

    this.storeService.editUniform(this.uniformId, data).subscribe(async (response: ApiModel<UniformModel>) => {
      if (response.status) {
        if (this.file) {
          const toast = this.toastr.info(code.info.running_in_background, 'Uploading Attachments', {
            destroyByClick: false,
            duration: 0,
            icon: 'square',
            toastClass: 'bg-none',
            hasIcon: true,
          });
          let isError = false;
          try {
            await this.fileService.uploadFile(response.data.s3, this.file).toPromise();
          } catch (e) {
            isError = true;
            this.loading.upload = false;
            toast.close();
            this.toastr.danger(code.error.file_upload_error, code.error.error);
          }
          if (!isError) {
            toast.close();
            this.toastr.success('[Uniform] Edited!', code.success.success);
            this.onCancel();
          }
        } else {
          this.toastr.success('[Uniform] Edited!', code.success.success);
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


