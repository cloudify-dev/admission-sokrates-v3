import { ReportCardService } from './../../../../@core/api/report-card.service';
import { LocalStorageService } from './../../../../@core/utils/local-storage.service';
import { AfterViewInit, ChangeDetectionStrategy, ChangeDetectorRef, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NbToastrService } from '@nebular/theme';
import { SortDirection, SortType } from '@swimlane/ngx-datatable';
import { Observable, Subscription } from 'rxjs';
import { debounceTime, map } from 'rxjs/operators';
import { code } from '../../../../@core/data/code';
import { PagedData, PageInfo, PageParam } from '../../../../@core/data/page';
import { PERMISSION_REPORT_ADDITIONAL_CATEGORY_ADD,
  PERMISSION_REPORT_ADDITIONAL_CATEGORY_DELETE,
  PERMISSION_REPORT_ADDITIONAL_CATEGORY_EDIT,
  PERMISSION_REPORT_ADDITIONAL_CATEGORY_VIEW } from '../../../../@core/data/permissions';
import { AuthService } from '../../../../@core/api/auth.service';


@Component({
  selector: 'skr-report-additional-category-list',
  templateUrl: './report-additional-category-list.component.html',
  styleUrls: ['./report-additional-category-list.component.scss'],
})
export class ReportAdditionalCategoryListComponent implements OnInit, OnDestroy, AfterViewInit {
  @ViewChild('tableReportAdditionalCategoryList') table: any;

  paramForm: FormGroup;
  rows = [];

  subscription = {
    loadData: null,
    delete: null,
  };

  search: FormControl = new FormControl(null);
  searchSubscription: Subscription;

  pageParam = new PageParam({
    sorts: [
      {prop: 'category_name', dir: SortDirection.asc},
    ],
  });
  cache = {};
  sortType = SortType;

  localStorageName = {
    academic_year: 'client.select_academic_year',
    school_level_and_location: 'client.select_school_level_and_location_filtered',
    year_level: 'client.select_year_level_filtered',
  };

  loading = {
    loadData: false,
    delete: {},
  };

  message = {
    error: null,
  };

  permission = {
    view: PERMISSION_REPORT_ADDITIONAL_CATEGORY_VIEW,
    add: PERMISSION_REPORT_ADDITIONAL_CATEGORY_ADD,
    edit: PERMISSION_REPORT_ADDITIONAL_CATEGORY_EDIT,
    delete: PERMISSION_REPORT_ADDITIONAL_CATEGORY_DELETE,
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private reportCardService: ReportCardService,
    public authService: AuthService,
    private localStorageService: LocalStorageService,
  ) {
    this.paramForm = new FormGroup({
      academic_year: new FormControl(null),
      period_id: new FormControl(null),
      angkatan: new FormControl(null),
      school_level_id: new FormControl(null),
      school_location_id: new FormControl(null),
      year_level_id: new FormControl(null),
    });
   }

  ngOnInit() {

  }

  ngAfterViewInit(): void {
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
    this.loading.loadData = true;
    this.ref.detectChanges();

    if (this.subscription.loadData) {
      this.subscription.loadData.unsubscribe();
    }
    this.subscription.loadData =
    this.getReportAdditionalCategories()
      .subscribe(pagedData => {

        if (!pagedData) {
          this.loading.loadData = false;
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

          // add new items in correct positions
          const rows = [...this.rows];

          // Insert new rows into correct position
          rows.splice(start, pagedData.page.size, ...pagedData.data);
         // Set rows to our new rows for display
          this.rows = rows;
          this.loading.loadData = false;
          // detect changes
          this.ref.detectChanges();
        }, error => {
          this.loading.loadData = false;
          this.ref.detectChanges();
        });
    }

    getReportAdditionalCategories(): Observable<PagedData<any>> {
      return this.reportCardService.reportAdditionalCategoryList({
        ...PageParam.encode(this.pageParam),
        search: this.search.value,
        academic_year: this.paramForm.controls['academic_year'].value,
        period_id: this.paramForm.controls['period_id'].value,
        school_level_id: this.paramForm.controls['school_level_id'].value,
        school_location_id: this.paramForm.controls['school_location_id'].value,
        year_level_id: this.paramForm.controls['year_level_id'].value,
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

              this.message.error = i.message;
              this.toastr.danger(i.message, code.error.error);
            }
          }),
        );
    }

  onChangeAcademicYear(item) {
    this.paramForm.controls['academic_year'].setValue(item ? item.academic_year : null);
    this.paramForm.controls['period_id'].setValue(item ? item.period_id : null);
    this.paramForm.controls['angkatan'].setValue(item ? item.angkatan : null);

    this.paramForm.controls['school_level_id'].setValue(null);
    this.paramForm.controls['school_location_id'].setValue(null);
    this.paramForm.controls['year_level_id'].setValue(null);

    this.setPage(null, true);
  }

  onChangeSchoolLevelAndLocation(item) {
    this.paramForm.controls['school_level_id'].setValue(item ? item.school_level_id : null);
    this.paramForm.controls['school_location_id'].setValue(item ? item.school_location_id : null);

    this.paramForm.controls['year_level_id'].setValue(null);

    this.setPage(null, true);
  }

  onChangeYearLevel(item) {
    this.paramForm.controls['year_level_id'].setValue(item ? item.year_level_id : null);

    this.setPage(null, true);
  }

  onDelete(value) {
    const reportAdditionalCategoryIdx = this.rows.findIndex(i => i.merit_demerit_score_id === value);

    this.loading.delete[value] = true;
    if (this.subscription.delete) {
      this.subscription.delete.unsubscribe();
    }
    this.subscription.delete = this.reportCardService.reportAdditionalCategoryDelete(value)
    .subscribe(response => {
      if (response.status) {
        if (response.message === 'success') {
          if (reportAdditionalCategoryIdx !== -1) {
            this.toastr.success('Delete Report Additional Category Data Success', 'Success');
            this.rows.splice(reportAdditionalCategoryIdx, 1);
          }
          this.setPage(null, true);
        } else {

        }
        this.loading.delete[value] = false;
        this.ref.detectChanges();
      } else {
        this.message.error = response.message;
        this.toastr.danger(response.message);
        this.loading.delete[value] = false;
      }
      this.ref.detectChanges();
    }, error => {
      this.message.error = code.error.internal_server_error;
      this.toastr.danger(code.error.internal_server_error);
      this.loading.delete[value] = false;
      this.ref.detectChanges();
    });

  }

  onClickEdit(reportAdditionalCategoryId) {
    this.router.navigate
    ([`./${reportAdditionalCategoryId}/edit`], {relativeTo: this.route});
  }

}
