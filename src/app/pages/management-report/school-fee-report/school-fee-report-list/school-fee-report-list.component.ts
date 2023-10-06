import {Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef, ViewChild} from '@angular/core';
import {FinanceService} from '../../../../@core/api/finance.service';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {NgbModal} from '@ng-bootstrap/ng-bootstrap';
import {AuthService} from '../../../../@core/api/auth.service';
import {code} from '../../../../@core/data/code';
import {ApexLegend, ChartComponent} from 'ng-apexcharts';

import {
  ApexNonAxisChartSeries,
  ApexResponsive,
  ApexChart,
} from 'ng-apexcharts';
import {saveAs} from 'file-saver';

export interface ChartOptions {
  series: ApexNonAxisChartSeries;
  chart: ApexChart;
  responsive: ApexResponsive[];
  labels: any;
  legend: ApexLegend;
}

@Component({
  selector: 'skr-school-fee-report-list',
  templateUrl: './school-fee-report-list.component.html',
  styleUrls: ['./school-fee-report-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SchoolFeeReportListComponent implements OnInit {
  @ViewChild('view') view;
  @ViewChild('chart') chart: ChartComponent;
  public chartOptions: Partial<ChartOptions>;
  academic_year = undefined;
  period_id = null;
  school_level_id = null;
  school_level_name = undefined;
  school_fee_name = undefined;
  year_level_id = null;
  pathway = null;
  class_id = null;
  status = undefined;
  modalRef = null;
  openModal = false;
  totalPaid = 0;
  totalUnpaid = 0;
  totalCount = 0;
  countPaid = 0;
  countUnpaid = 0;
  countPartiallyPaid = 0;
  percentagePaid: number;
  percentagePartiallyPaid: number;
  percentageUnpaid: number;
  allRowsSelected: boolean = false;
  selectedRowArray: Map<number, number> = new Map();
  statusName = [
    {status: 'PAID'},
    {status: 'UNPAID'},
    {status: 'PARTIALLY PAID'},
  ];
  fee_list: {
    school_fee_student_relation_id: number,
    school_fee_history_id: number,
    class_id: number,
    class_name: string,
    student_id: number,
    student_name: string,
    fee_name: string,
    school_fee_name: string,
    total_fee: number,
    fine: number,
    school_fee_status: string,
    total_payment: number,
    start_date: string,
    due_date: string,
    revised_payment: number,
    revised_payment_date: string,
    payment_date: string,
    status: string,
    notes: string,
    lastPaymentDate: string,
  }[] = [];
  reportList: {
    school_fee_name: string,
    start_date: string,
    due_date: string,
  }[] = [];
  statusList: {
    status: string,
    percentage: number,
    totalStudent: number,
  }[] = [];

  constructor(
    private financeService: FinanceService,
    private route: ActivatedRoute,
    private router: Router,
    private toaster: NbToastrService,
    private cd: ChangeDetectorRef,
    private ref: ChangeDetectorRef,
    private modal: NgbModal,
    private authService: AuthService,
  ) {}

  ngOnInit(): void {
  }

  onChangeAcademicYear(item): void {
    this.academic_year = item ? item.academic_year : undefined;
    this.period_id = item ? item.period_id : undefined;
  }
  onChangeSchoolLevel(item): void {
    this.school_level_id = item ? item.school_level_id : 0;
    this.school_level_name = item ? item.school_level_name : undefined;
    this.getFeeList();
  }
  select(event, rowId) {
    if (event) {
      if (event.target.checked) {
        this.selectedRowArray.set(rowId, rowId);
      } else {
        this.selectedRowArray.delete(rowId);
        if (this.allRowsSelected) this.allRowsSelected = false;
      }
    }
    this.cd.detectChanges();
  }
  handleSelectAll(event): void {
    if (event) {
      if (event.target.checked) {
        this.allRowsSelected = true;
        this.selectedRowArray = new Map(this.fee_list.map(object => {
          return [object.school_fee_student_relation_id, object.school_fee_student_relation_id];
        }));
      } else {
        this.allRowsSelected = false;
        this.selectedRowArray.clear();
      }
    }
    this.cd.detectChanges();
  }

  getFeeList(): void {
    const filterObjects: any = {
      academic_year: this.academic_year,
      school_level_id: this.school_level_id,
    };
    this.financeService.listSchoolFeeReport(filterObjects).subscribe((response) => {
      if (response.status) {
        for (const rows of response.data) {
          rows.start_date = new Date(rows.start_date).toLocaleDateString('id-ID');
          rows.due_date = new Date(rows.due_date).toLocaleDateString('id-ID');
        }
        this.reportList = response.data;
        // console.log(this.fee_list)
        this.cd.detectChanges();
      } else {
        this.toaster.warning('Data not found', code.error.error);
      }
    });
  }

  onChangeSchoolFeeName(item): void {
    this.school_fee_name = item ? item : undefined;
    this.openModal = true;
    this.getReportDetail();
  }

  onChangeYearLevel(item): void {
    this.year_level_id = item ? item.year_level_id : 0;
    this.pathway = item ? item.pathway_id : null;
    this.getReportDetail();
  }
  onChangeClass(item): void {
    this.class_id = item ? item.class_id : 0;
    this.getReportDetail();
  }
  onChangeStatus(item): void {
    this.status = item ? item.status : 0;
    this.getReportDetail();
  }

  getReportDetail(): void {
    const filterObjects: any = {
      academic_year: this.academic_year,
      period_id: this.period_id,
      school_level_id: this.school_level_id,
      school_fee_name: this.school_fee_name,
      year_level_id: this.year_level_id,
      class_id: this.class_id,
      status: this.status,
    };
    this.financeService.detailSchoolFeeReport(filterObjects).subscribe((response) => {
      if (response.status) {
        // console.log(response.data)
        for (const rows of response.data) {
          if (!rows.lastPaymentDate) {
            rows.lastPaymentDate = '-';
          } else {
            rows.lastPaymentDate = new Date(rows.lastPaymentDate).toLocaleDateString('id-ID');
          }
          if (!rows.discount) {
            rows.discount = 0;
          }
          rows.academic_year = +rows.total_fee + +rows.fine - +rows.discount;
          if (+rows.total_payment >= +rows.total_fee + +rows.fine - +rows.discount) {
            rows.school_fee_status = 'PAID';
          } else if (rows.total_payment !== null) {
            rows.school_fee_status = 'PARTIALLY PAID';
          } else {
            rows.school_fee_status = 'UNPAID';
          }
        }
        this.fee_list = response.data;
        // console.log(this.fee_list)
        if (this.openModal === true) {
          this.count();
          this.modalRef = this.modal.open(this.view, {
            size: 'xl',
            backdrop: 'static',
            keyboard: false,
            centered: true,
          });
        }
        this.openModal = false;
        this.count();
        this.cd.detectChanges();
      } else {
        this.toaster.warning('Data not found', code.error.error);
      }
    });
  }
  onCloseModal(): void {
    this.modal.dismissAll();
  }

  count(): void {
    this.totalPaid = 0;
    this.totalUnpaid = 0;
    this.totalCount = 0;
    this.countPaid = 0;
    this.countUnpaid = 0;
    this.countPartiallyPaid = 0;
    for (const data of this.fee_list) {
      this.totalCount++;
      // this.totalPaid += +data.total_payment;
      if (data.school_fee_status === 'PAID') {
        this.totalPaid += +data.total_payment;
        this.countPaid += 1;
      } else if (data.school_fee_status === 'UNPAID') {
        this.totalUnpaid += +data.total_payment;
        this.countUnpaid += 1;
      } else {
        this.countPartiallyPaid++;
      }
    }
    this.percentagePaid = (this.countPaid / this.totalCount) * 100;
    this.percentagePartiallyPaid = (this.countPartiallyPaid / this.totalCount) * 100;
    this.percentageUnpaid = (this.countUnpaid / this.totalCount) * 100;

    this.chartOptions = {
      series: [this.countPaid, this.countPartiallyPaid, this.countUnpaid],
      chart: {
        width: 380,
        type: 'pie',
      },
      legend: {
        position: 'bottom',
      },
      labels: ['Paid', 'Partially Paid', 'Unpaid'],
      responsive: [
        {
          breakpoint: 480,
          options: {
            chart: {
              width: 100,
            },
            legend: {
              position: 'bottom',
            },
          },
        },
      ],
    };
  }


  onSaveExcel(): void {
    const filterObjects: any = {
      academic_year: this.academic_year,
      school_level_id: this.school_level_id,
      school_level_name: this.school_level_name,
      period_id: this.period_id,
      // total_paid: this.countPaid,
    };
    this.financeService.schoolFeeReportExcel(filterObjects)
      .subscribe((response) => {
          saveAs(response, 'Finance.xlsx');
          this.ref.markForCheck();
        },
        err => {
          this.toaster.danger(code.error.internal_server_error, code.error.error);
          this.ref.markForCheck();
        });
  }
}
