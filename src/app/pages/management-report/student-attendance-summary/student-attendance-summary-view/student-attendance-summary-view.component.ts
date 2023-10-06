import {Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef} from '@angular/core';
import {AcademicService} from '../../../../@core/api/academic.service';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {code} from '../../../../@core/data/code';
import {FormControl, FormGroup} from '@angular/forms';
import {AttendanceService} from '../../../../@core/api/attendance.service';

@Component({
  selector: 'skr-student-attendance-summary-view',
  templateUrl: './student-attendance-summary-view.component.html',
  styleUrls: ['./student-attendance-summary-view.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StudentAttendanceSummaryViewComponent implements OnInit {

  form: FormGroup;
  monthNameList = [];
  list = [];

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private academicService: AcademicService,
    private attendanceService: AttendanceService,
  ) { }

  ngOnInit(): void {
    this.initForm();
  }

  initForm(): void {
    this.form = new FormGroup({
      academic_year: new FormControl(null),
      period_id: new FormControl(null),
      school_level_id: new FormControl(null),
      school_location_id: new FormControl(null),
      pathway: new FormControl(null),
      year_level_id: new FormControl(null),
      class_id: new FormControl(null),
      attendanceStartDate: new FormControl(null),
      attendanceEndDate: new FormControl(null),
    });
  }


  onChangeAcademicYear(item): void {
    this.form.controls['academic_year'].markAsTouched();
    this.form.controls['period_id'].markAsTouched();
    this.form.controls['academic_year'].setValue(item ? item.academic_year : null);
    this.form.controls['period_id'].setValue(item ? item.period_id : null);
  }
  onChangeSchoolLevel(item): void {
    this.form.controls['school_level_id'].markAsTouched();
    this.form.controls['school_location_id'].markAsTouched();
    this.form.controls['school_level_id'].setValue(item ? item.school_level_id : null);
    this.form.controls['school_location_id'].setValue(item ? item.school_location_id : null);
  }
  onChangeYearLevel(item): void {
    this.form.controls['year_level_id'].markAsTouched();
    this.form.controls['pathway'].markAsTouched();
    this.form.controls['year_level_id'].setValue(item ? item.year_level_id : null);
    this.form.controls['pathway'].setValue(item ? item.pathway_id : null);
  }
  onChangeClass(item): void {
    this.form.controls['class_id'].markAsTouched();
    this.form.controls['class_id'].setValue(item ? item.class_id : null);
    // console.log(this.form)
    this.getStartEndDate(this.form.get('class_id').value);
  }

  getStartEndDate(classId: number) {

    this.academicService.academicCalendarManagementReportAttendanceSummary(classId)
      .subscribe(res => {
        this.form.controls['attendanceStartDate'].setValue = res.data.attendance_start_date;
        this.form.controls['attendanceEndDate'].setValue = res.data.attendance_end_date;
        this.getDates(new Date(this.form.get('attendanceStartDate').value), new Date(this.form.get('attendanceEndDate').value));
        this.ref.detectChanges();
        // console.log(this.data)
      }, error => {
        this.toastr.danger(code.error.internal_server_error);
      });

  }


  getDates(startDate: Date, endDate: Date): any {
    const dateArray = [];
    while (startDate <= endDate) {
      dateArray.push(new Date(startDate));
      startDate.setDate(startDate.getDate() + 1);
    }

    const yearMonthList = dateArray.map((date) => {
      const year = date.getFullYear();
      const month = date.getMonth() + 1; // JavaScript months are 0-based, so we add 1 to get the correct month number
      return `${year}-${month.toString().padStart(2, '0')}`; // Pad the month number with a leading zero if it's a single digit
    });
    const uniqueSet = new Set(yearMonthList);
    const uniqueList = Array.from(uniqueSet);

    const monthName = [];
    for (const monthDate of uniqueList) {
      const temp = monthDate.substring(5, 7);
      const name = this.getMonthName(temp);
      monthName.push(name);
    }

    return monthName;
  }

  getMonthName(monthNumber) {
    const date = new Date();
    date.setMonth(monthNumber - 1);

    return date.toLocaleString([], { month: 'long' });
  }

  getListData() {
    this.attendanceService.studentAttendanceSummary(this.form.value)
      .subscribe(res => {
        this.list = res.data;
        this.ref.detectChanges();
      }, error => {
        this.toastr.danger(code.error.internal_server_error);
      });
  }

}
