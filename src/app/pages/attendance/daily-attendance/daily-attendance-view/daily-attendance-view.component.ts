import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
import * as moment from 'moment';
import {
  ApexAxisChartSeries,
  ApexChart,
  ApexDataLabels,
  ApexFill,
  ApexLegend,
  ApexPlotOptions,
  ApexStroke,
  ApexTooltip,
  ApexXAxis,
  ApexYAxis,
  ChartComponent,
} from 'ng-apexcharts';
import { ActivatedRoute, Router } from '@angular/router';
import { FormControl, FormGroup } from '@angular/forms';
import { code } from '../../../../@core/data/code';
import { NbToastrService } from '@nebular/theme';
import { AttendanceService } from '../../../../@core/api/attendance.service';
import { AcademicService } from '../../../../@core/api/academic.service';
import { AuthService } from '../../../../@core/api/auth.service';
import {
  PERMISSION_ATTENDANCE_DAILY_INPUT, PERMISSION_ATTENDANCE_DAILY_VIEW,
  PERMISSION_ATTENDANCE_TEACHER_HOME_LEARNING,
} from '../../../../@core/data/permissions';

@Component({
  selector: 'skr-daily-attendance-view',
  templateUrl: './daily-attendance-view.component.html',
  styleUrls: ['./daily-attendance-view.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DailyAttendanceViewComponent implements OnInit {
  @ViewChild('date-chart') dateChart: ChartComponent;
  @ViewChild('month-chart') monthChart: ChartComponent;
  public dateChartOptions: Partial<{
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
  public monthChartOptions: Partial<{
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

  today = moment(new Date()).format('dddd, MMMM Do YYYY');
  time = new Date().toUTCString();
  academicYear: string;
  periodName: string;
  periodId: null;
  todayInfo = {
    is_school_day: null,
    isSubmitted: null,
    date: null,
    class_members: null,
    academicYear: null,
    periodName: null,
    periodId: null,
    schoolLevelId: null,
    schoolLocationId: null,
    yearLevelId: null,
    chartData: null,
    pjj: null,
  };
  permission = {
    home_learning: PERMISSION_ATTENDANCE_TEACHER_HOME_LEARNING,
    daily_input: PERMISSION_ATTENDANCE_DAILY_INPUT,
    view: PERMISSION_ATTENDANCE_DAILY_VIEW,
  };
  roles;
  loading = {
    class: false,
    getDateList: false,
    getTodayInfo: false,
    getClassList: false,
    setHomeLearning: false,
  };
  disableSelectMonth = true;
  selectedClassId: number = null;
  todayClassId = null;
  selectedMonth = null;
  todayMonth = null;
  paramForm: FormGroup;
  subscription = {
    calendar: null,
    todayInfo: null,
    classList: null,
    setHomeLearning: null,
    user: null,
  };
  totalStudent = 0;
  totalStudentNDay = 0;
  listdata: {
    student_attendance_uuid: string,
    student_attendance_id: number,
    attendance_id: number,
    student_id: number,
    taptime: string,
    clock_in_out: string,
    late: boolean,
    late_reason: string,
    date: string,
    draft: boolean,
    pjj: boolean,
    attendance_reason: string,
  }[] = [];
  startDate: string;
  endDate: string;
  present = 0;
  sick = 0;
  leave = 0;
  absent = 0;
  punctuality = 0;
  late = 0;
  classList = [];
  schoolDates = [];
  chartData = null;
  percentageData: {
    present: number,
    sick: number,
    leave: number,
    absent: number,
    on_time: number,
    late: number,
    unsubmitted: number,
    total_data: number,
  };
  monthList = [
    {
      id: '01',
      name: 'January',
    },
    {
      id: '02',
      name: 'February',
    },
    {
      id: '03',
      name: 'March',
    },
    {
      id: '04',
      name: 'April',
    },
    {
      id: '05',
      name: 'May',
    },
    {
      id: '06',
      name: 'June',
    },
    {
      id: '07',
      name: 'July',
    },
    {
      id: '08',
      name: 'August',
    },
    {
      id: '09',
      name: 'September',
    },
    {
      id: '10',
      name: 'October',
    },
    {
      id: '11',
      name: 'November',
    },
    {
      id: '12',
      name: 'December',
    },
  ];
  tab = 1;
  chartMonth = null;
  date: any;
  id = null;
  hours: any;
  minutes: any;
  seconds: any;
  currentLocale: any;

  constructor(
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private router: Router,
    private route: ActivatedRoute,
    private academicService: AcademicService,
    private attendanceService: AttendanceService,
    public authService: AuthService,
    private cd: ChangeDetectorRef,
  ) {
    setInterval(() => {
      const currentDate = new Date();
      this.date = currentDate.toLocaleTimeString();
    }, 1000);
  }

  startTime() {
    const today = new Date();
    const h = today.getHours();
    let m = today.getMinutes();
    let s = today.getSeconds();
    m = this.checkTime(m);
    s = this.checkTime(s);
    document.getElementById('asu').innerHTML =  h + ':' + m + ':' + s;
    setTimeout(this.startTime, 1000);
  }

  checkTime(i) {
    if (i < 10) {i = '0' + i; } // add zero in front of numbers < 10
    return i;
  }

  ngOnInit(): void {
    // if (this.subscription.user) {
    //   this.subscription.user.unsubscribe();
    // }
    // this.subscription.user = this.authService.getUser().subscribe((response: any) => {
    //   this.id = response;
    // });
    // console.log(this.id);
    this.todayMonth = ('0' + (new Date().getMonth() + 1)).slice(-2);
    this.chartMonth = this.monthList.find((i) => i.id === this.todayMonth).name;
    this.dateChartOptions = {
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
          name: 'Absent',
          data: [0],
        },
        {
          name: 'On Time',
          data: [0],
        },
        {
          name: 'Late',
          data: [0],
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
        categories: [this.today],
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
    this.monthChartOptions = {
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
          name: 'Absent',
          data: [0],
        },
        {
          name: 'On Time',
          data: [0],
        },
        {
          name: 'Late',
          data: [0],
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
    this.initParamForm();
    this.getUsers();
    // this.getClassList();
    // this.getTodayInfo(this.todayClassId);
  }


  getUsers(): void {
    this.authService.check().subscribe((response) => {
      if (response.status) {
        this.roles = response.data.roles;
        this.cd.detectChanges();
      } else {
        this.toastr.warning('Data not found', 'Error');
      }
    });
  }

  getHeaders(): void {
    this.academicService.getCurrentDayAcademicYear().subscribe((response) => {
      if (response.status) {
        this.academicYear = response.data.academic_year;
        this.periodId = response.data.period_id;
        this.periodName = response.data.period_name;
        this.cd.detectChanges();
      } else {
        this.toastr.warning('Data not found', 'Error');
      }
    });
  }

  // DAILY ATTENDANCE
  onChangeClassInDate(event) {
    if (!event) {
      this.todayClassId = null;
    }
    this.todayClassId = event.class_id;
    // console.log(this.todayClassId)
    this.getTodayInfo(this.todayClassId);
  }

  getDailyAttendanceData(): void {
    const filterObject = {
      class_id: this.todayClassId,
      academic_year: this.todayInfo.academicYear,
      period_id: this.todayInfo.periodId,
      school_location_id: this.todayInfo.schoolLocationId,
      school_level_id: this.todayInfo.schoolLevelId,
      year_level_id: this.todayInfo.yearLevelId,
    };
    // console.log(filterObject)
    this.attendanceService.listDailyAttendance(filterObject).subscribe((response) => {
      if (response.status) {
        this.listdata = response.data[1];
        this.totalStudent = response.data[0];
        this.count();
        this.cd.detectChanges();
      }
    });
  }

  count(): void {
    this.present = 0;
    this.sick = 0;
    this.leave = 0;
    this.absent = 0;
    this.punctuality = 0;
    this.late = 0;
    for (const data of this.listdata) {
      // console.log(data)
      // console.log(data.attendance_id)
      if (+data.attendance_id === 1) this.present++;
      if (+data.attendance_id === 2) this.sick++;
      if (+data.attendance_id === 3) this.leave++;
      if (+data.attendance_id === 4) this.absent++;
      if (data.late === false) this.punctuality++;
      if (data.late === true) this.late++;
    }
    // console.log(this.absent)
  }


  onChangeClassInMonth(event) {
    this.paramForm.controls['class_id'].markAsTouched();
    this.paramForm.controls['class_id'].setValue(event.class_id ? event.class_id : null);

    if (!this.paramForm.get('class_id').value) {
      this.selectedClassId = null;
      return;
    }

    this.selectedClassId = this.paramForm.get('class_id').value;
    this.getTodayInfo(this.selectedClassId);
    // console.log(this.selectedClassId)
    // if (this.selectedClassId && this.selectedMonth) {
    //   this.getDateList(this.selectedClassId, this.selectedMonth);
    // }
  }

  onChangeMonth(event) {
    this.paramForm.controls['month'].markAsTouched();
    this.paramForm.controls['month'].setValue(event ? event : null);
    this.selectedMonth = this.paramForm.get('month').value;
    // if (this.selectedClassId && this.selectedMonth) {
    //   this.getDateList(this.selectedClassId, this.selectedMonth);
    // }
    const date = new Date();
    const year = date.getFullYear();
    const lastDayOfMonth = new Date(year, this.selectedMonth, 0);
    const lastDay = lastDayOfMonth.getDate();

    this.startDate = `${year}-${this.selectedMonth}-${1}`;
    this.endDate = `${year}-${this.selectedMonth}-${lastDay}`;
    this.getDateList(this.selectedClassId, this.selectedMonth);
    // console.log(this.selectedMonth)
    // console.log(startDate, endDate);
    // console.log(this.selectedMonth, this.selectedClassId)
    // this.days(this.selectedMonth);
  }





  moreDetails(data?) {
    if (!this.selectedClassId && !this.todayClassId) {
      this.toastr.danger('Select class first');
      return;
    }

    if (data) {
      this.router.navigate(['../', this.selectedClassId, data.date, 'add'], { relativeTo: this.route });
    } else {
      this.router.navigate(['../', this.todayClassId, this.today, 'add'], { relativeTo: this.route });
    }
  }

  initParamForm() {
    this.paramForm = new FormGroup({
      class_id: new FormControl(null),
      month: new FormControl(null),
    });
    this.getHeaders();
  }

  getTodayInfo(classId: number) {
    if (this.subscription.todayInfo) {
      this.subscription.todayInfo.unsubscribe();
    }

    this.loading.getTodayInfo = true;
    this.subscription.todayInfo = this.attendanceService.getTodayInfoDailyAttendance(classId).subscribe(
      (res) => {
        if (res.status) {
          // console.log(res.data);
          this.todayInfo.isSubmitted = res.data.is_submitted;
          this.todayInfo.academicYear = res.data.academic_year;
          this.todayInfo.periodName = res.data.period_name;
          this.todayInfo.periodId = res.data.class_members[0].period_id;
          this.todayInfo.schoolLocationId = res.data.class_members[0].school_location_id;
          this.todayInfo.schoolLevelId = res.data.class_members[0].school_level_id;
          this.todayInfo.yearLevelId = res.data.class_members[0].year_level_id;
          this.todayInfo.chartData = res.data.chart_data;
          this.todayInfo.pjj = res.data.pjj;
          this.todayInfo.date = res.data.date;
          this.todayInfo.class_members = res.data.class_members;
          this.todayInfo.is_school_day = res.data.is_school_day;
          if (this.todayInfo.chartData) {
            // console.log(this.todayInfo.chartData);
            this.updateChartValue(this.todayInfo.chartData);
          }
        } else {
          this.toastr.danger('data not found', code.error.error);
        }
        this.loading.getTodayInfo = false;
        this.getDailyAttendanceData();
        this.ref.detectChanges();
      },
      (err) => {
        this.toastr.danger(code.error.internal_server_error);
        this.loading.getTodayInfo = false;
        this.ref.detectChanges();
      },
    );
  }

  setHomeLearning(mode: string) {
    if (this.subscription.setHomeLearning) {
      this.subscription.setHomeLearning.unsubscribe();
    }

    const params = {
      date: this.todayInfo.date,
      class_members: this.todayInfo.class_members,
      mode,
    };

    this.loading.setHomeLearning = true;
    this.subscription.setHomeLearning = this.attendanceService.setHomeLearningDailyAttendance(params).subscribe(
      (res) => {
        if (res.status) {
          this.toastr.success(res.message, 'Success');
          this.getTodayInfo(this.todayClassId);
        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading.setHomeLearning = false;
        this.ref.detectChanges();
      },
      (err) => {
        this.toastr.danger(code.error.internal_server_error);
        this.loading.setHomeLearning = false;
        this.ref.detectChanges();
      },
    );
  }

  getDateList(classId, month) {
    if (!this.paramForm.get('month').value || !this.paramForm.get('class_id').value) {
      return;
    }

    this.loading.getDateList = true;
    this.schoolDates = [];
    if (this.subscription.calendar) {
      this.subscription.calendar.unsubscribe();
    }

    this.subscription.calendar = this.attendanceService
      .getDateListDailyAttendance({
        class_id: classId,
        month: month,
      })
      .subscribe(
        (res) => {
          if (res.status) {
            this.schoolDates = res.data.academic_calendar_list;
            this.percentageData = res.data.chart;
            this.chartData = res.data.chart;
            this.chartMonth = this.monthList.find((i) => i.id === month).name;
            this.updateChartValue(this.chartData);
          } else {
            this.toastr.danger('data not found', code.error.error);
          }
          this.loading.getDateList = false;
          this.ref.detectChanges();
        },
        (err) => {
          this.toastr.danger(code.error.internal_server_error);
          this.loading.getDateList = false;
          this.ref.detectChanges();
        },
      );
  }

  updateChartValue(chartData) {
    if (this.tab === 1) {
      this.chartMonth = this.monthList.find((i) => i.id === this.todayMonth).name;
      this.dateChartOptions = {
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
          {
            name: 'On Time',
            data: [chartData.on_time],
          },
          {
            name: 'Late',
            data: [chartData.late],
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
          categories: [this.today],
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
    } else {
      if (this.selectedMonth) {
        this.chartMonth = this.monthList.find((i) => i.id === this.selectedMonth).name;
        this.monthChartOptions = {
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
            {
              name: 'On Time',
              data: [chartData.on_time],
            },
            {
              name: 'Late',
              data: [chartData.late],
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
            categories: [this.chartMonth],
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
      }
    }

    this.ref.detectChanges();
  }


  onChangeTab(event) {
    if (event.tabTitle === 'Date') {
      this.tab = 1;
    } else {
      this.tab = 2;
    }
  }
}
