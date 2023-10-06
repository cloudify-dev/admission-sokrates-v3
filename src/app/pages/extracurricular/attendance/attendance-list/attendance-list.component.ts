import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit, ViewChild} from '@angular/core';
import {FormControl, FormGroup} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {DatePipe} from '@angular/common';
import {NbToastrService} from '@nebular/theme';
import {TranslateService} from '@ngx-translate/core';
import {code} from '../../../../@core/data/code';
import {ExtracurricularService} from '../../../../@core/api/extracurricular.service';
import {Observable} from 'rxjs';
import {PagedData, PageInfo, PageParam} from '../../../../@core/data/page';
import {map} from 'rxjs/internal/operators';
import {SortType} from '@swimlane/ngx-datatable';
import {ExculScheduleModel} from '../../../../@core/data/excul-schedule';
import {AuthService} from '../../../../@core/api/auth.service';
import {
  PERMISSION_EXTRACURRICULAR_ATTENDANCE_DELETE,
  PERMISSION_EXTRACURRICULAR_ATTENDANCE_EDIT,
  PERMISSION_EXTRACURRICULAR_ATTENDANCE_ENTRY,
  PERMISSION_EXTRACURRICULAR_ATTENDANCE_UPLOAD,
  PERMISSION_EXTRACURRICULAR_ATTENDANCE_VIEW,
} from '../../../../@core/data/permissions';
import {NgbModal} from '@ng-bootstrap/ng-bootstrap';
import {environment} from '../../../../../environments/environment';

