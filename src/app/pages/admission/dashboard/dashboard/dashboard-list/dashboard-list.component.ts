import {
  Component,
  OnInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  ViewChild,
  ElementRef,
  TemplateRef,
} from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../../../../@core/api/auth.service';
import { NbDialogRef, NbDialogService, NbToastrService } from '@nebular/theme';
import { AdmissionService } from '../../../../../@core/api/admission.service';
import { ApexNonAxisChartSeries, ApexResponsive, ApexChart, ChartComponent } from 'ng-apexcharts';
import { PERMISSION_ADMISSION_REPORT_VIEW } from '../../../../../@core/data/permissions';
import { code } from '../../../../../@core/data/code';
import { saveAs } from 'file-saver';
import { Observable } from 'rxjs';
import { PagedData, PageParam } from '../../../../../@core/data/page';
import { debounceTime, map } from 'rxjs/operators';
import { SortDirection } from '@swimlane/ngx-datatable';
import { SortableColumn, SortEvent } from '../../../../../@theme/directives/sortable-column.directive';

interface ChartOptions {
  series: ApexNonAxisChartSeries;
  chart: ApexChart;
  responsive: ApexResponsive[];
  labels: any;
}

@Component({
  selector: 'skr-dashboard-list',
  templateUrl: './dashboard-list.component.html',
  styleUrls: ['./dashboard-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardListComponent implements OnInit {
  @ViewChild('mycanvas1', { static: false }) canvas1: ElementRef;
  @ViewChild('chart-category') chartCategory: ChartComponent;
  @ViewChild('chart-gender') chartGender: ChartComponent;
  @ViewChild('chart-school-origin') chartSchoolOrigin: ChartComponent;
  @ViewChild('chart-year-level') chartYearLevel: ChartComponent;

  @ViewChild('dataTable') dataTable: ElementRef;

  pageParam = new PageParam({
    sorts: [
      { prop: 'school_location_name', dir: SortDirection.asc },
      { prop: 'username', dir: SortDirection.asc },
      { prop: 'contact', dir: SortDirection.asc },
      { prop: 'candidate_name', dir: SortDirection.asc },
      { prop: 'gender', dir: SortDirection.asc },
      { prop: 'date_of_birth', dir: SortDirection.asc },
      { prop: 'current_status', dir: SortDirection.asc },
      { prop: 'participant_category', dir: SortDirection.asc },
    ],
  });

  loading = {
    report: false,
    table: 0,
    export_excel: false,
    me: false,
  };

  subscription = {
    report: null,
    table: null,
    export_excel: null,
    search: null,
    me: null,
  };

  permissions = {
    view: PERMISSION_ADMISSION_REPORT_VIEW,
  };

  rows = [];
  currentPage = 1;
  columns: Array<SortableColumn> = [
    { prop: 'school_level_name', header: 'other.menu_admission.report.list.school_level', sortable: false },
    { prop: 'username', header: 'other.menu_admission.report.list.username', sortable: true },
    { prop: 'candidate_name', header: 'other.menu_admission.report.list.candidate_name', sortable: true },
    { prop: 'gender', header: 'other.menu_admission.report.list.gender', sortable: true },
    { prop: 'date_of_birth', header: 'other.menu_admission.report.list.date_of_birth', sortable: true },
    { prop: 'current_status', header: 'other.menu_admission.report.list.current_status', sortable: true },
    { prop: 'participant_category', header: 'other.menu_admission.report.list.participant_category', sortable: true },
    { prop: 'origin_school', header: 'other.menu_admission.report.list.school_origin', sortable: true },
    { prop: 'year_level_name', header: 'other.menu_admission.report.list.year_level', sortable: true },
    { prop: 'form_number', header: 'other.menu_admission.report.list.form_number', sortable: true },
    { prop: 'created_at', header: 'other.menu_admission.report.list.registration_date', sortable: true },
  ];

  open = false;

  paramForm: FormGroup;

  reportData = {
    categories: [],
    genders: [],
    origin_schools: [],
    year_levels: [],
    final_payments: null,
    registration_payments: null,
  };

  public categoryChartOptions: Partial<ChartOptions>;
  public genderChartOptions: Partial<ChartOptions>;
  public originSchoolChartOptions: Partial<ChartOptions>;
  public yearLevelChartOptions: Partial<ChartOptions>;
  public chartOptions: Partial<ChartOptions>;

  error = 'No Data';
  modal: NbDialogRef<any>;
  search: FormControl = new FormControl(null);

  datatableHide = false;

  profile = null;
  isParent = false;
  isSuperadmin = false;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    public auth: AuthService,
    private dialogService: NbDialogService,
    private admissionService: AdmissionService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.check();
    this.initParamForm();
    this.initChartCategory();
    this.initChartGender();
    this.initChartSchoolOrigin();
    this.initChartYearLevel();
    this.filter();
    this.getCandidateReportChart();
  }

  check(): void {
    this.loading.me = true;

    if (this.subscription.me) {
      this.subscription.me.unsubscribe();
    }

    this.subscription.me = this.auth.check('dashboard-list').subscribe(
      (res) => {
        if (res.status) {
          this.profile = res.data;
          // sementara ini asumsinya kalo ga ada roles ya berarti parent
          this.isParent = !res.data.roles || res.data.roles.includes('ORANGTUA');
          this.isSuperadmin = res.data.roles.includes('SUPERADMIN');
        } else {
          this.toastr.danger(res.message, code.error.error);
        }

        if (this.isParent) {
          this.router.navigate(['/pages/admission/registration/ppdb/parent-v2'], { relativeTo: this.route });
        }

        this.loading.me = false;
        this.ref.detectChanges();
      },
      (err) => {
        this.loading.me = false;
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.ref.detectChanges();
      },
    );
  }

  initParamForm(): void {
    this.paramForm = new FormGroup({
      academic_year: new FormControl(null),
      school_level_id: new FormControl(null),
      school_level_name: new FormControl(null),
      school_location_id: new FormControl(null),
      school_location_name: new FormControl(null),
    });
  }

  filter(): void {
    if (this.subscription.search) {
      this.subscription.search.unsubscribe();
    }
    this.subscription.search = this.search.valueChanges.pipe(debounceTime(1000)).subscribe((res) => {
      this.setPage(null, true);
    });
  }

  getCandidateReportChart(): void {
    if (!this.paramForm.controls['academic_year'].value) {
      return;
    }

    if (this.subscription.report) {
      this.subscription.report.unsubscribe();
    }

    this.loading.report = true;
    this.subscription.report = this.admissionService.reportChart(this.paramForm.value).subscribe(
      (res) => {
        if (res.status) {
          this.reportData = res.data;

          this.categoryChartOptions.series = this.reportData.categories.map((i) => +i.total);
          this.categoryChartOptions.labels = this.reportData.categories.map((i) => i.participant_category);

          this.genderChartOptions.series = this.reportData.genders.map((i) => +i.total);
          this.genderChartOptions.labels = this.reportData.genders.map((i) => i.gender || 'Unknown');

          this.originSchoolChartOptions.series = this.reportData.origin_schools.map((i) => +i.total);
          this.originSchoolChartOptions.labels = this.reportData.origin_schools.map(
            (i) => i.origin_school || 'Unknown',
          );

          this.yearLevelChartOptions.series = this.reportData.year_levels.map((i) => +i.total);
          let index = 0;
          this.yearLevelChartOptions.labels = this.reportData.year_levels.map(
            (i) => i.year_level_name || `Unknown-${++index}`,
          );
        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading.report = false;
        this.ref.detectChanges();
      },
      (err) => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.report = false;
        this.ref.detectChanges();
      },
    );
  }

  initChartCategory(): void {
    this.categoryChartOptions = {
      series: [],
      chart: {
        width: 400,
        type: 'pie',
        fontFamily: 'Inter, sans-serif',
      },
      labels: [],
      responsive: [
        {
          breakpoint: 480,
          options: {
            chart: {
              width: 200,
            },
            legend: {
              position: 'bottom',
            },
          },
        },
      ],
    };
  }

  initChartGender(): void {
    this.genderChartOptions = {
      series: [],
      chart: {
        width: 400,
        type: 'pie',
        fontFamily: 'Inter, sans-serif',
      },
      labels: [],
      responsive: [
        {
          breakpoint: 480,
          options: {
            chart: {
              width: 200,
            },
            legend: {
              position: 'bottom',
            },
          },
        },
      ],
    };
  }

  initChartSchoolOrigin(): void {
    this.originSchoolChartOptions = {
      series: [],
      chart: {
        width: 500,
        type: 'pie',
        fontFamily: 'Inter, sans-serif',
      },
      labels: [],
      responsive: [
        {
          breakpoint: 480,
          options: {
            chart: {
              width: 300,
            },
            legend: {
              position: 'bottom',
              verticalAlign: 'center',
              containerMargin: {
                left: 35,
                right: 60,
              },
            },
          },
        },
      ],
    };
  }

  initChartYearLevel(): void {
    this.yearLevelChartOptions = {
      series: [],
      chart: {
        width: 400,
        type: 'pie',
        fontFamily: 'Inter, sans-serif',
      },
      labels: [],
      responsive: [
        {
          breakpoint: 480,
          options: {
            chart: {
              width: 300,
            },
            legend: {
              position: 'bottom',
            },
          },
        },
      ],
    };
  }

  onChangeAcademicYear(item): void {
    this.paramForm.controls['academic_year'].setValue(item ? item.academic_year_val : null);

    this.paramForm.controls['school_level_id'].setValue(null);
    this.paramForm.controls['school_level_name'].setValue(null);
    this.paramForm.controls['school_location_id'].setValue(null);
    this.paramForm.controls['school_location_name'].setValue(null);

    this.getCandidateReportChart();
  }

  onChangeSchoolLevelAndLocation(item): void {
    this.paramForm.controls['school_level_id'].setValue(item ? item.school_level_id : null);
    this.paramForm.controls['school_level_name'].setValue(item ? item.school_level_name : null);

    this.paramForm.controls['school_location_id'].setValue(item ? item.school_location_id : null);
    this.paramForm.controls['school_location_name'].setValue(item ? item.school_location_name : null);

    this.getCandidateReportChart();
  }

  onClickViewCandidates(template: TemplateRef<any>): void {
    this.modal = this.dialogService.open(template, {
      closeOnBackdropClick: false,
      closeOnEsc: true,
    });
    this.setPage(null, true);
  }

  onCloseViewCandidates() {
    this.modal.close();
  }

  onSort(event: SortEvent) {
    if (!event) {
      return;
    }
    // set sorting
    this.pageParam.sorts = [
      { prop: event.prop, dir: event.dir === SortDirection.desc ? SortDirection.desc : SortDirection.asc },
    ];
    // get data & reset page
    this.setPage(1, true);
  }

  onExportExcel(): void {
    if (this.subscription.export_excel && this.subscription.export_excel.closed) {
      this.subscription.export_excel.unsubscribe();
    }

    this.subscription.export_excel = this.admissionService.reportExportExcel(this.paramForm.value).subscribe(
      (res) => {
        saveAs(res, 'Candidate-Report.xlsx');
        this.ref.markForCheck();
      },
      (err) => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.ref.markForCheck();
      },
    );
  }

  getCandidateReports(): Observable<PagedData<any>> {
    return this.admissionService
      .reportList({
        ...PageParam.encode(this.pageParam),
        search: this.search.value,
        academic_year: this.paramForm.value.academic_year,
        school_level_id: this.paramForm.value.school_level_id,
        school_location_id: this.paramForm.value.school_location_id,
      })
      .pipe(
        map((i) => {
          if (i.status) {
            return {
              data: i.data,
              page: {
                offset: i.meta.page.offset,
                size: i.meta.page.size,
                page_number: i.meta.page.page_number,
                total_elements: i.meta.page.total_elements,
              },
            };
          } else {
            this.error = i.message;
            this.toastr.danger(i.message, code.error.error);
          }
        }),
      );
  }

  setPage(pageNumber: number = 1, reset: boolean = false) {
    pageNumber = reset ? 1 : (pageNumber || this.currentPage || 1);
    if (reset) {
      this.datatableHide = true;
      this.loading.table = 0;
      this.pageParam.resetPage(15);
      this.rows = [];
      this.currentPage = 1;
    }

    this.currentPage = pageNumber;
    this.pageParam.page_number = pageNumber - 1;
    this.pageParam.size = 15;
    this.pageParam.offset = (pageNumber - 1) * 15;

    this.loading.table++;
    this.ref.detectChanges();

    if (this.subscription.table) {
      this.subscription.table.unsubscribe();
    }

    this.subscription.table = this.getCandidateReports().subscribe(
      (pagedData) => {
        if (!pagedData) {
          this.loading.table--;
          this.ref.detectChanges();
          return;
        }

        // update total count
        this.pageParam.total_elements = pagedData.page.total_elements;

        this.rows = pagedData.data || [];

        this.loading.table--;

        this.datatableHide = false;

        // detect changes
        this.ref.detectChanges();

        this.scrollTableToTop();
      },
      (error) => {
        this.datatableHide = false;

        this.loading.table--;
        // detect changes
        this.ref.detectChanges();
      },
    );
  }

  scrollTableToTop(): void {
    if (this.dataTable) {
      this.dataTable.nativeElement.scrollIntoView();
    }
  }

  openModal(): void {
    this.open = !this.open;
  }

  closeModal(item) {
    this.open = !item;
  }

  onRedirectToCandidateDetail(item: any): void {
    this.modal.close();
    this.router.navigate([`../candidate/information/${item.candidate_id}/profile`], { relativeTo: this.route });
  }
}
