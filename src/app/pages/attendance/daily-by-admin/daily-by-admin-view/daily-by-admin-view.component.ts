import { ChangeDetectorRef, Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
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
import { FormControl, FormGroup } from '@angular/forms';
import { code } from '../../../../@core/data/code';
import { AcademicService } from '../../../../@core/api/academic.service';
import { NbToastrService } from '@nebular/theme';
import { AttendanceService } from '../../../../@core/api/attendance.service';
import {AuthService} from '../../../../@core/api/auth.service';
// import {ConfigService} from "../../../../@core/utils/config.service";
// import {NgbModal} from '@ng-bootstrap/ng-bootstrap';

import {
  PERMISSION_ATTENDANCE_DAILY_BY_ADMIN_VIEW,
} from '../../../../@core/data/permissions';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'skr-attendance-daily-by-admin-view',
  templateUrl: './daily-by-admin-view.component.html',
  styleUrls: ['./daily-by-admin-view.component.scss'],
})
export class AttendanceDailyByAdminViewComponent implements OnInit {

  permission = {
    view: PERMISSION_ATTENDANCE_DAILY_BY_ADMIN_VIEW,
  };

  @ViewChild('chart') chart: ChartComponent;
  @ViewChild('uploadAttendanceModal') private uploadModal;
  @ViewChild('modalLoading') modalLoading: any;

  @Output() close = new EventEmitter();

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

  totalStudentNDay = 0;
  totalDays = 0;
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
  selectedMonth = null;
  showContainer = false;
  modalRef;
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

  loading = {
    class: false,
    getAcademicCalendar: false,
    save: false,
    uploadButton: false,
    getData: false,
  };

  disableSelectMonth = true;
  classId: number = 0;
  paramForm: FormGroup;
  subscription = {
    class: null,
    calendar: null,
    saveAttendanceList: null,
    studentList: null,
    data: null,
    url: null,
    save: null,
  };
  allRowsSelected = false;
  classes = [];
  schoolDates = [];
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
  rows: any = {};
  date: string = '';
  isNew = false;
  dataFromUrl = {
    classId: null,
    date: null,
  };
  late = {};
  listSelected = {};
  studentList = [];
  studentIds = [];

  isEnableDate = false;
  isDisableDate = false;
  isHomeLearning = false;
  isResetHomeLearning = false;
  isResetAllPresent = false;

