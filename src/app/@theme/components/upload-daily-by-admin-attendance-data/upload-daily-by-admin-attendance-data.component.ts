import {ChangeDetectorRef, Component, Input, OnInit, Output, EventEmitter} from '@angular/core';
// import {NgbModal} from '@ng-bootstrap/ng-bootstrap';
import {NbToastrService} from '@nebular/theme';
import {AttendanceService} from '../../../@core/api/attendance.service';
import {code} from '../../../@core/data/code';

@Component({
  selector: 'skr-upload-daily-by-admin-attendance-data',
  templateUrl: './upload-daily-by-admin-attendance-data.component.html',
  styleUrls: ['./upload-daily-by-admin-attendance-data.component.scss'],
})
export class UploadDailyByAdminAttendanceDataComponent implements OnInit {

  @Input() studentIds = [];
  @Input() studentList = [];
  @Output() uploaded = new EventEmitter<any>();

  loading = {
    getData: false,
    uploadData: false,
  };
  error = null;
  data = [];
  // studentList = [
  //   [1, 234534535, 'AAAAAAAAAAA'],
  //   [2, 654645654, 'BBBBBBBBBBB'],
  //   [3, 546546731, 'CCCCCCCCCCC'],
  //   [4, 654675671, 'DDDDDDDDDDC'],
  // ];
  attendanceTableColHeaders: string[];
  attendanceTableData: any[];
  attendanceTableColumns: any[];
  attendanceTableOptions: any;

  attendanceStatusOptions = [
    'PRESENT',
    'SICK',
    'LEAVE',
    'ABSENT',
  ];
  subscription = {
    studentList: null,
    upload: null,
  };

  constructor(
    // private modalService: NgbModal,
    private ref: ChangeDetectorRef,
    private toastr: NbToastrService,
    private attendanceService: AttendanceService,
  ) {
    this.attendanceTableData = [{}];
  }

  ngOnInit() {
    this.initHandsOnTable();
  }

  initHandsOnTable() {
    this.attendanceTableColHeaders = [
      '<span class="font-weight-bold text-danger">Student ID</span>',
      '<span class="font-weight-bold text-danger">Student Name</span>',
      '<span class="font-weight-bold text-danger">Attendance Status</span>',
      '<span class="font-weight-bold text-danger">Tap Time</span>',
      '<span class="font-weight-bold text-success">Late</span>',
      '<span class="font-weight-bold text-success">Attendance Reason</span>',
      '<span class="font-weight-bold text-success">Late Reason</span>',
    ];
    this.attendanceTableColumns = [
      {data: 0,  type: 'text', readOnly: true},
      {data: 1,  type: 'text', readOnly: true},
      {data: 2,  type: 'dropdown', source: this.attendanceStatusOptions},
      {data: 3,  type: 'date', dateFormat: 'YYYY-MM-DD', datePickerConfig: {  yearRange: [1900, 2030] }, allowEmpty: true},
      {data: 4,  type: 'checkbox'},
      {data: 5,  type: 'text', allowEmpty: true},
      {data: 6,  type: 'text', allowEmpty: true},
    ];
    this.attendanceTableOptions = {
      height: 250,
      rowHeaders: true,
      colWidths: [175, 175, 175, 175, 50, 175, 175],
      columnSorting: true,
      stretchH: 'all',
      className: 'htCenter htMiddle',
      fixedColumnsLeft: 2,
    };
    this.attendanceTableData = this.studentList;
    this.ref.detectChanges();
  }

  close() {
    // this.modalService.dismissAll();
  }

  validateData() {
    this.data = [];
    this.error = null;
    for (let i = 0; i < this.studentList.length; i++) {
      if (this.attendanceTableData[i][2]) {
        if (!this.attendanceTableData[i][3]) {
          this.error = 'Jika attendance status diisi maka tap time wajib diisi';
          return;
        }
      } else if (this.attendanceTableData[i][3]) {
        if (!this.attendanceTableData[i][2]) {
          this.error = 'Jika taptime diisi maka attendance status wajib diisi';
          return;
        }
      }
    }
    this.generateData();
  }

  generateData() {
    for (let i = 0; i < this.studentList.length; i++) {
      if (this.attendanceTableData[i][2] && this.attendanceTableData[i][3]) {
        let attendanceId;
        if (this.attendanceTableData[i][2] === 'PRESENT') attendanceId = 1;
        if (this.attendanceTableData[i][2] === 'SICK') attendanceId = 2;
        if (this.attendanceTableData[i][2] === 'LEAVE') attendanceId = 3;
        if (this.attendanceTableData[i][2] === 'ABSENT') attendanceId = 4;

        const itemData = {
          student_id: this.studentIds[i],
          attendance_id: attendanceId,
          taptime: this.attendanceTableData[i][3] + ' 00:00:00.000000',
          late: this.attendanceTableData[i][4] ? this.attendanceTableData[i][4] : null,
          attendance_reason: this.attendanceTableData[i][5] && !this.attendanceTableData[i][4] ? this.attendanceTableData[i][5] : null,
          late_reason: this.attendanceTableData[i][6] && this.attendanceTableData[i][4] ? this.attendanceTableData[i][6] : null,
        };

        this.data.push(itemData);
      }
    }
  }

  onSubmit() {
    this.validateData();

    if (this.data.length === 0) {
      return;
    }

    if (this.subscription.upload) {
      this.subscription.upload.unsubscribe();
    }

    this.loading.uploadData = true;
    this.subscription.upload = this.attendanceService.saveUploadDailyByAdmin(this.data).
    subscribe(res => {
      if (res.status) {
        this.toastr.success(res.message, 'Success');
        this.uploaded.emit(true);
        this.attendanceTableData = [];
        // this.modalService.dismissAll();
      } else {
        this.toastr.danger(res.message, code.error.error);
      }
      this.loading.uploadData = false;
      this.ref.detectChanges();
    }, err => {
      this.toastr.danger(code.error.internal_server_error);
      this.loading.uploadData = false;
      this.ref.detectChanges();
    });
  }

}
