import {Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef, ViewChild} from '@angular/core';
import {FinanceService} from '../../../../@core/api/finance.service';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {NgbModal} from '@ng-bootstrap/ng-bootstrap';
import {AuthService} from '../../../../@core/api/auth.service';
import {code} from '../../../../@core/data/code';
import {ListFilterQuery} from '../../../../@core/data/settingSchoolFee';
import {saveAs} from 'file-saver';

@Component({
  selector: 'skr-school-fee-transaction-list',
  templateUrl: './school-fee-transaction-list.component.html',
  styleUrls: ['./school-fee-transaction-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SchoolFeeTransactionListComponent implements OnInit {
  @ViewChild('view') view;
  @ViewChild('addPayment') addPayment;
  @ViewChild('editPayment') editPayment;
  modalRef = null;
  dataSubscribe: any;
  fee_list: {
    school_fee_student_relation_id: number,
    nis: string;
    class_id: number,
    student_id: number,
    fee_name: string,
    school_fee_name: string,
    total_fee: number,
    fine: number,
    total_payment: number,
    start_date: string,
    due_date: string,
    school_fee_status: string,
    payment_date: string,
    status: string,
    notes: string,
    va?: any;
  }[] = [];
  fee_list_cache: {
    school_fee_student_relation_id: number,
    nis: string;
    class_id: number,
    class_name: string,
    student_id: number,
    student_name: string,
    fee_name: string,
    school_fee_name: string,
    total_fee: number,
    fine: number,
    total_payment: number,
    new_payment: number,
    start_date: string,
    due_date: string,
    school_fee_status: string,
    payment_date: string,
    status: string,
    notes: string,
    user_id_approver_1: number|null;
    user_id_approver_2: number|null;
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
  category = undefined;
  school_fee_status = undefined;
  categoryList = [];
  statusList = [];
  searchQuery = '';
  allRowsSelected: boolean = false;
  selectedRowArray: Map<number, number> = new Map();
  allRowsEdit: boolean = false;
  editArray: Map<number, number> = new Map();
  dataIsAvailable: boolean = false;
  data: {
    period_id: number | null;
    school_level_id: number | null;
    year_level_id: number | null;
    academic_year: string;
    approver_1_date: string|null;
    approver_1_status: boolean;
    approver_2_date: string|null;
    approver_2_status: boolean;
    category: string|null;
    class_id: number|null;
    deposit: number|null;
    description: string|null;
    discount: {
      no?: number|null;
      school_fee_student_relation_id: number|null;
      school_fee_discount_relation_id: number|null;
      discount_description: string|null;
      discount_type: string|null;
      discount_amount: number|null;
      isDeleted: boolean;
    }[];
    transaction: {
      school_fee_history_id: number|null;
      total_payment: number|null;
      payment_date: string|null;
      balance: number|null;
      status: string|null;
      revised_payment: number|null;
      revised_payment_date: string|null;
      channel: string|null;
      notes: string|null;
      user_id_approver_1: number|null;
      user_id_approver_2: number|null;
    }[];
    totalDiscount: number;
    total: number;
    remaining_payment: number;
    due_date: Date|null;
    fee_name: string|null;
    fine: number|null;
    periodic: boolean;
    school_fee_name: string|null;
    school_fee_status: string|null;
    school_fee_student_relation_id: number|null;
    start_date: Date|null;
    student_id: number|null;
    student_name: string|'No Name';
    total_fee: number|null;
    total_payment: number|null;
    user_id_approver_1: number|null;
    user_id_approver_2: number|null;
    class_name: string|null;
    period_name: string|null;
    pathway_name: string|null;
    year_level_name: string|null;
    school_level_name: string|null;
  };
  paymentDetail = [];
  statusFiltered = [];
  receiptData;
  receiptId;

  loading = {
    virtual_account_sync: false,
  };

  constructor(
    private financeService: FinanceService,
    private route: ActivatedRoute,
    private router: Router,
    private toaster: NbToastrService,
    private cd: ChangeDetectorRef,
    private modal: NgbModal,
    private authService: AuthService,
    private ref: ChangeDetectorRef,
  ) { }

  ngOnInit(): void {
  }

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

  changeSearchQuery(item): void {
    this.searchQuery = item.target.value;
  }

  search(): void {
    const express = new RegExp(this.searchQuery, 'i');
    this.fee_list = this.fee_list_cache.filter((row) => {
      return express.test(row.class_name) ||
        express.test(row.nis) || express.test(row.school_fee_name) ||
        express.test(row.student_name) ||
        (express.test((+row.total_fee + row.fine)?.toString()) || '')  ||  (express.test(row.total_payment?.toString()) || '');
    });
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

  onChangeYearLevel(item): void {
    this.year_level_id = item ? item.year_level_id : 0;
    this.year_level_name = item ? item.year_level_name : undefined;
    this.pathway = item ? item.pathway_id : null;
    this.getFeeList();
  }

  onChangeClass(item): void {
    this.class_id = item ? item.class_id : 0;
    this.class_name = item ? item.class_name : undefined;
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
      year_level_id: this.year_level_id,
      class_id: this.class_id,
      category: this.category,
      school_fee_status: this.school_fee_status,
      period_id: this.period_id,
    };

    if (this.dataSubscribe) {
      this.dataSubscribe.unsubscribe();
    }

    this.dataSubscribe = this.financeService.listSchoolFeeTransaction(filterObjects).subscribe((response) => {
      if (response.status) {
        for (const rows of response.data) {
          rows.start_date = new Date(rows.start_date).toLocaleDateString('id-ID');
          rows.due_date = new Date(rows.due_date).toLocaleDateString('id-ID');
          rows.academic_year = +rows.total_fee + +rows.fine;
          // console.log(rows.total_payment, rows.total_fee, rows.fine, rows.totalDiscount)
          if (+rows.total_payment >= +rows.total_fee + +rows.fine - +rows.totalDiscount) {
            rows.school_fee_status = 'PAID';
          } else if (rows.total_payment !== null) {
            rows.school_fee_status = 'PARTIALLY PAID';
          } else {
            rows.school_fee_status = 'UNPAID';
          }
        }
        this.fee_list = response.data;
        this.fee_list_cache = response.data;
        this.cd.detectChanges();
      } else {
        this.toaster.warning('Data not found', code.error.error);
      }
    });
  }

  getFilteredStatusList(): void {
    const filterObjects: ListFilterQuery = {
      academic_year: this.academic_year,
      school_level_id: this.school_level_id,
      class_id: this.class_id,
      category: this.category,
      school_fee_status: this.school_fee_status,
      period_id: this.period_id,
    };
    this.financeService.listSchoolFeeTransaction(filterObjects).subscribe((response) => {
      if (response.status) {
        for (const rows of response.data) {
          rows.start_date = new Date(rows.start_date).toLocaleDateString('id-ID');
          rows.due_date = new Date(rows.due_date).toLocaleDateString('id-ID');
          rows.academic_year = rows.total_fee + rows.fine;
          if (rows.total_payment === null) {
            rows.school_fee_status = 'UNPAID';
            this.statusFiltered.push(rows);
          }
        }
        this.fee_list_cache = this.statusFiltered;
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

  onCloseModal(): void {
    this.modal.dismissAll();
  }

  getData(ID): void {
    this.financeService.detailSchoolFeeTransaction(ID)
      .subscribe((res: any) => {
        if (res.status) {
          this.data = res.data;
          this.data.totalDiscount = 0;
          for (const rows of res.data.transaction) {
            rows.payment_date = new Date(rows.payment_date).toLocaleDateString('id-ID');
          }
          for (const disc of res.data.discount) {
            this.data.totalDiscount += +disc.discount_amount;
          }
          this.data.total = 0;
          this.data.total = - (+this.data.totalDiscount) + (+res.data.fine) + (+res.data.total_fee);
          this.dataIsAvailable = true;
          this.modalRef = this.modal.open(this.view, {
            size: 'lg',
            backdrop: 'static',
            keyboard: false,
            centered: true,
          });
          this.cd.detectChanges();
        } else {
          this.toaster.danger('Failed to retrieve data', 'Error');
          this.dataIsAvailable = false;
        }
      });
  }

  addReceiptData(data, ID): void {
    const filterObjects: any = {
      academic_year: data.academic_year,
      school_level_id: this.school_level_id,
      class_id: data.class_id,
      period_id: this.period_id,
      id: ID,
    };

    this.financeService.addReceipt(filterObjects)
      .subscribe((res: any) => {
        if (res.status) {
          this.toaster.success('Successfully Added', code.success.success);
        } else {
          this.toaster.danger('Failed to retrieve data', 'Error');
          this.dataIsAvailable = false;
        }
      });

  }

  addTransaction(ID): void {

    this.financeService.detailSchoolFeeTransaction(ID)
      .subscribe((res: any) => {
        if (res.status) {
          this.receiptData = res.data;
          this.receiptId = ID;
          // console.log(res.data)
          this.data = res.data;
          this.data.totalDiscount = 0;
          for (const disc of res.data.discount) {
            this.data.totalDiscount += +disc.discount_amount;
          }
          this.data.total = 0;
          this.data.total = - (+this.data.totalDiscount) + (+res.data.fine) + (+res.data.total_fee);
          this.data.remaining_payment = this.data.total - (+res.data.total_payment);
          this.dataIsAvailable = true;
          this.modalRef = this.modal.open(this.addPayment, {
            size: 'lg',
            backdrop: 'static',
            keyboard: false,
            centered: true,
          });
          this.cd.detectChanges();
        } else {
          this.toaster.danger('Failed to retrieve data', 'Error');
          this.dataIsAvailable = false;
        }
      });
  }

  editTransaction(ID): void {
    this.financeService.detailSchoolFeeTransaction(ID)
      .subscribe((res: any) => {
        if (res.status) {
          this.data = res.data;
          this.data.totalDiscount = 0;
          for (const rows of res.data.transaction) {
            rows.payment_date = new Date(rows.payment_date).toLocaleDateString('id-ID');
          }
          for (const disc of res.data.discount) {
            this.data.totalDiscount += +disc.discount_amount;
          }
          this.data.total = 0;
          this.data.total = - (+this.data.totalDiscount) + (+res.data.fine) + (+res.data.total_fee);
          this.data.remaining_payment = this.data.total - (+res.data.total_payment);
          this.dataIsAvailable = true;
          this.modalRef = this.modal.open(this.editPayment, {
            size: 'lg',
            backdrop: 'static',
            keyboard: false,
            centered: true,
          });
          this.cd.detectChanges();
        } else {
          this.toaster.danger('Failed to retrieve data', 'Error');
          this.dataIsAvailable = false;
        }
      });
  }

  onChangeTotalPayment(item, id) {
    this.setApproverAdd(id);
    for (const data of this.fee_list_cache) {
      if (id === data.school_fee_student_relation_id) {
        data.new_payment = item ?  item.target.value : null;
      }
    }
  }

  onChangePaymentDate(item, id) {
    for (const data of this.fee_list_cache) {
      if (id === data.school_fee_student_relation_id) {
        data.payment_date = item ? item : undefined;
      }
    }
  }


  onChangeNotes(item, id) {
    for (const data of this.fee_list_cache) {
      if (id === data.school_fee_student_relation_id) {
        data.notes = item ? item.target.value : undefined;
      }
    }
  }

  setApproverAdd(id): any {
    for (const data of this.fee_list_cache) {
      if (id === data.school_fee_student_relation_id) {
        data.user_id_approver_1 = this.data.user_id_approver_1;
        data.user_id_approver_2 = this.data.user_id_approver_2;
      }
    }
  }



  onSave(): void {
    if (this.receiptData.transactionStatus === 'UNPAID') {
      this.addReceiptData(this.receiptData, this.receiptId);
    }
    const transaction = [];
    for (const data of this.fee_list_cache) {
      const updatedData = {
        school_fee_student_relation_id: data.school_fee_student_relation_id,
        new_payment: data.new_payment,
        // total_payment: data.total_payment,
        total_fee: data.total_fee,
        fine: data.fine,
        payment_date: data.payment_date,
        notes: data.notes,
        status: data.status,
        total_payment: +data.total_payment + +data.new_payment,
        user_id_approver_1: data.user_id_approver_1,
        user_id_approver_2: data.user_id_approver_2,
      };
      if (data.new_payment === null || data.new_payment === undefined) {

      } else {
        transaction.push(updatedData);
      }
    }
    this.financeService.addSchoolFeeTransaction(transaction)
      .subscribe(response => {
        if (response.status) {
          this.toaster.success('Successfully Added', code.success.success);
          this.getFeeList();
          this.onCloseModal();
        } else {
          this.toaster.danger(response.message, code.error.error);
        }
      });
  }

  selectEdit(event, rowId) {
    this.setApprover(rowId);
    if (event) {
      if (event.target.checked) {
        this.editArray.set(rowId, rowId);
      } else {
        this.editArray.delete(rowId);
        if (this.allRowsEdit) this.allRowsEdit = false;
      }
    }
    this.cd.detectChanges();
  }
  handleEditAll(event): void {
    if (event) {
      if (event.target.checked) {
        this.allRowsEdit = true;
        this.editArray = new Map(this.data.transaction.map(object => {
          return [object.school_fee_history_id, object.school_fee_history_id];
        }));
      } else {
        this.allRowsEdit = false;
        this.editArray.clear();
      }
    }
    this.cd.detectChanges();
  }


  onChangeNewTotalPayment(item, id) {
    for (const data of this.data.transaction) {
      if (id === data.school_fee_history_id) {
        data.revised_payment = item ?  item.target.value : null;
      }
    }
  }

  onChangeNewPaymentDate(item, id) {
    for (const data of this.data.transaction) {
      if (id === data.school_fee_history_id) {
        data.revised_payment_date = item ? item : undefined;
      }
    }
  }

  setApprover(id): any {
    for (const trans of this.data.transaction) {
      if (+id === +trans.school_fee_history_id) {
        trans.user_id_approver_1 = this.data.user_id_approver_1;
        trans.user_id_approver_2 = this.data.user_id_approver_2;
      }
    }
  }

  onSaveEditTransaction(): void {
    // console.log(this.data.transaction);
    // return;
    this.financeService.editSchoolFeeTransaction(this.data.transaction)
      .subscribe(response => {
        if (response.status) {
          this.toaster.success('Successfully Added', code.success.success);
          this.getFeeList();
          this.onCloseModal();
        } else {
          this.toaster.danger(response.message, code.error.error);
        }
      });
  }

  onSaveExcel(): void {
    const filterObjects: any = {
      academic_year: this.academic_year,
      school_level_id: this.school_level_id,
      school_level_name: this.school_level_name,
      year_level_id: this.year_level_id,
      year_level_name: this.year_level_name,
      class_id: this.class_id,
      class_name: this.class_name,
      category: this.category,
      school_fee_status: this.school_fee_status,
      period_id: this.period_id,
    };
    this.financeService.schoolFeeTransactionExportExcel(filterObjects)
      .subscribe((response) => {
        saveAs(response, 'Finance.xlsx');
        this.ref.markForCheck();
      },
        err => {
          this.toaster.danger(code.error.internal_server_error, code.error.error);
          this.ref.markForCheck();
        });
  }

  openUploadSheet() {
    if (!this.academic_year) {
      return;
    }
    this.authService.getToken().subscribe(res => {
      const data = {
        token: res,
        back_url: window.location.href,
        academic_year: this.academic_year,
        period_id: this.period_id,
        year_level_id: this.year_level_id,
        school_level_id: this.school_level_id ,
        class_id: this.class_id,
        total_payment: null,
      };
      const searchParams = new URLSearchParams(data);
      // window.open(`${environment.spreadsheets.url}/school-fee-transaction.html?${searchParams.toString()}`, '_self');
      window
        .open(`http://localhost:5000/school-fee-transaction.html?${searchParams.toString()}`, '_self');
    });
  }

  onExportPDF(ID) {
    this.financeService.getHTMLtemplate(ID)
      .subscribe((response: any) => {
        if (response.status) {
          const exportData = response.html;

          const form = document.createElement('form');
          form.target = 'view';
          form.method = 'POST';
          form.action = 'https://export.sokrates.xyz/export-pdf';

          for (const i in exportData) {
            if (exportData.hasOwnProperty(i)) {
              const input = document.createElement('input');
              input.type = 'hidden';
              input.name = i;
              input.value = exportData[i];
              // console.log('i', input);
              form.appendChild(input);
            }
          }

          document.body.appendChild(form);
          form.submit();
          window.open('', 'view');

          // window.open(`${this.settingService.getConfig('pdf.url')}/quiz-question`);
        } else {
          this.toaster.warning(code.warning, code.error.error);
        }
      }, error => {
        this.toaster.danger(code.error.internal_server_error);
      });
  }


  onExportPDFDetail(ID) {
    this.financeService.detailSchoolFeeTransaction(ID)
      .subscribe((res: any) => {
        if (res.status) {
          this.data = res.data;
          this.data.totalDiscount = 0;
          for (const rows of res.data.transaction) {
            rows.payment_date = new Date(rows.payment_date).toLocaleDateString('id-ID');
          }
          for (const disc of res.data.discount) {
            this.data.totalDiscount += +disc.discount_amount;
          }
          this.data.total = 0;
          this.data.total = - (+this.data.totalDiscount) + (+res.data.fine) + (+res.data.total_fee);
          this.data.remaining_payment = this.data.total - (+res.data.total_payment);
          this.dataIsAvailable = true;
          this.cd.detectChanges();

          const filterObjects: any = {
            academic_year: this.data.academic_year,
            school_level_id: this.school_level_id,
            year_level_id: this.data.year_level_id,
            class_id: this.data.class_id,
            period_id: this.period_id,
          };


          this.financeService.getHTMLDetail(ID, filterObjects)
            .subscribe((response: any) => {
              if (response.status) {
                const exportData = response.html;

                const form = document.createElement('form');
                form.target = 'view';
                form.method = 'POST';
                form.action = 'https://export.sokrates.xyz/export-pdf';

                for (const i in exportData) {
                  if (exportData.hasOwnProperty(i)) {
                    const input = document.createElement('input');
                    input.type = 'hidden';
                    input.name = i;
                    input.value = exportData[i];
                    // console.log('i', input);
                    form.appendChild(input);
                  }
                }

                document.body.appendChild(form);
                form.submit();
                window.open('', 'view');

                // window.open(`${this.settingService.getConfig('pdf.url')}/quiz-question`);
              } else {
                this.toaster.warning(code.warning, code.error.error);
              }
            },
            );

        } else {
          this.toaster.danger('Failed to retrieve data', 'Error');
          this.dataIsAvailable = false;
        }
      });
  }

  async virtualAccountSync() {
    if (this.loading.virtual_account_sync) {
      return;
    }

    this.loading.virtual_account_sync = true;

    const ids = [];
    const vaArr = [];

    for (const key  of this.selectedRowArray.keys()) {
      const payment = this.fee_list.find(x => x.school_fee_student_relation_id === key);
      if (
        !payment.school_fee_student_relation_id
        || payment.school_fee_status === 'Paid'
        || !payment?.va
      ) {
        continue;
      }
      vaArr.push({
        ...payment.va,
        id: payment.school_fee_student_relation_id,
      });
      ids.push(payment.school_fee_student_relation_id);
    }

    this.financeService
      .paymentVirtualAccountSync({
        tr_school_fee_student_relation_ids: ids,
        vaArr: vaArr,
      })
      .subscribe(res => {
        if (res['error'] === 0) {
          this.toaster.success('[Virtual Account] All Payment synced', 'Success');
        }

        this.loading.virtual_account_sync = false;
        this.allRowsSelected = false;

        this.getFeeList();
      }, err => {
        this.toaster.danger('[Virtual Account] Payment sync Failed', 'Warning');

        this.loading.virtual_account_sync = false;
      });
  }

}