  monthNames = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ];
  noneChecked = true;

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
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private academicService: AcademicService,
    public authService: AuthService,
    private attendanceService: AttendanceService,
    private modal: NgbModal,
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
        categories: ['-'],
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
    this.getAcademicCalendarList();
  }

  // Eko 13 Jun 23, untuk modal loading ketika lihat detail attendance
  initModal(): void {
    this.modalRef = this.modal.open(this.modalLoading, {
      size: 'small',
      centered: true,
      backdrop: 'static',
      keyboard: false,
    });
  }

  closeModal(): void {
    this.modal.dismissAll();
    this.close.emit(true);
  }

  private scrollToBottom(): void {
    // Eko 13 Juni 2023, ketika halaman attendance loaded, fokus ke attendanceContainer
    const element = document.getElementById('attendanceContainer');
    setTimeout(function () {
      element.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
      });
    }, 100);
  }

  updateChart(data, month = '01') {
    const d = new Date();
    d.setMonth(+month);

    const dataChart = {
      present: 0,
      sick: 0,
      leave: 0,
      absent: 0,
      onTime: 0,
      late: 0,
    };

    if (data) {
      dataChart.present = data.present;
      dataChart.sick = data.sick;
      dataChart.leave = data.leave;
      dataChart.absent = data.absent;
      dataChart.onTime = data.onTime;
      dataChart.late = data.late;
    }

    this.chartOptions = {
      series: [
        {
          name: 'Present',
          data: [dataChart.present ? dataChart.present : 0],
        },
        {
          name: 'Sick',
          data: [dataChart.sick ? dataChart.sick : 0],
        },
        {
          name: 'Leave',
          data: [dataChart.leave ? dataChart.leave : 0],
        },
        {
          name: 'Absent',
          data: [dataChart.absent ? dataChart.absent : 0],
        },
        {
          name: 'On Time',
          data: [dataChart.onTime ? dataChart.onTime : 0],
        },
        {
          name: 'Late',
          data: [dataChart.late ? dataChart.late : 0],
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
        categories: [this.monthNames[d.getMonth() - 1]],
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
    this.ref.detectChanges();
  }

  moreDetails(data) {
    // this.router.navigate(['../', this.classId, data.date, 'add'], { relativeTo: this.route });
    this.showContainer = false;
    this.getDataAttendance(this.classId, data.date);
  }

  initParamForm() {
    this.paramForm = new FormGroup({
      academic_year: new FormControl(null),
      period_id: new FormControl(null),
      angkatan: new FormControl(null),
      school_location_id: new FormControl(null),
      school_level_id: new FormControl(null),
      year_level_id: new FormControl(null),
      pathway_id: new FormControl(null),
      class_id: new FormControl({ value: null, disabled: true }),
      month: new FormControl(null),
    });
  }

  onChangeAcademicYear(item) {
    this.paramForm.controls['academic_year'].markAsTouched();
    this.paramForm.controls['academic_year'].setValue(item ? item.academic_year : null);

    this.paramForm.controls['period_id'].markAsTouched();
    this.paramForm.controls['period_id'].setValue(item ? item.period_id : null);

    this.paramForm.controls['angkatan'].markAsTouched();
    this.paramForm.controls['angkatan'].setValue(item ? item.angkatan : null);

    this.paramForm.controls['school_location_id'].setValue(null);
    this.paramForm.controls['school_level_id'].setValue(null);
    this.paramForm.controls['pathway_id'].setValue(null);
    this.paramForm.controls['year_level_id'].setValue(null);
    this.paramForm.controls['month'].setValue(null);
    this.paramForm.controls['class_id'].setValue(null);
    this.paramForm.get('class_id').disable();
    // this.setPage(null, true);
  }

  onChangeSchoolLevelAndLocation(item) {
    this.paramForm.controls['school_location_id'].markAsTouched();
    this.paramForm.controls['school_location_id'].setValue(item ? item.school_location_id : null);

    this.paramForm.controls['school_level_id'].markAsTouched();
    this.paramForm.controls['school_level_id'].setValue(item ? item.school_level_id : null);

    this.paramForm.controls['pathway_id'].setValue(null);
    this.paramForm.controls['year_level_id'].setValue(null);
    this.paramForm.controls['month'].setValue(null);
    this.paramForm.controls['class_id'].setValue(null);
    this.paramForm.get('class_id').disable();
    // this.setPage(null, true);
  }

  onChangeYearLevel(item) {
    this.paramForm.controls['year_level_id'].markAsTouched();
    this.paramForm.controls['year_level_id'].setValue(item ? item.year_level_id : null);

    this.paramForm.controls['pathway_id'].markAsTouched();
    this.paramForm.controls['pathway_id'].setValue(item ? item.pathway_id : null);

    if (!this.paramForm.get('year_level_id').value || !this.paramForm.get('pathway_id').value) {
      this.paramForm.controls['class_id'].setValue(null);
      this.paramForm.get('class_id').disable();
      return;
    }

    this.paramForm.controls['month'].setValue(null);
    this.paramForm.controls['class_id'].setValue(null);
    this.paramForm.get('class_id').enable();
    this.getClasses();
  }

  onChangeClass(item) {
    this.paramForm.controls['class_id'].markAsTouched();
    this.paramForm.controls['class_id'].setValue(item ? item.class_id : null);

    if (!this.paramForm.get('class_id').value) {
      this.paramForm.controls['month'].setValue(null);
      this.paramForm.get('month').disable();
      this.classId = null;
      return;
    }
    this.classId = this.paramForm.get('class_id').value;
    this.getStudentList();
    if (this.paramForm.get('month').value !== null) {
      this.getAcademicCalendarList();
    }
    // this.onChangeMonth('01');
    // this.paramForm.get('month').enable();
  }

  // onChangeMonth(item) {
  //   this.paramForm.controls['month'].markAsTouched();
  //   this.paramForm.controls['month'].setValue(item ? item : null);
  //   this.getAcademicCalendarList();
  // }

  onChangeMonth(event) {
    this.paramForm.controls['month'].markAsTouched();
    this.paramForm.controls['month'].setValue(event ? event : null);
    this.selectedMonth = this.paramForm.get('month').value;
    // if (this.selectedClassId && this.selectedMonth) {
    //   this.getDateList(this.selectedClassId, this.selectedMonth);
    // }
    // const lastDay = lastDayOfMonth(year, this.selectedMonth);
    const date = new Date();
    const year = date.getFullYear();
    const lastDayOfMonth = new Date(year, this.selectedMonth, 0);
    const lastDay = lastDayOfMonth.getDate();

    this.startDate = `${year}-${this.selectedMonth}-${1}`;
    this.endDate = `${year}-${this.selectedMonth}-${lastDay}`;
    this.getAcademicCalendarList();
  }

  homeLearning() {
    const listDate = [];
    for (let i = 0; i < this.schoolDates.length; i++) {
      if (this.schoolDates[i].is_checked === true) {
        for (const x of this.schoolDates) {
          if (x.date === this.schoolDates[i].disable_date) {
            // console.log("ini msi disable");
            this.toastr.danger('This date is disable', code.error.error);
            return;
          }
        }
        const temp = {
          date: this.schoolDates[i].date,
          is_new: this.schoolDates[i].is_new,
        };
        listDate.push(temp);
      }
    }

    if (listDate.length === 0) return;

    const data = {
      class_id: this.classId,
      mode: 4,
      reset: false,
      list: listDate,
    };

    if (this.subscription.saveAttendanceList) {
      this.subscription.saveAttendanceList.unsubscribe();
    }
    this.loading.save = true;
    this.subscription.saveAttendanceList = this.attendanceService.saveAttendanceListDailyByAdmin(data).subscribe(
      (res) => {
        if (res.status) {
          this.toastr.success(res.message, 'Success');
          this.getAcademicCalendarList();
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

  allPresent() {
    const listDate = [];
    for (let i = 0; i < this.schoolDates.length; i++) {
      if (this.schoolDates[i].is_checked === true) {
        for (const x of this.schoolDates) {
          if (x.date === this.schoolDates[i].disable_date) {
            // console.log("ini msi disable");
            // console.log(this.schoolDates[i])
            this.toastr.danger('This date is disable', code.error.error);
            return;
          }
        }
        const temp = {
          date: this.schoolDates[i].date,
          is_new: this.schoolDates[i].is_new,
        };
        listDate.push(temp);
      }
    }

    if (listDate.length === 0) return;

    const data = {
      class_id: this.classId,
      mode: 1,
      reset: false,
      list: listDate,
    };

    if (this.subscription.saveAttendanceList) {
      this.subscription.saveAttendanceList.unsubscribe();
    }
    this.loading.save = true;
    this.subscription.saveAttendanceList = this.attendanceService.saveAttendanceListDailyByAdmin(data).subscribe(
      (res) => {
        if (res.status) {
          this.toastr.success(res.message, 'Success');
          this.getAcademicCalendarList();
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

  disableDate() {
    const listDate = [];
    for (let i = 0; i < this.schoolDates.length; i++) {
      if (this.schoolDates[i].is_checked === true) {
        for (const x of this.schoolDates) {
          if (x.date === this.schoolDates[i].disable_date) {
            // console.log("ini msi disable");
            this.toastr.danger('This date is disable', code.error.error);
            return;
          }
        }
        const temp = {
          date: this.schoolDates[i].date,
          is_new: this.schoolDates[i].is_new,
        };
        listDate.push(temp);
      }
    }

    if (listDate.length === 0) return;

    const data = {
      academic_year: this.paramForm.get('academic_year').value,
      period_id: this.paramForm.get('period_id').value,
      school_location_id: this.paramForm.get('school_location_id').value,
      school_level_id: this.paramForm.get('school_level_id').value,
      year_level_id: this.paramForm.get('year_level_id').value,
      class_id: this.classId,
      dateList: listDate,
      disable_type: 'DISABLE',
    };
    // console.log(data)
    this.loading.save = true;
    this.attendanceService.disableDate(data).subscribe(
      (res) => {
        if (res.status) {
          this.toastr.success(res.message, 'Success');
          this.getAcademicCalendarList();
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


  enableDate() {
    const listDate = [];
    for (let i = 0; i < this.schoolDates.length; i++) {
      if (this.schoolDates[i].is_checked === true) {
        const temp = {
          disable_date: this.schoolDates[i].date,
          is_new: this.schoolDates[i].is_new,
        };
        listDate.push(temp);
      }
    }

    if (listDate.length === 0) return;

    const data = {
      academic_year: this.paramForm.get('academic_year').value,
      period_id: this.paramForm.get('period_id').value,
      school_location_id: this.paramForm.get('school_location_id').value,
      school_level_id: this.paramForm.get('school_level_id').value,
      year_level_id: this.paramForm.get('year_level_id').value,
      class_id: this.classId,
      dateList: listDate,
      disable_type: 'ENABLE',
    };
    this.loading.save = true;
    this.attendanceService.enableDate(data).subscribe(
      (res) => {
        if (res.status) {
          this.toastr.success(res.message, 'Success');
          this.getAcademicCalendarList();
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

  resetHomeLearning() {
    const listDate = [];
    for (let i = 0; i < this.schoolDates.length; i++) {
      if (this.schoolDates[i].is_checked === true) {
        for (const x of this.schoolDates) {
          if (x.date === this.schoolDates[i].disable_date) {
            // console.log("ini msi disable");
            this.toastr.danger('This date is disable', code.error.error);
            return;
          }
        }
        const temp = {
          date: this.schoolDates[i].date,
          is_new: this.schoolDates[i].is_new,
        };
        listDate.push(temp);
      }
    }

    if (listDate.length === 0) return;

    const data = {
      class_id: this.classId,
      mode: 4,
      reset: true,
      list: listDate,
    };

    if (this.subscription.saveAttendanceList) {
      this.subscription.saveAttendanceList.unsubscribe();
    }
    this.loading.save = true;
    this.subscription.saveAttendanceList = this.attendanceService.saveAttendanceListDailyByAdmin(data).subscribe(
      (res) => {
        if (res.status) {
          this.toastr.success(res.message, 'Success');
          this.getAcademicCalendarList();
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

  resetAllPresent() {
    const listDate = [];
    for (let i = 0; i < this.schoolDates.length; i++) {
      if (this.schoolDates[i].is_checked === true) {
        for (const x of this.schoolDates) {
          if (x.date === this.schoolDates[i].disable_date) {
            // console.log("ini msi disable");
            this.toastr.danger('This date is disable', code.error.error);
            return;
          }
        }
        const temp = {
          date: this.schoolDates[i].date,
          is_new: this.schoolDates[i].is_new,
        };
        listDate.push(temp);
      }
    }

    if (listDate.length === 0) return;

    const data = {
      class_id: this.classId,
      mode: 1,
      reset: true,
      list: listDate,
    };

    if (this.subscription.saveAttendanceList) {
      this.subscription.saveAttendanceList.unsubscribe();
    }
    this.loading.save = true;
    this.subscription.saveAttendanceList = this.attendanceService.saveAttendanceListDailyByAdmin(data).subscribe(
      (res) => {
        if (res.status) {
          this.toastr.success(res.message, 'Success');
          this.getAcademicCalendarList();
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


  getClasses() {
    if (!this.paramForm.get('year_level_id').value) {
      return;
    }
    this.loading.class = true;
    if (this.subscription.class) {
      this.subscription.class.unsubscribe();
    }

    this.subscription.class = this.academicService
      .selectClass({
        academic_year: this.paramForm.controls['academic_year'].value,
        period_id: this.paramForm.controls['period_id'].value,
        angkatan: this.paramForm.controls['angkatan'].value,
        school_level_id: this.paramForm.controls['school_level_id'].value,
        school_location_id: this.paramForm.controls['school_location_id'].value,
        year_level_id: this.paramForm.controls['year_level_id'].value,
      })
      .subscribe(
        (res) => {
          if (res.status) {
            this.classes = res.data;
            if (this.classes.length !== 0) {
              this.paramForm.controls['class_id'].setValue(this.classes[0].class_id);
              this.onChangeClass(this.classes[0]);
            }
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.class = false;
          this.ref.detectChanges();
        },
        (err) => {
          this.toastr.danger(code.error.internal_server_error);
          this.loading.class = false;
          this.ref.detectChanges();
        },
      );
  }

  getAcademicCalendarList() {
    if (
      !this.paramForm.get('month').value ||
      !this.paramForm.get('class_id').value ||
      !this.paramForm.controls['school_location_id'].value
    ) {
      return;
    }

    this.noneChecked = true;
    this.isDisableDate = false;
    this.isEnableDate = false;
    this.isHomeLearning = false;
    this.isResetHomeLearning = false;

    this.loading.getAcademicCalendar = true;
    this.schoolDates = [];
    if (this.subscription.calendar) {
      this.subscription.calendar.unsubscribe();
    }

    this.showContainer = false;

    this.subscription.calendar = this.attendanceService
      .getAttendanceListDailyByAdmin(
        {
          school_location_id: this.paramForm.controls['school_location_id'].value,
          month: this.paramForm.get('month').value,
        },
        this.paramForm.controls['class_id'].value,
      )
      .subscribe(
        (res) => {
          if (res.status) {
            this.schoolDates = res.data.academic_calendar_list;
            // console.log(this.schoolDates)
            this.percentageData = res.data.chart;
            this.updateChart(res.data.chart, this.paramForm.get('month').value);
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.getAcademicCalendar = false;
          this.ref.detectChanges();
        },
        (err) => {
          this.toastr.danger(code.error.internal_server_error);
          this.loading.getAcademicCalendar = false;
          this.ref.detectChanges();
        },
      );
    this.allRowsSelected = false;
    this.listSelected = {};
    this.ref.detectChanges();
  }

  onCheckboxChangeFn($event, idx) {
    if ($event) {
      if ($event.target.checked) {
        this.listSelected[idx] = true;
        this.schoolDates[idx].is_checked = true;
        this.noneChecked = false;

        // Eko 13 Jun 23, untuk validasi tombol-tombol di front end
        if (typeof this.schoolDates[idx].disable_date !== 'undefined' && this.schoolDates[idx].disable_date !== null) {
          this.isDisableDate = false;
          this.isEnableDate = true;
        } else {
          this.isDisableDate = true;
          this.isEnableDate = false;
        }

        if (typeof this.schoolDates[idx].home_learning_date !== 'undefined' && this.schoolDates[idx].home_learning_date !== null) {
          this.isHomeLearning = false;
          this.isResetHomeLearning = true;
        } else {
          this.isHomeLearning = true;
          this.isResetHomeLearning = false;
        }

        if (this.schoolDates[idx].present === 0) {
          this.isResetAllPresent = true;
        } else if (this.schoolDates[idx].present > 0) {
          this.isResetAllPresent = false;
        }
      } else {
        this.listSelected[idx] = false;
        this.schoolDates[idx].is_checked = false;
        for (let i = 0; i < this.schoolDates.length; i++) {
          if (this.schoolDates[i].is_checked === true) {
            this.noneChecked = false;
            break;
          }
          this.noneChecked = true;
        }
      }
    }
  }

  selectFn($event) {
    // console.log($event)
    if ($event) {
      const idxs = this.schoolDates.map((i) => i.idx);
      if ($event.target.checked) {
        this.allRowsSelected = true;
        for (const i of idxs) {
          this.listSelected[i] = true;
          this.schoolDates[i].is_checked = true;
          this.noneChecked = false;

          // Eko 21 Jun 23, untuk validasi tombol-tombol di front end
          if (typeof this.schoolDates[i].disable_date !== 'undefined' && this.schoolDates[i].disable_date !== null) {
            this.isDisableDate = false;
            this.isEnableDate = true;
          } else {
            this.isDisableDate = true;
            this.isEnableDate = false;
          }

          if (typeof this.schoolDates[i].home_learning_date !== 'undefined' && this.schoolDates[i].home_learning_date !== null) {
            this.isHomeLearning = false;
            this.isResetHomeLearning = true;
          } else {
            this.isHomeLearning = true;
            this.isResetHomeLearning = false;
          }

          if (this.schoolDates[i].present === 0) {
            this.isResetAllPresent = true;
          } else if (this.schoolDates[i].present > 0) {
            this.isResetAllPresent = false;
          }
        }
      } else {
        this.allRowsSelected = false;
        for (const i of idxs) {
          this.listSelected[i] = false;
          this.schoolDates[i].is_checked = false;
          this.noneChecked = true;
        }
      }
    }
  }

  onClickUploadModal() {
    if (!this.classId) {
      this.toastr.danger('Select class first');
    } else {
      // this.modal.open(this.uploadModal, {size: 'xl', windowClass: 'fullscreen-modal'});
    }
  }

  getStudentList() {
    return;
    this.loading.uploadButton = true;

    if (this.subscription.studentList) {
      this.subscription.studentList.unsubscribe();
    }

    this.subscription.studentList = this.attendanceService.getUploadStudentListDailyByAdmin(this.classId).subscribe(
      (res) => {
        if (res.status) {
          this.studentList = res.data;
          for (let i = 0; i < this.studentList.length; i++) {
            this.studentIds.push(this.studentList[i][0]);
            this.studentList[i].splice(0, 1);
          }
        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading.uploadButton = false;
        this.ref.detectChanges();
      },
      (err) => {
        this.toastr.danger(code.error.internal_server_error);
        this.loading.uploadButton = false;
        this.ref.detectChanges();
      },
    );
  }

  isUploaded($event) {
    if ($event && this.paramForm.get('month').value) {
      this.getAcademicCalendarList();
    }
  }

  getDataAttendance(classId: number, date: string) {
    this.loading.getData = true;
    this.dataFromUrl.date = date;
    this.date = this.convertDateFormat(date);
    this.initModal();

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
          this.closeModal();
          this.showContainer = true;
          // Eko 13 Juni 2023, ketika data berhasil terload, otomatis scroll ke bawah
          this.scrollToBottom();
        } else {
          this.closeModal();
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading.getData = false;
        this.ref.detectChanges();
      },
      (err) => {
        this.closeModal();
        this.toastr.danger(code.error.internal_server_error);
        this.loading.getData = false;
        this.ref.detectChanges();
      },
    );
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
          this.showContainer = false;
          this.getAcademicCalendarList();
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
    this.showContainer = false;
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

  convertDateFormat(dateString: string): string {
    // Eko 13 Jun 23, Buat objek Date dari string tanggal
    const date = new Date(dateString);
    // Eko 13 Jun 23, Buat objek Intl.DateTimeFormat dengan opsi yang diinginkan
    const timeFormat: Intl.DateTimeFormatOptions = {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    };
    const formatter = new Intl.DateTimeFormat('id-ID', timeFormat);
    // Eko 13 Jun 23, Format tanggal dengan menggunakan formatter
    const formattedDate = formatter.format(date);
    return formattedDate;
  }
}
