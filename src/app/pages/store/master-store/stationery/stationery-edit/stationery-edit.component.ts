import {Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef} from '@angular/core';
import {FormArray, FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {StoreService} from '../../../../../@core/api/store.service';
import {NbToastrService} from '@nebular/theme';
import {CurrencyPipe} from '@angular/common';
import {ApiModel} from '../../../../../@core/data/api';
import {code} from '../../../../../@core/data/code';
import {StationeryModel} from '../../../../../@core/data/store-stationery';
import {FileService} from '../../../../../@core/utils/file.service';

@Component({
  selector: 'skr-stationery-edit',
  templateUrl: './stationery-edit.component.html',
  styleUrls: ['./stationery-edit.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StationeryEditComponent implements OnInit {

  storeForm: FormGroup;
  stationeryId = null;
  error = null;
  stationery: StationeryModel;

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

  getParams(): void {
    this.route.params.subscribe(params => {
      this.stationeryId = params.stationery_id;
      this.getStationeryDetail();
    });
  }

  getStationeryDetail(): void {
    this.loading.get_detail = true;
    this.storeService.getStationeryDetail(this.stationeryId).subscribe((response: ApiModel<StationeryModel>) => {
      if (response.status) {
        this.stationery = response.data;
        this.storeForm.patchValue({
          school_level_ids: this.stationery.school_level_ids,
          school_location_ids: this.stationery.school_location_ids,
          school_level_name: this.stationery.school_level_name,
          school_location_name: this.stationery.school_location_name,
          stationery_type: this.stationery.stationery_type,
          image: this.stationery.image,
          product_name: this.stationery.product_name,
          product_code: this.stationery.product_code,
          brand: this.stationery.brand,
          description: this.stationery.description,
          purchase_price: this.stationery.purchase_price,
          sell_price: this.stationery.sell_price,
          min_sell: this.stationery.min_sell,
          max_sell: this.stationery.max_sell,
        });
        if (this.stationery.attachment) {
          this.photo = this.stationery.attachment;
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

  initForm(): void {
    this.storeForm = new FormGroup({
      school_level_ids: new FormControl([]),
      school_location_ids: new FormControl([]),
      school_level_name: new FormControl({value: [], disabled: true}),
      school_location_name: new FormControl({value: [], disabled: true}),
      stationery_type_id: new FormControl({value: null, disabled: true}),
      stationery_type: new FormControl({value: null, disabled: true}, Validators.required),
      product_name: new FormControl(null, Validators.required),
      product_code: new FormControl(null),
      brand: new FormControl(null),
      description: new FormControl(null),
      purchase_price: new FormControl(null),
      sell_price: new FormControl(null),
      min_sell: new FormControl(null),
      max_sell: new FormControl(null),
      image: new FormControl(null),
    });

    // replace(/\D/g, '') --> menghilangkan semua karakter kecuali tipe data number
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
//     this.storeForm.value.purchase_price = +this.storeForm.value.purchase_price.replace(/\D/g, '');
//     this.storeForm.value.sell_price = +this.storeForm.value.sell_price.replace(/\D/g, '');

    this.storeService.editStationery(this.stationeryId, this.storeForm.value).subscribe(async (response: ApiModel<StationeryModel>) => {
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
            this.toastr.success('[Stationery] Edited!', code.success.success);
            this.onCancel();
          }
        } else {
          this.toastr.success('[Stationery] Edited!', code.success.success);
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
