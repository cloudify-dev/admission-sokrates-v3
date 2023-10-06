import {Component, OnInit, ChangeDetectionStrategy, ViewChild, ChangeDetectorRef} from '@angular/core';
import {FormControl, FormGroup} from '@angular/forms';
import {PagedData, PageInfo, PageParam} from '../../../../@core/data/page';
import {SortDirection, SortType} from '@swimlane/ngx-datatable';
import {NbToastrService} from '@nebular/theme';
import {AuthService} from '../../../../@core/api/auth.service';
import {Observable} from 'rxjs';
import {debounceTime, map} from 'rxjs/operators';
import {code} from '../../../../@core/data/code';
import {PersonnelService} from '../../../../@core/api/personnel.service';
import {saveAs} from 'file-saver';

@Component({
  selector: 'skr-staff',
  templateUrl: './staff.component.html',
  styleUrls: ['./staff.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StaffComponent implements OnInit {

  @ViewChild('tableUsernameStaff') table: any;

  permissions = {
    view: null,
  };

  pageParam = new PageParam({
    sorts: [
      {prop: 'school_location_name', dir: SortDirection.asc},
      {prop: 'username', dir: SortDirection.asc},
      {prop: 'contact', dir: SortDirection.asc},
      {prop: 'candidate_name', dir: SortDirection.asc},
      {prop: 'gender', dir: SortDirection.asc},
      {prop: 'date_of_birth', dir: SortDirection.asc},
      {prop: 'current_status', dir: SortDirection.asc},
      {prop: 'participant_category', dir: SortDirection.asc},
    ],
  });

  loading = {
    table: false,
    export_excel: false,
    reset_password: false,
  };

  subscription = {
    table: null,
    export_excel: null,
    reset_password: null,
    search: null,
  };

  selected = [];

  rows: Array<any> = [];
  cache = {};
  sortType = SortType;
  form: FormGroup;
  search = new FormControl(null);

  constructor(
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private authService: AuthService,
    private personnelService: PersonnelService,
  ) { }

  ngOnInit(): void {
    this.initForm();
    this.filter();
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

  initForm(): void {
    this.form = new FormGroup({
      school_level_id: new FormControl(null),
      school_location_id: new FormControl(null),
      school_location_name: new FormControl('All'),
      active: new FormControl(true),
    });
  }

  onChangeSchoolLevelAndLocation(item: any): void {
    this.form.controls['school_level_id'].setValue(item ? item.school_level_id : null);
    this.form.controls['school_location_id'].setValue(item ? item.school_location_id : null);
    this.form.controls['school_location_name'].setValue(item ? item.school_location_name : 'All');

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
      this.cache = [];
    }

    // current page number is determined by last call to setPage
    this.pageParam.fromPageInfo(pageInfo);

    // don't load same data twice
    if (this.cache[this.pageParam.page_number]) {
      return;
    }
    this.cache[this.pageParam.page_number] = true;

    // counter of pages loading
    this.loading.table = true;
    this.ref.detectChanges();

    if (this.subscription.table) {
      this.subscription.table.unsubscribe();
    }

    this.subscription.table =
      this
        .getPersonnelList()
        .subscribe(pagedData => {
          if (!pagedData) {
            this.loading.table = false;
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

          this.loading.table = false;

          // detect changes
          this.ref.detectChanges();
        }, error => {
          this.loading.table = false;
          // detect changes
          this.ref.detectChanges();
        });
  }

  getPersonnelList(): Observable<PagedData<any>> {
    return this.personnelService.getPersonnelList({
      ...PageParam.encode(this.pageParam),
      ...this.form.value,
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

            this.toastr.danger(i.message, code.error.error);
          }
        }),
      );
  }

  toggleExpandRow(row) {
    this.table.rowDetail.toggleExpandRow(row);
  }

  resetPassword(): void {
    if (this.subscription.reset_password) {
      this.subscription.reset_password.unsubscribe();
    }

    this.loading.reset_password = true;
    this.subscription.reset_password =
      this
        .authService
        .resetPassword({
          role: 'STAFF',
          student_ids: [],
          user_uuids: this.selected.map(i => i.user_uuid),
        })
        .subscribe(res => {
          if (res.status) {
            this.selected = [];
            this.toastr.success(code.success.data_updated, code.success.success);
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.reset_password = false;
          this.ref.detectChanges();
        }, err => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.reset_password = false;
          this.ref.detectChanges();
        });
  }

  onExportExcel(): void {
    if (this.subscription.export_excel && !this.subscription.export_excel.closed) {
      return;
    }

    this.loading.export_excel = true;
    this.subscription.export_excel = this.personnelService.exportUsernameStaff(
      {
        ...this.form.value,
        ...PageParam.encode(this.pageParam),
      })
      .subscribe(res => {
        saveAs(res, 'List of Username - Staff.xlsx');
        this.loading.export_excel = false;
        this.ref.markForCheck();
      }, error => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.export_excel = false;
        this.ref.markForCheck();
      });
  }

}
