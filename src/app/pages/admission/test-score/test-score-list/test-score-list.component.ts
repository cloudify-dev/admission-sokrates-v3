import {Component, OnInit, ChangeDetectionStrategy, ViewChild, ChangeDetectorRef, TemplateRef, ElementRef} from '@angular/core';
import {FormControl, FormGroup} from '@angular/forms';
import {PagedData, PageParam} from '../../../../@core/data/page';
import {SortDirection} from '@swimlane/ngx-datatable';
import {Observable, Subscription} from 'rxjs';
import {NbToastrService} from '@nebular/theme';
import {AdmissionService} from '../../../../@core/api/admission.service';
import {code} from '../../../../@core/data/code';
import {map} from 'rxjs/operators';
import {SortableColumn, SortEvent} from '../../../../@theme/directives/sortable-column.directive';
import {
  ApexAxisChartSeries,
  ApexChart,
  ChartComponent,
  ApexDataLabels,
  ApexPlotOptions,
  ApexLegend,
} from 'ng-apexcharts';
import {
  PERMISSION_ADMISSION_UPLOAD_TEST_SCORE_ADD,
  PERMISSION_ADMISSION_UPLOAD_TEST_SCORE_VIEW,
} from '../../../../@core/data/permissions';
import {AuthService} from '../../../../@core/api/auth.service';
import {NgbModal} from '@ng-bootstrap/ng-bootstrap';

interface ChartOptions {
  series: ApexAxisChartSeries;
  chart: ApexChart;
  dataLabels: ApexDataLabels;
  plotOptions: ApexPlotOptions;
  legend: ApexLegend;
  colors: string[];
}

