import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import * as moment from 'moment';
import { TeacherListAttendanceData } from '../../../../@core/data/teacher-list-attendance';
import { AttendanceService } from '../../../../@core/api/attendance.service';
import { FormBuilder, FormArray, FormControl, FormGroup } from '@angular/forms';
import { NbToastrService } from '@nebular/theme';
import { ActivatedRoute, Router, Params } from '@angular/router';

@Component({
  selector: 'skr-teacher-attendance-add',
  templateUrl: './teacher-attendance-add.component.html',
  styleUrls: ['./teacher-attendance-add.component.scss'],
})
export class TeacherAttendanceAddComponent implements OnInit {
  today = moment(new Date()).format('YYYY-MM-DD');
  data: any;
  items: any;
  teacherAttendanceForm: FormGroup;
  loading = {
    get_data: true,
    save_data: false,
  };
  error = null;
  parameter = {
    academic_year: null,
    period_id: null,
    school_location_id: null,
    school_level_id: null,
    date: null,
    mode: 'add',
  };

  constructor(
    private attendanceService: AttendanceService,
    private ref: ChangeDetectorRef,
    private formBuilder: FormBuilder,
    private toastr: NbToastrService,
    private router: Router,
    private route: ActivatedRoute,
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe((params: Params) => {
      this.parameter.academic_year = params['academic_year'];
      this.parameter.period_id = +params['period_id'];
      this.parameter.school_location_id = +params['school_location_id'];
      this.parameter.school_level_id = +params['school_level_id'];
      this.parameter.date = params['date'];
    });
    this.teacherAttendanceForm = this.formBuilder.group({
      items: this.formBuilder.array([]),
    });
    this.getTeacherList(this.parameter);
  }

  getTeacherList(params) {
    this.error = null;
    this.loading.get_data = true;
    this.ref.detectChanges();
    this.attendanceService.getTeacherAttendanceList(params).subscribe(
      (response) => {
        this.data = response.data;
        this.items = this.teacherAttendanceForm.get('items') as FormArray;
        if (this.data.attendances.length > 0) {
          for (let i = this.data.attendances.length - 1; i >= 0; i--) {
            this.items.push(this.createItem(this.data.attendances[i]));
          }
        }
        this.loading.get_data = false;
        this.ref.detectChanges();
      },
      (error) => {
        this.loading.get_data = false;
        this.ref.detectChanges();
      },
    );
  }

  createItem(item): FormGroup {
    return this.formBuilder.group({
      pk: item.pk,
      sk: item.pk,
      academic_year: item.academic_year,
      period_id: item.period_id,
      school_location_id: item.school_location_id,
      school_level_id: item.school_level_id,
      personnel_id: item.personnel_id,
      personnel_name: item.personnel_name,
      attendance_id: item.attendance_id,
      late: item.late,
      tap_in: item.tap_in,
      tap_out: item.tap_out,
      staff_id: item.staff_id,
      attendance_reason: item.attendance_reason,
      late_reason: item.late_reason,
      tap_in_first: '00',
      tap_out_first: '00',
      tap_in_second: '00',
      tap_out_second: '00',
    });
  }

  checked(item, index) {
    this.items.at(index).patchValue({ late: item });
  }

  onChangeAttendance(item, index) {
    this.items.at(index).patchValue({ attendance_id: item, is_upload: false });
  }

  save() {
    this.error = null;
    this.loading.save_data = true;
    this.ref.detectChanges();
    // console.log(this.teacherAttendanceForm.get('items').value);
    this.attendanceService
      .createTeacherAttendance({
        items: this.teacherAttendanceForm.get('items').value,
        date: this.parameter.date,
        filter: this.parameter,
        is_upload: false,
      })
      .subscribe(
        (res) => {
          if (res.status) {
            this.toastr.success('Data Saved', 'Attendance');

            this.loading.save_data = false;
            this.ref.detectChanges();

            this.router.navigate(['.'], { relativeTo: this.route.parent });
          } else {
            this.error = res.message;
            this.toastr.danger(this.error, 'Attendance');
            this.loading.save_data = false;
            this.ref.detectChanges();
          }
        },
        (err) => {
          this.toastr.danger(err, 'Attendance');
          this.loading.save_data = false;
          this.ref.detectChanges();
        },
      );
    // this.loading.save_data = false;
  }
}
