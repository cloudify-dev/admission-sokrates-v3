import {Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef, ViewChild} from '@angular/core';
import {NbToastrService} from '@nebular/theme';
import {ActivatedRoute, Router} from '@angular/router';
import {LibraryFormat} from '../../../../@core/data/library-format';
import {LibraryService} from '../../../../@core/api/library.service';
import {code} from '../../../../@core/data/code';
import {ApiModel} from '../../../../@core/data/api';
import {FormControl} from '@angular/forms';
import {PagedData, PageInfo, PageParam} from '../../../../@core/data/page';
import {SortDirection, SortType} from '@swimlane/ngx-datatable';
import {Observable} from 'rxjs';
import {debounceTime, map} from 'rxjs/operators';
import {TranslateService} from '@ngx-translate/core';
import {AuthService} from '../../../../@core/api/auth.service';
import {
  PERMISSION_LIBRARY_FORMAT_ADD, PERMISSION_LIBRARY_FORMAT_DELETE,
  PERMISSION_LIBRARY_FORMAT_EDIT,
  PERMISSION_LIBRARY_FORMAT_VIEW,
} from '../../../../@core/data/permissions';

@Component({
  selector: 'skr-format-list',
  templateUrl: './format-list.component.html',
  styleUrls: ['./format-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FormatListComponent implements OnInit {

  @ViewChild('tableFormatList') table;

  pageParam = new PageParam({
    sorts: [
      {prop: 'location_name', dir: SortDirection.asc},
    ],
  });

  sortType = SortType;
  cache = {};
  error = null;

  rows: Array<LibraryFormat> = [];

  locations = [];

  permissions = {
    add: PERMISSION_LIBRARY_FORMAT_ADD,
    view: PERMISSION_LIBRARY_FORMAT_VIEW,
    edit: PERMISSION_LIBRARY_FORMAT_EDIT,
    delete: PERMISSION_LIBRARY_FORMAT_DELETE,
  };

  loading = {
    get_locations: false,
    table: 0,
    delete: false,
  };

  subscriber = {
    get_locations: null,
    get_list: null,
    delete: null,
    search: null,
  };

  locationId = new FormControl(null);
  search = new FormControl(null);

  constructor(
    private toastr: NbToastrService,
    private router: Router,
    private route: ActivatedRoute,
    private libraryService: LibraryService,
    private ref: ChangeDetectorRef,
    private translateService: TranslateService,
    public authService: AuthService,
  ) { }

  ngOnInit(): void {
    this.initSearchSubscription();
  }

  initSearchSubscription(): void {
    this.subscriber.search = this.search.valueChanges
      .pipe(debounceTime(1000))
      .subscribe(res => {
        this.setPage(null, true);
      });
  }

  setPageSort($event) {
    if (!$event) {
      return;
    }
    // set sorting
    this.pageParam.sorts = $event.sorts;
    // get data & reset page
    this.setPage(null, true);
  }

  setPage(pageInfo: PageInfo = null, reset: boolean = false) {
    if (reset) {
      // reset Page
      pageInfo = this.pageParam.resetPage(this.table.pageSize);
      this.rows = [];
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
    this.loading.table++;
    this.ref.detectChanges();

    if (this.subscriber.get_list) {
      this.subscriber.get_list.unsubscribe();
    }

    this.subscriber.get_list = this
      .getFormatList()
      .subscribe(pagedData => {

        if (!pagedData) {
          this.loading.table = 0;
          this.ref.detectChanges();
          return;
        }

        // update total count
        this.pageParam.total_elements = pagedData.page.total_elements;


        // create array to store data if missing
        if (!this.rows || this.rows.length === 0) {
          // length should be total count
          this.rows = new Array<LibraryFormat>(pagedData.page.total_elements || 0);
        }

        // calc starting index
        const start = pagedData.page.offset - pagedData.page.size;

        // add new items in correct position
        const rows = [...this.rows];
        // Insert new rows into correct position
        rows.splice(start, pagedData.page.size, ...pagedData.data);
        // Set rows to our new rows for display
        this.rows = rows;

        this.loading.table = 0;

        // detect changes
        this.ref.detectChanges();
      }, error => {
        this.loading.table = 0;

        // detect changes
        this.ref.detectChanges();
      });
  }


  getFormatList(): Observable<PagedData<LibraryFormat>> {
    return this.libraryService.formatList({
      ...PageParam.encode(this.pageParam),
      location_id: this.locationId.value,
      search: this.search.value,
    })
      .pipe(
        map(i => {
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
            this.toastr.danger(i.message, code.error.error);
          }
        }),
      );
  }

  onChangeLocation(item): void {
    this.locationId.setValue(item ? +item.location_id : null);
    this.setPage(null, true);
  }

  onClickEdit(formatId): void {
    this.router.navigate([`${formatId}/edit`], {relativeTo: this.route});
  }

  onClickDelete(formatId): void {
    this.loading.delete = true;
    this.libraryService
      .formatDelete(formatId)
      .subscribe((response: ApiModel<LibraryFormat>) => {
        if (response.status) {
          const index = this.rows.findIndex((format) => format.format_id === formatId);
          if (index !== -1) {
            this.rows.splice(index, 1);
            this.translateService.get('other.library_data.library_format').subscribe(text => {
              this.toastr.success(text.delete, code.success.success);
            });
          }
        } else {
          this.toastr.danger(response.message, code.error.error);
        }
        this.loading.delete = false;
        this.ref.detectChanges();
      }, (error) => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.delete = false;
        this.ref.detectChanges();
      });
  }

}
