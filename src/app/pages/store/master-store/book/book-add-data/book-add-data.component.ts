import {Component, OnInit, ChangeDetectionStrategy} from '@angular/core';
import {FormArray, FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {StoreService} from '../../../../../@core/api/store.service';
import {ApiModel} from '../../../../../@core/data/api';
import {BookModel} from '../../../../../@core/data/store-book';
import {code} from '../../../../../@core/data/code';
import {CurrencyPipe} from '@angular/common';
import {FileService} from '../../../../../@core/utils/file.service';

@Component({
  selector: 'skr-book-add-data',
  templateUrl: './book-add-data.component.html',
  styleUrls: ['./book-add-data.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BookAddDataComponent implements OnInit {

  storeForm: FormGroup;
  continuityStatus: boolean = false;
  file = null;
  photos: any = null;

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
  ) {}

  ngOnInit(): void {
    this.initForm();
  }

  initForm(): void {
    this.storeForm = new FormGroup({
      academic_year: new FormControl(null),
      period_id: new FormControl(null),
      angkatan: new FormControl(null),
      school_level_id: new FormControl(null),
      school_location_id: new FormControl(null),
      // kalau pakai school location multiple, uncomment codingan di bawah
      // school_level_ids: new FormControl([]),
      // school_location_ids: new FormControl([]),
      // year_level_ids: new FormControl([]),
      subjects: new FormArray([]),
      // pathway_ids: new FormControl([]),
      min_sell_book: new FormControl(null),
      max_sell_book: new FormControl(null),
      continuity: new FormControl(false),
    });

    const subjects = this.onGetSubjects();
    subjects.push(this.onPushSubjects());

    const books = this.onGetBooks(0);
    books.push(this.onPushBooks());

    // replace(/\D/g, '') --> menghilangkan semua karakter kecuali tipe data number
    books.at(0).valueChanges.subscribe(form => {
      if (form.purchase_price) {
        books.at(0).patchValue({
          purchase_price: this.currencyPipe.transform(form.purchase_price.replace(/\D/g, ''), 'Rp. ', 'symbol', '1.0-0', 'id'),
        }, {emitEvent: false});
      }
      if (form.sell_price) {
        books.at(0).patchValue({
          sell_price: this.currencyPipe.transform(form.sell_price.replace(/\D/g, ''), 'Rp. ', 'symbol', '1.0-0', 'id'),
        }, {emitEvent: false});
      }
    });
  }

  onChangeAcademicYear(item): void {
    this.storeForm.get('academic_year').setValue(item ? item.academic_year : null);
    this.storeForm.get('period_id').setValue(item ? item.period_id : null);
    this.storeForm.get('angkatan').setValue(item ? item.angkatan : null);

    this.storeForm.get('school_level_id').setValue(null);
    this.storeForm.get('school_location_id').setValue(null);

    // kalau pakai school location multiple, uncomment codingan di bawah
    // this.storeForm.get('school_level_ids').setValue([]);
    // this.storeForm.get('school_location_ids').setValue([]);
    // this.storeForm.get('year_level_ids').setValue([]);
  }

  onChangeSchoolLevelAndLocation(item): void {
    if (item) {
      this.storeForm.get('school_level_id').setValue(item ? item.school_level_id : null);
      this.storeForm.get('school_location_id').setValue(item ? item.school_location_id : null);

      // kalau pakai school location multiple, uncomment codingan di bawah
      // const schoolLevelIds = item.map(i => i.school_level_id);
      // const schoolLocationIds = item.map(i => i.school_location_id);
      //
      // this.storeForm.get('school_level_ids').setValue(schoolLevelIds.length === 0 ? [] : schoolLevelIds);
      // this.storeForm.get('school_location_ids').setValue(schoolLocationIds.length === 0 ? [] : schoolLocationIds);
      //
      // this.storeForm.get('year_level_ids').setValue([]);
    } else {
      this.storeForm.get('school_level_id').setValue(null);
      this.storeForm.get('school_location_id').setValue(null);
    }
  }

  // onChangeYearLevel(item): void {
  //   const yearLevelIds = item.map(i => i.year_level_id);
  //   this.storeForm.get('year_level_ids').setValue(yearLevelIds.length === 0 ? [] : yearLevelIds);
  //
  //   const pathwayIds = item.map(i => i.pathway_id);
  //   this.storeForm.get('pathway_ids').setValue(pathwayIds.length === 0 ? [] : pathwayIds);
  // }

  onChangeSubject(item, subjectIndex): void {
    if (item) {
      this.onGetSubjects().at(subjectIndex).get('subject_id').setValue(item ? item.subject_id : null);
      this.onGetSubjects().at(subjectIndex).get('year_level_id').setValue(item ? item.year_level_id : null);
      this.onGetSubjects().at(subjectIndex).get('pathway_id').setValue(item ? item.pathway_id : null);
      this.onGetSubjects().at(subjectIndex).get('subject_info').setValue(item.group_by_year_level);
      this.onGetSubjects().at(subjectIndex).get('subject_touched').setValue(true);
    } else {
      this.onGetSubjects().at(subjectIndex).get('subject_id').setValue(null);
      this.onGetSubjects().at(subjectIndex).get('year_level_id').setValue(null);
      this.onGetSubjects().at(subjectIndex).get('pathway_id').setValue(null);
      this.onGetSubjects().at(subjectIndex).get('subject_info').setValue(null);
    }
  }

  onCheckContinuityToggle(status): void {
    this.storeForm.get('continuity').setValue(!!status);
    this.continuityStatus = !!status;
  }

  onGetSubjects(): FormArray {
    return this.storeForm.get('subjects') as FormArray;
  }

  onPushSubjects(): FormGroup {
    return new FormGroup({
      subject_id: new FormControl(null, Validators.required),
      year_level_id: new FormControl(null),
      pathway_id: new FormControl(null),
      subject_info: new FormControl(null),
      subject_touched: new FormControl(false),
      books: new FormArray([]),
    });
  }

  onGetBooks(subjectIndex: number): FormArray {
    return this.onGetSubjects().at(subjectIndex).get('books') as FormArray;
  }

  onPushBooks(): FormGroup {
    return new FormGroup({
      image: new FormControl(null),
      book_title: new FormControl(null, Validators.required),
      book_author: new FormControl(null),
      book_edition: new FormControl(null),
      book_isbn: new FormControl(null),
      book_publisher: new FormControl(null),
      book_supplier: new FormControl(null),
      purchase_price: new FormControl(null),
      sell_price: new FormControl(null),
      file: new FormControl(null),
    });
  }

  patchCurrencyType(subjectIndex: number): void {
    const index = this.onGetBooks(subjectIndex).length - 1;
    this.onGetBooks(subjectIndex).at(index).valueChanges.subscribe(form => {
      if (form.purchase_price) {
        this.onGetBooks(subjectIndex).at(index).patchValue({
          purchase_price: this.currencyPipe.transform(form.purchase_price.replace(/\D/g, ''), 'Rp. ', 'symbol', '1.0-0', 'id'),
        }, {emitEvent: false});
      }
      if (form.sell_price) {
        this.onGetBooks(subjectIndex).at(index).patchValue({
          sell_price: this.currencyPipe.transform(form.sell_price.replace(/\D/g, ''), 'Rp. ', 'symbol', '1.0-0', 'id'),
        }, {emitEvent: false});
      }
    });
  }

  onClickAddNewBook(subjectIndex: number): void {
    this.onGetBooks(subjectIndex).push(this.onPushBooks());
    this.patchCurrencyType(subjectIndex);
  }

  onClickRemoveBook(subjectIndex: number): void {
    const booksLength = this.onGetBooks(subjectIndex).length;
    this.onGetBooks(subjectIndex).removeAt(booksLength - 1);
  }

  onClickAddNewSubject(): void {
    this.onGetSubjects().push(this.onPushSubjects());

    const subjectsLength = this.onGetSubjects().length;
    this.onClickAddNewBook(subjectsLength - 1);
  }

  onClickRemoveSubject(): void {
    const subjectsLength = this.onGetSubjects().length;
    this.onGetSubjects().removeAt(subjectsLength - 1);
  }

  onAddPhoto(event, bookIndex, subjectIndex): void {
    if (event.target.files.length > 0) {
      const name = event.target.files[0].name;
      const params = {name: name, type: event.target.files[0].type };
      this.onGetBooks(subjectIndex).at(bookIndex).get('file').setValue(event.target.files[0]);
      this.onGetBooks(subjectIndex).at(bookIndex).get('image').setValue(params);
      this.file = event.target.files[0];
    } else {
      this.onGetBooks(subjectIndex).at(bookIndex).get('file').setValue(null);
    }
  }

  onCancel(): void {
    this.router.navigate(['../'], {relativeTo: this.route});
  }

  onSubmit(): void {
    this.loading.save = true;
    // for (let subjectIndex = 0; subjectIndex < this.onGetSubjects().length; subjectIndex++) {
    //   for (let bookIndex = 0; bookIndex < this.onGetBooks(subjectIndex).length; bookIndex++) {
    //     this.onGetBooks(subjectIndex).at(bookIndex).value.purchase_price = +this.onGetBooks(subjectIndex).at(bookIndex).value.purchase_price.replace(/\D/g, '');
    //     this.onGetBooks(subjectIndex).at(bookIndex).value.sell_price = +this.onGetBooks(subjectIndex).at(bookIndex).value.sell_price.replace(/\D/g, '');
    //   }
    // }

    this.storeService.addBook(this.storeForm.value).subscribe(async (response: ApiModel<BookModel>) => {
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
          for (let i = 0; i < this.onGetSubjects().length; i++) {
            for (let j = 0; j < this.onGetBooks(i).length; j++) {
              if (this.onGetBooks(i).at(j).get('file').value) {
                await this.fileService.uploadFile(response.data.s3[link], this.onGetBooks(i).at(j).get('file').value).toPromise();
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
          this.toastr.success('[Book] Added!', code.success.success);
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
