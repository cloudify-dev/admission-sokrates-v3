import {Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {StoreService} from '../../../../../@core/api/store.service';
import {NbToastrService} from '@nebular/theme';
import {ApiModel} from '../../../../../@core/data/api';
import {BookModel} from '../../../../../@core/data/store-book';
import {code} from '../../../../../@core/data/code';
import {CurrencyPipe} from '@angular/common';
import {FileService} from '../../../../../@core/utils/file.service';

@Component({
  selector: 'skr-book-edit',
  templateUrl: './book-edit.component.html',
  styleUrls: ['./book-edit.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BookEditComponent implements OnInit {

  storeForm: FormGroup;
  continuityStatus: boolean = false;
  bookId = null;
  error = null;
  book: BookModel;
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

  getParams(): void {
    this.route.params.subscribe(params => {
      this.bookId = params.book_id;
      this.getBookDetail();
    });
  }

  getBookDetail(): void {
    this.loading.get_detail = true;
    this.storeService.getBookDetail(this.bookId).subscribe((response: ApiModel<BookModel>) => {
      if (response.status) {
        this.book = response.data;
        this.storeForm.patchValue({
          academic_year: this.book.academic_year,
          period_id: this.book.period_id,
          angkatan: this.book.angkatan,
          school_level_ids: this.book.school_level_ids,
          school_location_ids: this.book.school_location_ids,
          school_level_name: this.book.school_level_name,
          school_location_name: this.book.school_location_name,
          year_level_ids: this.book.year_level_ids,
          year_level_name: this.book.year_level_name,
          subject_id: this.book.subject_id,
          subject_name: this.book.subject_name,
          pathway_ids: this.book.pathway_ids,
          image: this.book.image,
          book_title: this.book.title,
          book_isbn: this.book.isbn,
          book_author: this.book.author,
          book_publisher: this.book.publisher,
          book_edition: this.book.edition,
          book_supplier: this.book.supplier,
          purchase_price: this.book.purchase_price,
          sell_price: this.book.sell_price,
          min_sell_book: this.book.min_sell,
          max_sell_book: this.book.max_sell,
          continuity: this.book.continuity,
        });

        // jangan lupa buat ganti value dari this.continuityStatus
        this.continuityStatus = this.book.continuity;

        if (this.book.attachment) {
          this.photo = this.book.attachment;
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
      academic_year: new FormControl({value: null, disabled: true}),
      period_id: new FormControl({value: null, disabled: true}),
      angkatan: new FormControl({value: null, disabled: true}),
      school_level_ids: new FormControl({value: [], disabled: true}),
      school_location_ids: new FormControl({value: [], disabled: true}),
      school_level_name: new FormControl({value: [], disabled: true}),
      school_location_name: new FormControl({value: [], disabled: true}),
      year_level_ids: new FormControl({value: [], disabled: true}),
      year_level_name: new FormControl({value: [], disabled: true}),
      subject_id: new FormControl({value: null, disabled: true}, Validators.required),
      subject_name: new FormControl({value: null, disabled: true}, Validators.required),
      pathway_ids: new FormControl({value: [], disabled: true}),
      image: new FormControl(null),
      book_title: new FormControl(null, Validators.required),
      book_isbn: new FormControl(null),
      book_author: new FormControl(null),
      book_publisher: new FormControl(null),
      book_edition: new FormControl(null),
      book_supplier: new FormControl(null),
      purchase_price: new FormControl(null),
      sell_price: new FormControl(null),
      min_sell_book: new FormControl(null),
      max_sell_book: new FormControl(null),
      continuity: new FormControl(false),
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

  onCheckContinuityToggle(item): void {
    this.storeForm.get('continuity').setValue(!!item);
    this.continuityStatus = !!item;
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

    this.storeService.editBook(this.bookId, this.storeForm.value).subscribe(async (response: ApiModel<BookModel>) => {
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
            this.toastr.success('[Book] Edited!', code.success.success);
            this.onCancel();
          }
        } else {
          this.toastr.success('[Book] Edited!', code.success.success);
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
