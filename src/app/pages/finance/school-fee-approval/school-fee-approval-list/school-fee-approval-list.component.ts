import {Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef, ViewChild} from '@angular/core';
import {FinanceService} from '../../../../@core/api/finance.service';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {NgbModal} from '@ng-bootstrap/ng-bootstrap';
import {AuthService} from '../../../../@core/api/auth.service';
import {code} from '../../../../@core/data/code';
import {ListFilterQuery} from '../../../../@core/data/settingSchoolFee';

@Component({
  selector: 'skr-school-fee-approval-list',
  templateUrl: './school-fee-approval-list.component.html',
  styleUrls: ['./school-fee-approval-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SchoolFeeApprovalListComponent implements OnInit {
  @ViewChild('reject') reject;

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

  modalRef = null;

  constructor(
    private financeService: FinanceService,
    private route: ActivatedRoute,
    private router: Router,
    private toaster: NbToastrService,
    private cd: ChangeDetectorRef,
    private modal: NgbModal,
    private authService: AuthService,
  ) { }

  ngOnInit(): void {
  }

  academic_year = undefined;
  period_id = null;
  school_level_id = null;
  pathway = null;
  year_level_id = null;
  class_id = null;
  category = undefined;
  school_fee_status = undefined;

  categoryList = [];
  statusList = [];

  allRowsSelected: boolean = false;
  selectedRowArray: Map<number, number> = new Map();

  status_approved: string = 'Accept';
  status_rejected: string = 'Rejected';
  description: string;

  getCategory(): void {
    this.financeService.categoryList().subscribe((res) => {
      if (res.status) {
        this.categoryList = res.data;
        this.cd.detectChanges();
      }
    }, () => {
      this.toaster.danger('Internal Server Error', code.error.error);
    });
  }
  getStatus(): void {
    this.financeService.statusList().subscribe((res) => {
      if (res.status) {
        this.statusList = res.data;
      }
    }, () => {
      this.toaster.danger('Internal Server Error', 'Error');
    });
  }

  onChangeAcademicYear(item): void {
    this.academic_year = item ? item.academic_year : undefined;
    this.period_id = item ? item.period_id : undefined;
  }
  onChangeSchoolLevel(item): void {
    this.school_level_id = item ? item.school_level_id : 0;
    this.getFeeList();
  }
  onChangeYearLevel(item): void {
    this.year_level_id = item ? item.year_level_id : 0;
    this.pathway = item ? item.pathway_id : null;
    this.getFeeList();
  }
  onChangeClass(item): void {
    this.class_id = item ? item.class_id : 0;
    this.getFeeList();
  }

  onChangeCategory(item): void {
    this.category = item ? item.category : undefined;
    this.getFeeList();
  }
  onChangeStatus(item): void {
    this.school_fee_status = item ? item.school_fee_status : undefined;
    this.getFeeList();
  }

  onStudentFilterChange(item): void {
    if (item === null) {
      this.fee_list = this.fee_list_cache;
      return;
    }
    this.fee_list = this.fee_list_cache.filter((student) => {
      return student.student_id === item.student_id;
    });
  }

  getFeeList(): void {
    const filterObjects: ListFilterQuery = {
      academic_year: this.academic_year,
      school_level_id: this.school_level_id,
      class_id: this.class_id,
      category: this.category,
      school_fee_status: this.school_fee_status,
      period_id: this.period_id,
    };
    this.financeService.listSchoolFeeApproval(filterObjects).subscribe((response) => {
      if (response.status) {
        for (const rows of response.data) {
          rows.start_date = new Date(rows.start_date).toLocaleDateString('id-ID');
          rows.due_date = new Date(rows.due_date).toLocaleDateString('id-ID');
          rows.academic_year = `${rows.start_date}-${rows.due_date}`;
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

  async approveAll(): Promise<any> {
    const bodyObject = {
      approve_array: [],
      school_fee_status: this.status_approved,
      school_fee_data: this.fee_list,
    };
    const mapConverted = Array.from(this.selectedRowArray.values());
    if (mapConverted.length === 0 ) {
      this.toaster.warning('Please select a row to delete', 'Warning!');
      return;
    }
    bodyObject.approve_array = mapConverted;
    // console.log(bodyObject)
    this.financeService.approve(bodyObject).subscribe(async (response) => {
      if (response.status) {
        this.toaster.success('Successfully deleted selected rows.', 'Success!');
        this.selectedRowArray.clear();
        await this.getFeeList();
        this.onCloseModal();
        return this.cd.detectChanges();
      } else {
        return this.toaster.warning('Failed to delete rows.', 'Error');
      }
    });
  }

  onClickView(): void {
    this.modalRef = this.modal.open(this.reject, {
      size: 'lg',
      backdrop: 'static',
      keyboard: false,
      centered: true,
    });
  }

  onChangeDescription(item): void {
    item.target.value !== '' ? this.description = item.target.value : undefined;
  }

  async rejectAll(): Promise<any> {
    const bodyObject = {
      approve_array: [],
      school_fee_status: this.status_rejected,
      school_fee_data: this.fee_list,
    };
    const mapConverted = Array.from(this.selectedRowArray.values());
    if (mapConverted.length === 0 ) {
      this.toaster.warning('Please select a row to delete', 'Warning!');
      return;
    }
    bodyObject.approve_array = mapConverted;
    this.financeService.reject(bodyObject).subscribe(async (response) => {
      if (response.status) {
        this.toaster.success('Successfully deleted selected rows.', 'Success!');
        this.selectedRowArray.clear();
        await this.getFeeList();
        this.onCloseModal();
        return this.cd.detectChanges();
      } else {
        return this.toaster.warning('Failed to delete rows.', 'Error');
      }
    });
  }

  onCloseModal(): void {
    this.modal.dismissAll();
  }
}