@Component({
  selector: 'skr-test-score-list',
  templateUrl: './test-score-list.component.html',
  styleUrls: ['./test-score-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TestScoreListComponent implements OnInit {

  @ViewChild('modalViewDetail') modalDetail: any;
  @ViewChild('dataTable') dataTable: ElementRef;

  paramForm: FormGroup;

  loading = {
    table: 0,
    view: false,
  };

  subscription = {
    table: null,
    view: null,
  };

  pageParam = new PageParam({
    sorts: [
      {prop: 'school_name', dir: SortDirection.asc},
      {prop: 'school_level_name', dir: SortDirection.asc},
      {prop: 'student_name', dir: SortDirection.asc},
    ],
  });

  reportData = {
    max_register: [],
    max_accepted: [],
  };

  public registerChartOptions: Partial<ChartOptions>;
  public acceptedChartOptions: Partial<ChartOptions>;

  permissions = {
    view: PERMISSION_ADMISSION_UPLOAD_TEST_SCORE_VIEW,
    input: PERMISSION_ADMISSION_UPLOAD_TEST_SCORE_ADD,
  };

  rows: Array<any> = [];
  currentPage = 1;
  columns: Array<SortableColumn> = [
    {prop: 'school_name', header: 'other.menu_admission.test_score.school_name', sortable: true},
    {prop: 'school_level_name', header: 'other.menu_admission.test_score.school_level', sortable: true},
    {prop: 'candidate_name', header: 'other.menu_admission.test_score.student_name', sortable: true},
  ];
  batchData: Array<any> = [];

  search: FormControl = new FormControl(null);
  searchSubscription: Subscription;

  status = ['Pass', 'Not Pass'];

  modalRef = null;
  row = null;

  datatableHide = false;

  constructor(
    private ref: ChangeDetectorRef,
    private admissionService: AdmissionService,
    private toastr: NbToastrService,
    private modal: NgbModal,
    public authService: AuthService,
  ) { }

  ngOnInit(): void {
    this.initParamForm();
    this.initChartCategory();
  }

  initChartCategory(): void {
    this.registerChartOptions = {
      series: null,
      chart: {
        height: 350,
        type: 'bar',
      },
      plotOptions: {
        bar: {
          horizontal: true,
        },
      },
      colors: ['#00E396'],
      legend: {
        show: true,
        showForSingleSeries: true,
        customLegendItems: ['Actual', 'Expected'],
        markers: {
          fillColors: ['#00E396', '#775DD0'],
        },
      },
    };

    this.acceptedChartOptions = {
      series: null,
      chart: {
        height: 350,
        type: 'bar',
      },
      plotOptions: {
        bar: {
          horizontal: true,
        },
      },
      colors: ['#00E396'],
      legend: {
        show: true,
        showForSingleSeries: true,
        customLegendItems: ['Actual', 'Expected'],
        markers: {
          fillColors: ['#00E396', '#775DD0'],
        },
      },
    };
  }

  initParamForm() {
    this.paramForm = new FormGroup({
      'academic_year': new FormControl(null),
      'period_id': new FormControl(null),
      'angkatan': new FormControl(null),
      'school_location_id': new FormControl(null),
      'school_level_id': new FormControl(null),
      'year_level_id': new FormControl(null),
      'pathway_id': new FormControl(null),
      'batch_id' : new FormControl(null),
      'status_label': new FormControl({value: null, disabled: true}),
      'status' : new FormControl(null),
    });
  }

  getScoreList(): Observable<PagedData<any>> {
    return this.admissionService.scoreList({
      ...PageParam.encode(this.pageParam),
      search: this.search.value,
      academic_year: this.paramForm.controls['academic_year'].value,
      school_level_id: this.paramForm.controls['school_level_id'].value,
      school_location_id: this.paramForm.controls['school_location_id'].value,
      batch_id: this.paramForm.controls['batch_id'].value,
      test_result: this.paramForm.controls['status'].value,
    })
      .pipe(
        map(i => {
          if (i.status) {
            this.registerChartOptions.series = i.data['max_register_chart'];
            this.acceptedChartOptions.series = i.data['max_accepted_chart'];
            // this.categoryChartOptions.labels = 'Max. Registered Candidate';
            return {
              data: i.data['lists'],
              page: {
                offset: i.meta.page.offset,
                size: i.meta.page.size,
                page_number: i.meta.page.page_number,
                total_elements: i.meta.page.total_elements,
              },
            };
          } else {
            this.toastr.danger(i.message, code.error.error);
          }
        }),
      );
  }

  onSort(event: SortEvent) {
    this.pageParam.sorts = [
      {prop: event.prop, dir: event.dir === SortDirection.desc ? SortDirection.desc : SortDirection.asc},
    ];
    // get data & reset page
    this.setPage(1, true);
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

    this.subscription.table =
      this
        .getScoreList()
        .subscribe(pagedData => {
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
        }, error => {
          this.datatableHide = false;

          this.loading.table--;
          // detect changes
          this.ref.detectChanges();
        });
  }

  scrollTableToTop(): void {
    if (this.dataTable) {
      this.dataTable.nativeElement.scrollIntoView();
    }
  }

  onChangeAcademicYear(item): void {
    this.paramForm.controls['academic_year'].setValue(item ? item.academic_year_val : null);
    this.paramForm.controls['period_id'].setValue(item ? item.period_id : null);
    this.paramForm.controls['angkatan'].setValue(item ? item.angkatan : null);

    this.paramForm.controls['school_location_id'].setValue(null);
    this.paramForm.controls['school_level_id'].setValue(null);
    this.paramForm.controls['batch_id'].setValue(null);
    this.paramForm.controls['status'].setValue(null);
    this.paramForm.controls['status_label'].setValue(null);

    this.paramForm.controls['status_label'].disable();
  }

  onChangeSchoolLevelAndLocation(item): void {
    this.paramForm.controls['school_location_id'].setValue(item ? item.school_location_id : null);
    this.paramForm.controls['school_level_id'].setValue(item ? item.school_level_id : null);

    this.paramForm.controls['batch_id'].setValue(null);
    this.paramForm.controls['status'].setValue(null);
    this.paramForm.controls['status_label'].setValue(null);

    this.paramForm.controls['status_label'].disable();
  }

  onChangeBatch(item): void {
    this.registerChartOptions.series = null;
    this.acceptedChartOptions.series = null;
    this.paramForm.controls['batch_id'].setValue(item ? item.batch_id : null);

    this.paramForm.controls['status'].setValue(null);
    this.paramForm.controls['status_label'].setValue(null);

    item ? this.paramForm.controls['status_label'].enable() : this.paramForm.controls['status_label'].disable();

    if (!item) {
      return;
    }
    this.setPage(null, true);
  }

  onChangeStatus(item): void {
    this.paramForm.controls['status'].setValue(item ? (item === 'Pass') : null);
    this.setPage(null, true);
  }

  onClickDetail(item) {
    this.getDetail(item);
    this.modalRef = this.modal.open(this.modalDetail, {
      size: 'xl',
      centered: true,
    });
  }

  getDetail(item): void {
    this.row = null;
    if (this.subscription.view) {
      this.subscription.view.unsubscribe();
    }

    this.loading.view = true;
    this.subscription.view =
      this
        .admissionService
        .scoreDetail(item.candidate_id, item.schedule_id)
        .subscribe(res => {
          if (res.status) {
            this.row = res.data;
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.view = false;
          this.ref.detectChanges();
        }, err => {
          this.loading.view = false;
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.ref.detectChanges();
        });
  }

  onUpload(): void {}

}
