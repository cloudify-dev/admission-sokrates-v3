import { Component, OnInit, OnDestroy, ChangeDetectionStrategy, ChangeDetectorRef, ViewChild } from '@angular/core';
import {
  PERMISSION_ADMISSION_DISCOUNT_MAPPING_ADD,
  PERMISSION_ADMISSION_DISCOUNT_MAPPING_DELETE,
  PERMISSION_ADMISSION_DISCOUNT_MAPPING_EDIT,
  PERMISSION_ADMISSION_DISCOUNT_MAPPING_VIEW,
} from '../../../../@core/data/permissions';
import { FormControl, FormGroup } from '@angular/forms';
import { AdmissionService } from '../../../../@core/api/admission.service';
import { NbToastrService } from '@nebular/theme';
import { AuthService } from '../../../../@core/api/auth.service';
import { code } from '../../../../@core/data/code';
import { PagedData, PageInfo, PageParam } from '../../../../@core/data/page';
import { AdmissionCandidateModel } from '../../../../@core/data/admission-candidate';
import { Observable, Subscription } from 'rxjs';
import { debounceTime, map } from 'rxjs/operators';
import { SortDirection, SortType } from '@swimlane/ngx-datatable';
import { FinanceService } from '../../../../@core/api/finance.service';
import { ActivatedRoute, Router } from '@angular/router';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import swal from 'sweetalert2';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'skr-mapping-discount-v2',
  templateUrl: './mapping-discount-v2.component.html',
  styleUrls: ['./mapping-discount-v2.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MappingDiscountV2Component implements OnInit, OnDestroy {
  @ViewChild('tableCandidateList') table: any;
  @ViewChild('modalTableAddDiscount') modalTableAddDiscount: any;
  @ViewChild('modalTableShowFeeRelation') modalTableShowFeeRelation: any;

  pageParam = new PageParam({
    sorts: [
      { prop: 'school_location_name', dir: SortDirection.asc },
      { prop: 'username', dir: SortDirection.asc },
      { prop: 'candidate_name', dir: SortDirection.asc },
      { prop: 'gender', dir: SortDirection.asc },
      { prop: 'date_of_birth', dir: SortDirection.asc },
      { prop: 'current_status', dir: SortDirection.asc },
      { prop: 'participant_category', dir: SortDirection.asc },
    ],
  });

  sortType = SortType;

  loading = {
    candidateList: 0,
    discountList: [],
    submit: false,
    relation: false,
    save_discount: [],
    check_payment_integration: false,
  };

  subscriber = {
    discount_list: null,
    submit: null,
    relation: null,
  };

  searchSubscription: Subscription;

  error = {
    academic_year: 'Please select Academic Year',
    no_data_found: 'No Data Found!',
    list: null,
  };

  permissions = {
    add: PERMISSION_ADMISSION_DISCOUNT_MAPPING_ADD,
    edit: PERMISSION_ADMISSION_DISCOUNT_MAPPING_EDIT,
    delete: PERMISSION_ADMISSION_DISCOUNT_MAPPING_DELETE,
    view: PERMISSION_ADMISSION_DISCOUNT_MAPPING_VIEW,
  };

  paramForm: FormGroup;
  search: FormControl = new FormControl(null);
  rows: Array<any> = [];
  cache = [];
  open = false;
  candidateId = null;
  modalRef;

  feeRelations = [];
  totalRemaining = 0;
  isCompleted = false;
  isTotallyPaid = false;

  paymentIntegrationData = null;
  isPaymentGateway = false;
  integrations = [];
  isVaActive = false;
  bankCode = null;

  discounts = [];
  editing = false;

  discountCandidate = null;

  summary = false;
  activeFeeRelation = null;

  tempDiscountOrder = [];
  activeFeeIndex = null;

  datatableHide = false;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    public authService: AuthService,
    public admissionService: AdmissionService,
    public financeService: FinanceService,
    private translate: TranslateService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private modal: NgbModal,
  ) { }

  ngOnInit(): void {
    this.initParamForm();
    this.filter();
    this.checkPaymentIntegration();
  }

  ngOnDestroy() {
    this.modal.dismissAll();
  }

  filter(): void {
    if (this.searchSubscription) {
      this.searchSubscription.unsubscribe();
    }
    this.searchSubscription = this.search.valueChanges.pipe(debounceTime(1000)).subscribe((res) => {
      this.setPage(null, true);
    });
  }

  initParamForm() {
    this.paramForm = new FormGroup({
      academic_year: new FormControl(null),
      school_level_id: new FormControl(null),
      school_level_name: new FormControl(null),
      school_location_id: new FormControl(null),
      school_location_name: new FormControl(null),
      batch_id: new FormControl(null),
      batch_name: new FormControl(null),
      search: new FormControl(null),
    });
  }

  onChangeAcademicYear(item): void {
    this.paramForm.controls['academic_year'].setValue(item ? item.academic_year_val : null);

    this.paramForm.controls['school_location_id'].setValue(null);
    this.paramForm.controls['school_location_name'].setValue(null);
    this.paramForm.controls['school_level_id'].setValue(null);
    this.paramForm.controls['school_level_name'].setValue(null);
    this.paramForm.controls['batch_id'].setValue(null);
    this.paramForm.controls['batch_name'].setValue(null);

    this.setPage(null, true);
  }

  onChangeSchoolLevelAndLocation(item) {
    this.paramForm.controls['school_location_id'].markAsTouched();
    this.paramForm.controls['school_location_id'].setValue(item ? item.school_location_id : null);
    this.paramForm.controls['school_location_name'].setValue(item ? item.school_location_name : null);

    this.paramForm.controls['school_level_id'].markAsTouched();
    this.paramForm.controls['school_level_id'].setValue(item ? item.school_level_id : null);
    this.paramForm.controls['school_level_name'].setValue(item ? item.school_level_name : null);

    this.paramForm.controls['batch_id'].setValue(null);
    this.paramForm.controls['batch_name'].setValue(null);

    this.setPage(null, true);
  }

  onChangeBatch(item): void {
    this.paramForm.controls['batch_id'].setValue(item ? item.batch_id : null);
    this.paramForm.controls['batch_name'].setValue(item ? item.batch_name : null);

    this.setPage(null, true);
  }

  getCandidateListV2(): Observable<PagedData<AdmissionCandidateModel>> {
    return this.admissionService
      .candidateListV2({
        ...PageParam.encode(this.pageParam),
        search: this.search.value,
        academic_year: this.paramForm.value.academic_year,
        school_location_id: this.paramForm.value.school_location_id,
        school_level_id: this.paramForm.value.school_level_id,
        batch_id: this.paramForm.value.batch_id,
        step: 'Discount',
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
            this.error.list = i.message;
            this.toastr.danger(i.message, code.error.error);
          }
        }),
      );
  }

  setPageSort($event) {
    if (!$event) {
      return;
    }
    // set sorting
    this.pageParam.sorts = $event.sorts;
    // get data & reset page
    this.setPage(null, true);
  }

  setPage(pageInfo: PageInfo = null, reset: boolean = false, openDetail = false) {
    if (!this.paramForm.controls['academic_year'].value) {
      return;
    }
    if (reset) {
      this.datatableHide = true;
      this.loading.candidateList = 0;
      // reset Page
      pageInfo = this.pageParam.resetPage(this.table?.pageSize);
      this.rows = [];
      this.cache = [];
    }
    // current page number is determined by last call to setPage

    this.pageParam.fromPageInfo(pageInfo);

    const tempRows = this.rows.slice(this.pageParam.offset, this.pageParam.size * (this.pageParam.page_number + 1));
    if (tempRows.some((value) => !value) && this.loading.candidateList === 0) {
      this.cache[this.pageParam.page_number] = false;
    }

    // don't load same data twice
    if (this.cache[this.pageParam.page_number]) {
      return;
    }
    this.cache[this.pageParam.page_number] = true;

    // counter of pages loading
    this.loading.candidateList++;
    this.ref.detectChanges();

    this.getCandidateListV2().subscribe(
      (pagedData) => {
        if (!pagedData) {
          this.loading.candidateList--;
          this.ref.detectChanges();
          return;
        }

        // update total count
        this.pageParam.total_elements = pagedData.page.total_elements;

        // create array to store data if missing
        if (!this.rows || this.rows.length === 0) {
          // length should be total count
          this.rows = new Array<AdmissionCandidateModel>(pagedData.page.total_elements || 0);
        }

        // calc starting index
        const start = pagedData.page.offset - pagedData.page.size;
        // add new items in correct position
        const rows = [...this.rows];
        // Insert new rows into correct position
        rows.splice(start, pagedData.page.size, ...pagedData.data);
        // Set rows to our new rows for display
        this.rows = rows;

        this.loading.candidateList--;

        this.datatableHide = false;

        // detect changes
        this.ref.detectChanges();

        if (openDetail) {
          this.getCandidateFeeRelationV2(this.discountCandidate.row, this.discountCandidate.index, true);
        }
      },
      (error) => {
        this.datatableHide = false;
        this.cache[this.pageParam.page_number] = false;
        this.loading.candidateList--;
        // detect changes
        this.ref.detectChanges();
      },
    );
  }

  openModal(): void {
    this.open = !this.open;
  }

  closeModal(item) {
    this.open = !item;
  }

  onDetailCandidate(row): void {
    this.router.navigate([`../../candidate-v2/information-v2/${row.candidate_id}/profile`], { relativeTo: this.route });
  }

  onAddDiscount(feeIndex, feeRelation: any, edit = false, feeSelectedDiscount = null) {
    this.loading.discountList[feeIndex] = true;
    this.tempDiscountOrder = [];

    this.activeFeeRelation = feeRelation;
    this.activeFeeRelation.after_discount = feeRelation.before_discount;
    this.activeFeeRelation.total_payment = feeRelation.total_payment;

    this.editing = edit;
    this.activeFeeIndex = feeIndex;

    this.candidateId = this.discountCandidate.row.candidate_id;
    this.subscriber.discount_list = this.financeService
      .admissionDiscountSelectList({
        school_location_id: this.discountCandidate.row.enroll_school_location_id,
      })
      .subscribe(
        (response) => {
          if (response.status) {
            this.discounts = response.data;
            if (edit === true) {
              feeSelectedDiscount.forEach((i) => {
                const index = this.discounts.findIndex((j) => +i.discount_id === +j.discount_id);
                this.discounts[index].checked = index !== -1;
                if (this.discounts[index].checked === true) {
                  this.discounts[index].order = this.tempDiscountOrder.length;
                  this.tempDiscountOrder.push(this.discounts[index]);
                }
              });
              this.calculateDiscount();
            }

            this.modalRef = this.modal.open(this.modalTableAddDiscount, {
              ariaLabelledBy: 'modal-basic-title',
              size: 'lg',
              centered: true,
            });
            this.ref.detectChanges();
          }
          this.loading.discountList[feeIndex] = false;
          this.ref.detectChanges();
        },
        (error) => {
          this.error.list = error.message;
          this.toastr.danger(error.message, code.error.error);
          this.ref.detectChanges();
        },
      );
  }

  onCheckDiscount(item, index: number): void {
    this.discounts[index].checked = item;
    if (item === true) {
      this.discounts[index].order = this.tempDiscountOrder.length;
      this.tempDiscountOrder.push(this.discounts[index]);
    } else {
      this.discounts[index].order = null;
      const tempDiscountIndex = this.tempDiscountOrder.indexOf(this.discounts[index]);
      this.tempDiscountOrder.splice(tempDiscountIndex, 1);
    }

    let counter = 0;
    this.tempDiscountOrder.forEach((discount) => {
      if (discount !== null) {
        discount.order = counter++;
      }
    });

    const temp = this.calculateDiscount();
    if (this.discounts[index].checked) {
      this.discounts[index].success = temp;
    }
  }

  close(): void {
    this.modal.dismissAll();
  }

  calculateDiscount() {
    this.activeFeeRelation.after_discount = this.activeFeeRelation.before_discount;

    this.tempDiscountOrder.forEach((discount) => {
      if (discount.discount_type === false) {
        this.activeFeeRelation.after_discount = this.activeFeeRelation.after_discount - discount.discount_value;
      } else {
        this.activeFeeRelation.after_discount =
          this.activeFeeRelation.after_discount * (1 - discount.discount_value / 100);
      }
    });
  }

  calculateLiveDiscount(discount: any) {
    if (discount.discount_type === false) {
      if (this.activeFeeRelation.after_discount - discount.discount_value - this.activeFeeRelation.total_payment < 0) {
        return true;
      }
    } else {
      if ((this.activeFeeRelation.after_discount * (1 - discount.discount_value / 100)) - this.activeFeeRelation.total_payment < 0 && this.activeFeeRelation.after_discount > 0) {
        return true;
      }
    }
    return false;
  }

  onAddDiscountToFee(feeIndex: number) {
    this.translate
      .get([
        'other.menu_admission.mapping_discount.discount',
        'other.menu_admission.mapping_discount.confirm_save_discount_text',
      ])
      .subscribe((translations) => {
        swal
          .fire({
            icon: 'warning',
            title: translations['other.menu_admission.mapping_discount.discount'],
            text: translations['other.menu_admission.mapping_discount.confirm_save_discount_text'],
            showCancelButton: true,
            confirmButtonText: 'Yes',
            allowOutsideClick: false,
            reverseButtons: true,
          })
          .then(async (result) => {
            if (result.isConfirmed) {
              this.modalRef.close('modalTableAddDiscount');
              this.loading.save_discount[feeIndex] = true;
              this.subscriber.discount_list = this.admissionService
                .candidateFeeDiscountCreateV2({
                  candidate_id: this.candidateId,
                  fee_relation_id: this.feeRelations[feeIndex].fee_relation_id,
                  discounts: this.tempDiscountOrder,
                  school_location_id: this.feeRelations[feeIndex].school_location_id,
                  payment_category_id: this.feeRelations[feeIndex].payment_category_id,
                  accumulation: this.feeRelations[feeIndex].accumulation,
                })
                .subscribe(
                  (response) => {
                    if (response.status) {
                      this.tempDiscountOrder = [];
                      this.toastr.success(code.success.data_saved, code.success.success);
                      this.close();
                      this.rows[this.discountCandidate.index] = undefined;
                      this.setPage(null, false, true);
                    } else {
                      this.toastr.danger(response.message, code.error.error);
                    }
                    this.loading.save_discount[feeIndex] = false;
                    this.ref.detectChanges();
                  },
                  (error) => {
                    this.loading.save_discount[feeIndex] = false;
                    this.error.list = error.message;
                    this.toastr.danger(error.message, code.error.error);
                    this.ref.detectChanges();
                  },
                );
            }
          });
      });
  }

  checkPaymentIntegration() {
    this.loading.check_payment_integration = true;

    this
      .admissionService
      .checkPaymentIntegration()
      .subscribe(res => {
        if (res.status) {
          this.loading.check_payment_integration = false;

          this.paymentIntegrationData = res.data;
          if (this.paymentIntegrationData) {
            const isEmpty = Object.keys(this.paymentIntegrationData).length === 0;
            if (!isEmpty) {
              this.isPaymentGateway = true;
              this.integrations = Object.values(this.paymentIntegrationData);
            }
          }

          if (this.isPaymentGateway) {
            // cek apakah payment gateway VA BCA aktif atau tidak
            for (const integration of this.integrations) {
              if (integration.code === 'BCA' && integration.connected) {
                this.isVaActive = true;
                this.bankCode = integration.code;
              }

              // if (integration.code === 'XENDIT' && integration.connected) {
              //   this.isNonVaActive = true;
              // }
            }
          }

          // harus panggil fungsi ini di sini supaya bisa cek apakah VA BCA aktif
          // this.getCandidateFeeRelation();
        } else {
          this.loading.check_payment_integration = false;
          this.toastr.danger(res.message, code.error.error);
        }

        this.ref.detectChanges();
      }, err => {
        this.toastr.danger(this.error, code.error.error);
        this.loading.check_payment_integration = false;
        this.ref.detectChanges();
      });
  }

  getCandidateFeeRelationV2(row, rowIndex, edit = false): void {
    this.editing = edit;
    if (this.subscriber.relation) {
      this.subscriber.relation.unsubscribe();
    }

    this.candidateId = row.candidate_id;
    this.discountCandidate = { row, index: rowIndex };
    this.loading.relation = true;

    const query = {
      is_va_active: this.isVaActive,
      bank_code: this.bankCode,
    };

    this.subscriber.relation = this.admissionService
      .candidateFeeRelationV2(this.candidateId, { discount: true }, query)
      .subscribe(
        (res) => {
          if (res.status) {
            this.feeRelations = res.data?.fees || [];
            this.isCompleted = res.data?.is_completed || false;
            this.totalRemaining = res.data?.total_remaining || 0;
            this.feeRelations.forEach((item) => {
              item.payment = item.fee_amount - item.remaining;
            });

            if (res.data?.total_remaining < 1) {
              this.isTotallyPaid = true;
            }

            this.modalRef = this.modal.open(this.modalTableShowFeeRelation, {
              ariaLabelledBy: 'modal-basic-title',
              keyboard: false,
              backdrop: 'static',
              fullscreen: true,
              centered: true,
              size: 'xl',
            });
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.relation = false;
          this.ref.detectChanges();
        },
        (err) => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.relation = false;
          this.ref.detectChanges();
        },
      );
  }
}
