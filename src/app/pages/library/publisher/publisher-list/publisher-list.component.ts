import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
import { NbToastrService } from '@nebular/theme';
import { ActivatedRoute, Router } from '@angular/router';
import { code } from '../../../../@core/data/code';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { LibraryPublisherModel } from '../../../../@core/data/library-publisher';
import { LibraryService } from '../../../../@core/api/library.service';
import { ApiModel } from '../../../../@core/data/api';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { PagedData, PageInfo, PageParam } from '../../../../@core/data/page';
import { SortDirection, SortType } from '@swimlane/ngx-datatable';
import { LibraryLocationModel } from '../../../../@core/data/library-location';
import { debounceTime, map } from 'rxjs/operators';
import { Observable } from 'rxjs';
import {
  PERMISSION_LIBRARY_PUBLISHER_ADD, PERMISSION_LIBRARY_PUBLISHER_DELETE,
  PERMISSION_LIBRARY_PUBLISHER_EDIT,
  PERMISSION_LIBRARY_PUBLISHER_VIEW,
} from '../../../../@core/data/permissions';
import {AuthService} from '../../../../@core/api/auth.service';

@Component({
  selector: 'skr-publisher-list',
  templateUrl: './publisher-list.component.html',
  styleUrls: ['./publisher-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PublisherListComponent implements OnInit {
  data: Array<LibraryPublisherModel> = [];
  locations = [];
  pageParam = new PageParam({
    sorts: [
      { prop: 'location_id', dir: SortDirection.asc },
      { prop: 'publisher_name', dir: SortDirection.asc },
    ],
  });
  sortType = SortType;
  viewData: LibraryPublisherModel = {
    library_location_name: null,
    publisher_address: null,
    publisher_city: null,
    publisher_phone: null,
    publisher_fax: null,
    publisher_email: null,
    publisher_website: null,
  };
  form: FormGroup;
  @ViewChild('publisherView') publisherView;
  @ViewChild('tablePublisherList') get_publishers;
  modalRef = null;
  error = null;
  locationId = new FormControl(null);
  publisherSearch = new FormControl(null);
  permissions = {
    add: PERMISSION_LIBRARY_PUBLISHER_ADD,
    view: PERMISSION_LIBRARY_PUBLISHER_VIEW,
    edit: PERMISSION_LIBRARY_PUBLISHER_EDIT,
    delete: PERMISSION_LIBRARY_PUBLISHER_DELETE,
  };
  loading = {
    get_publisher_list: 0,
    get_publisher_view: false,
    get_publisher_delete: {},
    get_library_location: false,
  };
  publisherSubscriber = {
    get_publisher_list: null,
    get_library_location: null,
    get_publisher_view: null,
    get_search: null,
    delete_publisher_list: null,
  };
  cache = {};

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
    this.getLibraryLocations();
    this.initSearchSubscription();
    this.initForm();
  }

  initForm(): void {
    this.form = new FormGroup({
      library_location_name: new FormControl(null, Validators.required),
      publisher_address: new FormControl(null, Validators.required),
      publisher_city: new FormControl(null, Validators.required),
      publisher_phone: new FormControl(null, Validators.required),
      publisher_fax: new FormControl(null, Validators.required),
      publisher_email: new FormControl(null, Validators.required),
      publisher_website: new FormControl(null, Validators.required),
    });
  }

  getPublisherList(): Observable<PagedData<LibraryPublisherModel>> {
    return this.libraryService
      .publisherList({
        ...PageParam.encode(this.pageParam),
        location_id: this.locationId.value,
        search: this.publisherSearch.value,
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

  getLibraryLocations(): void {
    this.loading.get_library_location = true;
    if (this.publisherSubscriber.get_library_location) {
      this.publisherSubscriber.get_library_location.unsubscribe();
    }
    this.publisherSubscriber.get_library_location = this.libraryService.locationList(null).subscribe(
      (responses: ApiModel<LibraryLocationModel[]>) => {
        if (responses.status) {
          this.locations = responses.data;
        } else {
          this.toast.danger(responses.message, code.error.error);
        }
        this.loading.get_library_location = false;
        this.ref.detectChanges();
      },
      (error) => {
        this.toast.danger(code.error.internal_server_error, code.error.error);
        this.loading.get_library_location = false;
        this.ref.detectChanges();
      },
    );
  }

  initSearchSubscription(): void {
    this.publisherSubscriber.get_search = this.publisherSearch.valueChanges
      .pipe(debounceTime(1000))
      .subscribe((res) => {
        this.setPage(null, true);
      });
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
      pageInfo = this.pageParam.resetPage(this.get_publishers.pageSize);
      this.data = [];
      this.cache = {};
    }
    this.pageParam.fromPageInfo(pageInfo);
    if (this.cache[this.pageParam.page_number]) {
      return;
    }
    this.cache[this.pageParam.page_number] = true;

    this.loading.get_publisher_list++;
    this.ref.detectChanges();

    if (this.publisherSubscriber.get_publisher_list) {
      this.publisherSubscriber.get_publisher_list.unsubscribe();
    }

    this.publisherSubscriber.get_publisher_list = this.getPublisherList().subscribe(
      (pagedData) => {
        if (!pagedData) {
          this.loading.get_publisher_list--;
          this.ref.detectChanges();
          return;
        }
        this.pageParam.total_elements = pagedData.page.total_elements;
        if (!this.data || this.data.length === 0) {
          this.data = new Array<LibraryPublisherModel>(pagedData.page.total_elements || 0);
        }

        const start = pagedData.page.offset - pagedData.page.size;
        const data = [...this.data];
        data.splice(start, pagedData.page.size, ...pagedData.data);
        this.data = data;
        this.loading.get_publisher_list--;
        this.ref.detectChanges();
      },
      (error) => {
        this.loading.get_publisher_list--;
      },
    );
  }
  onChangeLocation(item): void {
    this.locationId.setValue(item ? item.location_id : null);
    this.setPage(null, true);
  }

  onEdit(publisher_id): void {
    this.router.navigate([`${publisher_id}/edit`], { relativeTo: this.route });
  }

  onDelete(publisher_id): void {
    this.loading.get_publisher_delete[publisher_id] = true;

    if (this.publisherSubscriber.delete_publisher_list) {
      this.publisherSubscriber.delete_publisher_list.unsubscribe();
    }

    this.publisherSubscriber.delete_publisher_list = this.libraryService.publisherDelete(publisher_id).subscribe(
      (responses: ApiModel<LibraryPublisherModel>) => {
        if (responses.status) {
          const index = this.data.findIndex(
            (publisher: LibraryPublisherModel) => publisher.publisher_id === publisher_id,
          );
          if (index !== -1) {
            this.data.splice(index, 1);
            this.toast.success('Publisher has Successfully Deleted!', code.success.success);
          } else {
            this.toast.danger(responses.message, code.error.error);
          }
          this.loading.get_publisher_delete[publisher_id] = false;
          this.ref.detectChanges();
        }
      },
      (error) => {
        this.toast.danger(code.error.internal_server_error, code.error.error);
        this.loading.get_publisher_delete = false;
        this.ref.detectChanges();
      },
    );
  }

  onOpenView(publisher_id): void {
    this.getPublisherView(publisher_id);
    this.modalRef = this.modal.open(this.publisherView, {
      centered: true,
    });
  }

  onCloseView(): void {
    this.modal.dismissAll();
  }

  getPublisherView(index) {
    this.loading.get_publisher_view = true;

    if (this.publisherSubscriber.get_publisher_view) {
      this.publisherSubscriber.get_publisher_view.unsubscribe();
    }

    this.publisherSubscriber.get_publisher_view = this.libraryService.publisherDetail(index).subscribe(
      (responses: ApiModel<LibraryPublisherModel>) => {
        if (responses.status) {
          this.viewData = responses.data;
        } else {
          this.error = responses.message;
          this.viewData = null;
          this.toast.danger(this.error, code.error.error);
        }
        this.loading.get_publisher_view = false;
        this.ref.detectChanges();
      },
      (error) => {
        this.loading.get_publisher_view = false;
        this.viewData = null;
        this.error = code.error.internal_server_error;
        this.toast.danger(this.error, code.error.error);
        this.ref.detectChanges();
      },
    );
  }
}
