import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {FormArray, FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {StoreService} from '../../../../../@core/api/store.service';
import {CurrencyPipe} from '@angular/common';
import {FileService} from '../../../../../@core/utils/file.service';
import {code} from '../../../../../@core/data/code';
import {ApiModel} from '../../../../../@core/data/api';
import {UniformModel} from '../../../../../@core/data/store-uniform';

@Component({
  selector: 'skr-uniform-add-data',
  templateUrl: './uniform-add-data.component.html',
  styleUrls: ['./uniform-add-data.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UniformAddDataComponent implements OnInit {

  storeForm: FormGroup;
  allUniformSizesChecked = false;
  uniformTypes = [];
  colValue = 4;

  loading = {
    get_uniform_types: false,
    save: false,
    upload: false,
  };

  subscriber = {
    get_uniform_types: null,
  };

  selectGender = [
    {
      gender_id: 1,
      gender_name: 'Male',
    },
    {
      gender_id: 2,
      gender_name: 'Female',
    },
    {
      gender_id: 3,
      gender_name: 'Unisex',
    },
  ];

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
    this.getUniformTypes();
    this.initForm();
  }

  initForm(): void {
    this.storeForm = new FormGroup({
      school_level_ids: new FormControl([]),
      school_location_ids: new FormControl([]),
      uniforms: new FormArray([]),
      min_sell: new FormControl(null),
      max_sell: new FormControl(null),
    });

    const uniforms = this.onGetUniforms();
    uniforms.push(this.onPushUniforms());

    const measure_categories = this.onGetMeasureCategories(0);
    measure_categories.push(this.onPushMeasureCategories());
  }

  getUniformTypes(): void {
    this.loading.get_uniform_types = true;

    if (this.subscriber.get_uniform_types) {
      this.subscriber.get_uniform_types.unsubscribe();
    }

    this.subscriber.get_uniform_types = this.storeService.getUniformTypeList(null).subscribe(response => {
      if (response.status) {
        this.uniformTypes = response.data;
      } else {
        this.toastr.danger(response.message, code.error.error);
      }
      this.loading.get_uniform_types = false;
      this.ref.detectChanges();
    }, error => {
      this.loading.get_uniform_types = false;
      this.ref.detectChanges();
    });
  }

  onChangeSchoolLevelAndLocation(item): void {
    if (item) {
      const schoolLevelIds = item.map(i => i.school_level_id);
      const schoolLocationIds = item.map(i => i.school_location_id);

      this.storeForm.get('school_level_ids').setValue(schoolLevelIds.length === 0 ? [] : schoolLevelIds);
      this.storeForm.get('school_location_ids').setValue(schoolLocationIds.length === 0 ? [] : schoolLocationIds);
    } else {
      this.storeForm.get('school_level_ids').setValue([]);
      this.storeForm.get('school_location_ids').setValue([]);
    }
  }

  onChangeUniformType(uniformIndex, item): void {
    this.onGetUniforms().at(uniformIndex).get('uniform_type_id').setValue(item ? item.uniform_type_id : null);
    this.onGetUniforms().at(uniformIndex).get('uniform_type').setValue(item ? item.uniform_type : null);

    if (this.onGetUniforms().at(uniformIndex).get('uniform_type_id')
      && this.onGetUniforms().at(uniformIndex).get('uniform_type_id').value !== null) {
      this.onGetUniforms().at(uniformIndex).get('select_status').setValue(true);
      this.onGetUniforms().at(uniformIndex).get('uniform_type_touched').setValue(true);
      this.onGetUniforms().at(uniformIndex).get('col_size').setValue(6);
    } else {
      this.onGetUniforms().at(uniformIndex).get('select_status').setValue(false);
      this.onGetUniforms().at(uniformIndex).get('col_size').setValue(4);
    }

    this.ref.detectChanges();
  }

  onInputUniformType(uniformIndex): void {
    if (this.onGetUniforms().at(uniformIndex).get('uniform_type')
      && this.onGetUniforms().at(uniformIndex).get('uniform_type').value !== '') {
      this.onGetUniforms().at(uniformIndex).get('input_status').setValue(true);
      this.onGetUniforms().at(uniformIndex).get('uniform_type_touched').setValue(true);
      this.onGetUniforms().at(uniformIndex).get('col_size').setValue(6);
    } else {
      this.onGetUniforms().at(uniformIndex).get('input_status').setValue(false);
      this.onGetUniforms().at(uniformIndex).get('col_size').setValue(4);
    }
    this.ref.detectChanges();
  }

  onChangeGender(uniformIndex, item): void {
    this.onGetUniforms().at(uniformIndex).get('gender').setValue(item ? item.gender_name : null);
    this.ref.detectChanges();
  }

  onAddPhoto(event, uniformIndex): void {
    if (event.target.files.length > 0) {
      const name = event.target.files[0].name;
      const params = {name: name, type: event.target.files[0].type };
      this.onGetUniforms().at(uniformIndex).get('file').setValue(event.target.files[0]);
      this.onGetUniforms().at(uniformIndex).get('image').setValue(params);
    } else {
      this.onGetUniforms().at(uniformIndex).get('file').setValue(null);
    }
  }

  onGetUniforms(): FormArray {
    return this.storeForm.get('uniforms') as FormArray;
  }

  onPushUniforms(): FormGroup {
    return new FormGroup({
      select_status: new FormControl(false),
      input_status: new FormControl(false),
      product_name: new FormControl(null, Validators.required),
      uniform_type_id: new FormControl(null),
      uniform_type: new FormControl(null, Validators.required),
      col_size: new FormControl(4),
      uniform_type_touched: new FormControl(false),
      gender: new FormControl(null),
      image: new FormControl(null),
      file: new FormControl(null),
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
      measure_categories: new FormArray([]),
    });
  }

  onGetMeasureCategories(uniformIndex: number): FormArray {
    return this.onGetUniforms().at(uniformIndex).get('measure_categories') as FormArray;
  }

  onPushMeasureCategories(): FormGroup {
    return new FormGroup({
      measurement_category: new FormControl(null),
      measure_size_XS: new FormControl(null),
      measure_size_S: new FormControl(null),
      measure_size_M: new FormControl(null),
      measure_size_L: new FormControl(null),
      measure_size_XL: new FormControl(null),
      measure_size_2XL: new FormControl(null),
      measure_size_3XL: new FormControl(null),
      measure_size_4XL: new FormControl(null),
      measure_size_5XL: new FormControl(null),
    });
  }

  onClickAddNewMeasureCategory(uniformIndex: number): void {
    this.onGetMeasureCategories(uniformIndex).push(this.onPushMeasureCategories());
  }

  onClickRemoveMeasureCategory(uniformIndex: number): void {
    const MeasureCategoriesLength = this.onGetMeasureCategories(uniformIndex).length;
    this.onGetMeasureCategories(uniformIndex).removeAt(MeasureCategoriesLength - 1);
  }

  onClickAddNewUniform(): void {
    this.onGetUniforms().push(this.onPushUniforms());

    const uniformsLength = this.onGetUniforms().length;
    this.onClickAddNewMeasureCategory(uniformsLength - 1);
  }

  onClickRemoveUniform(): void {
    const uniformsLength = this.onGetUniforms().length;
    this.onGetUniforms().removeAt(uniformsLength - 1);
  }

  validateCheckedUniformSizes(uniformIndex): void {
    this.allUniformSizesChecked = !this.onGetUniforms().at(uniformIndex).get('uniform_sizes').value.find(uniformSize => !uniformSize.is_checked);

    const checkedUniformSizes = [];
    for (let i = 0; i < this.onGetUniforms().at(uniformIndex).get('uniform_sizes').value.length; i++) {
      checkedUniformSizes.push(this.onGetUniforms().at(uniformIndex).get('uniform_sizes').value[i]);
    }
    this.onGetUniforms().at(uniformIndex).get('uniform_sizes').markAsTouched();
    this.onGetUniforms().at(uniformIndex).get('uniform_sizes').setValue(checkedUniformSizes);
  }

  onCheckUniformSize(checked, name, uniformIndex): void {
    this.onGetUniforms().at(uniformIndex).get('uniform_sizes').value.find(uniformSize => uniformSize.size === name).is_checked = checked;
    this.validateCheckedUniformSizes(uniformIndex);
  }

  onCheckAllUniformSizes(checked, uniformIndex): void {
    this.onGetUniforms().at(uniformIndex).get('uniform_sizes').value.forEach(uniformSize => uniformSize.is_checked = checked);
    this.validateCheckedUniformSizes(uniformIndex);
  }

  // onInputData ini keperluan untuk mencari variabel is_last == true untuk validasi setSamePrice
  onInputData(uniformSizeIndex, uniformIndex): void {
    // cari index yang value sebelumnya dari is_last adalah true
    for (let i = 0; i < this.onGetUniforms().at(uniformIndex).get('uniform_sizes').value.length; i++) {
      if (this.onGetUniforms().at(uniformIndex).get('uniform_sizes').value[i].is_last) {
        // kalau ketemu, ubah value is_last index sebelumnya tersebut menjadi false
        this.onGetUniforms().at(uniformIndex).get('uniform_sizes').value[i].is_last = false;
        break;
      }
    }

    // ubah value dari index uniform_sizes yang kena trigger jadi true
    this.onGetUniforms().at(uniformIndex).get('uniform_sizes').value[uniformSizeIndex].is_last = true;

    this.ref.detectChanges();
  }

  onInputRealTime(uniformIndex, uniformSizeIndex): void {
    const price = this.onGetUniforms().at(uniformIndex).get('uniform_sizes').value[uniformSizeIndex].price;

    if (price) {
      this.onGetUniforms().at(uniformIndex).get('uniform_sizes').value[uniformSizeIndex].price = this.currencyPipe.transform(price.replace(/\D/g, ''), 'Rp. ', 'symbol', '1.0-0', 'id');

      this.ref.detectChanges();

    }
  }

  onSetSamePrice(checked, uniformIndex): void {
    this.onGetUniforms().at(uniformIndex).get('uniform_sizes').value.forEach(uniformPrice => uniformPrice.is_set_same_price = checked);

    let setSamePrice = 0;
    for (let i = 0; i < this.onGetUniforms().at(uniformIndex).get('uniform_sizes').value.length; i++) {
      if (this.onGetUniforms().at(uniformIndex).get('uniform_sizes').value[i].is_checked
        && this.onGetUniforms().at(uniformIndex).get('uniform_sizes').value[i].is_last) {
        setSamePrice = this.onGetUniforms().at(uniformIndex).get('uniform_sizes').value[i].price;
        break;
      }
    }

    for (let i = 0; i < this.onGetUniforms().at(uniformIndex).get('uniform_sizes').value.length; i++) {
      if (this.onGetUniforms().at(uniformIndex).get('uniform_sizes').value[i].is_checked) {
        this.onGetUniforms().at(uniformIndex).get('uniform_sizes').value[i].price = setSamePrice;
      }
    }
  }

  onCancel(): void {
    this.router.navigate(['../'], {relativeTo: this.route});
  }

  onSubmit(): void {
    this.loading.save = true;
    // for (let uniformIndex = 0; uniformIndex < this.onGetUniforms().length; uniformIndex++) {
    //   for (let measureCategoryIndex = 0; measureCategoryIndex < this.onGetMeasureCategories(uniformIndex).length; measureCategoryIndex++) {
    //     this.onGetUniforms().at(uniformIndex).get('uniform_sizes').value.purchase_price = +this.onGetMeasureCategories(uniformIndex).at(measureCategoryIndex).value.purchase_price.replace(/\D/g, '');
    // }
    // console.log(this.storeForm.value);

    this.storeService.addUniform(this.storeForm.value).subscribe(async (response: ApiModel<UniformModel>) => {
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
          for (let i = 0; i < this.onGetUniforms().length; i++) {
            if (this.onGetUniforms().at(i).get('file').value) {
              await this.fileService.uploadFile(response.data[link], this.onGetUniforms().at(i).get('file').value).toPromise();
              link++;
            }
          }
        } catch (e) {
          isError = true;
          this.loading.upload = false;
          toast.close();
          this.toastr.danger(code.error.file_upload_error, code.error.error);
        } if (!isError) {
          toast.close();
          this.toastr.success('[Uniform] Added!', code.success.success);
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
