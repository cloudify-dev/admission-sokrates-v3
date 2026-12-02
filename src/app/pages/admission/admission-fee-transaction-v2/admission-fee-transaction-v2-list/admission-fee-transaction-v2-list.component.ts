import { Component, OnInit, ChangeDetectionStrategy, ViewChild, ChangeDetectorRef, ElementRef } from '@angular/core';
import { AuthService } from '../../../../@core/api/auth.service';
import { AdmissionService } from '../../../../@core/api/admission.service';
import { FormControl, FormGroup, Validators, FormBuilder, FormArray } from '@angular/forms';
import { NbToastrService } from '@nebular/theme';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { code } from '../../../../@core/data/code';
import { PagedData, PageParam } from '../../../../@core/data/page';
import { Observable } from 'rxjs';
import { debounceTime, map } from 'rxjs/operators';
import { SortDirection } from '@swimlane/ngx-datatable';
import { SortableColumn, SortEvent } from '../../../../@theme/directives/sortable-column.directive';
import {
  PERMISSION_ADMISSION_FEE_TRANSACTION_DELETE,
  PERMISSION_ADMISSION_FEE_TRANSACTION_EDIT,
  PERMISSION_ADMISSION_FEE_TRANSACTION_VIEW,
  PERMISSION_ADMISSION_FEE_TRANSACTION_NUMBER_VIEW,
  PERMISSION_ADMISSION_FEE_TRANSACTION_CREATE_INSTALLMENT,
} from '../../../../@core/data/permissions';
import Swal from 'sweetalert2';
import { TranslateService } from '@ngx-translate/core';
import { scrollLayoutToTop } from '../../../../@core/utils/scroll-layout';

