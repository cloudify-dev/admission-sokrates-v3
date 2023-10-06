import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormArray, FormControl, FormGroup, Validators } from '@angular/forms';
import { NbToastrService } from '@nebular/theme';
import { ActivatedRoute, Router } from '@angular/router';
import { LibraryService } from '../../../../@core/api/library.service';
import { FileService } from '../../../../@core/utils/file.service';
import { ApiModel } from '../../../../@core/data/api';
import { LibraryLocationModel } from '../../../../@core/data/library-location';
import { code } from '../../../../@core/data/code';
import { LibraryCategoryModel } from '../../../../@core/data/library-category';
import { LibraryFormat } from '../../../../@core/data/library-format';
import { LibraryPublisherModel } from '../../../../@core/data/library-publisher';
import { LibraryShelveModel } from '../../../../@core/data/library-shelve';
import { LibraryCollectionModel } from '../../../../@core/data/library-collection';

@Component({
  selector: 'skr-collection-edit',
  templateUrl: './collection-edit.component.html',
  styleUrls: ['./collection-edit.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CollectionEditComponent implements OnInit {
  form: FormGroup;
  error = null;
  data: LibraryCollectionModel = {};
  collectionLocations = [];
  collectionPublishers = [];
  collectionFormats = [];
  collectionCategories = [];
  collectionShelves = [];
  stocks = [];
  deletedStocks = [];
  file = null;
  collectionId: number = null;
  collectionLoading = {
    add_collection_list: false,
    get_library_location: false,
    get_library_category: false,
    get_library_format: false,
    get_library_publisher: false,
    upload_collection_photo: false,
    get_library_shelve: false,
    get_collection_detail: false,
    edit_collection_list: false,
  };

  collectionSubscriber = {
    get_library_location: null,
    add_collection_list: null,
    get_library_category: null,
    get_library_format: null,
    get_library_publisher: null,
    get_library_shelve: null,
    get_collection_detail: null,
    edit_collection_List: null,
  };

  locationId: number = null;

  constructor(
    private toast: NbToastrService,
    private router: Router,
    private route: ActivatedRoute,
    private libraryService: LibraryService,
    private ref: ChangeDetectorRef,
    private fileService: FileService,
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.getParameters();
    this.getLibraryLocations();
    this.getLibraryShelves();
  }

  initForm(): void {
    this.form = new FormGroup({
      location_id: new FormControl(null, Validators.required),
      bid: new FormControl(null, Validators.required),
      photos: new FormControl(null),
      subject: new FormControl(null),
      category_id: new FormControl(null, Validators.required),
      format_id: new FormControl(null, Validators.required),
      collection_title: new FormControl(null, Validators.required),
      collection_series_title: new FormControl(null),
      author_main: new FormControl(null, Validators.required),
      author_additional: new FormControl(null),
      editor: new FormControl(null),
      publisher_id: new FormControl(null, Validators.required),
      isbn: new FormControl(null),
      issn: new FormControl(null),
      page: new FormControl(null),
      edition: new FormControl(null),
      call_number: new FormControl(null),
      description: new FormControl(null),
      stocks: new FormArray([]),
      changeFile: new FormControl(false),
    });
  }

  onGetStocks(): FormArray {
    return this.form.get('stocks') as FormArray;
  }
  onPressStocks(data = null): FormGroup {
    return new FormGroup(
      {
        shelve_id: new FormControl(data ? data.shelve_id : null, Validators.required),
        nib: new FormControl(data ? data.nib : null, Validators.required),
        tag_id: new FormControl(data ? data.tag_id : null, Validators.required),
        price: new FormControl(data ? data.price : null, Validators.required),
        status: new FormControl(data ? data.status : null, Validators.required),
        purchase_date: new FormControl(data ? data.purchase_date : null, Validators.required),
      },
      Validators.required,
    );
  }

  onClickAddNewStocks(): void {
    this.onGetStocks().push(this.onPressStocks());
    // const stocksLength = this.onGetStocks().length;
  }
  onClickRemoveStocks(stockIndex: number): void {
    this.deletedStocks.push(this.onGetStocks().at(stockIndex).value);
    this.onGetStocks().removeAt(stockIndex);
  }

  getParameters(): void {
    this.route.params.subscribe((param) => {
      this.collectionId = param.collection_id;
      this.getCollectionDetail();
    });
    this.ref.detectChanges();
  }

  getCollectionDetail(): void {
    this.collectionLoading.get_collection_detail = true;

    if (this.collectionSubscriber.get_collection_detail) {
      this.collectionSubscriber.get_collection_detail.unsubscribe();
    }

    this.collectionSubscriber.get_collection_detail = this.libraryService.collectionDetail(this.collectionId).subscribe(
      (responses: ApiModel<LibraryCollectionModel>): void => {
        if (responses.status) {
          this.data = responses.data;
          this.locationId = this.data.location_id;
          this.form.patchValue({
            location_id: this.data.location_id,
            bid: this.data.bid,
            photos: this.data.photos,
            subject: this.data.subject,
            category_id: this.data.category_id,
            format_id: this.data.format_id,
            collection_title: this.data.collection_title,
            collection_series_title: this.data.collection_series_title,
            author_main: this.data.author_main,
            author_additional: this.data.author_additional,
            editor: this.data.editor,
            publisher_id: this.data.publisher_id,
            isbn: this.data.isbn,
            issn: this.data.issn,
            page: this.data.page,
            edition: this.data.edition,
            call_number: this.data.call_number,
            description: this.data.description,
            stocks: this.data.stocks,
          });
          this.getPhotoName();
          this.stocks = this.data.stocks;
          const stocks = this.onGetStocks();
          for (const i of this.stocks) {
            stocks.push(this.onPressStocks(i));
          }
          this.getLibraryCategories();
          this.getLibraryFormats();
          this.getLibraryPublisher();
        } else {
          this.error = responses.message;
          this.toast.danger(this.error, code.error.error);
        }
        this.collectionLoading.get_collection_detail = false;
        this.ref.detectChanges();
      },
      () => {
        this.collectionLoading.get_collection_detail = false;
        this.error = code.error.internal_server_error;
        this.toast.danger(this.error, code.error.error);
        this.ref.detectChanges();
      },
    );
  }

  getLibraryLocations(): void {
    this.collectionLoading.get_library_location = true;

    if (this.collectionSubscriber.get_library_location) {
      this.collectionSubscriber.get_library_location.unsubscribe();
    }

    this.collectionSubscriber.get_library_location = this.libraryService.locationList(null).subscribe(
      (responses: ApiModel<LibraryLocationModel[]>) => {
        if (responses.status) {
          this.collectionLocations = responses.data;
        } else {
          this.toast.danger(responses.message, code.error.error);
        }
        this.collectionLoading.get_library_location = false;
        this.ref.detectChanges();
      },
      () => {
        this.toast.danger(code.error.internal_server_error, code.error.error);
        this.collectionLoading.get_library_location = false;
        this.ref.detectChanges();
      },
    );
  }

  getLibraryCategories(): void {
    this.collectionLoading.get_library_category = true;

    if (this.collectionSubscriber.get_library_category) {
      this.collectionSubscriber.get_library_category.unsubscribe();
    }

    this.collectionSubscriber.get_library_category = this.libraryService.categoryListSelect({
      location_id : this.form.get('location_id').value,
    }).subscribe(
      (responses: ApiModel<LibraryCategoryModel[]>) => {
        if (responses.status) {
          this.collectionCategories = responses.data;
        } else {
          this.toast.danger(responses.message, code.error.error);
        }
        this.collectionLoading.get_library_category = false;
        this.ref.detectChanges();
      },
      () => {
        this.toast.danger(code.error.internal_server_error, code.error.error);
        this.collectionLoading.get_library_category = false;
        this.ref.detectChanges();
      },
    );
  }

  getLibraryFormats(): void {
    this.collectionLoading.get_library_format = true;

    if (this.collectionSubscriber.get_library_format) {
      this.collectionSubscriber.get_library_format.unsubscribe();
    }

    this.collectionSubscriber.get_library_format = this.libraryService.formatListSelect({
      location_id : this.form.get('location_id').value,
    }).subscribe(
      (responses: ApiModel<LibraryFormat[]>) => {
        if (responses.status) {
          this.collectionFormats = responses.data;
        } else {
          this.toast.danger(responses.message, code.error.error);
        }
        this.collectionLoading.get_library_format = false;
        this.ref.detectChanges();
      },
      () => {
        this.toast.danger(code.error.internal_server_error, code.error.error);
        this.collectionLoading.get_library_format = false;
        this.ref.detectChanges();
      },
    );
  }

  getLibraryPublisher(): void {
    this.collectionLoading.get_library_publisher = true;

    if (this.collectionSubscriber.get_library_publisher) {
      this.collectionSubscriber.get_library_publisher.unsubscribe();
    }

    this.collectionSubscriber.get_library_publisher = this.libraryService.publisherListSelect({
      location_id : this.form.get('location_id').value,
    }).subscribe(
      (responses: ApiModel<LibraryPublisherModel[]>) => {
        if (responses.status) {
          this.collectionPublishers = responses.data;
        } else {
          this.toast.danger(responses.message, code.error.error);
        }
        this.collectionLoading.get_library_publisher = false;
        this.ref.detectChanges();
      },
      () => {
        this.toast.danger(code.error.internal_server_error, code.error.error);
        this.collectionLoading.get_library_publisher = false;
        this.ref.detectChanges();
      },
    );
  }

  getLibraryShelves(): void {
    this.collectionLoading.get_library_shelve = true;

    if (this.collectionSubscriber.get_library_shelve) {
      this.collectionSubscriber.get_library_shelve.unsubscribe();
    }

    this.collectionSubscriber.get_library_shelve = this.libraryService.shelveList(null).subscribe(
      (responses: ApiModel<LibraryShelveModel[]>) => {
        if (responses.status) {
          this.collectionShelves = responses.data;
        } else {
          this.toast.danger(responses.message, code.error.error);
        }
        this.collectionLoading.get_library_shelve = false;
        this.ref.detectChanges();
      },
      () => {
        this.toast.danger(code.error.internal_server_error, code.error.error);
        this.collectionLoading.get_library_shelve = false;
        this.ref.detectChanges();
      },
    );
  }

  onChangeLocation(item): void {
    this.form.get('location_id').markAsTouched();
    this.form.get('location_id').setValue(item ? item.location_id : null);
  }

  onChangePublisher(item): void {
    this.form.get('publisher_id').markAsTouched();
    this.form.get('publisher_id').setValue(item ? item.publisher_id : null);
  }

  onChangeFormat(item): void {
    this.form.get('format_id').markAsTouched();
    this.form.get('format_id').setValue(item ? item.format_id : null);
  }

  onChangeCategory(item): void {
    this.form.get('category_id').markAsTouched();
    this.form.get('category_id').setValue(item ? item.category_id : null);
  }

  onChangeShelve(item, index): void {
    const shelveId = this.form.get('stocks') as FormArray;
    shelveId
      .at(index)
      .get('shelve_id')
      .setValue(item ? item.shelve_id : null);
  }

  onChangeFile(item): void {
    if (item.target.files.length > 0) {
      const name = item.target.files[0].name;
      const params = { name: name, type: item.target.files[0].type };
      this.form.controls['photos'].setValue(params);
      this.file = item.target.files[0];
      document.getElementById('photos_name').textContent = name;
    }
    this.form.controls['changeFile'].setValue(true);
  }

  getPhotoName() {
    if (this.data.photos.name) {
      document.getElementById('photos_name').textContent = this.data.photos.name;
    } else {
      document.getElementById('photos_name').textContent = 'No Image';
    }
  }

  onSave(): void {
    this.collectionLoading.edit_collection_list = true;

    if (this.collectionSubscriber.edit_collection_List) {
      this.collectionSubscriber.edit_collection_List.unsubscribe();
    }

    this.form.addControl('deleted_stocks', new FormControl(this.deletedStocks));

    this.collectionSubscriber.edit_collection_List = this.libraryService
      .collectionEdit(this.form.value, this.collectionId)
      .subscribe(
        async (responses: ApiModel<LibraryCollectionModel>) => {
          if (responses.status) {
            let isError = false;
            if (this.form.controls['changeFile'].value) {
              const toast = this.toast.info(code.info.running_in_background, 'Uploading Photo in Collection', {
                destroyByClick: false,
                duration: 0,
                icon: 'square',
                toastClass: 'bg-none',
                hasIcon: true,
              });

              try {
                await this.fileService.uploadFile(responses.data.s3, this.file).toPromise();
              } catch (e) {
                isError = true;
                this.collectionLoading.upload_collection_photo = false;
                toast.close();
                this.toast.danger(code.error.file_upload_error, code.error.error);
              }
              toast.close();
            }

            if (!isError) {
              this.toast.success('Collection Successfully Edited', code.success.success);
              this.router.navigate(['../../'], { relativeTo: this.route });
            }
          } else {
            this.error = responses.message;
            this.toast.danger(responses.message, code.error.error);
          }
          this.collectionLoading.edit_collection_list = false;
          this.ref.detectChanges();
        },
        () => {
          this.error = code.error.internal_server_error;
          this.collectionLoading.edit_collection_list = false;
          this.toast.danger(this.error, code.error.error);
          this.ref.detectChanges();
        },
      );
  }
}
