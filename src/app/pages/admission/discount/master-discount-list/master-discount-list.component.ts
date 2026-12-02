import { Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef, ViewChild, ElementRef } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../../../@core/api/auth.service';
import { NbToastrService } from '@nebular/theme';
import { code } from '../../../../@core/data/code';
import { PageParam } from '../../../../@core/data/page';
import { SortDirection } from '@swimlane/ngx-datatable';
import { SortableColumn, SortEvent } from '../../../../@theme/directives/sortable-column.directive';
import { Subscription } from 'rxjs';
import { debounceTime, map } from 'rxjs/operators';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { FinanceService } from '../../../../@core/api/finance.service';
import swal from 'sweetalert2';
import {
  PERMISSION_ADMISSION_DISCOUNT_MASTER_ADD,
  PERMISSION_ADMISSION_DISCOUNT_MASTER_DELETE,
  PERMISSION_ADMISSION_DISCOUNT_MASTER_EDIT,
  PERMISSION_ADMISSION_DISCOUNT_MASTER_VIEW,
} from '../../../../@core/data/permissions';
import { scrollLayoutToTop } from '../../../../@core/utils/scroll-layout';

@Component({
  selector: 'skr-master-discount-list',
  templateUrl: './master-discount-list.component.html',
  styleUrls: ['./master-discount-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MasterDiscountListComponent implements OnInit {
  @ViewChild('dataTable') dataTable: ElementRef;
  @ViewChild('templateAddMasterDiscount') modalTemplateAddMasterDiscount: any;
  @ViewChild('templateEditMasterDiscount') modalTemplateEditMasterDiscount: any;

  pageParam = new PageParam({
    sorts: [
      { prop: 'discount_name', dir: SortDirection.asc },
      { prop: 'discount_type', dir: SortDirection.asc },
      { prop: 'discount_value', dir: SortDirection.asc },
    ],
  });

  loading = {
    view: false,
    save: false,
    delete: {},
    edit: false,
    page: 0,
    buttonStatus: {},
    buttonEdit: {},
    checkParticipant: {},
  };

  subscription = {
    list: null,
    save: null,
    delete: null,
    check: null,
    search: null,
  };

  permissions = {
    add: PERMISSION_ADMISSION_DISCOUNT_MASTER_ADD,
    edit: PERMISSION_ADMISSION_DISCOUNT_MASTER_EDIT,
    delete: PERMISSION_ADMISSION_DISCOUNT_MASTER_DELETE,
    view: PERMISSION_ADMISSION_DISCOUNT_MASTER_VIEW,
  };

  masterDiscountValidation = {
    school_location_id_touched: false,
  };

  editing = false;

  error = null;
  rows: Array<any> = [];
  currentPage = 1;
  columns: Array<SortableColumn> = [
    { prop: 'school_location_name', header: 'other.menu_admission.master_discount.school_location', sortable: false },
    { prop: 'discount_name', header: 'other.menu_admission.master_discount.discount_name', sortable: true },
    { prop: 'discount_type', header: 'other.menu_admission.master_discount.discount_type', sortable: true },
    { prop: 'discount_value', header: 'other.menu_admission.master_discount.discount_value', sortable: true },
  ];
  search: FormControl = new FormControl(null);
  searchSubscription: Subscription;
  masterDiscountForm: FormGroup;
  modalRef;
  participants: Array<any>;

  discounts = [
    {
      id: true,
      value: 'Percentage',
    },
    {
      id: false,
      value: 'Nominal',
    },
  ];

  datatableHide = false;

  constructor(
    public auth: AuthService,
    private modal: NgbModal,
    private financeService: FinanceService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.initMasterDiscountForm();
    this.filter();
    // Trigger the initial load so the list shows data immediately on first render.
    // Previously only filter/search changes called setPage(), leaving the table empty.
    this.setPage(null, true);
  }

  filter(): void {
    if (this.subscription.search) {
      this.subscription.search.unsubscribe();
    }

    this.subscription.search = this.search.valueChanges.pipe(debounceTime(1000)).subscribe((res) => {
      this.setPage(null, true);
    });
  }

  getMasterDiscounts() {
    return this.financeService
      .admissionMasterDiscountList({
        ...PageParam.encode(this.pageParam),
        school_location_id: this.masterDiscountForm.get('school_location_id').value,
        search: this.search.value,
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

  initMasterDiscountForm(): void {
    this.masterDiscountForm = new FormGroup({
      discount_id: new FormControl(null),
      school_location_id: new FormControl(null, [Validators.required]),
      discount_name: new FormControl(null, [Validators.required]),
      discount_type: new FormControl(true, [Validators.required]),
      discount_value: new FormControl(null, [Validators.required, Validators.pattern(/^\d+$/)]),
    });

    this.masterDiscountForm.get('discount_type').valueChanges.subscribe((value: boolean) => {
      this.discountValueValidators(value);
    });

    // Initialize validation
    this.discountValueValidators(this.masterDiscountForm.get('discount_type').value);
  }

  onChangeSchoolLevelAndLocation(item: any) {
    this.masterDiscountForm.controls['school_location_id'].markAsTouched();
    this.masterDiscountValidation.school_location_id_touched = true;
    this.masterDiscountForm.controls['school_location_id'].setValue(item ? item.school_location_id : null);

    this.setPage(null, true);
  }

  discountValueValidators(isControl1True: boolean) {
    const discountValue = this.masterDiscountForm.get('discount_value');
    if (isControl1True) {
      discountValue.setValidators([Validators.required, Validators.pattern(/^\d+$/), Validators.max(100)]);
    } else {
      discountValue.setValidators([Validators.required, Validators.pattern(/^\d+$/)]);
    }
    discountValue.updateValueAndValidity();
  }

  onSort(event: SortEvent) {
    if (!event) {
      return;
    }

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
      this.loading.page = 0;
      this.pageParam.resetPage(50);
      this.rows = [];
      this.currentPage = 1;
    }

    this.currentPage = pageNumber;
    this.pageParam.page_number = pageNumber - 1;
    this.pageParam.size = 50;
    this.pageParam.offset = (pageNumber - 1) * 15;

    this.loading.page++;
    this.ref.detectChanges();

    this.getMasterDiscounts().subscribe(
      (pagedData) => {
        if (!pagedData) {
          this.loading.page--;
          this.ref.detectChanges();
          return;
        }

        // update total count
        this.pageParam.total_elements = pagedData.page.total_elements;

        // replace rows with current page data
        this.rows = pagedData.data || [];

        this.loading.page--;

        this.datatableHide = false;

        // detect changes
        this.ref.detectChanges();

        this.scrollTableToTop();
      },
      (error) => {
        this.datatableHide = false;

        this.loading.page--;
        // detect changes
        this.ref.detectChanges();
      },
    );
  }

  scrollTableToTop(): void {
    scrollLayoutToTop();
  }

  onClickAddMasterDiscount() {
    this.editing = false;

    this.masterDiscountForm.get('discount_id').patchValue(null);
    this.masterDiscountForm.get('discount_name').patchValue(null);
    this.masterDiscountForm.get('discount_type').patchValue(true);
    this.masterDiscountForm.get('discount_value').patchValue(null);

    this.modalRef = this.modal.open(this.modalTemplateAddMasterDiscount, {
      ariaLabelledBy: 'modal-basic-title',
      keyboard: false,
      backdrop: 'static',
      size: 'lg',
    });
  }

  edit(discountId): void {
    if (this.subscription.save) {
      this.subscription.save.unsubscribe();
    }
    this.loading.save = true;

    this.subscription.save = this.financeService.admissionMasterDiscountDetail(discountId).subscribe(
      (res) => {
        if (res.status) {
          this.masterDiscountForm.get('discount_id').patchValue(discountId);
          this.masterDiscountForm.get('school_location_id').patchValue(res.data.school_location_id);
          this.masterDiscountForm.get('discount_name').patchValue(res.data.discount_name);
          this.masterDiscountForm.get('discount_type').patchValue(res.data.discount_type);
          this.masterDiscountForm.get('discount_value').patchValue(res.data.discount_value);
          this.editing = true;
          this.modalRef = this.modal.open(this.modalTemplateEditMasterDiscount, {
            ariaLabelledBy: 'modal-basic-title',
            keyboard: false,
            backdrop: 'static',
            size: 'lg',
          });
        } else {
          this.toastr.danger(res.message, code.error.error);
          if (res.data && res.data.pop_up) {
            swal.fire({
              icon: 'error',
              title: 'Oops...',
              text: res.message,
              // footer: '<a href>Why do I have this issue?</a>'
            });
          }
        }
        this.loading.save = false;
        this.ref.detectChanges();
      },
      (err) => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.save = false;
        this.ref.detectChanges();
      },
    );
  }

  delete(discountId): void {
    this.loading.delete[discountId] = true;
    this.subscription.delete = this.financeService.admissionMasterDiscountDelete(discountId).subscribe(
      (res) => {
        if (res.status) {
          this.toastr.success(code.success.data_saved, code.success.success);
          this.closeModal();
          this.setPage(null, true);
        } else {
          this.toastr.danger(res.message, code.error.error);
          if (res.data && res.data.pop_up) {
            swal.fire({
              icon: 'error',
              title: 'Oops...',
              text: res.message,
              // footer: '<a href>Why do I have this issue?</a>'
            });
          }
        }
        this.loading.delete[discountId] = false;
        this.ref.detectChanges();
      },
      (err) => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.delete[discountId] = false;
        this.ref.detectChanges();
      },
    );
  }

  submit(): void {
    if (this.subscription.save) {
      this.subscription.save.unsubscribe();
    }
    this.loading.save = true;
    if (this.editing === false) {
      this.subscription.save = this.financeService
        .admissionMasterDiscountCreate(this.masterDiscountForm.value)
        .subscribe(
          (res) => {
            if (res.status) {
              this.toastr.success(code.success.data_saved, code.success.success);
              this.closeModal();
              this.setPage(null, true);
            } else {
              this.toastr.danger(res.message, code.error.error);
              if (res.data && res.data.pop_up) {
                swal.fire({
                  icon: 'error',
                  title: 'Oops...',
                  text: res.message,
                  // footer: '<a href>Why do I have this issue?</a>'
                });
              }
            }
            this.loading.save = false;
            this.ref.detectChanges();
          },
          (err) => {
            this.toastr.danger(code.error.internal_server_error, code.error.error);
            this.loading.save = false;
            this.ref.detectChanges();
          },
        );
    } else {
      this.subscription.save = this.financeService
        .admissionMasterDiscountUpdate(this.masterDiscountForm.value)
        .subscribe(
          (res) => {
            if (res.status) {
              this.toastr.success(code.success.data_saved, code.success.success);
              this.closeModal();
              this.setPage(null, true);
            } else {
              this.toastr.danger(res.message, code.error.error);
              if (res.data && res.data.pop_up) {
                swal.fire({
                  icon: 'error',
                  title: 'Oops...',
                  text: res.message,
                  // footer: '<a href>Why do I have this issue?</a>'
                });
              }
            }
            this.loading.save = false;
            this.ref.detectChanges();
          },
          (err) => {
            this.toastr.danger(code.error.internal_server_error, code.error.error);
            this.loading.save = false;
            this.ref.detectChanges();
          },
        );
    }
  }

  closeModal(): void {
    this.modal.dismissAll();
  }
}
