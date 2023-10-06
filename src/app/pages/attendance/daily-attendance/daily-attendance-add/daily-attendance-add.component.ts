import {ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {code} from '../../../../@core/data/code';
import {AttendanceService} from '../../../../@core/api/attendance.service';
import {NbToastrService} from '@nebular/theme';
import {ActivatedRoute, Router} from '@angular/router';
import {DatePipe} from '@angular/common';

@Component({
  selector: 'skr-daily-attendance-add',
  templateUrl: './daily-attendance-add.component.html',
  styleUrls: ['./daily-attendance-add.component.scss'],
})
export class DailyAttendanceAddComponent implements OnInit {
  checked = false;

  dataSet = {
    'data' : [
      {
        'student_id': 1,
        'student_name': 'Azka Saputra',
        'nis' : '0001',
        'late' : false,
        'note' : '',
        'index': 1,
        'master_attendance' : [
          {
            'attendance_id' : 1,
            'name' : 'PRESENT',
          },
          {
            'attendance_id' : 2,
            'name' : 'ABSENT',
          },
          {
            'attendance_id' : 3,
            'name' : 'SICK',
          },
          {
            'attendance_id' : 4,
            'name' : 'UNEXPLAINED',
          },
        ],
      },
      {
        'student_id': 2,
        'student_name': 'Ryan Bari',
        'nis' : '0002',
        'late' : false,
        'note' : '',
        'index': 2,
        'master_attendance' : [
          {
            'attendance_id' : 1,
            'name' : 'PRESENT',
          },
          {
            'attendance_id' : 2,
            'name' : 'ABSENT',
          },
          {
            'attendance_id' : 3,
            'name' : 'SICK',
          },
          {
            'attendance_id' : 4,
            'name' : 'UNEXPLAINED',
          },
        ],
      },
      {
        'student_id': 3,
        'student_name': 'Irdias Ferdina',
        'nis' : '0003',
        'late' : false,
        'note' : '',
        'index': 3,
        'master_attendance' : [
          {
            'attendance_id' : 1,
            'name' : 'PRESENT',
          },
          {
            'attendance_id' : 2,
            'name' : 'ABSENT',
          },
          {
            'attendance_id' : 3,
            'name' : 'SICK',
          },
          {
            'attendance_id' : 4,
            'name' : 'UNEXPLAINED',
          },
        ],
      },
    ],
  };

  rows: any = {};

  late = {};
  dataFromUrl = {
    classId: null,
    date: null,
  };
  isNew = false;
  date = null;

  subscription = {
    data: null,
    url: null,
    save: null,
  };

  loading = {
    getData: false,
    getTodayInfo: false,
    save: false,
  };

  constructor(
    private attendanceService: AttendanceService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private activatedRoute: ActivatedRoute,
    private datePipe: DatePipe,
    private router: Router,
    private route: ActivatedRoute,
  ) { }

  ngOnInit(): void {
    if (this.subscription.url) {
      this.subscription.url.unsubscribe();
    }
    this.subscription.url = this.activatedRoute.params.subscribe(params => {
      if (typeof params['select-class'] !== 'undefined') {
        this.dataFromUrl.classId = +params['select-class'];
      } else {
        this.dataFromUrl.classId = null;
      }
      if (typeof params['date'] !== 'undefined') {
        this.dataFromUrl.date = params['date'];
        // this.date = this.datePipe.transform(this.dataFromUrl.date, 'EEEE, MMMM d, y');
        this.date = this.dataFromUrl.date;
      } else {
        this.dataFromUrl.date = '';
      }
    });
    this.getData(this.dataFromUrl.classId, this.dataFromUrl.date);
  }

  getData(classId: number, date: string) {
    this.loading.getData = true;

    if (this.subscription.data) {
      this.subscription.data.unsubscribe();
    }

    this.subscription.data = this.attendanceService.getStudentListDailyAttendance(
      {
        class_id: classId,
        date: date,
      },
    ).subscribe(res => {
      if (res.status) {
        this.rows = res.data;

        for (const i of this.rows.class_members)this.late[i.idx] = i.late;

        if (this.rows.is_new) this.isNew = true;
      } else {
        this.toastr.danger(res.message, code.error.error);
      }
      this.loading.getData = false;
      this.ref.detectChanges();
    }, err => {
      this.toastr.danger(code.error.internal_server_error);
      this.loading.getData = false;
      this.ref.detectChanges();
    });
  }

  toggle($event, index: number) {
    if ($event) {
      if ($event.target.checked) {
        this.late[index] = true;
        this.rows.class_members[index].late = true;
        // this.rows.class_members[index].attendance_reason = null;
      } else {
        this.late[index] = false;
        this.rows.class_members[index].late = false;
        // this.rows.class_members[index].late_reason = null;
      }
    }
  }

  changeStatus(attendanceId, index: number) {
    this.rows.class_members[index].attendance_id = attendanceId;
  }

  onInput($event, index: number, type: string) {
    if ($event) {
      if (type === 'late') {
        this.rows.class_members[index].late_reason = ($event.target as HTMLInputElement).value;
        // console.log(this.rows.class_members[index].late_reason);
      } else {
        this.rows.class_members[index].attendance_reason = ($event.target as HTMLInputElement).value;
        // console.log(this.rows.class_members[index].attendance_reason);
      }
      this.ref.detectChanges();
    }
  }

  // temp($event, index) {
  //   console.log(($event.target as HTMLInputElement).value);
  //   this.rows.class_members[index].attendance_reason = ($event.target as HTMLInputElement).value;
  // }

  onClickSubmit() {
    const data: any = {};
    // data.date = this.dataFromUrl.date;
    data.date = this.dataFromUrl.date;
    data.class_members = this.rows.class_members;

    if (this.subscription.save) {
      this.subscription.save.unsubscribe();
    }
    // console.log(data);
    this.loading.save = true;
    this.subscription.save = this.attendanceService.saveAttendanceDailyAttendance(data).
    subscribe(res => {
      if (res.status) {
        this.toastr.success(res.message, 'Success');
        this.router.navigate(['../../../'], {relativeTo: this.route});
      } else {
        this.toastr.danger(res.message, code.error.error);
      }
      this.loading.save = false;
      this.ref.detectChanges();
    }, err => {
      this.toastr.danger(code.error.internal_server_error);
      this.loading.save = false;
      this.ref.detectChanges();
    });
  }
}
