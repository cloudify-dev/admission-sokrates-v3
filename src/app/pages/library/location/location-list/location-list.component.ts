import { NbDialogService, NbToastrService } from '@nebular/theme';
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { LibraryLocationModel } from '../../../../@core/data/library-location';
import { LibraryService } from '../../../../@core/api/library.service';
import { PagedData, PageInfo, PageParam } from '../../../../@core/data/page';
import { SortDirection, SortType } from '@swimlane/ngx-datatable';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ApiModel } from '../../../../@core/data/api';
import { code } from '../../../../@core/data/code';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { debounceTime, map } from 'rxjs/operators';
import { Observable } from 'rxjs';
import {
  PERMISSION_LIBRARY_LOCATION_SHELVES_ADD,
  PERMISSION_LIBRARY_LOCATION_SHELVES_DELETE,
  PERMISSION_LIBRARY_LOCATION_SHELVES_EDIT,
  PERMISSION_LIBRARY_LOCATION_SHELVES_VIEW,
} from '../../../../@core/data/permissions';
import {AuthService} from '../../../../@core/api/auth.service';

@Component({
  selector: 'skr-location-list',
  templateUrl: './location-list.component.html',
  styleUrls: ['./location-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LocationListComponent implements OnInit {
  data: Array<LibraryLocationModel> = [];
  // locations: [];
  pageParam = new PageParam({
    sorts: [
      { prop: 'school_location_name', dir: SortDirection.asc },
      { prop: 'school_level_name', dir: SortDirection.asc },
      { prop: 'location_name', dir: SortDirection.asc },
    ],
  });
  sortType = SortType;
  viewData: LibraryLocationModel;
  form: FormGroup;
  @ViewChild('locationView') locationView;
  @ViewChild('tableLocationList') get_locations;
  modalRef = null;
  error = null;
  schoolLocationId = new FormControl(null);
  locationSearch = new FormControl(null);
  permissions = {
    add: PERMISSION_LIBRARY_LOCATION_SHELVES_ADD,
    view: PERMISSION_LIBRARY_LOCATION_SHELVES_VIEW,
    edit: PERMISSION_LIBRARY_LOCATION_SHELVES_EDIT,
    delete: PERMISSION_LIBRARY_LOCATION_SHELVES_DELETE,
  };
  locationLoading = {
    get_location_list: 0,
    get_location_view: false,
    get_location_delete: {},
    get_school_location: false,
  };
  locationSubscriber = {
    get_location_list: null,
    get_school_location: null,
    get_search: null,
    get_location_view: null,
    get_location_delete: null,
  };
  cache = {};

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private dialogService: NbDialogService,
    private toast: NbToastrService,
    private translate: TranslateService,
    private libraryService: LibraryService,
    private ref: ChangeDetectorRef,
    private modal: NgbModal,
    public authService: AuthService,
  ) {}

  ngOnInit() {
    this.initSearchSubscription();
    this.initForm();
  }

  initForm(): void {
    this.form = new FormGroup({
      school_location_id: new FormControl(null),
      school_level_name: new FormControl(null, Validators.required),
      school_location_name: new FormControl(null, Validators.required),
      location_name: new FormControl(null, Validators.required),
      location_address: new FormControl(null, Validators.required),
      location_phone: new FormControl(null, Validators.required),
      location_website: new FormControl(null, Validators.required),
    });
  }

  initSearchSubscription(): void {
    this.locationSubscriber.get_search = this.locationSearch.valueChanges.pipe(debounceTime(1000)).subscribe((res) => {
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
      // reset Page
      pageInfo = this.pageParam.resetPage(this.get_locations.pageSize);
      this.data = [];
      this.cache = {};
    }
    // current page number is determined by last call to setPage
    this.pageParam.fromPageInfo(pageInfo);

    // don't load same data twice
    if (this.cache[this.pageParam.page_number]) {
      return;
    }
    this.cache[this.pageParam.page_number] = true;

    // counter of pages loading
    this.locationLoading.get_location_list++;
    this.ref.detectChanges();

    if (this.locationSubscriber.get_location_list) {
      this.locationSubscriber.get_location_list.unsubscribe();
    }

    this.locationSubscriber.get_location_list = this.getLocationList().subscribe(
      (pagedData) => {
        if (!pagedData) {
          this.locationLoading.get_location_list--;
          this.ref.detectChanges();
          return;
        }
        this.pageParam.total_elements = pagedData.page.total_elements;
        if (!this.data || this.data.length === 0) {
          this.data = new Array<LibraryLocationModel>(pagedData.page.total_elements || 0);
        }

        const start = pagedData.page.offset - pagedData.page.size;
        const data = [...this.data];
        data.splice(start, pagedData.page.size, ...pagedData.data);
        this.data = data;
        this.locationLoading.get_location_list--;
        this.ref.detectChanges();
      },
      (error) => {
        this.locationLoading.get_location_list--;
      },
    );
  }

  getLocationList(): Observable<PagedData<LibraryLocationModel>> {
    return this.libraryService
      .locationList({
        ...PageParam.encode(this.pageParam),
        school_location_id: this.schoolLocationId.value,
        search: this.locationSearch.value,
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

  onChangeSchoolLocation(item) {
    this.form.get('school_location_id').markAsTouched();
    this.form.get('school_location_id').setValue(item ? +item.school_location_id : null);
    this.schoolLocationId.setValue(item ? +item.school_location_id : null);
    this.setPage(null, true);
  }

  onClickView(location_id): void {
    this.getLocationView(location_id);
    this.modalRef = this.modal.open(this.locationView, {
      centered: true,
    });
  }

  onCloseView(): void {
    this.modal.dismissAll();
  }

  getLocationView(location_id): void {
    this.locationLoading.get_location_view = true;
    if (this.locationSubscriber.get_location_view) {
      this.locationSubscriber.get_location_view.unsubscribe();
    }

    this.locationSubscriber.get_location_view = this.libraryService.locationDetail(location_id).subscribe(
      (responses: ApiModel<LibraryLocationModel>) => {
        if (responses.status) {
          this.viewData = responses.data;
        } else {
          this.error = responses.message;
          this.viewData = null;
          this.toast.danger(this.error, code.error.error);
        }
        this.locationLoading.get_location_view = false;
        this.ref.detectChanges();
      },
      (error) => {
        this.locationLoading.get_location_view = false;
        this.viewData = null;
        this.error = code.error.internal_server_error;
        this.toast.danger(this.error, code.error.error);
        this.ref.detectChanges();
      },
    );
  }

  onClickEdit(location_id): void {
    this.router.navigate([`${location_id}/edit`], { relativeTo: this.route });
  }

  onClickDelete(location_id): void {
    this.locationLoading.get_location_delete[location_id] = true;

    if (this.locationSubscriber.get_location_delete) {
      this.locationSubscriber.get_location_delete.unsubscribe();
    }

    this.locationSubscriber.get_location_delete = this.libraryService.locationDelete(location_id).subscribe(
      (responses: ApiModel<LibraryLocationModel>) => {
        if (responses.status) {
          const index = this.data.findIndex((location: LibraryLocationModel) => location.location_id === location_id);
          if (index !== -1) {
            this.data.splice(index, 1);
            this.toast.success('Location has Successfully Deleted!', code.success.success);
          } else {
            this.toast.danger(responses.message, code.error.error);
          }
          this.locationLoading.get_location_delete[location_id] = false;
          this.ref.detectChanges();
        }
      },
      (error) => {
        this.toast.danger(code.error.internal_server_error, code.error.error);
        this.locationLoading.get_location_delete[location_id] = false;
        this.ref.detectChanges();
      },
    );
  }
}