@Component({
  selector: 'skr-admission-fee-transaction-v2-list',
  templateUrl: './admission-fee-transaction-v2-list.component.html',
  styleUrls: ['./admission-fee-transaction-v2-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AdmissionFeeTransactionV2ListComponent implements OnInit {

  @ViewChild('dataTable') dataTable: ElementRef;
  @ViewChild('modalEditAdmissionFeePayment') modalEditAdmissionFeePayment;
  @ViewChild('modalCreateInstallment') modalCreateInstallment;

  pageParam = new PageParam({
    sorts: [
      { prop: 'school_location_name', dir: SortDirection.asc },
      { prop: 'batch_name', dir: SortDirection.asc },
      { prop: 'start_datetime', dir: SortDirection.asc },
      { prop: 'end_datetime', dir: SortDirection.asc },
    ],
  });

  permissions = {
    view: PERMISSION_ADMISSION_FEE_TRANSACTION_VIEW,
    delete: PERMISSION_ADMISSION_FEE_TRANSACTION_DELETE,
    edit: PERMISSION_ADMISSION_FEE_TRANSACTION_EDIT,
    numberView: PERMISSION_ADMISSION_FEE_TRANSACTION_NUMBER_VIEW,
    createInstallment: PERMISSION_ADMISSION_FEE_TRANSACTION_CREATE_INSTALLMENT,
  };

  subscription = {
    delete: null,
    table: null,
    save: null,
    detail: null,
    search: null,
    installment: null,
  };

  loading = {
    delete: {},
    table: 0,
    save: false,
    detail: false,
    installment: false,
  };

  form: FormGroup;
  formEdit: FormGroup;
  modalRef;

  error = null;
  rows: Array<any> = [];
  currentPage = 1;
  columns: Array<SortableColumn> = [
    { prop: 'school_location_name', header: 'other.menu_admission.test_schedule.list.school_name', sortable: true },
    { prop: 'candidate_name', header: 'other.menu_admission.test_schedule.add.student_name', sortable: true },
    { prop: 'current_status', header: 'other.menu_admission.candidate.list.all_candidate.current_status', sortable: true },
    { prop: 'fee_name', header: 'other.menu_admission.admission_fee_transaction.fee_name', sortable: true },
    { prop: 'va_number', header: 'other.menu_admission.admission_fee_transaction.va_number', sortable: true },
    { prop: 'bank_code', header: 'other.menu_admission.admission_fee_transaction.bank_code', sortable: true },
    { prop: 'fee_amount_original', header: 'other.menu_admission.admission_fee_transaction.amount', sortable: true },
    { prop: 'total_discount', header: 'other.menu_admission.admission_fee_transaction.total_discount', sortable: true },
    { prop: 'fee_amount', header: 'other.menu_admission.admission_fee_transaction.total_fee_after_discount', sortable: true },
    { prop: 'final_payment_amount', header: 'other.menu_admission.admission_fee_transaction.total_payment', sortable: true },
    { prop: 'status', header: 'Status', sortable: true },
  ];
  row = null;
  search: FormControl = new FormControl(null);

  formInstallment: FormGroup;
  installments: any[] = [];

  datatableHide = false;

  constructor(
    private modal: NgbModal,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private admissionService: AdmissionService,
    public auth: AuthService,
    private fb: FormBuilder,
    private translate: TranslateService,
  ) {

    this.formInstallment = this.fb.group({
      installment_count: ['', Validators.required],
      installments: this.fb.array([]),
    });

  }

  ngOnInit(): void {
    this.initForm();
    this.filter();
    // Trigger the initial load so the list shows data immediately on first render.
    // Previously only filter/search changes called setPage(), leaving the table empty.
    this.setPage(null, true);
  }

  getRowStyle(row) {
    if (row && row.current_status !== 'payment_final_confirmation_waiting' && row.current_status !== 'payment_final_waiting') {
      return { 'background-color': 'red' };
    }
    return {};
  }

  filter(): void {
    if (this.subscription.search) {
      this.subscription.search.unsubscribe();
    }
    this.subscription.search =
      this
        .search
        .valueChanges
        .pipe(debounceTime(1000))
        .subscribe(res => {
          this.setPage(null, true);
        });
  }

  initForm(): void {
    this.form = new FormGroup({
      academic_year: new FormControl(null),
      school_level_id: new FormControl(null),
      school_location_id: new FormControl(null),
      batch_id: new FormControl(null),
      payment_id: new FormControl(null, Validators.required),
      student_name: new FormControl({ value: null, disabled: true }, Validators.required),
      fee_name: new FormControl({ value: null, disabled: true }, Validators.required),
      total_fee: new FormControl(null, Validators.required),
      total_payment: new FormControl({ value: null, disabled: true }, Validators.required),
      remaining_payment: new FormControl({ value: null, disabled: true }, Validators.required),
    });

    this.formEdit = new FormGroup({
      admission_fee_transaction_id: new FormControl({ value: null }, Validators.required),
      fee_relation_id: new FormControl({ value: null }, Validators.required),
      student_name: new FormControl({ value: null }, Validators.required),
      fee_name: new FormControl({ value: null }, Validators.required),
      total_fee_initial: new FormControl(null, Validators.required),
      total_fee_adjusted: new FormControl(null, Validators.required),
      discounts: new FormControl([]),
      total_discount: new FormControl(null),
      total_fee_after_discount: new FormControl(null),
      total_payment: new FormControl({ value: null }, Validators.required),
      remaining_payment: new FormControl({ value: null }, Validators.required),
      candidate_id: new FormControl({ value: null }, Validators.required),
      va_number: new FormControl({ value: null }),
      bank_code: new FormControl({ value: null }),
      type_va: new FormControl({ value: null }),
    });
  }

  onChangeAcademicYear(item: any): void {
    this.form.controls['academic_year'].setValue(item ? item.academic_year_val : null);

    this.form.controls['school_level_id'].setValue(null);
    this.form.controls['school_location_id'].setValue(null);
    this.form.controls['batch_id'].setValue(null);
    this.setPage(null, true);
  }

  onChangeSchoolLevelRelation(item: any): void {
    this.form.controls['school_level_id'].setValue(item ? +item.school_level_id : null);
    this.form.controls['school_location_id'].setValue(item ? +item.school_location_id : null);

    this.form.controls['batch_id'].setValue(null);
    this.setPage(null, true);
  }

  onChangeBatch(item: any): void {
    this.form.controls['batch_id'].setValue(item ? +item.batch_id : null);
    this.setPage(null, true);
  }

  onClickEdit(rowId: number): void {
    this.row = this.rows[rowId];
    this.patchValue();

    // this.getDetail(paymentId);
    this.modalRef = this.modal.open(this.modalEditAdmissionFeePayment, {
      centered: true,
      backdrop: 'static',
      keyboard: false,
      size: 'xl',
    });
  }

  // getDetail(paymentId: number): void {
  //   if (this.subscription.detail) {
  //     this.subscription.detail.unsubscribe();
  //   }

  //   this.loading.detail = true;
  //   this.subscription.detail =
  //     this
  //       .admissionService
  //       .getAdmissionFeeDetailPayment(paymentId)
  //       .subscribe(res => {
  //         if (res.status) {
  //           this.row = res.data;
  //           this.patchValue();
  //         } else {
  //           this.toastr.danger(res.message, code.error.error);
  //         }
  //         this.loading.detail = false;
  //         this.ref.detectChanges();
  //       }, err => {
  //         this.toastr.danger(code.error.internal_server_error, code.error.error);
  //         this.loading.detail = false;
  //         this.ref.detectChanges();
  //       });
  // }

  patchValue(): void {
    this.formEdit.patchValue({
      admission_fee_transaction_id: this.row.admission_fee_transaction_id,
      fee_relation_id: this.row.fee_relation_id,
      student_name: this.row.candidate_name,
      fee_name: this.row.fee_name,
      total_fee_initial: this.row.fee_amount_original ? this.row.fee_amount_original : 0,
      total_fee_adjusted: this.row.fee_amount_original ? this.row.fee_amount_original : null,
      total_discount: this.row.total_discount ? this.row.total_discount : 0,
      discounts: this.row.discounts,
      total_fee_after_discount: +this.row.fee_amount_original - +this.row.total_discount,
      total_payment: this.row.final_payment_amount,

      candidate_id: this.row.candidate_id,
      va_number: this.row.va_number,
      bank_code: this.row.bank_code,
      type_va: this.row.type_va,
    });
  }

  calculateLiveDiscount() {
    let totalFeeAdjusted = this.formEdit.get('total_fee_adjusted').value;
    let totalDiscount = 0;

    this.formEdit.get('discounts').value.forEach((discount: any) => {
      if (discount.discount_type === true) {
        const discountValue = totalFeeAdjusted * (+discount.discount_value / 100);
        totalDiscount += discountValue;
        this.formEdit.get('total_discount').setValue(totalDiscount);

        totalFeeAdjusted -= discountValue;
        this.formEdit.get('total_fee_after_discount').setValue(totalFeeAdjusted);
      } else {
        totalDiscount += +discount.discount_value;
        this.formEdit.get('total_discount').setValue(totalDiscount);

        totalFeeAdjusted -= +discount.discount_value;
        this.formEdit.get('total_fee_after_discount').setValue(totalFeeAdjusted);
      }
    });
  }

  onTypeAdjustedTotalFee(value: any) {
    if (value === null) {
      this.formEdit.get('total_discount').setValue(+this.row.total_discount);
      this.formEdit.get('total_fee_after_discount').setValue(+this.row.fee_amount_original - +this.row.total_discount);
    } else {
      this.formEdit.get('total_fee_after_discount').setValue(+value - this.formEdit.get('total_discount').value);

      // hitung diskon secara live kalau ada data diskon
      if (this.formEdit.get('discounts').value.length > 0) {
        this.calculateLiveDiscount();
      }
    }

    // value = value.replace(/[^0-9]/g, '');

    // if (value === '') {
    // const totalFeeInitialCleaned = this.formEdit.get('total_fee_initial').value.replace(/[^0-9]/g, '');
    // const totalDiscountCleaned = this.formEdit.get('total_discount').value.replace(/[^0-9]/g, '');
    //   this.formEdit.get('total_fee_after_discount').setValue(this.formatCurrency((parseInt(totalFeeInitialCleaned) - parseInt(totalDiscountCleaned)).toString()));

    //   this.formEdit.get('total_fee_adjusted').setValue(null);
    // } else {
    //   this.formEdit.get('total_fee_after_discount').setValue(this.formatCurrency((parseInt(value) - parseInt(this.formEdit.get('total_discount').value.replace(/[^0-9]/g, ''))).toString()));

    //   this.formEdit.get('total_fee_adjusted').setValue(this.formatCurrency(parseInt(value).toString()));
    // }
  }

  // async forceNumber(formValue: any) {
  //   // ubah semua nominal jadi number
  //   formValue.total_fee_initial = formValue.total_fee_initial === null ? null : parseInt(formValue.total_fee_initial.toString().replace(/[^0-9]/g, ''));
  //   formValue.total_fee_adjusted = formValue.total_fee_adjusted === null ? null : parseInt(formValue.total_fee_adjusted.toString().replace(/[^0-9]/g, ''));
  //   formValue.total_discount = formValue.total_discount === null ? null : parseInt(formValue.total_discount.toString().replace(/[^0-9]/g, ''));
  //   formValue.total_payment = formValue.total_payment === null ? null : parseInt(formValue.total_payment.toString().replace(/[^0-9]/g, ''));
  //   formValue.total_fee_after_discount = formValue.total_fee_after_discount === null ? null : parseInt(formValue.total_fee_after_discount.toString().replace(/[^0-9]/g, ''));

  //   return formValue;
  // }

  async validateInputs() {
    const result = {
      status: false,
      message_html: '',
    };

    const formEditValue = this.formEdit.value;

    // ubah semua nominal jadi number
    // formEditValue = await this.forceNumber(formEditValue);

    if (formEditValue.total_fee_adjusted === null) {
      result.message_html = `
        <strong>Please fill in the required input(s)!</strong><br>
        Required: Adjusted Total Fee (Total Biaya yang Disesuaikan)
      `;

      return result;
    } else if (formEditValue.total_fee_adjusted - formEditValue.total_discount < 0) {
      result.message_html = `
        Total Fee after Discount must be 0 or above!
      `;

      return result;
    } else if (formEditValue.total_fee_adjusted - formEditValue.total_discount < formEditValue.total_payment) {
      result.message_html = `
        Total Fee after Discount must be equal or more than Total Payment!
      `;

      return result;
    }

    result.status = true;
    result.message_html = 'success';

    return result;
  }

  async onSave(): Promise<void> {
    if (this.subscription.save) {
      this.subscription.save.unsubscribe();
    }

    // validasi dulu
    const validationResult = await this.validateInputs();

    if (validationResult.status === true) {
      const formEditValue = this.formEdit.value;

      // ubah semua nominal jadi number
      // formEditValue = await this.forceNumber(formEditValue);

      this.loading.save = true;
      this.subscription.save =
        this
          .admissionService
          .updateFeeRelationV2({
            ...this.row,
            ...formEditValue,
          })
          .subscribe(res => {
            if (res.status) {
              this.toastr.success(code.success.data_updated, code.success.success);
              this.modal.dismissAll();
              this.setPage(null, true);
              this.ref.detectChanges();
            } else {
              this.toastr.danger(res.message, code.error.error);
            }
            this.loading.save = false;
            this.ref.detectChanges();
          }, err => {
            this.toastr.danger(code.error.internal_server_error, code.error.error);
            this.loading.save = false;
            this.ref.detectChanges();
          });
    } else {
      Swal.fire({
        icon: 'warning',
        title: 'Warning!',
        html: validationResult.message_html,
      });
    }
  }

  formatAmount(value: any): string {
    if (value === null || value === undefined) {
      return '';
    }
    if (this.auth.userPermission[this.permissions.numberView]) {
      return 'Rp' + Number(value).toLocaleString('id-ID');
    }
    return 'Rp. ' + '*'.repeat(value.toString().length - 1) + value.toString().slice(-1);
  }

  onSort(event: SortEvent) {
    this.pageParam.sorts = [
      { prop: event.prop, dir: event.dir === SortDirection.desc ? SortDirection.desc : SortDirection.asc },
    ];
    // get data & reset page
    this.setPage(1, true);
  }

  setPage(pageNumber: number = 1, reset: boolean = false) {
    pageNumber = reset ? 1 : (pageNumber || this.currentPage || 1);
    if (reset) {
      this.datatableHide = true;
      this.loading.table = 0;
      this.pageParam.resetPage(50);
      this.rows = [];
      this.currentPage = 1;
    }

    this.currentPage = pageNumber;
    this.pageParam.page_number = pageNumber - 1;
    this.pageParam.size = 50;
    this.pageParam.offset = (pageNumber - 1) * 15;

    this.loading.table++;
    this.ref.detectChanges();

    this.getTransactions()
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
    scrollLayoutToTop();
  }

  getTransactions(): Observable<PagedData<any>> {
    return this.admissionService.admissionFeeTransactionsV2({
      ...PageParam.encode(this.pageParam),
      search: this.search.value,
      academic_year: this.form.value.academic_year || null,
      school_level_id: this.form.value.school_level_id || null,
      school_location_id: this.form.value.school_location_id || null,
      batch_id: this.form.value.batch_id || null,
    })
      .pipe(
        map(i => {
          if (i.status) {
            // Sort data to prioritize 'payment_final_waiting' and 'payment_final_confirmation_waiting'
            const sortedData = i.data.sort((a, b) => {
              const statusOrder = ['payment_final_waiting', 'payment_final_confirmation_waiting'];
              const aIndex = statusOrder.indexOf(a.current_status);
              const bIndex = statusOrder.indexOf(b.current_status);

              if (aIndex === -1 && bIndex === -1) {
                return 0; // Both statuses are not in the priority list
              }
              if (aIndex === -1) {
                return 1; // 'a' is not in the priority list, 'b' is
              }
              if (bIndex === -1) {
                return -1; // 'b' is not in the priority list, 'a' is
              }
              return aIndex - bIndex; // Both are in the priority list, sort by their order
            });

            return {
              data: sortedData,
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

  onInstallmentCountChange(event: any): void {
    const count = event.target.value;
    if (count > 10) {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: this.translate.instant('main.installment_count_cannot_exceed_10'),
      });
      this.formInstallment.get('installment_count').setValue(null);
      return;
    }

    this.installments = Array.from({ length: count }, (_, i) => i);
    const installmentArray = this.formInstallment.get('installments') as FormArray;
    installmentArray.clear();
    for (let i = 0; i < count; i++) {
      installmentArray.push(this.fb.group({
        ['installment_nominal_' + i]: ['', Validators.required],
        ['due_date_' + i]: ['', Validators.required],
      }));
    }

    this.ref.detectChanges();
  }

  onClickCreateInstallment(rowIndex: number): void {
    this.installments = [];
    this.row = this.rows[rowIndex];

    this.formInstallment.patchValue({
      installment_count: null,
    });

    const installmentArray = this.formInstallment.get('installments') as FormArray;
    installmentArray.clear();

    this.modalRef = this.modal.open(this.modalCreateInstallment, {
      centered: true,
    });

    this.ref.detectChanges();
  }

  formatCurrency(value: string): string {
    if (!value) {
      return '';
    }

    let formattedValue = 'Rp' + value.replace(/\B(?=(\d{3})+(?!\d))/g, ',');

    const isNegative = formattedValue.includes('-');

    if (isNegative) {
      formattedValue = formattedValue.replace(/-/g, '');
      formattedValue = '-'.concat(formattedValue);
    }

    return formattedValue;
  }

  onNominalChange(event: any, index: number): void {
    const value = event.target.value.replace(/[^0-9]/g, '');
    const formattedValue = this.formatCurrency(value);
    const controlName = 'installment_nominal_' + index;
    const installmentArray = this.formInstallment.get('installments') as FormArray;
    const control = installmentArray.at(index).get(controlName);
    if (control) {
      control.setValue(formattedValue, { emitEvent: false });
    }

    // Validasi jumlah nominal
    const totalNominal = installmentArray.controls.reduce((sum, group) => {
      const nominalControl = group.get(controlName);
      const nominalValue = nominalControl ? parseInt(nominalControl.value.replace(/[^0-9]/g, ''), 10) : 0;
      return sum + nominalValue;
    }, 0);

    const remainingAmount = parseInt(this.row.fee_amount, 10) - parseInt(this.row.final_payment_amount, 10);

    if (control && this.row && totalNominal > remainingAmount) {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: this.translate.instant('main.total_nominal_cannot_exceed_remaining_amount'),
      });
      control.setValue(null);

      this.ref.detectChanges();
    }
  }

  onSaveInstallment(): void {
    if (this.subscription.installment) {
      this.subscription.installment.unsubscribe();
    }

    const data = {
      ...this.formInstallment.value,
      ...this.row,
    };

    this.loading.installment = true;
    this.subscription.installment = this.admissionService.createInstallment(data).subscribe(res => {
      if (res.status) {
        Swal.fire({
          icon: 'success',
          title: 'Success',
          text: this.translate.instant('main.installment_created'),
        }).then((result) => {
          if (result.isConfirmed) {
            this.modalRef.close();
            this.setPage(null, true);

            this.ref.detectChanges();
          }
        });
      } else {
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: res.message,
        });
      }
      this.loading.installment = false;
      this.ref.detectChanges();
    }, err => {
      this.toastr.danger(code.error.internal_server_error, code.error.error);
      this.loading.installment = false;
      this.ref.detectChanges();
    });
  }

}
