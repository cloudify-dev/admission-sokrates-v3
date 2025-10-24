import { Component, OnInit, ChangeDetectionStrategy, ViewChild, ChangeDetectorRef } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { PagedData, PageInfo, PageParam } from '../../../../@core/data/page';
import { SortDirection, SortType } from '@swimlane/ngx-datatable';
import { Observable } from 'rxjs';
import { NbDialogRef, NbToastrService } from '@nebular/theme';
import { AdmissionService } from '../../../../@core/api/admission.service';
import { code } from '../../../../@core/data/code';
import { map } from 'rxjs/operators';
import {
  PERMISSION_ADMISSION_TEST_ATTENDANCE_SAVE,
  PERMISSION_ADMISSION_TEST_ATTENDANCE_SCAN,
  PERMISSION_ADMISSION_TEST_ATTENDANCE_VIEW,
} from '../../../../@core/data/permissions';
import { AuthService } from '../../../../@core/api/auth.service';
import { AttendanceService } from '../../../../@core/api/attendance.service';
import { debounceTime } from 'rxjs/operators';
import { TranslateService } from '@ngx-translate/core';
import swal from 'sweetalert2';

@Component({
  selector: 'skr-test-attendance-list',
  templateUrl: './test-attendance-list.component.html',
  styleUrls: ['./test-attendance-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TestAttendanceListComponent implements OnInit {
  @ViewChild('testAttendanceList') table: any;

  paramForm: FormGroup;

  loading = {
    table: 0,
    save: false,
  };

  subscriber = {
    table: null,
    save: null,
    search: null,
  };

  search: FormControl = new FormControl(null);

  pageParam = new PageParam({
    sorts: [
      { prop: 'test_date', dir: SortDirection.asc },
      { prop: 'candidate_name', dir: SortDirection.asc },
      { prop: 'form_number', dir: SortDirection.asc },
      { prop: 'gender', dir: SortDirection.asc },
    ],
  });

  status = [
    { label: 'PRESENT', value: true },
    { label: 'ABSENT', value: false },
  ];

  permissions = {
    view: PERMISSION_ADMISSION_TEST_ATTENDANCE_VIEW,
    scan: PERMISSION_ADMISSION_TEST_ATTENDANCE_SCAN,
    save: PERMISSION_ADMISSION_TEST_ATTENDANCE_SAVE,
  };

  rows: Array<any> = [];
  cache = [];
  sortType = SortType;
  modal: NbDialogRef<any>;

  totalItems = 0;
  attendancesToBeUpdated = [];
  datatableHide = false;

  constructor(
    private ref: ChangeDetectorRef,
    private admissionService: AdmissionService,
    private attendanceService: AttendanceService,
    private toastr: NbToastrService,
    public authService: AuthService,
    private translate: TranslateService,
  ) {}

  ngOnInit(): void {
    this.initParamForm();
    this.filter();
  }

  initParamForm() {
    this.paramForm = new FormGroup({
      academic_year: new FormControl(null),
      school_location_id: new FormControl(null),
      school_level_id: new FormControl(null),
      batch_id: new FormControl(null),
      criteria_id: new FormControl(null),
    });
  }

  filter(): void {
    if (this.subscriber.search) {
      this.subscriber.search.unsubscribe();
    }

    this.subscriber.search = this.search.valueChanges.pipe(debounceTime(1000)).subscribe((res) => {
      if (this.paramForm.get('criteria_id').value) {
        this.setPage(null, true);
      }
    });
  }

  onChangeStatus(item, value, index): void {
    this.rows[index].attendance = item ? item.value : null;

    // cari dulu di attendancesToBeUpdated apakah sudah ada atau belum
    const attendancesToBeUpdatedIndex = this.attendancesToBeUpdated.findIndex(
      (attendance) => +attendance.candidate_id === +this.rows[index].candidate_id,
    );
    if (attendancesToBeUpdatedIndex !== -1) {
      this.attendancesToBeUpdated[attendancesToBeUpdatedIndex] = this.rows[index];
    } else {
      this.attendancesToBeUpdated.push(this.rows[index]);
    }
  }

  onChangeAcademicYear(item): void {
    this.paramForm.controls['academic_year'].setValue(item ? item.academic_year_val : null);

    this.paramForm.controls['school_location_id'].setValue(null);
    this.paramForm.controls['school_level_id'].setValue(null);
    this.paramForm.controls['batch_id'].setValue(null);
    this.paramForm.controls['criteria_id'].setValue(null);
  }

  onChangeSchoolLevelAndLocation(item): void {
    this.paramForm.controls['school_location_id'].setValue(item ? item.school_location_id : null);
    this.paramForm.controls['school_level_id'].setValue(item ? item.school_level_id : null);

    this.paramForm.controls['batch_id'].setValue(null);
    this.paramForm.controls['criteria_id'].setValue(null);
  }

  onChangeBatch(item): void {
    this.paramForm.controls['batch_id'].setValue(item ? item.batch_id : null);

    this.paramForm.controls['criteria_id'].setValue(null);
  }

  onChangeCriteria(item): void {
    this.paramForm.controls['criteria_id'].setValue(item ? item.criteria_id : null);

    this.setPage(null, true);
  }

  toggleExpandRow(row) {
    this.table.rowDetail.toggleExpandRow(row);
  }

  getAttendanceList(): Observable<PagedData<any>> {
    return this.admissionService
      .testAttendanceList({
        ...PageParam.encode(this.pageParam),
        search: this.search.value,
        academic_year: this.paramForm.controls['academic_year'].value,
        school_location_id: this.paramForm.controls['school_location_id'].value,
        school_level_id: this.paramForm.controls['school_level_id'].value,
        batch_id: this.paramForm.controls['batch_id'].value,
        criteria_id: this.paramForm.controls['criteria_id'].value,
      })
      .pipe(
        map((i) => {
          if (i.status) {
            this.totalItems = i.meta.page.total_elements;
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
      pageInfo = this.pageParam.resetPage(this.table?.pageSize);
      this.rows = [];
      this.cache = [];
    }

    // current page number is determined by last call to setPage
    this.pageParam.fromPageInfo(pageInfo);

    const tempRows = this.rows.slice(this.pageParam.offset, this.pageParam.size * (this.pageParam.page_number + 1));
    if (tempRows.some((value) => !value) && this.loading.table === 0) {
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

    if (this.subscriber.table) {
      this.subscriber.table.unsubscribe();
    }

    this.subscriber.table = this.getAttendanceList().subscribe(
      (pagedData) => {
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
      },
      (error) => {
        this.cache[this.pageParam.page_number] = false;
        this.loading.table--;
        this.datatableHide = false;
        // detect changes
        this.ref.detectChanges();
      },
    );
  }

  onSave(): void {
    if (this.subscriber.save) {
      this.subscriber.save.unsubscribe();
    }

    if (this.attendancesToBeUpdated.length === 0) {
      this.toastr.warning('No data to save', 'Warning!');
      return;
    }

    swal
      .fire({
        title: this.translate.instant('main.confirmation'),
        text: this.translate.instant('other.menu_admission.batch.add.are_you_sure_to_add_this_batch'),
        showCloseButton: true,
        cancelButtonColor: '#cc8800',
        confirmButtonColor: '#3085d6',
        showCancelButton: true,
        icon: 'warning',
        confirmButtonText: this.translate.instant('OK'),
        cancelButtonText: this.translate.instant('main.cancel'),
        reverseButtons: true,
      })
      .then((button) => {
        if (button.isConfirmed) {
          this.loading.save = true;
          this.subscriber.save = this.attendanceService
            .saveTestAttendance(this.paramForm.controls['criteria_id'].value, {
              attendances: this.attendancesToBeUpdated,
            })
            .subscribe(
              (res) => {
                if (res.status) {
                  this.toastr.success(code.success.data_saved, code.success.success);
                  this.attendancesToBeUpdated = [];
                  this.setPage(null, true);
                } else {
                  this.toastr.danger(res.message, code.error.error);
                }
                this.loading.save = false;
                this.ref.detectChanges();
              },
              (err) => {
                this.toastr.danger(code.error.internal_server_error, code.error.error);
                this.loading.save = false;
                this.ref.detectChanges();
              },
            );
        }
      });
  }
}
