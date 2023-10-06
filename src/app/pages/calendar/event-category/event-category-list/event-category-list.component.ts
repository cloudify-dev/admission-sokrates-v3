import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit, ViewChild} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {DateService} from '../../../../@core/api/date.service';
import {PagedData, PageInfo, PageParam} from '../../../../@core/data/page';
import {Observable} from 'rxjs';
import {map} from 'rxjs/internal/operators';
import {code} from '../../../../@core/data/code';
import {SortDirection, SortType} from '@swimlane/ngx-datatable';
import {EventCategoryModel} from '../../../../@core/data/event-category';
import {TranslateService} from '@ngx-translate/core';
import {
  PERMISSION_EVENT_CATEGORY_ADD,
  PERMISSION_EVENT_CATEGORY_EDIT,
  PERMISSION_EVENT_CATEGORY_REMOVE,
  PERMISSION_EVENT_CATEGORY_VIEW,
} from '../../../../@core/data/permissions';
import {AuthService} from '../../../../@core/api/auth.service';

@Component({
  selector: 'skr-event-category-list',
  templateUrl: './event-category-list.component.html',
  styleUrls: ['./event-category-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})

export class EventCategoryListComponent implements OnInit {

  @ViewChild('tableEventCategoryList') table: any;

  pageParam = new PageParam({
    sorts: [
      { prop: 'event_category_name', dir: SortDirection.asc },
    ],
  });

  rows: Array<EventCategoryModel>;
  sortType = SortType;
  cache: Array<boolean>;
  error = null;

  subscriber = {
    delete: null,
    list: null,
  };

  loading = {
    table: 0,
    delete: {},
  };

  permissions = {
    add: PERMISSION_EVENT_CATEGORY_ADD,
    view: PERMISSION_EVENT_CATEGORY_VIEW,
    edit: PERMISSION_EVENT_CATEGORY_EDIT,
    delete: PERMISSION_EVENT_CATEGORY_REMOVE,
  };

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private toastr: NbToastrService,
    private dateService: DateService,
    private ref: ChangeDetectorRef,
    private translateService: TranslateService,
    public authService: AuthService,
  ) { }

  ngOnInit(): void {
  }

  getEventCategories(): Observable<PagedData<EventCategoryModel>> {
    return this.dateService.getEventCategories({
      ...PageParam.encode(this.pageParam),
    })
      .pipe(
        map(i => {
          if (i.status) {
            return {
              data: i.data,
              page: {
                offset: i.meta.offset,
                size: i.meta.size,
                page_number: i.meta.page_number,
                total_elements: i.meta.total_elements,
              },
            };
          } else {
            this.error = i.message;
            this.toastr.danger(i.message, code.error.error);
          }
        }),
      );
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
  /**
   *
   * @param pageInfo -> property/variable dari ngx-datatable (frontend)
   * @param reset
   */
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

    if (this.subscriber.list) {
      this.subscriber.list.unsubscribe();
    }

    this.subscriber.list =
      this
        .getEventCategories()
        .subscribe(pagedData => {

          if (!pagedData) {
            this.loading.table--;
            this.ref.detectChanges();
            return;
          }

          /**
           * pageData -> backend
           */
          // update total count
          this.pageParam.total_elements = pagedData.page.total_elements;

          // create array to store data if missing
          if (!this.rows || this.rows.length === 0) {
            // length should be total count
            this.rows = new Array<EventCategoryModel>(pagedData.page.total_elements || 0);
            // console.log(pagedData, Array<EventCategoryModel>(pagedData.page.total_elements || 0));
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
    const param = value.split('EVENT_CATEGORY#');
    this.router.navigate([`./${param[1]}/edit`], {relativeTo: this.route});
  }

  onClickDelete($event, value) {
    const param = value.split('EVENT_CATEGORY#');
    if ($event) {
      if (this.subscriber.delete) {
        this.subscriber.delete.unsubscribe();
      }
      this.loading.delete[value] = true;

      this.subscriber.delete =
        this
          .dateService
          .deleteEventCategory(param[1])
          .subscribe(response => {
            if (response.status) {
              const index = this.rows.findIndex(i => i.sk === value);
              if (index !== -1) {
                this.rows.splice(index, 1);
              }
              this.translateService.get('other.event_category')
                .subscribe(text => {
                  this.toastr.success(text.delete_event_category_data_success, text.success);
                });
            } else  {
              this.error = response.message;
              this.toastr.danger(this.error);
            }
            this.loading.delete[value] = false;
            this.ref.detectChanges();
          }, error => {
            this.loading.delete[value] = false;
            this.error = error;
            this.toastr.danger(this.error);
          });
    }
  }

}
