import {Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef} from '@angular/core';
import * as moment from 'moment';
import {AttendanceService} from '../../../@core/api/attendance.service';
import {NbToastrService} from '@nebular/theme';
import {AuthService} from '../../../@core/api/auth.service';
import {code} from '../../../@core/data/code';
import swal from 'sweetalert2';
import {PERMISSION_ATTENDANCE_HOME_LEARNING} from '../../../@core/data/permissions';

@Component({
  selector: 'skr-attendance-student-pjj',
  templateUrl: './attendance-student-pjj.component.html',
  styleUrls: ['./attendance-student-pjj.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AttendanceStudentPjjComponent implements OnInit {

  today = moment(new Date()).format('DD MMMM YYYY');
  attendancesCategory = [
    {
      attendance_id: 1,
      attendance_name: 'PRESENT',
    },
    {
      attendance_id: 2,
      attendance_name: 'SICK',
    },
    {
      attendance_id: 3,
      attendance_name: 'LEAVE',
    },
  ];
  data = {
    class_id: 1,
  };
  todayInfo = {
    student_attendance_id: null,
    draft: null,
    pjj: false,
  };
  subscribe = {
    getTodayInfo: null,
    saveAttendance: null,
  };
  loading = {
    getTodayInfo: false,
    save: false,
  };
  params = {
    student_attendance_id: null,
    attendance_id: null,
    attendance_reason: '',
  };
  permission = {
    home_learning: PERMISSION_ATTENDANCE_HOME_LEARNING,
  };

  constructor(
    private toastr: NbToastrService,
    private attendanceService: AttendanceService,
    private ref: ChangeDetectorRef,
    public authService: AuthService,
  ) { }

  ngOnInit() {
    this.getTodayInfo();
  }

  getTodayInfo() {
    if (this.subscribe.getTodayInfo) {
      this.subscribe.getTodayInfo.unsubscribe();
    }
    this.loading.getTodayInfo = true;
    this.subscribe.getTodayInfo = this.attendanceService.getTodayInfoAttendanceStudentPJJ()
      .subscribe(res => {
        if (res.status) {
          this.todayInfo = res.data;
          // console.log(this.todayInfo);
        }
        this.loading.getTodayInfo = false;
        this.ref.detectChanges();
      }, err => {
        this.toastr.danger(code.error.internal_server_error);
        this.ref.detectChanges();
        this.loading.getTodayInfo = false;
      });
  }

  openPresent(item) {
    // console.log(item);
    swal.fire({
      text: 'Are you sure want to Submit Attendance?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Submit',
      reverseButtons: true
    }).then((result) => {
      if (result.isConfirmed) {
        this.params.student_attendance_id = this.todayInfo.student_attendance_id;
        this.params.attendance_id = item.attendance_id;
        this.params.attendance_reason = '';
        // console.log(this.params);
        this.saveAttendance(this.params);
      }
    });
  }

  openSickOrLeave(item) {
    // console.log(item);
    swal.fire({
      title: 'Confirmation of ' + item.attendance_name,
      input: 'textarea',
      inputPlaceholder: 'Type your reason here...',
      inputAttributes: {
        'aria-label': 'Type your reason here',
      },
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Submit',
      reverseButtons: true
    }).then((result) => {
      if (result.isConfirmed) {
        this.params.student_attendance_id = this.todayInfo.student_attendance_id;
        this.params.attendance_id = item.attendance_id;
        this.params.attendance_reason = result.value ? result.value : '';
        this.saveAttendance(this.params);
      }
    });
  }

  saveAttendance(params) {
    if (this.subscribe.saveAttendance) {
      this.subscribe.saveAttendance.unsubscribe();
    }
    this.loading.save = true;
    this.subscribe.saveAttendance = this.attendanceService.saveAttendanceStudentPJJ(params)
      .subscribe(res => {
        if (res.status) {
          this.todayInfo.draft = true;
          this.toastr.success('Attendance submitted', res.message);
        } else {
          this.toastr.danger('Attendance ' + res.message, 'Invalid Response');
        }
        this.loading.save = false;
        this.ref.detectChanges();
      }, err => {
        this.toastr.danger('Cannot access server endpoint!', 'Connection Error');
        this.loading.save = false;
        this.ref.detectChanges();
      });
  }
}