@Component({
  selector: 'skr-attendance-list',
  templateUrl: './attendance-list.component.html',
  styleUrls: ['./attendance-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AttendanceListComponent implements OnInit {

  @ViewChild('tableAttendanceScheduleList') table: any;
  @ViewChild('modalView') modalView: any;

  pageParam = new PageParam({
    sorts: [],
  });

  permissions = {
    view: PERMISSION_EXTRACURRICULAR_ATTENDANCE_VIEW,
    delete: PERMISSION_EXTRACURRICULAR_ATTENDANCE_DELETE,
    entry: PERMISSION_EXTRACURRICULAR_ATTENDANCE_ENTRY,
    edit: PERMISSION_EXTRACURRICULAR_ATTENDANCE_EDIT,
    upload: PERMISSION_EXTRACURRICULAR_ATTENDANCE_UPLOAD,
  };

  data = {
    total_present: 0,
    total_absent: 0,
    total_participant: 0,
    present: null,
    absent: null,
    list: null,
  };

  loading = {
    table: 0,
    delete: {},
    dialog: false,
    detail: false,
  };

  subscriber = {
    delete: null,
    list: null,
    detail: null,
  };

  rows: Array<ExculScheduleModel> = [];

  form: FormGroup;
  error = null;
  cache = {};
  sortType = SortType;
  modalRef;
  students = null;

  absent = null;
  present = null;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private ref: ChangeDetectorRef,
    private datePipe: DatePipe,
    private toastr: NbToastrService,
    private translate: TranslateService,
    private exculService: ExtracurricularService,
    private modal: NgbModal,
    public authService: AuthService,
  ) {
  }

  ngOnInit(): void {
    this.initForm();
  }

  initForm(): void {
    this.form = new FormGroup({
      academic_year: new FormControl(null),
      period_id: new FormControl(null),
      school_id: new FormControl(null),
      school_level_id: new FormControl(null),
      school_location_id: new FormControl(null),
      excul_id: new FormControl(null),
      is_attendance: new FormControl(null),
    });
  }

  onChangeAcademicYear(item): void {
    this.form.controls['academic_year'].setValue(item ? item.academic_year : null);
    this.form.controls['period_id'].setValue(item ? item.period_id : null);

    this.form.controls['school_id'].setValue(null);
    this.form.controls['school_level_id'].setValue(null);
    this.form.controls['school_location_id'].setValue(null);
    this.form.controls['excul_id'].setValue(null);
    this.form.controls['is_attendance'].setValue(null);
  }

  onChangeSchoolLevelAndLocationFiltered(item): void {
    this.form.controls['school_id'].setValue(item ? item.school_id : null);
    this.form.controls['school_level_id'].setValue(item ? item.school_level_id : null);
    this.form.controls['school_location_id'].setValue(item ? item.school_location_id : null);

    this.form.controls['excul_id'].setValue(null);
    this.form.controls['is_attendance'].setValue(null);
  }

  onChangeExtracurricular(item): void {
    this.form.controls['excul_id'].setValue(item ? +item.excul_id : null);
    this.form.controls['is_attendance'].setValue(item ? item.is_attendance : null);

    if (item) {
      this.getExculAttendanceList();
    }
  }

  onAttendanceDetailModal(index): void {
    this.getAttendanceDetail(index);
    this.modalRef = this.modal.open(this.modalView, {
      size: 'xl',
      windowClass: 'fullscreen-modal',
    });
  }

  getAttendanceDetail(index): void {

    if (this.subscriber.detail) {
      this.subscriber.detail.unsubscribe();
    }

    this.loading.detail = true;
    this.subscriber.detail = this.exculService.exculAttendanceDetail({
      excul_id: +this.form.controls['excul_id'].value,
      date: this.rows[index].date,
    }).subscribe(response => {
      if (response.status) {
        this.students = response.data.attendance_detail;
      }
      this.loading.detail = false;
      this.ref.detectChanges();
    }, error => {
      this.loading.detail = false;
      this.ref.detectChanges();
    });
  }

  onClickUpload(): void {

    this.authService
      .getToken()
      .subscribe(res => {

        const data = {
          token: res,
          back_url: window.location.href,
          academic_year: this.form.get('academic_year').value,
          period_id: this.form.get('period_id').value,
          school_level_id: this.form.get('school_level_id').value,
          school_location_id: this.form.get('school_location_id').value,
          excul_id: this.form.get('excul_id').value,
        };

        const searchParams = new URLSearchParams(data);

        window
          .open(`${environment.spreadsheets.url}/extracurricular-attendance.html?${searchParams.toString()}`, '_self');

        // window
        //   .open(`http://localhost:3000/extracurricular-attendance.html?${searchParams.toString()}`, '_self');

      });

  }

  onClickEntry(value): void {
    this.router.navigate([`./${this.form.value.excul_id}/entry/${value}`], {relativeTo: this.route});
  }

  onClickEdit(value): void {
    this.router.navigate([`./${this.form.value.excul_id}/edit/${value}`], {relativeTo: this.route});
  }

  getExculAttendanceList(): void {
    this
      .exculService
      .exculAttendanceList(this.form.controls['excul_id'].value)
      .subscribe(res => {
        if (res.status) {
          this.absent = res.data[0].absent_percentage;
          this.present = res.data[0].present_percentage;
        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.ref.detectChanges();
      }, err => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.ref.detectChanges();
      });
  }

  getAttendanceSchedule(): Observable<PagedData<any>> {
    return this.exculService.exculAttendanceListPaginated({
      excul_id: this.form.controls['excul_id'].value,
      ...PageParam.encode(this.pageParam),
    }).pipe(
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

  setPageSort($event): void {
    if (!$event) {
      return;
    }
    // set sorting
    this.pageParam.sorts = $event.sorts;
    // get data & reset page
    this.setPage(null, true);
  }

  setPage(pageInfo: PageInfo = null, reset: boolean = false): void {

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
    this.loading.table++;
    this.ref.detectChanges();

    if (this.subscriber.list) {
      this.subscriber.list.unsubscribe();
    }

    this.subscriber.list = this
      .getAttendanceSchedule()
      .subscribe(pagedData => {
        // console.log(pagedData);
        if (!pagedData) {
          this.loading.table = 0;
          this.ref.detectChanges();
          return;
        }

        // update total count
        this.pageParam.total_elements = pagedData.page.total_elements;

        // create array to store data if missing
        if (!this.rows || this.rows.length === 0) {
          // length should be total count
          this.rows = new Array<ExculScheduleModel>(pagedData.page.total_elements || 0);
        }

        // calc starting index
        const start = pagedData.page.offset - pagedData.page.size;
        // add new items in correct position
        const rows = [...this.rows];
        // add new items in correct position
        rows.splice(start, pagedData.page.size, ...pagedData.data);

        this.rows = rows;
        this.loading.table = 0;

        // detect changes
        this.ref.detectChanges();
      }, error => {
        this.loading.table = 0;
        this.ref.detectChanges();
      });
  }

  onClickDelete(date): void {
    if (this.subscriber.delete) {
      this.subscriber.delete.unsubscribe();
    }

    this.loading.delete[date] = true;
    this.subscriber.delete = this.exculService.exculAttendanceDelete({
      excul_id: this.form.value.excul_id,
      date: date,
    }).subscribe(response => {
      if (response.status) {
        const index = this.rows.findIndex(i => {
          return i.date === date;
        });
        if (index !== -1) {
          this.rows.splice(index, 1);
        }
        this.translate.get('other.menu_extracurricular.extracurricular_attendance.list').subscribe((text) => {
          this.toastr.success(text.data_successfully_deleted, text.success);
        });
        for (const data of this.rows) {
          this.data.total_present += +data.present;
          this.data.total_absent += +data.absent;
          this.data.total_participant += (+data.unknown)  + (+data.present) + (+data.absent);
        }
        this.data.present = Math.round((this.data.total_present / this.data.total_participant) * 100).toFixed(2);
        this.data.absent = Math.round((this.data.total_absent / this.data.total_participant) * 100).toFixed(2);
      } else {
        this.error = response.message;
        this.toastr.danger(response.message);
      }
      this.loading.delete[date] = false;
    }, error => {
      this.loading.delete[date] = false;
      this.error = code.error.internal_server_error;
      this.toastr.danger(code.error.internal_server_error);
    });
  }


}
