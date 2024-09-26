import { Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef, ViewChild } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { debounceTime, map, distinctUntilChanged } from 'rxjs/operators';
import { SortDirection, SortType } from '@swimlane/ngx-datatable';
import { PagedData, PageInfo, PageParam } from '../../../../@core/data/page';
import { Observable } from 'rxjs';
import { code } from '../../../../@core/data/code';
import { NbToastrService } from '@nebular/theme';
import { AdmissionService } from '../../../../@core/api/admission.service';
import { AuthService } from '../../../../@core/api/auth.service';
import { PERMISSION_ADMISSION_CANDIDATE_REPORT_VIEW } from '../../../../@core/data/permissions';

@Component({
  selector: 'skr-candidate-report-list',
  templateUrl: './candidate-report-list.component.html',
  styleUrls: ['./candidate-report-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CandidateReportListComponent implements OnInit {

  @ViewChild('tableAdmissionCandidateReportList') table;

  pageParam = new PageParam({
    sorts: [
      { prop: 'school_location_name', dir: SortDirection.asc },
      { prop: 'batch_name', dir: SortDirection.asc },
      { prop: 'start_datetime', dir: SortDirection.asc },
      { prop: 'end_datetime', dir: SortDirection.asc },
    ],
  });

  permissions = {
    view: PERMISSION_ADMISSION_CANDIDATE_REPORT_VIEW,
  };

  subscription = {
    table: null,
    search: null,
    cancel: null,
  };

  loading = {
    cancel: {},
    table: 0,
  };

  form: FormGroup;

  error = null;
  rows: Array<any> = [];
  cache = [];
  sortType = SortType;
  row = null;
  search: FormControl = new FormControl(null);
  searchText = '';

  datatableHide = false;

  constructor(
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private admissionService: AdmissionService,
    public auth: AuthService,
  ) {
  }

  ngOnInit(): void {
    this.initForm();
    this.filter();
    this.search.valueChanges
      .pipe(
        debounceTime(300),
        distinctUntilChanged(),
      )
      .subscribe(value => {
        this.searchFilter(value);
      });
  }

  initForm(): void {
    this.form = new FormGroup({
      academic_year: new FormControl(null),
      school_level_id: new FormControl(null),
      school_location_id: new FormControl(null),
    });
  }

  filter(): void {
    if (this.subscription.search) {
      this.subscription.search.unsubscribe();
    }
    this.subscription.search =
      this
        .search
        .valueChanges
        .pipe(debounceTime(1000))
        .subscribe(res => {
          this.setPage(null, true);
        });
  }

  searchFilter(searchTerm: string): void {
    this.searchText = searchTerm;
    this.setPage(null, true);
    this.ref.detectChanges();
  }

  onChangeAcademicYear(item: any): void {
    this.form.controls['academic_year'].setValue(item ? item.academic_year_val : null);

    this.form.controls['school_level_id'].setValue(null);
    this.form.controls['school_location_id'].setValue(null);
    this.setPage(null, true);
  }

  onChangeSchoolLevelRelation(item: any): void {
    this.form.controls['school_level_id'].setValue(item ? +item.school_level_id : null);
    this.form.controls['school_location_id'].setValue(item ? +item.school_location_id : null);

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
      this.datatableHide = true;
      this.loading.table = 0;
      // reset Page
      pageInfo = this.pageParam.resetPage(this.table?.pageSize);
      this.rows = [];
      this.cache = [];
    }

    // current page number is determined by last call to setPage
    this.pageParam.fromPageInfo(pageInfo);

    const tempRows = this.rows.slice(this.pageParam.offset, (this.pageParam.size * (this.pageParam.page_number + 1)));
    if (tempRows.some(value => !value) && this.loading.table === 0) {
      this.cache[this.pageParam.page_number] = false;
    }

    // don't load same data twice
    if (this.cache[this.pageParam.page_number]) {
      return;
    }
    this.cache[this.pageParam.page_number] = true;

    // counter of pages loading
    this.loading.table++;
    this.ref.detectChanges();

    this.getReports()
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

        this.loading.table--;

        this.datatableHide = false;

        // detect changes
        this.ref.detectChanges();
      }, error => {
        this.datatableHide = false;
        this.cache[this.pageParam.page_number] = false;

        this.loading.table--;
        // detect changes
        this.ref.detectChanges();
      });
  }

  getReports(): Observable<PagedData<any>> {
    return this.admissionService.candidateReportList({
      ...PageParam.encode(this.pageParam),
      search: this.searchText || null,
      academic_year: this.form.value.academic_year || null,
      school_level_id: this.form.value.school_level_id || null,
      school_location_id: this.form.value.school_location_id || null,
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

  getRowClass(row: any): string {
    return row.current_status === 'canceled' ? 'row-canceled' : '';
  }

  onClickCancel(candidateId: number, cancellation) {
    if (this.subscription.cancel) {
      this.subscription.cancel.unsubscribe();
    }

    this.loading.cancel[candidateId] = true;
    this.subscription.cancel =
      this
        .admissionService
        .cancelCandidate(candidateId, {reason: cancellation})
        .subscribe(res => {
          if (res.status) {
            const index = this.rows.findIndex(row => +row.candidate_id === candidateId);
            this.rows.splice(index, 1);
            this.toastr.success(code.success.data_updated, code.success.success);
            this.setPage(null, true);
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.cancel[candidateId] = false;
          this.ref.detectChanges();
        }, err => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.cancel[candidateId] = false;
          this.ref.detectChanges();
        });
  }

}
