import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {FormControl, FormGroup} from '@angular/forms';
import {PagedData, PageInfo, PageParam} from '../../../../../@core/data/page';
import {SortDirection, SortType} from '@swimlane/ngx-datatable';
import {Observable, Subscription} from 'rxjs';
import {AcademicService} from '../../../../../@core/api/academic.service';
import {ActivatedRoute, Router} from '@angular/router';
import {NbDialogService, NbToastrService} from '@nebular/theme';
import {debounceTime, map} from 'rxjs/operators';
import {code} from '../../../../../@core/data/code';
import {SchoolLevelModel} from '../../../../../@core/data/school-level';
import {
  PERMISSION_SCHOOL_LEVEL_EDIT,
  PERMISSION_SCHOOL_LEVEL_REMOVE,
  PERMISSION_SCHOOL_LEVEL_VIEW,
} from '../../../../../@core/data/permissions';
import {AuthService} from '../../../../../@core/api/auth.service';

@Component({
  selector: 'skr-master-school-level',
  templateUrl: './master-school-level.component.html',
  styleUrls: ['./master-school-level.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MasterSchoolLevelComponent implements OnInit, OnDestroy {

  @ViewChild('taleMasterSchoolLevelList') table: any;
  error = null;
  form: FormGroup;

  pageParam = new PageParam({
    sorts: [
      {prop: 'order_number', dir: SortDirection.asc},
      {prop: 'school_level_name', dir: SortDirection.asc},
      {prop: 'school_level_description', dir: SortDirection.asc},
    ],
  });
  sortType = SortType;
  rows: Array<SchoolLevelModel>;
  cache = {};
  search: FormControl = new FormControl(null);
  searchSubscription: Subscription;
  loading = {
    view: false,
    buttonDelete: {},
    page: false,
  };

  permission = {
    view: PERMISSION_SCHOOL_LEVEL_VIEW,
    edit: PERMISSION_SCHOOL_LEVEL_EDIT,
    remove: PERMISSION_SCHOOL_LEVEL_REMOVE,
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

  ngOnDestroy() {
    if (this.searchSubscription) {
      this.searchSubscription.unsubscribe();
    }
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

    this
      .getSchoolLevels()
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
          this.rows = new Array<SchoolLevelModel>(pagedData.page.total_elements || 0);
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

  getSchoolLevels(): Observable<PagedData<SchoolLevelModel>> {
    return this.academicService.masterSchoolLevelList({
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
    this.router.navigate([`./${value}/edit-school-level`], {relativeTo: this.route});
  }

  onClickDelete(event: boolean, value): void {
    if (event) {
      this.loading.buttonDelete[value] = true;
      this.academicService.masterSchoolLevelDelete(value)
        .subscribe(response => {
          if (response.status) {

            const schoolLevelIdx = this.rows.findIndex(i => {
              return i.school_level_id === value;
            });
            if (schoolLevelIdx !== -1) {
              this.rows.splice(schoolLevelIdx, 1);
            }
            this.toastr.success('Delete Success', 'Success');
          } else {
            this.error = response.message;
            this.toastr.danger(response.message);
          }
          this.loading.buttonDelete[value] = false;
          this.setPage(null, true);
        }, error => {
          this.error = code.error.internal_server_error;
          this.toastr.danger(code.error.internal_server_error);
          this.loading.buttonDelete[value] = false;
        });
    }
  }

}
