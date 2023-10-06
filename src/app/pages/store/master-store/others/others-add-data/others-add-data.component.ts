import {Component, OnInit, ChangeDetectionStrategy} from '@angular/core';
import {FormArray, FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {StoreService} from '../../../../../@core/api/store.service';
import {CurrencyPipe} from '@angular/common';
import {ApiModel} from '../../../../../@core/data/api';
import {code} from '../../../../../@core/data/code';
import {OtherProductModel} from '../../../../../@core/data/store-others';
import {FileService} from '../../../../../@core/utils/file.service';

@Component({
  selector: 'skr-others-add-data',
  templateUrl: './others-add-data.component.html',
  styleUrls: ['./others-add-data.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OthersAddDataComponent implements OnInit {

  storeForm: FormGroup;
  file = null;

  loading = {
    save: false,
    upload: false,
  };

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private toastr: NbToastrService,
    private storeService: StoreService,
    private currencyPipe: CurrencyPipe,
    private fileService: FileService,
  ) {
  }

  ngOnInit(): void {
    this.initForm();
  }

  initForm(): void {
    this.storeForm = new FormGroup({
      school_level_ids: new FormControl([]),
      school_location_ids: new FormControl([]),
      other_products: new FormArray([]),
      min_sell: new FormControl(null),
      max_sell: new FormControl(null),
    });

    const other_products = this.onGetOtherProducts();
    other_products.push(this.onPushOtherProducts());

    other_products.at(0).valueChanges.subscribe(form => {
      if (form.purchase_price) {
        other_products.at(0).patchValue({
          purchase_price: this.currencyPipe.transform(form.purchase_price.replace(/\D/g, ''), 'Rp. ', 'symbol', '1.0-0', 'id'),
        }, {emitEvent: false});
      }
      if (form.sell_price) {
        other_products.at(0).patchValue({
          sell_price: this.currencyPipe.transform(form.sell_price.replace(/\D/g, ''), 'Rp. ', 'symbol', '1.0-0', 'id'),
        }, {emitEvent: false});
      }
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

  onGetOtherProducts(): FormArray {
    return this.storeForm.get('other_products') as FormArray;
  }

  onPushOtherProducts(): FormGroup {
    return new FormGroup({
      image: new FormControl(null),
      file: new FormControl(null),
      product_name: new FormControl(null, Validators.required),
      product_code: new FormControl(null),
      description: new FormControl(null),
      purchase_price: new FormControl(null),
      sell_price: new FormControl(null),
    });
  }

  patchCurrencyType(): void {
    const index = this.onGetOtherProducts().length - 1;
    this.onGetOtherProducts().at(index).valueChanges.subscribe(form => {
      if (form.purchase_price) {
        this.onGetOtherProducts().at(index).patchValue({
          purchase_price: this.currencyPipe.transform(form.purchase_price.replace(/\D/g, ''), 'Rp. ', 'symbol', '1.0-0', 'id'),
        }, {emitEvent: false});
      }
      if (form.sell_price) {
        this.onGetOtherProducts().at(index).patchValue({
          sell_price: this.currencyPipe.transform(form.sell_price.replace(/\D/g, ''), 'Rp. ', 'symbol', '1.0-0', 'id'),
        }, {emitEvent: false});
      }
    });
  }

  onAddPhoto(event, otherProductIndex): void {
    if (event.target.files.length > 0) {
      const name = event.target.files[0].name;
      const params = {name: name, type: event.target.files[0].type };
      this.onGetOtherProducts().at(otherProductIndex).get('file').setValue(event.target.files[0]);
      this.onGetOtherProducts().at(otherProductIndex).get('image').setValue(params);
    } else {
      this.onGetOtherProducts().at(otherProductIndex).get('file').setValue(null);
    }
  }

  onClickAddNewOtherProduct(): void {
    this.onGetOtherProducts().push(this.onPushOtherProducts());
    this.patchCurrencyType();
  }

  onClickRemoveOtherProduct(otherProductIndex: number): void {
    this.onGetOtherProducts().removeAt(otherProductIndex);
  }

  onCancel(): void {
    this.router.navigate(['../'], {relativeTo: this.route});
  }

  onSubmit(): void {
    this.loading.save = true;
    // for (let productIndex = 0; productIndex < this.onGetOtherProducts().length; productIndex++) {
    //   this.onGetOtherProducts().at(productIndex).value.purchase_price = +this.onGetOtherProducts().at(productIndex).value.purchase_price.replace(/\D/g, '');
    //   this.onGetOtherProducts().at(productIndex).value.sell_price = +this.onGetOtherProducts().at(productIndex).value.sell_price.replace(/\D/g, '');
    // }

    this.storeService.addOtherProduct(this.storeForm.value).subscribe(async (response: ApiModel<OtherProductModel>) => {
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
          for (let i = 0; i < this.onGetOtherProducts().length; i++) {
            if (this.onGetOtherProducts().at(i).get('file').value) {
              await this.fileService.uploadFile(response.data.s3[link], this.onGetOtherProducts().at(i).get('file').value).toPromise();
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
          this.toastr.success('[Product(s)] Added!', code.success.success);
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
