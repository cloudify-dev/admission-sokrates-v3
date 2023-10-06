import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {FormControl, FormGroup} from '@angular/forms';
import {Observable, Subscription} from 'rxjs';
import 'rxjs/add/operator/debounceTime';
import {NbToastrService} from '@nebular/theme';
import {map} from 'rxjs/operators';
import {PagedData, PageInfo, PageParam} from '../../../../@core/data/page';
import {SortDirection, SortType} from '@swimlane/ngx-datatable';
import {AuthService} from '../../../../@core/api/auth.service';
import {ActivatedRoute, Router} from '@angular/router';
import {UserModel} from '../../../../@core/data/users';
import {code} from '../../../../@core/data/code';

@Component({
  selector: 'skr-user-list',
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UserListComponent implements OnInit, OnDestroy {
  @ViewChild('tableList') table: any;

  error = null;

  pageParam = new PageParam({
    sorts: [{prop: 'name', dir: SortDirection.asc}],
  });

  sortType = SortType;
  rows: UserModel[];
  cache = {};
  search: FormControl = new FormControl(null);
  paramForm: FormGroup;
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
    this.initParamForm();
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

  initParamForm() {
    this.paramForm = new FormGroup({
      role_id: new FormControl(null),
      school_level_id: new FormControl(null),
      school_location_id: new FormControl(null),
    });
  }

  onChangeRoleId(item) {
    this.paramForm.controls['role_id'].setValue(item ? item.role_id : null);

    this.setPage(null, true);
  }

  onChangeSchoolLevelAndLocation(item) {
    this.paramForm.controls['school_location_id'].setValue(item ? item.school_location_id : null);

    this.paramForm.controls['school_level_id'].setValue(item ? item.school_level_id : null);

    this.setPage(null, true);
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
      .getUsers()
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
          this.rows = new Array<UserModel>(pagedData.page.total_elements || 0);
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
        this.cache[this.pageParam.page_number] = false;
        this.isLoading--;
      });
  }

  getUsers(): Observable<PagedData<UserModel>> {
    return this.authService.getUsers({
      ...PageParam.encode(this.pageParam),
      search: this.search.value,
      role_id: this.paramForm.value.role_id,
      school_level_id: this.paramForm.value.school_level_id,
      school_location_id: this.paramForm.value.school_location_id,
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

  onClickUserRole(id) {
    this.router.navigate([`../${id}/role`], {relativeTo: this.route});
  }


  onClickDelete(id) {
    this.authService.getUserDetail(id)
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
