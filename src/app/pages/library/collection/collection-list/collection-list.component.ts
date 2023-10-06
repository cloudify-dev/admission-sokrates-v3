import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
import { NbToastrService } from '@nebular/theme';
import { ActivatedRoute, Router } from '@angular/router';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { LibraryService } from '../../../../@core/api/library.service';
import { LibraryCollectionModel } from '../../../../@core/data/library-collection';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ApiModel } from '../../../../@core/data/api';
import { code } from '../../../../@core/data/code';
import { LibraryLocationModel } from '../../../../@core/data/library-location';
import { debounceTime, map } from 'rxjs/operators';
import { PagedData, PageInfo, PageParam } from '../../../../@core/data/page';
import { SortDirection, SortType } from '@swimlane/ngx-datatable';
import { Observable } from 'rxjs';
import { saveAs } from 'file-saver';
import {
  PERMISSION_LIBRARY_COLLECTION_ADD,
  PERMISSION_LIBRARY_COLLECTION_DELETE,
  PERMISSION_LIBRARY_COLLECTION_EDIT,
  PERMISSION_LIBRARY_COLLECTION_EXPORT_EXCEL, PERMISSION_LIBRARY_COLLECTION_UPLOAD,
  PERMISSION_LIBRARY_COLLECTION_VIEW,
} from '../../../../@core/data/permissions';
import {AuthService} from '../../../../@core/api/auth.service';

