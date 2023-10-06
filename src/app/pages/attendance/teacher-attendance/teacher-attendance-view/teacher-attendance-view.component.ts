import { Component, OnInit, NgZone, ViewChild, ChangeDetectorRef } from '@angular/core';
import * as moment from 'moment';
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
import { AttendanceService } from '../../../../@core/api/attendance.service';
import { ActivatedRoute, Router } from '@angular/router';
import { NbToastrService, NbMenuService } from '@nebular/theme';
import { filter, map } from 'rxjs/internal/operators';
import { code } from '../../../../@core/data/code';
import {NgbModal} from '@ng-bootstrap/ng-bootstrap';
import { environment } from '../../../../../environments/environment';
import {AuthService} from '../../../../@core/api/auth.service';

@Component({
  selector: 'skr-teacher-attendance-view',
  templateUrl: './teacher-attendance-view.component.html',
  styleUrls: ['./teacher-attendance-view.component.scss'],
})
export class TeacherAttendanceViewComponent implements OnInit {
  @ViewChild('chart') chart: ChartComponent;
  @ViewChild('uploadteacherattendancemodal') uploadteacherattendancemodal;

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

  title: string = 'AGM project';
  latitude: number;
  longitude: number;
  zoom: number;
  address: string;
  private geoCoder;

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

  // schoolLevelRelationId = 5;
  // classId: number = 1;
  // academicYear = '2020-2021';
  editDate = null;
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
  selectedMonthName = 'Unknown';
  loading = false;
  teacherAttendance: any = [];
  teacherAttendanceDetails: any = [];
  error = null;
  parameters = {
    school_level_relation_id: null,
    month: null,
    academic_year: null,
    period_id: null,
    angkatan: null,
    school_level_id: null,
    school_location_id: null,
  };
  schoolDays: 0;
  dropdownUpload = [
    {
      title: 'New Teacher Attendance Data',
      action: 'new',
    },
  ];

  constructor(
    private authService: AuthService,
    private attendanceService: AttendanceService,
    private ref: ChangeDetectorRef,
    private router: Router,
    private route: ActivatedRoute,
    private toastr: NbToastrService,
    private ngZone: NgZone,
    private nbMenuService: NbMenuService,
    private modal: NgbModal,
  ) {
    this.nbMenuService
      .onItemClick()
      .pipe(filter(({ tag }) => tag === 'upload-teacher-attendance'))
      .subscribe((data) => {
        this.uploadTeacherAttendanceModal(data.item['action']);
      });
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
        categories: [this.selectedMonthName],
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

  ngOnInit() {}
  modalRef = null;

  moreDetails(item) {}

  private setCurrentLocation() {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition((position) => {
        this.latitude = position.coords.latitude;
        this.longitude = position.coords.longitude;
        this.zoom = 8;
        this.getAddress(this.latitude, this.longitude);
      });
    }
  }

  getAddress(latitude, longitude) {
    this.geoCoder.geocode({ location: { lat: latitude, lng: longitude } }, (results, status) => {
      if (status === 'OK') {
        if (results[0]) {
          this.zoom = 12;
          this.address = results[0].formatted_address;
        } else {
          window.alert('No results found');
        }
      } else {
        window.alert('Geocoder failed due to: ' + status);
      }
    });
  }

  uploadTeacherAttendanceModal(action: string) {
    // this.modalService.open(this.content, {size: 'xl', windowClass: 'fullscreen-modal'});
    this.modalRef = this.modal.open(this.uploadteacherattendancemodal, {
      size: 'lg',
      backdrop: 'static',
      keyboard: false,
      centered: true,
    });

  }

  openUploadTeacherAttendance() {
    this.authService.getToken().subscribe((res) => {
      const data = {
        token: res,
        back_url: window.location.href,
      };

      const searchParams = new URLSearchParams(data);

      window.open(`${environment.spreadsheets.url}/teacher-attendance.html?${searchParams.toString()}`, '_self');
    });
  }

  getTeacherAttendanceDays() {
    this.error = null;
    this.loading = true;
    this.ref.detectChanges();
    this.attendanceService
      .getTeacherAttendanceDays({
        academic_year: this.parameters.academic_year,
        period_id: this.parameters.period_id,
        school_level_id: this.parameters.school_level_id,
        school_location_id: this.parameters.school_location_id,
        month: this.parameters.month,
      })
      .subscribe(
        (res) => {
          if (res.status) {
            this.teacherAttendance = res.data;
            if (this.teacherAttendance.data.length > 0) {
              this.schoolDays = this.teacherAttendance.data[0].school_days;
              this.updateChartValue(this.teacherAttendance.chart_data);
            }
          } else {
            this.toastr.danger('data not found', code.error.error);
            this.error = res.message;
          }
          this.loading = false;
          this.ref.detectChanges();
        },
        (err) => {
          this.toastr.danger(code.error.internal_server_error);
          this.loading = false;
          this.ref.detectChanges();
        },
      );
  }

  onChangeMonth(item) {
    if (!item) {
      this.parameters.month = null;
      this.ref.detectChanges();
      return;
    }
    this.parameters.month = item;
    this.getTeacherAttendanceDays();
  }

  onChangeAcademicYear(item) {
    if (!item) {
      this.parameters.academic_year = null;
      this.parameters.period_id = null;
      this.ref.detectChanges();
      return;
    }
    this.parameters.academic_year = item.academic_year;
    this.parameters.period_id = item.period_id;
    this.ref.detectChanges();
  }

  onChangeSchoolLevelAndLocation(item) {
    if (!item) {
      this.parameters.school_location_id = null;
      this.parameters.school_level_id = null;
      this.ref.detectChanges();
      return;
    }
    this.parameters.school_location_id = item.school_location_id;
    this.parameters.school_level_id = item.school_level_id;
    this.ref.detectChanges();
  }

  detailTeacherAttendance(item) {
    this.teacherAttendanceDetails = item.teacher_list;
    this.editDate = item.date;
    this.ref.detectChanges();
  }

  addAttendance(item) {
    this.router.navigate(
      [
        '../',
        this.parameters.academic_year,
        this.parameters.period_id,
        this.parameters.school_location_id,
        this.parameters.school_level_id,
        item.date,
        'add',
      ],
      { relativeTo: this.route },
    );
  }

  editAttendance() {
    this.router.navigate(
      [
        '../',
        this.parameters.academic_year,
        this.parameters.period_id,
        this.parameters.school_location_id,
        this.parameters.school_level_id,
        this.editDate,
        'edit',
      ],
      { relativeTo: this.route },
    );
  }

  updateChartValue(chartData) {
    this.selectedMonthName = this.monthNames[+this.parameters.month - 1];
    this.chartOptions = {
      series: [
        {
          name: 'Present',
          data: [chartData.present ? chartData.present : 0],
        },
        {
          name: 'Sick',
          data: [chartData.sick ? chartData.sick : 0],
        },
        {
          name: 'Leave',
          data: [chartData.leave ? chartData.leave : 0],
        },
        {
          name: 'Absent',
          data: [chartData.absent ? chartData.absent : 0],
        },
        {
          name: 'On Time',
          data: [chartData.on_time ? chartData.on_time : 0],
        },
        {
          name: 'Late',
          data: [chartData.late ? chartData.late : 0],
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
        categories: [this.selectedMonthName],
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
}
