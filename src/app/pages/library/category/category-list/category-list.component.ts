import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {debounceTime, map} from 'rxjs/operators';
import {Observable, Subscription} from 'rxjs';
import {LibraryService} from '../../../../@core/api/library.service';
import {LibraryCategoryModel} from '../../../../@core/data/library-category';
import {PagedData, PageInfo, PageParam} from '../../../../@core/data/page';
import {SortDirection, SortType} from '@swimlane/ngx-datatable';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {FormControl} from '@angular/forms';
import {code} from '../../../../@core/data/code';
import {AuthService} from '../../../../@core/api/auth.service';
import {
  PERMISSION_LIBRARY_CATEGORY_ADD,
  PERMISSION_LIBRARY_CATEGORY_DELETE, PERMISSION_LIBRARY_CATEGORY_EDIT,
  PERMISSION_LIBRARY_CATEGORY_VIEW,
} from '../../../../@core/data/permissions';

@Component({
  selector: 'skr-category-list',
  templateUrl: './category-list.component.html',
  styleUrls: ['./category-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CategoryListComponent implements OnInit, OnDestroy {
  @ViewChild('tableCategoryList') table: any;

  data = [];

  pageParam = new PageParam({
    sorts: [
      {prop: 'location_name', dir: SortDirection.asc},
      {prop: 'category_id', dir: SortDirection.asc},
      {prop: 'category_name', dir: SortDirection.asc},
      {prop: 'category_description', dir: SortDirection.asc},
    ],
  });

  error = null;

  permissions = {
    add: PERMISSION_LIBRARY_CATEGORY_ADD,
    view: PERMISSION_LIBRARY_CATEGORY_VIEW,
    edit: PERMISSION_LIBRARY_CATEGORY_EDIT,
    delete: PERMISSION_LIBRARY_CATEGORY_DELETE,
  };

  loading = {
    init: true,
    table: 0,
    delete: {},
    location: true,
  };

  sortType = SortType;
  rows: LibraryCategoryModel[];
  cache: Array<boolean>;

  search: FormControl = new FormControl(null);
  searchSubscription: Subscription;
  filter: FormControl = new FormControl(null);
  filterSubscription: Subscription;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private libraryService: LibraryService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    public authService: AuthService,
  ) {
  }

  ngOnInit(): void {
    this.getLocations();
    this.searchSubscription = this.search.valueChanges
      .pipe(debounceTime(1000))
      .subscribe(res => {
        this.setPage(null, true);
      });
    this.filterSubscription = this.filter.valueChanges
      .pipe(debounceTime(1000))
      .subscribe(res => {
        this.setPage(null, true);
      });
  }

  ngOnDestroy() {
    if (this.searchSubscription) {
      this.searchSubscription.unsubscribe();
    }
    if (this.filterSubscription) {
      this.filterSubscription.unsubscribe();
    }
  }

  getLocations() {
    this.libraryService.locationList(null)
      .subscribe(response => {
        if (response.status) {
          this.data = response.data;
        } else {
          this.error = response.message;
          this.toastr.danger(response.message);
        }
        this.loading.location = false;
        this.ref.detectChanges();
      }, error => {
        this.loading.location = false;
        this.loading.table--;
        this.error = code.error.internal_server_error;
        this.toastr.danger(code.error.internal_server_error);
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
      this.cache = [];
    }

    // current page number is determined by last call to setPage
    this.pageParam.fromPageInfo(pageInfo);

    // don't load same data twice
    if (this.hasCache(pageInfo.pageSize)) {
      return;
    }

    if (this.cache) {
      // set cache
      this.cache = this.cache.fill(true, this.pageParam.offset, this.pageParam.offset + this.pageParam.size);
    }

    // counter of pages loading
    this.loading.table++;
    this.ref.detectChanges();

    this
      .getCategories()
      .subscribe(pagedData => {

        if (!pagedData) {
          this.loading.table--;
          this.ref.detectChanges();
          return;
        }

        // update total count
        this.pageParam.total_elements = pagedData.page.total_elements;

        // create array to store data if missing
        if (!this.rows || this.rows.length === 0) {
          // length should be total count
          this.rows = new Array<LibraryCategoryModel>(pagedData.page.total_elements || 0);
          if (this.table) {
            const body = this.table.bodyComponent;
            if (body) body.offsetY = 0;
          }
        }

        // create array to store cache
        if (!this.cache || this.cache.length === 0) {
          this.cache = new Array<boolean>(pagedData.page.total_elements || 0).fill(false);
        }

        // calc starting index
        const start = pagedData.page.offset - pagedData.page.size;

        // add new items in correct position
        this.rows.splice(start, pagedData.page.size, ...pagedData.data);

        this.loading.table--;

        // detect changes
        this.ref.detectChanges();
      }, error => {

        this.loading.table--;
      });
  }

  getCategories(): Observable<PagedData<LibraryCategoryModel>> {
    return this.libraryService.categoryList( {
      ...PageParam.encode(this.pageParam),
      search: this.search.value,
      filter: this.filter.value,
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

  hasCache(pageSize) {
    if (!this.cache || this.cache.length === 0) {
      return false;
    }

    const foundCacheIndex = this.cache
      .slice(this.pageParam.offset, this.pageParam.offset + pageSize - 1)
      .indexOf(false);

    return foundCacheIndex < 0;
  }

  onClickEdit(value) {
    this.router.navigate([`./${value}/edit`], {relativeTo: this.route});
  }

  onClickDelete($event, id) {
    if ($event) {
      this.loading.delete[id] = true;
      this.libraryService.categoryDelete(id)
        .subscribe(response => {
          if (response.status) {
            const categoryIdx = this.rows.findIndex(i => i.category_id === id);
            if (categoryIdx !== -1) {
              this.rows.splice(categoryIdx, 1);
            }
            this.toastr.success('Library Category Deleted!', 'Success');
          } else {
            this.error = response.message;
            this.toastr.danger(response.message);
          }
          this.loading.delete[id] = false;
        }, error => {
          this.loading.delete[id] = false;
          this.error = code.error.internal_server_error;
          this.toastr.danger(code.error.internal_server_error);
        });
    }
  }

}
