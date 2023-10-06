import {Component, OnInit, ChangeDetectionStrategy, ViewChild, ChangeDetectorRef} from '@angular/core';
import {FormControl, FormGroup} from '@angular/forms';
import {PagedData, PageInfo, PageParam} from '../../../../../@core/data/page';
import {SortDirection, SortType} from '@swimlane/ngx-datatable';
import {Observable, Subscription} from 'rxjs';
import {ActivatedRoute, Router} from '@angular/router';
import {NbDialogService, NbToastrService} from '@nebular/theme';
import {AcademicService} from '../../../../../@core/api/academic.service';
import {AuthService} from '../../../../../@core/api/auth.service';
import {debounceTime, map} from 'rxjs/operators';
import {code} from '../../../../../@core/data/code';
import swal from 'sweetalert2';

@Component({
  selector: 'skr-master-subject',
  templateUrl: './master-subject.component.html',
  styleUrls: ['./master-subject.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MasterSubjectComponent implements OnInit {

  @ViewChild('tableMasterSubjectList') table: any;

  pageParam = new PageParam({
    sorts: [
      {prop: 'subject_code', dir: SortDirection.asc},
      {prop: 'subject_name', dir: SortDirection.asc},
      {prop: 'subject_description', dir: SortDirection.asc},
    ],
  });
  error = null;
  form: FormGroup;
  sortType = SortType;
  rows: Array<any>;
  cache = {};
  search: FormControl = new FormControl(null);
  searchSubscription: Subscription;
  loading = {
    view: false,
    delete: {},
    page: false,
  };

  subscription = {
    delete: null,
    table: null,
  };

  permission = {

  };

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private dialogService: NbDialogService,
    private academicService: AcademicService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    public authService: AuthService,
  ) {
  }

  ngOnInit(): void {
    this.searchSubscription = this.search.valueChanges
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
    this.loading.page = true;
    this.ref.detectChanges();

    if (this.subscription.table) {
      this.subscription.table.unsubscribe();
    }
    this.subscription.table =
      this
        .getYearLevels()
        .subscribe(pagedData => {

          if (!pagedData) {
            this.loading.page = false;
            this.ref.detectChanges();
            return;
          }

          // update total count
          this.pageParam.total_elements = pagedData.page.total_elements;

          // create array to store data if missing
          if (!this.rows || this.rows.length === 0) {
            // length should be total count
            this.rows = new Array<any>(pagedData.page.total_elements || 0);
          }

          // calc starting index
          const start = pagedData.page.offset - pagedData.page.size;

          // add new items in correct position
          const rows = [...this.rows];
          // Insert new rows into correct position
          rows.splice(start, pagedData.page.size, ...pagedData.data);
          // Set rows to our new rows for display
          this.rows = rows;

          this.loading.page = false;

          // detect changes
          this.ref.detectChanges();
        }, error => {

          this.loading.page = false;
        });
  }

  getYearLevels(): Observable<PagedData<any>> {
    return this.academicService.schoolMasterSubjectList({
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

  onClickEdit(value): void {
    this.router.navigate([`./${value}/edit-subject`], {relativeTo: this.route});
  }

  delete(value): void {
    if (this.subscription.delete) {
      this.subscription.delete.unsubscribe();
    }
    this.loading.delete[value] = true;
    this.subscription.delete =
      this
        .academicService
        .schoolMasterSubjectDelete(value)
        .subscribe(response => {
          if (response.status) {
            this.setPage(null, true);
            this.toastr.success(code.success.data_deleted, code.success.success);
          } else {
            this.error = response.message;
            this.toastr.danger(response.message);
          }
          this.loading.delete[value] = false;
          this.ref.detectChanges();
        }, error => {
          this.error = code.error.internal_server_error;
          this.toastr.danger(code.error.internal_server_error);
          this.loading.delete[value] = false;
          this.ref.detectChanges();
        });
  }

  onClickDelete(event: boolean, value): void {
    if (this.subscription.delete) {
      this.subscription.delete.unsubscribe();
    }

    this.loading.delete[value] = true;
    this.subscription.delete =
      this
        .academicService
        .schoolMasterSubjectCheck(value)
        .subscribe(response => {
          if (response.status) {
            if (response.data === true) {
              this.delete(value);
            } else {
              swal.fire(
                'Warning!',
                'Subject Master is in used!',
                'warning',
              );
              this.loading.delete[value] = false;
              this.ref.detectChanges();
              return;
            }
          } else {
            this.error = response.message;
            this.toastr.danger(response.message);
          }
          this.loading.delete[value] = false;
          this.ref.detectChanges();
        }, error => {
          this.error = code.error.internal_server_error;
          this.toastr.danger(code.error.internal_server_error);
          this.loading.delete[value] = false;
          this.ref.detectChanges();
        });
  }


}
