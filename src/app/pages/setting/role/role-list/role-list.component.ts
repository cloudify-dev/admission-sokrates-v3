import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {map} from 'rxjs/operators';
import {Observable, Subscription} from 'rxjs';
import {AuthService} from '../../../../@core/api/auth.service';
import {RoleModel} from '../../../../@core/data/roles';
import {PagedData, PageInfo, PageParam} from '../../../../@core/data/page';
import {SortDirection, SortType} from '@swimlane/ngx-datatable';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {FormControl} from '@angular/forms';
import {code} from '../../../../@core/data/code';


@Component({
  selector: 'skr-role-list',
  templateUrl: './role-list.component.html',
  styleUrls: ['./role-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RoleListComponent implements OnInit, OnDestroy {
  @ViewChild('taleRoleList') table: any;

  error = null;

  pageParam = new PageParam({
    sorts: [{prop: 'role_name', dir: SortDirection.asc}],
  });

  sortType = SortType;
  rows: RoleModel[];
  cache = {};

  search: FormControl = new FormControl(null);
  searchSubscription: Subscription;

  isLoading = 0;

  constructor(
    private authService: AuthService,
    private ref: ChangeDetectorRef,
    private router: Router,
    private route: ActivatedRoute,
    private toastr: NbToastrService,
  ) {

  }

  ngOnInit() {
    this.searchSubscription = this.search.valueChanges
      .debounceTime(1000)
      .subscribe(res => {
        this.setPage(null, true);
      });
  }

  ngOnDestroy() {
    this.searchSubscription.unsubscribe();
  }

  onSearch() {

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
    this.isLoading++;
    this.ref.detectChanges();

    this
      .getRoles()
      .subscribe(pagedData => {

        if (!pagedData) {
          this.isLoading--;
          this.ref.detectChanges();
          return;
        }

        // update total count
        this.pageParam.total_elements = pagedData.page.total_elements;

        // create array to store data if missing
        if (!this.rows || this.rows.length === 0) {
          // length should be total count
          this.rows = new Array<RoleModel>(pagedData.page.total_elements || 0);
        }

        // calc starting index
        const start = pagedData.page.offset - pagedData.page.size;

        // add new items in correct position
        const rows = [...this.rows];
        // Insert new rows into correct position
        rows.splice(start, pagedData.page.size, ...pagedData.data);
        // Set rows to our new rows for display
        this.rows = rows;

        this.isLoading--;

        // detect changes
        this.ref.detectChanges();
      }, error => {

        this.isLoading--;
      });
  }

  getRoles(): Observable<PagedData<RoleModel>> {
    return this.authService.getRoles({
      ...PageParam.encode(this.pageParam),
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


  toggleExpandRow(row) {
    this.table.rowDetail.toggleExpandRow(row);
  }

  onDetailToggle(event) {
  }

  onClickEdit(id) {
    this.router.navigate([`../${id}/edit`], {relativeTo: this.route});
  }

  onClickPermission(id) {
    this.router.navigate([`../${id}/permission`], {relativeTo: this.route});
  }

  onClickDelete(id) {
    this.authService.deleteRole(id)
      .subscribe(res => {
        if (res.status) {
          this.toastr.success('Delete data succeed', 'Success');
          this.setPage(null, true);
        }
      }, err => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
      });
  }
}
