import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NbToastrService } from '@nebular/theme';
import { DatePipe } from '@angular/common';
import { AttendanceService } from '../../../../@core/api/attendance.service';
import { code } from '../../../../@core/data/code';

@Component({
  selector: 'skr-attendance-student-session-add',
  templateUrl: './student-session-add.component.html',
  styleUrls: ['./student-session-add.component.scss'],
})
export class AttendanceStudentSessionAddComponent implements OnInit {
  checked = false;
  dataSet = {
    data: [
      {
        student_id: 1,
        student_name: 'Azka Saputra',
        nis: '0001',
        late: false,
        note: '',
        index: 1,
        class: '1B',
        master_attendance: [
          {
            attendance_id: 1,
            name: 'PRESENT',
          },
          {
            attendance_id: 2,
            name: 'ABSENT',
          },
          {
            attendance_id: 3,
            name: 'SICK',
          },
          {
            attendance_id: 4,
            name: 'UNEXPLAINED',
          },
        ],
      },
      {
        student_id: 2,
        student_name: 'Ryan Bari',
        nis: '0002',
        late: false,
        note: '',
        index: 2,
        class: '1B',
        master_attendance: [
          {
            attendance_id: 1,
            name: 'PRESENT',
          },
          {
            attendance_id: 2,
            name: 'ABSENT',
          },
          {
            attendance_id: 3,
            name: 'SICK',
          },
          {
            attendance_id: 4,
            name: 'UNEXPLAINED',
          },
        ],
      },
      {
        student_id: 3,
        student_name: 'Irdias Ferdina',
        nis: '0003',
        late: false,
        note: '',
        index: 3,
        class: '1B',
        master_attendance: [
          {
            attendance_id: 1,
            name: 'PRESENT',
          },
          {
            attendance_id: 2,
            name: 'ABSENT',
          },
          {
            attendance_id: 3,
            name: 'SICK',
          },
          {
            attendance_id: 4,
            name: 'UNEXPLAINED',
          },
        ],
      },
    ],
  };
  today = new Date();
  subscription = {
    data: null,
    url: null,
    save: null,
  };
  loading = {
    getData: false,
    save: false,
  };
  dataFromUrl = {
    classId: null,
    subjectId: null,
    scheduleUuid: null,
  };
  dateForView = null;
  rows: any = {};
  late = {};

  constructor(
    private attendanceService: AttendanceService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private activatedRoute: ActivatedRoute,
    private datePipe: DatePipe,
    private router: Router,
    private route: ActivatedRoute,
  ) {}

  ngOnInit(): void {
    if (this.subscription.url) {
      this.subscription.url.unsubscribe();
    }
    this.subscription.url = this.activatedRoute.params.subscribe((params) => {
      if (typeof params['schedule_uuid'] !== 'undefined') {
        this.dataFromUrl.scheduleUuid = params['schedule_uuid'];
      } else {
        this.dataFromUrl.scheduleUuid = null;
      }
    });
    // console.log(this.dataFromUrl);
    this.getData(this.dataFromUrl.scheduleUuid);
  }

  getData(scheduleUuid: number) {
    this.loading.getData = true;

    if (this.subscription.data) {
      this.subscription.data.unsubscribe();
    }

    this.subscription.data = this.attendanceService.getStudentListAttendanceSession(scheduleUuid).subscribe(
      (res) => {
        if (res.status) {
          this.rows = res.data;
          // console.log(this.rows);
          for (const i of this.rows.attendance_data) this.late[i.idx] = i.late_status;

          // if (this.rows.is_new) this.isNew = true;
        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading.getData = false;
        this.ref.detectChanges();
      },
      (err) => {
        this.toastr.danger(code.error.internal_server_error);
        this.loading.getData = false;
        this.ref.detectChanges();
      },
    );
  }

  toggle($event, index: number) {
    if ($event) {
      if ($event.target.checked) {
        this.late[index] = true;
        this.rows.attendance_data[index].late_status = true;
        // this.rows.attendance_data[index].attendance_reason = null;
      } else {
        this.late[index] = false;
        this.rows.attendance_data[index].late_status = false;
        // this.rows.attendance_data[index].late_reason = null;
      }
    }
  }

  changeStatus(attendanceId, index: number) {
    this.rows.attendance_data[index].attendance_id = attendanceId;
  }

  onInput($event, index: number, type: string) {
    if ($event) {
      this.rows.attendance_data[index].attendance_reason = ($event.target as HTMLInputElement).value;
      // if (type === 'late') {
      //   this.rows.attendance_data[index].late_reason = ($event.target as HTMLInputElement).value;
      //   console.log(this.rows.attendance_data[index].late_reason);
      // } else {
      //   this.rows.attendance_data[index].attendance_reason = ($event.target as HTMLInputElement).value;
      //   console.log(this.rows.attendance_data[index].attendance_reason);
      // }
      this.ref.detectChanges();
    }
  }

  onClickSubmit() {
    const data: any = {};
    data.date = this.rows.date;
    data.schedule_uuid = this.dataFromUrl.scheduleUuid;
    data.class_members = this.rows.attendance_data;

    if (this.subscription.save) {
      this.subscription.save.unsubscribe();
    }
    // console.log(data);
    this.loading.save = true;
    this.subscription.save = this.attendanceService.saveAttendanceSession(data).subscribe(
      (res) => {
        if (res.status) {
          this.toastr.success(res.message, code.success.data_saved);
          this.router.navigate(['../../../../'], { relativeTo: this.route });
        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading.save = false;
        this.ref.detectChanges();
      },
      (err) => {
        this.toastr.danger(code.error.internal_server_error);
        this.loading.save = false;
        this.ref.detectChanges();
      },
    );
  }
}
