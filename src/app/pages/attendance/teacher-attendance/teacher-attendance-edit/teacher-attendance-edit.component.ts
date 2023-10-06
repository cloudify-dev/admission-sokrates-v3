import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import * as moment from 'moment';
import { AttendanceService } from '../../../../@core/api/attendance.service';
import { FormBuilder, FormArray, FormControl, FormGroup } from '@angular/forms';
import { NbToastrService } from '@nebular/theme';
import { ActivatedRoute, Router, Params } from '@angular/router';

@Component({
  selector: 'skr-teacher-attendance-edit',
  templateUrl: './teacher-attendance-edit.component.html',
  styleUrls: ['./teacher-attendance-edit.component.scss'],
})
export class TeacherAttendanceEditComponent implements OnInit {
  teacherAttendanceForm: FormGroup;
  loading = {
    get_data: true,
    save_data: false,
  };
  error = null;
  data: any;
  items: any;
  parameter = {
    academic_year: null,
    period_id: null,
    school_location_id: null,
    school_level_id: null,
    date: null,
    mode: 'edit',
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
            if (this.data.attendances[i].attendance_id === 0) {
              this.data.attendances[i].attendance_id = null;
            }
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
      sk: item.sk,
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
      tap_in_first: item.tap_in_first ? item.tap_in_first : '00',
      tap_out_first: item.tap_out_first ? item.tap_out_first : '00',
      tap_in_second: item.tap_in_second ? item.tap_in_second : '00',
      tap_out_second: item.tap_out_second ? item.tap_out_second : '00',
      staff_attendance_id: item.staff_attendance_id,
    });
  }

  save() {
    this.error = null;
    this.loading.save_data = true;
    this.ref.detectChanges();
    // console.log(this.teacherAttendanceForm.get('items').value);
    this.attendanceService
      .updateTeacherAttendance({
        items: this.teacherAttendanceForm.get('items').value,
        date: this.parameter.date,
      })
      .subscribe(
        (res) => {
          if (res.status) {
            this.toastr.success('Data Updated', 'Attendance');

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

  onChangeAttendance(item, index) {
    this.items.at(index).patchValue({ attendance_id: item });
  }

  checked(item, index) {
    this.items.at(index).patchValue({ late: item });
  }
}
