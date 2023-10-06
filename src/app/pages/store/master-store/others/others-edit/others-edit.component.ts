import {Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {ApiModel} from '../../../../../@core/data/api';
import {code} from '../../../../../@core/data/code';
import {StoreService} from '../../../../../@core/api/store.service';
import {NbToastrService} from '@nebular/theme';
import {CurrencyPipe} from '@angular/common';
import {OtherProductModel} from '../../../../../@core/data/store-others';
import {FileService} from '../../../../../@core/utils/file.service';

@Component({
  selector: 'skr-others-edit',
  templateUrl: './others-edit.component.html',
  styleUrls: ['./others-edit.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OthersEditComponent implements OnInit {

  storeForm: FormGroup;
  otherProductId = null;
  error = null;
  otherProduct: OtherProductModel;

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
  ) { }

  ngOnInit(): void {
    this.initForm();
    this.getParams();
  }

  initForm(): void {
    this.storeForm = new FormGroup({
      school_level_ids: new FormControl({value: [], disabled: true}),
      school_location_ids: new FormControl({value: [], disabled: true}),
      school_level_name: new FormControl({value: [], disabled: true}),
      school_location_name: new FormControl({value: [], disabled: true}),
      image: new FormControl(null),
      product_name: new FormControl(null, Validators.required),
      product_code: new FormControl(null),
      description: new FormControl(null),
      purchase_price: new FormControl(null),
      sell_price: new FormControl(null),
      min_sell: new FormControl(null),
      max_sell: new FormControl(null),
    });

    this.storeForm.valueChanges.subscribe(form => {
      if (form.purchase_price) {
        this.storeForm.patchValue({
          purchase_price: this.currencyPipe.transform(form.purchase_price.replace(/\D/g, ''), 'Rp. ', 'symbol', '1.0-0', 'id'),
        }, {emitEvent: false});
      }
      if (form.sell_price) {
        this.storeForm.patchValue({
          sell_price: this.currencyPipe.transform(form.sell_price.replace(/\D/g, ''), 'Rp. ', 'symbol', '1.0-0', 'id'),
        }, {emitEvent: false});
      }
    });
  }

  getParams(): void {
    this.route.params.subscribe(params => {
      this.otherProductId = params.other_product_id;
      this.getOtherProductDetail();
    });
  }

  getOtherProductDetail(): void {
    this.loading.get_detail = true;
    this.storeService.getOtherProductDetail(this.otherProductId).subscribe((response: ApiModel<OtherProductModel>) => {
      if (response.status) {
        this.otherProduct = response.data;
        this.storeForm.patchValue({
          school_level_ids: this.otherProduct.school_level_ids,
          school_location_ids: this.otherProduct.school_location_ids,
          school_level_name: this.otherProduct.school_level_name,
          school_location_name: this.otherProduct.school_location_name,
          image: this.otherProduct.image,
          product_name: this.otherProduct.product_name,
          product_code: this.otherProduct.product_code,
          description: this.otherProduct.description,
          purchase_price: this.otherProduct.purchase_price,
          sell_price: this.otherProduct.sell_price,
          min_sell: this.otherProduct.min_sell,
          max_sell: this.otherProduct.max_sell,
        });

        if (this.otherProduct.attachment) {
          this.photo = this.otherProduct.attachment;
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

    this.storeService.editOtherProduct(this.otherProductId, this.storeForm.value).subscribe(async (response: ApiModel<OtherProductModel>) => {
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
            this.toastr.success('[Product] Edited!', code.success.success);
            this.onCancel();
          }
        } else {
          this.toastr.success('[Product] Edited!', code.success.success);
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
