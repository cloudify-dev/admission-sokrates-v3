import {Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef} from '@angular/core';
import {FinanceService} from '../../../../@core/api/finance.service';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {NgbModal} from '@ng-bootstrap/ng-bootstrap';
import {AuthService} from '../../../../@core/api/auth.service';
import {ListFilterQuery} from '../../../../@core/data/settingSchoolFee';
import {code} from '../../../../@core/data/code';
import {saveAs} from 'file-saver';

@Component({
  selector: 'skr-school-fee-report-by-range',
  templateUrl: './school-fee-report-by-range.component.html',
  styleUrls: ['./school-fee-report-by-range.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SchoolFeeReportByRangeComponent implements OnInit {

  modalRef = null;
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
  }[] = [];
  fee_list_cache: {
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

  }[] = [];
  academic_year = undefined;
  period_id = null;
  school_level_id = null;
  school_level_name = undefined;
  pathway = null;
  year_level_id = null;
  year_level_name = undefined;
  class_id = null;
  class_name = undefined;
  end = undefined;
  start = undefined;
  allRowsSelected: boolean = false;
  selectedRowArray: Map<number, number> = new Map();

  constructor(
    private financeService: FinanceService,
    private route: ActivatedRoute,
    private router: Router,
    private toaster: NbToastrService,
    private cd: ChangeDetectorRef,
    private ref: ChangeDetectorRef,
    private modal: NgbModal,
    private authService: AuthService,
  ) { }

  ngOnInit(): void {
  }

  onChangeAcademicYear(item): void {
    this.academic_year = item ? item.academic_year : undefined;
    this.period_id = item ? item.period_id : undefined;
  }
  onChangeSchoolLevel(item): void {
    this.school_level_id = item ? item.school_level_id : 0;
    this.school_level_name = item ? item.school_level_name : undefined;
  }
  onChangeYearLevel(item): void {
    this.year_level_id = item ? item.year_level_id : 0;
    this.year_level_name = item ? item.year_level_name : undefined;
    this.pathway = item ? item.pathway_id : null;
  }
  onChangeClass(item): void {
    this.class_id = item ? item.class_id : 0;
    this.class_name = item ? item.class_name : undefined;
  }
  onChangeStartDate(item): void {
    this.start = item ? item : undefined;
    this.start = (this.start).toISOString().slice(0, 10);
  }
  onChangeEndDate(item): void {
    this.end = item ? item : undefined;
    this.end = (this.end).toISOString().slice(0, 10);
    this.getFeeList();
  }

  getFeeList(): void {
    const filterObjects: any = {
      academic_year: this.academic_year,
      school_level_id: this.school_level_id,
      class_id: this.class_id,
      period_id: this.period_id,
      start: this.start,
      end: this.end,
    };
    this.financeService.listSchoolFeeReport(filterObjects).subscribe((response) => {
      if (response.status) {
        for (const rows of response.data) {
          rows.start_date = new Date(rows.start_date).toLocaleDateString('id-ID');
          rows.due_date = new Date(rows.due_date).toLocaleDateString('id-ID');
          rows.academic_year = +rows.total_fee + +rows.fine;
          if (+rows.total_payment >= +rows.total_fee + +rows.fine) {
            rows.school_fee_status = 'PAID';
          } else if (rows.total_payment !== null) {
            rows.school_fee_status = 'PARTIALLY PAID';
          } else {
            rows.school_fee_status = 'UNPAID';
          }
        }
        this.fee_list = response.data;
        this.fee_list_cache = response.data;
        // console.log(this.fee_list)
        this.cd.detectChanges();
      } else {
        this.toaster.warning('Data not found', code.error.error);
      }
    });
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

  onSaveExcel(): void {
    const filterObjects: any = {
      period_id: this.period_id,
      academic_year: this.academic_year,
      school_level_id: this.school_level_id,
      school_level_name: this.school_level_name,
      year_level_id: this.year_level_id,
      year_level_name: this.year_level_name,
      class_id: this.class_id,
      class_name: this.class_name,
      start: this.start,
      end: this.end,
    };
    this.financeService.schoolFeeReportByRangeExportExcel(filterObjects)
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