@Component({
  selector: 'skr-collection-list',
  templateUrl: './collection-list.component.html',
  styleUrls: ['./collection-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CollectionListComponent implements OnInit {
  data: Array<LibraryCollectionModel> = [];
  viewData: LibraryCollectionModel = {};
  status: string;
  collectionLocations = [];
  form: FormGroup;
  modalRef = null;
  error = null;
  cache = {};
  sortType = SortType;
  locationId = new FormControl(null);
  collectionSearch = new FormControl(null);
  pageParam = new PageParam({
    sorts: [
      { prop: 'location_name', dir: SortDirection.asc },
      { prop: 'collection_title', dir: SortDirection.asc },
      { prop: 'category_name', dir: SortDirection.asc },
      { prop: 'author_main', dir: SortDirection.asc },
      { prop: 'publisher_name', dir: SortDirection.asc },
      { prop: 'stocks_count', dir: SortDirection.asc },
      { prop: 'bid', dir: SortDirection.asc },
    ],
  });
  @ViewChild('collectionView') collectionView;
  @ViewChild('tableCollectionList') get_collections;
  permissions = {
    add: PERMISSION_LIBRARY_COLLECTION_ADD,
    view: PERMISSION_LIBRARY_COLLECTION_VIEW,
    edit: PERMISSION_LIBRARY_COLLECTION_EDIT,
    delete: PERMISSION_LIBRARY_COLLECTION_DELETE,
    export_excel: PERMISSION_LIBRARY_COLLECTION_EXPORT_EXCEL,
    upload: PERMISSION_LIBRARY_COLLECTION_UPLOAD,
  };
  collectionLoading = {
    get_collection_list: 0,
    get_collection_view: false,
    delete_collection_list: {},
    get_library_location: false,
    get_collection_excel: false,
  };
  collectionSubscriber = {
    get_collection_list: null,
    get_library_location: null,
    get_collection_view: null,
    get_search: null,
    delete_collection_list: null,
    get_collection_excel: null,
  };

  constructor(
    private toast: NbToastrService,
    private router: Router,
    private route: ActivatedRoute,
    private modal: NgbModal,
    private libraryService: LibraryService,
    private ref: ChangeDetectorRef,
    public authService: AuthService,
  ) {}

  ngOnInit(): void {
    this.initSearchSubscription();
    this.initForm();
    this.getLibraryLocations();
  }

  initForm(): void {
    this.form = new FormGroup({
      location_name: new FormControl(null, Validators.required),
      bid: new FormControl(null, Validators.required),
      collection_title: new FormControl(null, Validators.required),
      category_name: new FormControl(null, Validators.required),
      author_main: new FormControl(null, Validators.required),
      publisher_name: new FormControl(null, Validators.required),
      stocks_count: new FormControl(null, Validators.required),
    });
  }

  initSearchSubscription(): void {
    this.collectionSubscriber.get_search = this.collectionSearch.valueChanges
      .pipe(debounceTime(1000))
      .subscribe((res) => {
        this.setPage(null, true);
      });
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

  onExportExcel(): void {
    this.collectionLoading.get_collection_excel = true;

    this.collectionSubscriber.get_collection_excel = this.libraryService
      .collectionSimpleExcel({
        ...PageParam.encode(this.pageParam),
        location_id: this.locationId.value,
      })
      .subscribe(
        (res) => {
          saveAs(res, 'library-collections.xlsx');
          this.collectionLoading.get_collection_excel = false;
          this.ref.markForCheck();
        },
        () => {
          this.toast.danger(code.error.internal_server_error, code.error.error);
          this.collectionLoading.get_collection_excel = false;
          this.ref.markForCheck();
        },
      );
  }

  onChangeLocation(item): void {
    this.locationId.setValue(item ? item.location_id : null);
    this.setPage(null, true);
  }

  setPageSort($event) {
    if (!$event) {
      return;
    }
    this.pageParam.sorts = $event.sorts;
    this.setPage(null, true);
  }

  setPage(pageInfo: PageInfo = null, reset: boolean = false) {
    if (reset) {
      pageInfo = this.pageParam.resetPage(this.get_collections.pageSize);
      this.data = [];
      this.cache = {};
    }
    this.pageParam.fromPageInfo(pageInfo);
    if (this.cache[this.pageParam.page_number]) {
      return;
    }
    this.cache[this.pageParam.page_number] = true;

    this.collectionLoading.get_collection_list++;
    this.ref.detectChanges();

    if (this.collectionSubscriber.get_collection_list) {
      this.collectionSubscriber.get_collection_list.unsubscribe();
    }

    this.collectionSubscriber.get_collection_list = this.getCollectionList().subscribe(
      (pagedData) => {
        if (!pagedData) {
          this.collectionLoading.get_collection_list--;
          this.ref.detectChanges();
          return;
        }
        this.pageParam.total_elements = pagedData.page.total_elements;
        if (!this.data || this.data.length === 0) {
          this.data = new Array<LibraryCollectionModel>(pagedData.page.total_elements || 0);
        }

        const start = pagedData.page.offset - pagedData.page.size;
        const data = [...this.data];
        data.splice(start, pagedData.page.size, ...pagedData.data);
        this.data = data;
        this.collectionLoading.get_collection_list--;
        this.ref.detectChanges();
      },
      () => {
        this.collectionLoading.get_collection_list--;
      },
    );
  }

  getCollectionList(): Observable<PagedData<LibraryCollectionModel>> {
    return this.libraryService
      .collectionList({
        ...PageParam.encode(this.pageParam),
        location_id: this.locationId.value,
        search: this.collectionSearch.value,
      })
      .pipe(
        map((i) => {
          if (i.status) {
            return {
              data: i.data,
              page: {
                offset: i.meta.page.offset,
                size: i.meta.page.size,
                page_number: i.meta.page.page_number,
                total_elements: i.meta.page.total_elements,
              },
            };
          } else {
            this.error = i.message;
            this.toast.danger(i.message, code.error.error);
          }
        }),
      );
  }

  getCollectionStatus(): void {
    const searchStatus = this.viewData.stocks.find((stocks) => (stocks.status = 'Available'));
    if (searchStatus) {
      this.viewData.status = 'Available';
    } else {
      this.viewData.status = 'Not Available';
    }
  }

  getCollectionView(index): void {
    this.collectionLoading.get_collection_view = true;

    if (this.collectionSubscriber.get_collection_view) {
      this.collectionSubscriber.get_collection_view.unsubscribe();
    }

    this.collectionSubscriber.get_collection_view = this.libraryService.collectionDetail(index).subscribe(
      (responses: ApiModel<LibraryCollectionModel>) => {
        if (responses.status) {
          this.viewData = responses.data;
          this.getCollectionStatus();
        } else {
          this.viewData = null;
          this.error = responses.message;
          this.toast.danger(this.error, code.error.error);
        }
        this.collectionLoading.get_collection_view = false;
        this.ref.detectChanges();
      },
      () => {
        this.collectionLoading.get_collection_view = false;
        this.viewData = null;
        this.error = code.error.internal_server_error;
        this.toast.danger(this.error, code.error.error);
        this.ref.detectChanges();
      },
    );
  }

  onOpenView(collection_id): void {
    this.getCollectionView(collection_id);
    this.modalRef = this.modal.open(this.collectionView, {
      centered: true,
      size: 'xl',
    });
  }

  onCloseView(): void {
    this.modal.dismissAll();
  }

  onEdit(collection_id): void {
    this.router.navigate([`${collection_id}/edit`], { relativeTo: this.route });
  }
  onDelete(collection_id): void {
    this.collectionLoading.delete_collection_list[collection_id] = true;

    this.collectionSubscriber.delete_collection_list = this.libraryService.collectionDelete(collection_id).subscribe(
      (responses: ApiModel<LibraryCollectionModel>) => {
        if (responses.status) {
          const index = this.data.findIndex(
            (collections: LibraryCollectionModel) => collections.collection_id === collection_id,
          );
          if (index !== -1) {
            this.data.splice(index, 1);
            this.setPage(null, true);
            this.toast.success('Collection has Successfully Deleted!', code.success.success);
          } else {
            this.toast.danger(responses.message, code.error.error);
          }
          this.collectionLoading.delete_collection_list[collection_id] = false;
          this.ref.detectChanges();
        }
      },
      () => {
        this.toast.danger(code.error.internal_server_error, code.error.error);
        this.collectionLoading.delete_collection_list[collection_id] = false;
        this.ref.detectChanges();
      },
    );
  }
}
