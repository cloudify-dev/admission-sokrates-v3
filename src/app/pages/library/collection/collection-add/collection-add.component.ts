import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormArray, FormControl, FormGroup, Validators } from '@angular/forms';
import { NbToastrService } from '@nebular/theme';
import { ActivatedRoute, Router } from '@angular/router';
import { LibraryService } from '../../../../@core/api/library.service';
import { ApiModel } from '../../../../@core/data/api';
import { LibraryLocationModel } from '../../../../@core/data/library-location';
import { code } from '../../../../@core/data/code';
import { LibraryCategoryModel } from '../../../../@core/data/library-category';
import { LibraryFormat } from '../../../../@core/data/library-format';
import { LibraryPublisherModel } from '../../../../@core/data/library-publisher';
import { LibraryCollectionModel } from '../../../../@core/data/library-collection';
import { FileService } from '../../../../@core/utils/file.service';
import { LibraryShelveModel } from '../../../../@core/data/library-shelve';

@Component({
  selector: 'skr-collection-add',
  templateUrl: './collection-add.component.html',
  styleUrls: ['./collection-add.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CollectionAddComponent implements OnInit {
  form: FormGroup;
  collectionLocations = [];
  collectionPublishers = [];
  collectionFormats = [];
  collectionCategories = [];
  collectionShelves = [];
  file = {};
  isPhoto: boolean = false;
  location: {} = {};

  collectionLoading = {
    add_collection_list: false,
    get_library_location: false,
    get_library_category: false,
    get_library_format: false,
    get_library_publisher: false,
    upload_collection_photo: false,
    get_library_shelve: false,
  };

  collectionSubscriber = {
    get_library_location: null,
    add_collection_list: null,
    get_library_category: null,
    get_library_format: null,
    get_library_publisher: null,
    get_library_shelve: null,
  };

  condition: string[] = ['Available', 'Tandon', 'Lost', 'Damage'];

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
    this.getLibraryLocations();
  }

  initForm(): void {
    this.form = new FormGroup({
      location_id: new FormControl(null, Validators.required),
      bid: new FormControl(null, Validators.required),
      photos: new FormControl({}),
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
    });
    const stocks = this.onGetStocks();
    stocks.push(this.onPressStocks());
    document.getElementById('photo_name').textContent = 'No Image';
  }

  onGetStocks(): FormArray {
    return this.form.get('stocks') as FormArray;
  }
  onPressStocks(): FormGroup {
    return new FormGroup(
      {
        shelve_id: new FormControl(null, Validators.required),
        nib: new FormControl(null, Validators.required),
        tag_id: new FormControl(null, Validators.required),
        price: new FormControl(null, Validators.required),
        status: new FormControl(null, Validators.required),
        purchase_date: new FormControl(null, Validators.required),
      },
      Validators.required,
    );
  }

  onClickAddNewStocks(): void {
    this.onGetStocks().push(this.onPressStocks());
    // const stocksLength = this.onGetStocks().length;
  }
  onClickRemoveStocks(stockIndex: number): void {
    this.onGetStocks().removeAt(stockIndex);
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

    this.collectionSubscriber.get_library_category = this.libraryService.categoryListSelect(this.location).subscribe(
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

    this.collectionSubscriber.get_library_format = this.libraryService.formatListSelect(this.location).subscribe(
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

    this.collectionSubscriber.get_library_publisher = this.libraryService.publisherListSelect(this.location).subscribe(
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
    const locationIdForShelve: number = this.form.get('location_id').value;
    this.collectionLoading.get_library_shelve = true;

    if (this.collectionSubscriber.get_library_shelve) {
      this.collectionSubscriber.get_library_shelve.unsubscribe();
    }

    this.collectionSubscriber.get_library_shelve = this.libraryService.shelveListSelect(this.location).subscribe(
      (responses: ApiModel<LibraryShelveModel[]>) => {
        if (responses.status) {
          for (let i = 0; i < responses.data.length; i++) {
            if (responses.data[i].location_id === locationIdForShelve)
            this.collectionShelves.push(responses.data[i]);
          }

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
    this.location = {
      location_id: this.form.get('location_id').value,
    };
    this.getLibraryShelves();
    this.getLibraryCategories();
    this.getLibraryFormats();
    this.getLibraryPublisher();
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

  onChangeStockPurchaseDate(item, index) {
    this.onGetStocks().at(index).get('purchase_date').markAsTouched();
    this.onGetStocks().at(index).get('purchase_date').setValue(item ? new Date(item) : null);
  }

  onChangeFile(item): void {
    if (item.target.files.length > 0) {
      const name = item.target.files[0].name;
      const params = { name: name, type: item.target.files[0].type };
      this.form.controls['photos'].setValue(params);
      this.file = item.target.files[0];
      document.getElementById('photo_name').textContent = name;
      this.isPhoto = true;
    }
  }

  onSave(): void {
    this.collectionLoading.add_collection_list = true;

    if (this.collectionSubscriber.add_collection_list) {
      this.collectionSubscriber.add_collection_list.unsubscribe();
    }
    this.ref.detectChanges();
    this.collectionSubscriber.add_collection_list = this.libraryService.collectionAdd(this.form.value).subscribe(
      async (responses: ApiModel<LibraryCollectionModel>) => {
        if (responses.status) {
          let isError: boolean = false;

          const toast = this.toast.info(code.info.running_in_background, 'Uploading Photo in Collection', {
            destroyByClick: false,
            duration: 0,
            icon: 'square',
            toastClass: 'bg-none',
            hasIcon: true,
          });
          if (this.isPhoto === true) {
            try {
              await this.fileService.uploadFile(responses.data.s3, this.file).toPromise();
            } catch (e) {
              isError = true;
              this.collectionLoading.upload_collection_photo = false;
              toast.close();
              this.toast.danger(code.error.file_upload_error, code.error.error);
            }
            this.isPhoto = false;
          }

          if (!isError) {
            toast.close();
            this.toast.success('Collection Successfully Added', code.success.success);
            await this.router.navigate(['../'], { relativeTo: this.route });
          }

        } else {
          this.toast.danger(responses.message, code.error.error);
        }
        this.collectionLoading.add_collection_list = false;
      },
      () => {
        this.toast.danger(code.error.internal_server_error, code.error.error);
        this.collectionLoading.add_collection_list = false;
      },
    );
  }

  onChangeStatus(item, index) {
    const status = this.form.get('status') as FormArray;
    status
      .at(index)
      .get('shelve_id')
      .setValue(item ? item : null);
  }
}
