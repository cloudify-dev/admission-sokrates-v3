import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { code } from '../../../../@core/data/code';
import { AttendanceService } from '../../../../@core/api/attendance.service';
import { NbToastrService } from '@nebular/theme';
import { ActivatedRoute, Router } from '@angular/router';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'skr-attendance-daily-by-admin-add',
  templateUrl: './daily-by-admin-add.component.html',
  styleUrls: ['./daily-by-admin-add.component.scss'],
})
export class AttendanceDailyByAdminAddComponent implements OnInit {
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
    save: false,
  };

  data = [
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
    {
      attendance_id: 4,
      attendance_name: 'ABSENT',
    },
  ];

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
      if (typeof params['select-class'] !== 'undefined') {
        this.dataFromUrl.classId = +params['select-class'];
      } else {
        this.dataFromUrl.classId = null;
      }
      if (typeof params['date'] !== 'undefined') {
        this.dataFromUrl.date = params['date'];
        this.date = this.datePipe.transform(this.dataFromUrl.date, 'EEEE, MMMM d, y');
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

    this.subscription.data = this.attendanceService.getMoreDetailsDailyByAdmin(classId, date).subscribe(
      (res) => {
        if (res.status) {
          this.rows = res.data;

          for (const i of this.rows.class_members) this.late[i.idx] = i.late;

          for (let i = 0; i < this.rows.class_members.length; i++) {
            if (!this.rows.class_members[i].attendance_id) {
              this.rows.class_members[i].attendance_id = 1;
            }
          }

          if (this.rows.is_new) this.isNew = true;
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
        this.rows.class_members[index].late = true;
        this.rows.class_members[index].attendance_reason = null;
      } else {
        this.late[index] = false;
        this.rows.class_members[index].late = false;
        this.rows.class_members[index].late_reason = null;
      }
    }
  }

  changeStatus(attendanceId, index: number) {
    this.rows.class_members[index].attendance_id = attendanceId;
  }

  changeReason($event, index: number, type: string) {
    if ($event) {
      if (type === 'attendance') {
        this.rows.class_members[index].attendance_reason = ($event.target as HTMLInputElement).value;
      } else {
        this.rows.class_members[index].late_reason = ($event.target as HTMLInputElement).value;
      }
    }
  }

  onClickSubmit() {
    const data: any = {};
    data.is_new = this.rows.is_new;
    data.date = this.dataFromUrl.date;
    data.class_members = this.rows.class_members;

    if (this.subscription.save) {
      this.subscription.save.unsubscribe();
    }

    this.loading.save = true;
    this.subscription.save = this.attendanceService.saveAttendanceDailyByAdmin(data).subscribe(
      (res) => {
        if (res.status) {
          this.toastr.success(res.message, 'Success');
          this.router.navigate(['../../../'], { relativeTo: this.route });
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

  onCancel() {
    this.router.navigate(['../../../'], { relativeTo: this.route });
  }
}
