import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import {
  ApexAxisChartSeries,
  ApexChart,
  ChartComponent,
  ApexDataLabels,
  ApexPlotOptions,
  ApexYAxis,
  ApexLegend,
  ApexStroke,
  ApexXAxis,
  ApexFill,
  ApexTooltip,
} from 'ng-apexcharts';
import { ActivatedRoute, Router } from '@angular/router';
import { FormControl, FormGroup } from '@angular/forms';
import { AttendanceService } from '../../../../@core/api/attendance.service';
import { code } from '../../../../@core/data/code';
import { NbToastrService } from '@nebular/theme';
import { debounceTime } from 'rxjs/operators';
import { AuthService } from '../../../../@core/api/auth.service';
import { PERMISSION_STUDENT_ATTENDANCE_SESSION_CLASS_OPTIONS } from '../../../../@core/data/permissions';
import { AcademicService } from '../../../../@core/api/academic.service';

@Component({
  selector: 'skr-attendance-student-session-view',
  templateUrl: './student-session-view.component.html',
  styleUrls: ['./student-session-view.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AttendanceStudentSessionViewComponent implements OnInit, OnDestroy {
  @ViewChild('chart') chart: ChartComponent;
  public chartOptions: Partial<{
    series: ApexAxisChartSeries;
    chart: ApexChart;
    dataLabels: ApexDataLabels;
    plotOptions: ApexPlotOptions;
    yaxis: ApexYAxis;
    xaxis: ApexXAxis;
    fill: ApexFill;
    tooltip: ApexTooltip;
    stroke: ApexStroke;
    legend: ApexLegend;
  }>;
  dataSet = [
    {
      index: 1,
      date: 'Wednesday, 02 June 2021',
      date_for_param: '2021-01-01',
      present: 1,
      sick: 0,
      leave: 0,
      absent: 0,
    },
  ];
  paramForm: FormGroup;
  loading = {
    getDates: false,
    getClasses: false,
    getSubjects: false,
  };
  schoolDates = null;
  search: FormControl = new FormControl({ value: null, disabled: true });
  subscription = {
    dates: null,
    searchDate: null,
    classList: null,
    subjectList: null,
  };
  chartData = null;
  // subjects = [
  //   {
  //     subject_id: 1,
  //     subject_name: 'Matematika',
  //   },
  //   {
  //     subject_id: 2,
  //     subject_name: 'B. Indo',
  //   },
  // ];
  subjects = [];
  // classes = [
  //   {
  //     class_id: 1,
  //     class_name: 'Kelas 1',
  //   },
  //   {
  //     class_id: 2,
  //     class_name: 'Kelas 2',
  //   },
  // ];
  classes = [];
  resetMonth = false;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private attendanceService: AttendanceService,
    private academicService: AcademicService,
    public authService: AuthService,
  ) {
    this.chartOptions = {
      series: [
        {
          name: 'Present',
          data: [0],
        },
        {
          name: 'Sick',
          data: [0],
        },
        {
          name: 'Leave',
          data: [0],
        },
        {
          name: 'Late',
          data: [0],
        },
      ],
      chart: {
        type: 'bar',
        height: 250,
        animations: {
          enabled: false,
        },
      },
      plotOptions: {
        bar: {
          horizontal: false,
          columnWidth: '30%',
        },
      },
      dataLabels: {
        enabled: true,
      },
      stroke: {
        show: true,
        width: 2,
        colors: ['transparent'],
      },
      xaxis: {
        categories: ['Unknown'],
      },
      yaxis: {
        title: {
          text: '% (Percent)',
        },
      },
      fill: {
        opacity: 1,
      },
      tooltip: {
        y: {
          formatter: function (val) {
            return '% ' + val + ' Percent';
          },
        },
      },
    };
  }

  ngOnInit(): void {
    this.initParamForm();
    this.subscription.searchDate = this.search.valueChanges.pipe(debounceTime(2000)).subscribe((res) => {
      if (this.search.value !== null) {
        this.getDates(this.search.value);
      }
    });
  }

  ngOnDestroy() {
    if (this.subscription.searchDate) {
      this.subscription.searchDate.unsubscribe();
    }
    if (this.subscription.classList) {
      this.subscription.classList.unsubscribe();
    }
    if (this.subscription.subjectList) {
      this.subscription.subjectList.unsubscribe();
    }
    if (this.subscription.dates) {
      this.subscription.dates.unsubscribe();
    }
  }

  initParamForm() {
    this.paramForm = new FormGroup({
      academic_year: new FormControl(null),
      period_id: new FormControl(null),
      key_id: new FormControl(null),
      staff_id: new FormControl(null),
      class_id: new FormControl({ value: null, disabled: true }),
      subject_id: new FormControl({ value: null, disabled: true }),
      month: new FormControl({ value: null, disabled: true }),
    });
  }

  open(data) {
    this.router.navigate(['../', data.schedule_id, 'add'], { relativeTo: this.route });
    // console.log(data);
  }

  onChangeAcademicYear(item) {
    if (!item) return;

    this.paramForm.controls['academic_year'].markAsTouched();
    this.paramForm.controls['academic_year'].setValue(item.academic_year);

    this.paramForm.controls['period_id'].markAsTouched();
    this.paramForm.controls['period_id'].setValue(item.period_id);

    this.getClassList(item.academic_year, item.period_id);

    this.paramForm.controls['class_id'].enable();
    this.paramForm.controls['class_id'].setValue(null);

    this.paramForm.controls['subject_id'].setValue(null);
    this.paramForm.controls['subject_id'].disable();

    this.paramForm.controls['month'].disable();
    this.resetMonth = true;

    this.search.setValue(null);
    this.search.disable();

    if (this.subscription.dates) {
      this.subscription.dates.unsubscribe();
      this.loading.getDates = false;
    }

    this.ref.detectChanges();
  }

  onChangeClass(item) {
    if (!item) return;

    this.paramForm.controls['key_id'].markAsTouched();
    this.paramForm.controls['key_id'].setValue(item.key_id);

    this.paramForm.controls['class_id'].markAsTouched();
    this.paramForm.controls['class_id'].setValue(item.class_id);

    // console.log('class_id', item.class_id);

    this.getSubjectList(
      this.paramForm.controls['academic_year'].value,
      this.paramForm.controls['period_id'].value,
      this.paramForm.controls['key_id'].value,
    );

    this.paramForm.controls['subject_id'].enable();
    this.paramForm.controls['subject_id'].setValue(null);

    this.paramForm.controls['month'].disable();
    this.resetMonth = true;

    this.search.setValue(null);
    this.search.disable();

    if (this.subscription.dates) {
      this.subscription.dates.unsubscribe();
      this.loading.getDates = false;
    }

    this.ref.detectChanges();
  }

  onChangeSubject(item) {
    if (!item) return;

    this.paramForm.controls['subject_id'].markAsTouched();
    this.paramForm.controls['subject_id'].setValue(item ? item.subject_id : null);
    // console.log('subject_id', item.subject_id);

    this.paramForm.controls['staff_id'].markAsTouched();
    this.paramForm.controls['staff_id'].setValue(item ? item.staff_id : null);

    this.paramForm.controls['month'].enable();
    this.paramForm.controls['month'].setValue(null);

    this.search.enable();
    this.search.setValue(null);

    if (this.subscription.dates) {
      this.subscription.dates.unsubscribe();
      this.loading.getDates = false;
    }
  }

  onChangeMonth(item) {
    if (!item) return;

    this.paramForm.controls['month'].markAsTouched();
    this.paramForm.controls['month'].setValue(item);

    this.search.setValue(null);

    this.getDates(null);
  }

  getDates(dateFilter) {
    if (
      (!this.paramForm.get('month').value && !this.paramForm.get('date_filter').value) ||
      !this.paramForm.get('key_id').value ||
      !this.paramForm.get('subject_id').value
    ) {
      return;
    }

    this.loading.getDates = true;
    this.schoolDates = [];
    if (this.subscription.dates) {
      this.subscription.dates.unsubscribe();
    }

    this.subscription.dates = this.attendanceService
      .getDateListAttendanceSession({
        key_id: this.paramForm.get('key_id').value,
        staff_id: this.paramForm.get('staff_id').value,
        month: this.paramForm.get('month').value,
        subject_id: this.paramForm.get('subject_id').value,
        academic_year: this.paramForm.get('academic_year').value,
        period_id: this.paramForm.get('period_id').value,
        date_filter: dateFilter,
      })
      .subscribe(
        (res) => {
          if (res.status) {
            this.schoolDates = res.data.academic_calendar_list;
            this.chartData = res.data.chart;
            this.updateChartValue(this.chartData);
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.getDates = false;
          this.ref.detectChanges();
        },
        (err) => {
          this.toastr.danger(code.error.internal_server_error);
          this.loading.getDates = false;
          this.ref.detectChanges();
        },
      );
  }

  updateChartValue(chartData) {
    this.chartOptions = {
      series: [
        {
          name: 'Present',
          data: [chartData.present],
        },
        {
          name: 'Sick',
          data: [chartData.sick],
        },
        {
          name: 'Leave',
          data: [chartData.leave],
        },
        {
          name: 'Absent',
          data: [chartData.absent],
        },
      ],
      chart: {
        type: 'bar',
        height: 300,
        animations: {
          enabled: false,
        },
      },
      plotOptions: {
        bar: {
          horizontal: false,
          columnWidth: '30%',
        },
      },
      dataLabels: {
        enabled: true,
      },
      stroke: {
        show: true,
        width: 2,
        colors: ['transparent'],
      },
      xaxis: {
        categories: [chartData.month_name],
      },
      yaxis: {
        title: {
          text: '% (Percent)',
        },
      },
      fill: {
        opacity: 1,
      },
      tooltip: {
        y: {
          formatter: function (val) {
            return '% ' + val.toFixed(2) + ' Percent';
          },
        },
      },
    };
    this.ref.detectChanges();
  }

  getClassList(academicYear, periodId) {
    if (!academicYear || !periodId) {
      return;
    }
    this.loading.getClasses = true;
    const selectClassParam = {
      academic_year: academicYear,
      period_id: periodId,
      filter_by_staff: true,
    };

    this.authService.checkUserHasPermissions([PERMISSION_STUDENT_ATTENDANCE_SESSION_CLASS_OPTIONS]).then((res) => {
      if (res) {
        selectClassParam.filter_by_staff = false;
      }
    });

    if (this.subscription.classList) {
      this.subscription.classList.unsubscribe();
    }
    this.classes = null;
    this.subscription.classList = this.academicService.classSelectAttendanceSession(selectClassParam).subscribe(
      (res) => {
        if (res.status) {
          this.classes = res.data;
        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading.getClasses = false;
        this.ref.detectChanges();
      },
      (err) => {
        this.toastr.danger(code.error.internal_server_error);
        this.loading.getClasses = false;
        this.ref.detectChanges();
      },
    );
  }

  getSubjectList(academicYear, periodId, keyId) {
    if (!academicYear || !periodId || !keyId) return;
    this.loading.getSubjects = true;

    const selectSubjectParam = {
      academic_year: academicYear,
      period_id: periodId,
      key_id: keyId,
      filter_by_staff: true,
    };

    this.authService.checkUserHasPermissions([PERMISSION_STUDENT_ATTENDANCE_SESSION_CLASS_OPTIONS]).then((res) => {
      if (res) {
        selectSubjectParam.filter_by_staff = false;
      }
    });

    if (this.subscription.subjectList) {
      this.subscription.subjectList.unsubscribe();
    }

    this.subscription.subjectList = this.academicService.subjectSelectAttendanceSession(selectSubjectParam).subscribe(
      (res) => {
        if (res.status) {
          this.subjects = res.data;
        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading.getSubjects = false;
        this.ref.detectChanges();
      },
      (err) => {
        this.toastr.danger(code.error.internal_server_error);
        this.loading.getSubjects = false;
        this.ref.detectChanges();
      },
    );
  }
}
