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
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'skr-final-payment-report-list',
  templateUrl: './final-payment-report-list.component.html',
  styleUrls: ['./final-payment-report-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FinalPaymentListComponent implements OnInit {

  @ViewChild('tableAdmissionPaymentReportList') table;
  @ViewChild('modalExportExcel') modalExportExcel: any;


  pageParam = new PageParam({
    sorts: [
      { prop: 'candidate_name', dir: SortDirection.asc },
      { prop: 'batch_name', dir: SortDirection.asc },
      { prop: 'school_location_name', dir: SortDirection.asc },
      { prop: 'school_level_name', dir: SortDirection.asc },
      { prop: 'fee_final', dir: SortDirection.asc },
      { prop: 'total_final_payment', dir: SortDirection.asc },
      { prop: 'outstanding_final', dir: SortDirection.asc },
      { prop: 'final_payment_status', dir: SortDirection.asc },
      { prop: 'final_payment_date', dir: SortDirection.asc },
      { prop: 'fee_registration', dir: SortDirection.asc },
      { prop: 'registration_payment_amount', dir: SortDirection.asc },
      { prop: 'outstanding_registration', dir: SortDirection.asc },
      { prop: 'registration_payment_status', dir: SortDirection.asc },
      { prop: 'registration_payment_date', dir: SortDirection.asc },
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

  open = false;

  error = null;
  rows: Array<any> = [];
  cache = [];
  sortType = SortType;
  row = null;
  search: FormControl = new FormControl(null);
  searchText = '';
  items = [
    { label: 'Unpaid', value: 'unpaid' },
    { label: 'Partially Paid', value: 'partially_paid' },
    { label: 'Paid', value: 'paid' },
  ];

  payment_total: number = 0;

  datatableHide = false;

  constructor(
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private admissionService: AdmissionService,
    public auth: AuthService,
    private router: Router,
    private route: ActivatedRoute,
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
      start_date: new FormControl(null),
      end_date: new FormControl(null),
      payment_status: new FormControl(null),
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

  onChangeStartDate(startDate: any): void {
    const formattedDate = this.formatDate(startDate);
    if (formattedDate) {
      this.form.controls['start_date'].setValue(formattedDate ? formattedDate : null);
      this.setPage(null, true);
    }
  }

  onChangeEndDate(endDate: any): void {
    const formattedDate = this.formatDate(endDate);
    if (formattedDate) {
      this.form.controls['end_date'].setValue(formattedDate ? formattedDate : null);
      this.setPage(null, true);
    }
  }

  onChangeSelected(event: any): void {
    // Handle the change event
    this.form.controls['payment_status'].setValue(event ? event.value : null);
    this.setPage(null, true);
    // console.log('Selected:', event);
  }

  formatDate(date: any): string {
    if (!date || isNaN(new Date(date).getTime())) return null; // Check for invalid date
    const d = new Date(date);
    const month = '' + (d.getMonth() + 1);
    const day = '' + d.getDate();
    const year = d.getFullYear();

    return [year, month.padStart(2, '0'), day.padStart(2, '0')].join('-');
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
      this.payment_total = 0;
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

        if (pagedData.data && pagedData.data.length > 0) {
          this.payment_total = pagedData.data[0].payment_total;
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
        console.error('Error fetching data', error);
        this.datatableHide = false;
        this.cache[this.pageParam.page_number] = false;

        this.loading.table--;
        // detect changes
        this.ref.detectChanges();
      });
  }


  getReports(): Observable<PagedData<any>> {
    return this.admissionService.paymenteReportList({
      ...PageParam.encode(this.pageParam),
      search: this.searchText || null,
      academic_year: this.form.value.academic_year || null,
      school_level_id: this.form.value.school_level_id || null,
      school_location_id: this.form.value.school_location_id || null,
      start_date: this.form.value.start_date || null,
      end_date: this.form.value.end_date || null,
      payment_status: this.form.value.payment_status || null,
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

  formatRupiah(nStr: number | string): string {
    if (nStr === null) {
      return 'Rp. 0';
    }
    nStr = nStr.toString();
    const x = nStr.split(',');
    let x1 = x[0];
    const x2 = x.length > 1 ? ',' + x[1] : '';
    const rgx = /(\d+)(\d{3})/;
    while (rgx.test(x1)) {
      x1 = x1.replace(rgx, '$1' + '.' + '$2');
    }
    return 'Rp. ' + x1 + x2;
  }


  formatString(value: string): string {
    if (!value) {
      return '-';
    }
    return value.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
  }

  openModal(): void {
    this.open = !this.open;
  }

  closeModal(item) {
    this.open = !item;
  }

  onActivate(event: any): void {
    let feeName = null;
    if  (event.row.fee_name === 'registration') {
      feeName = 'Registration Payment';
    } else if (event.row.fee_name === 'final')  {
      feeName = 'Final Payment';
    }
    if (event.type === 'click' && event.row) {
      this.router.navigate([`../candidate/information/${event.row.candidate_id}/profile`], {
        relativeTo: this.route,
        queryParams: { step_name: feeName },
      });
    }
  }


}
