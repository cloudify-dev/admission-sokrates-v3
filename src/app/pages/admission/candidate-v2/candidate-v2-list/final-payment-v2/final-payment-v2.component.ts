import swal from 'sweetalert2';
import {
  Component,
  OnInit,
  ChangeDetectionStrategy,
  ViewChild,
  ChangeDetectorRef,
  Input,
  OnChanges,
  SimpleChanges,
} from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { NbToastrService } from '@nebular/theme';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../../../../@core/api/auth.service';
import { PagedData, PageInfo, PageParam } from '../../../../../@core/data/page';
import { SortDirection, SortType } from '@swimlane/ngx-datatable';
import { Observable, Subscription } from 'rxjs';
import { AdmissionService } from '../../../../../@core/api/admission.service';
import { debounceTime, map } from 'rxjs/operators';
import { AdmissionCandidateModel } from '../../../../../@core/data/admission-candidate';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { code } from '../../../../../@core/data/code';
import {
  PERMISSION_ADMISSION_CANDIDATE_EXPORT,
  PERMISSION_ADMISSION_CANDIDATE_GENERATE_NIS,
  PERMISSION_ADMISSION_FEE_TRANSACTION_NUMBER_VIEW,
  PERMISSION_ADMISSION_FINAL_PAYMENT_STATUS_SYNC,
} from '../../../../../@core/data/permissions';

@Component({
  selector: 'skr-final-payment-v2',
  templateUrl: './final-payment-v2.component.html',
  styleUrls: ['./final-payment-v2.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FinalPaymentV2Component implements OnInit, OnChanges {
  @ViewChild('tableFinalPaymentList') table: any;

  @Input() activeTab = null;
  @Input() academic_year: any = null;
  @Input() school_location_id: any = null;
  @Input() schoolLocationName = null;
  @Input() school_level_id: any = null;
  @Input() schoolLevelName = null;
  @Input() batch_id: any = null;
  @Input() batchName = null;

  pageParam = new PageParam({
    sorts: [
      { prop: 'school_location_name', dir: SortDirection.asc },
      { prop: 'username', dir: SortDirection.asc },
      { prop: 'candidate_name', dir: SortDirection.asc },
      { prop: 'gender', dir: SortDirection.asc },
      { prop: 'date_of_birth', dir: SortDirection.asc },
      { prop: 'current_status', dir: SortDirection.asc },
      { prop: 'participant_category', dir: SortDirection.asc },
      { prop: 'final_payment_status', dir: SortDirection.asc },
    ],
  });

  permissions = {
    export: PERMISSION_ADMISSION_CANDIDATE_EXPORT,
    allow_generate_nis: PERMISSION_ADMISSION_CANDIDATE_GENERATE_NIS,
    view_fee_transaction: PERMISSION_ADMISSION_FEE_TRANSACTION_NUMBER_VIEW,
    status_sync: PERMISSION_ADMISSION_FINAL_PAYMENT_STATUS_SYNC,
  };

  loading = {
    view: false,
    finalPaymentList: 0,
    payment: false,
    page: false,
  };

  subscription = {
    list: null,
    payment: null,
    toggle_allow_payment: {} as { [key: number]: Subscription | null },
  };

  open = {
    export_excel: false,
    payment_detail: false,
    allow_generate_nis: false,
    discount_approval: false,
  };

  rows: Array<any> = [];

  cache = [];

  sortType = SortType;

  search: FormControl = new FormControl(null);

  searchSubscription: Subscription;

  error = null;

  paramForm: FormGroup;
  modalRef;
  candidateId: number;
  discountDetails;

  datatableHide = false;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    public auth: AuthService,
    private toastr: NbToastrService,
    private admissionService: AdmissionService,
    private ref: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.filter();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (
      changes.academic_year ||
      changes.school_level_id ||
      changes.school_location_id ||
      changes.batch_id ||
      changes.activeTab
    ) {
      if (this.activeTab === 'final_payment') {
        this.setPage(null, true);
      }
    }
  }

  filter(): void {
    if (this.searchSubscription) {
      this.searchSubscription.unsubscribe();
    }

    this.searchSubscription = this.search.valueChanges.pipe(debounceTime(1000)).subscribe((res) => {
      this.setPage(null, true);
    });
  }

  initParamForm(): void {
    this.paramForm = new FormGroup({
      candidate_id: new FormControl(null),
      school_level_id: new FormControl(null),
      school_level_name: new FormControl(null),
      username: new FormControl(null),
      contact: new FormControl(null),
      candidate_name: new FormControl(null),
      gender: new FormControl(null),
      date_of_birth: new FormControl(null),
      current_status: new FormControl(null),
      participant_category: new FormControl(null),
      final_payment_status: new FormControl(null),
    });
  }

  getFinalPayments(): Observable<PagedData<AdmissionCandidateModel>> {
    return this.admissionService
      .candidateListV2({
        ...PageParam.encode(this.pageParam),
        search: this.search.value,
        academic_year: this.academic_year,
        school_location_id: this.school_location_id,
        school_level_id: this.school_level_id,
        batch_id: this.batch_id,
        step: 'Final Payment',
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

  setPageSort($event) {
    if (!$event) {
      return;
    }
    // set sorting
    this.pageParam.sorts = $event.sorts;
    // get data & reset page
    this.setPage(null, true);
  }

  setPage(pageInfo: PageInfo = null, reset: boolean = false) {
    if (!this.academic_year || !this.activeTab || this.activeTab !== 'final_payment') {
      return;
    }

    this.loading.page = true;

    if (reset) {
      this.datatableHide = true;
      this.loading.finalPaymentList = 0;
      // reset Page
      pageInfo = this.pageParam.resetPage(this.table?.pageSize);
      this.rows = [];
      this.cache = [];
    }

    // current page number is determined by last call to setPage
    this.pageParam.fromPageInfo(pageInfo);

    // don't load same data twice
    if (this.cache[this.pageParam.page_number]) {
      this.loading.page = false;
      return;
    }
    this.cache[this.pageParam.page_number] = true;

    // counter of pages loading
    this.loading.finalPaymentList++;
    this.ref.detectChanges();

    this.getFinalPayments().subscribe(
      (pagedData) => {
        if (!pagedData) {
          this.loading.page = false;
          this.loading.finalPaymentList--;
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

        // this.rows.forEach((row: any) => {
        //   row.allow_manual_payment = new FormControl(row.allow_manual_payment);
        // });

        this.loading.finalPaymentList--;
        this.loading.page = false;

        this.datatableHide = false;

        // detect changes
        this.ref.detectChanges();
      },
      (error) => {
        this.loading.page = false;
        this.datatableHide = false;
        this.cache[this.pageParam.page_number] = false;
        this.loading.finalPaymentList--;
        // detect changes
        this.ref.detectChanges();
      },
    );
  }

  toggleExpandRow(row) {
    this.table.rowDetail.toggleExpandRow(row);
  }

  onDetailCandidate(row): void {
    this.router.navigate([`./information-v2/${row.candidate_id}/profile`], { relativeTo: this.route });
  }

  openModal(tag: string, candidateId = null): void {
    if (tag === 'export_excel') {
      this.open.export_excel = !this.open.export_excel;
    } else if (tag === 'payment_detail') {
      this.candidateId = candidateId;
      this.open.payment_detail = !this.open.payment_detail;
    } else if (tag === 'allow_generate_nis') {
      this.open.allow_generate_nis = !this.open.allow_generate_nis;
    } else if (tag === 'discount_approval') {
      this.open.discount_approval = !this.open.payment_detail;
      this.candidateId = candidateId;
    }
  }

  closeModal(tag: string, item: any) {
    if (tag === 'export_excel') {
      this.open.export_excel = !item;
    } else if (tag === 'payment_detail') {
      this.open.payment_detail = !item;
    } else if (tag === 'allow_generate_nis') {
      this.open.allow_generate_nis = false;
    } else if (tag === 'discount_approval') {
      this.open.discount_approval = !item;
      this.setPage(null, true);
    }
  }

  confirmed(item: any): void {
    if (item.tag) {
      // true karena awal buka pop up pasti selalu true
      // pas diclose nanti bakal berubah jadi false
      this.closeModal(item.tag, true);
    }
    this.setPage(null, true);
  }

  onToggleManualPayment(row: any, checked: any) {
    const rowIndexClicked = this.rows.findIndex((rowData: any) => +rowData.candidate_id === +row.candidate_id);

    if (rowIndexClicked !== -1) {
      this.rows[rowIndexClicked].loading = true;
    }

    // Simpan nilai awal sebelum mencoba perubahan
    const originalValue = row.allow_manual_payment;

    // Optimistic UI: Tampilkan nilai baru sementara
    row.allow_manual_payment = checked;

    try {
      if (this.subscription.toggle_allow_payment[+row.candidate_id]) {
        this.subscription.toggle_allow_payment[+row.candidate_id].unsubscribe();
      }

      const data = {
        allow_manual_payment: checked,
      };

      this.subscription.toggle_allow_payment[+row.candidate_id] = this.admissionService
        .candidateToggleAllowManualPayment(row.candidate_id, data)
        .subscribe(
          async (res) => {
            if (res.status) {
              if (rowIndexClicked !== -1) {
                this.rows[rowIndexClicked].loading = false;
              }

              if (res.data.length === 0) {
                this.error = 'Failed to update allow_manual_payment!';
                this.toastr.danger(this.error, code.error.error);
                row.allow_manual_payment = originalValue;
              } else {
                row.allow_manual_payment = res.data[0].allow_manual_payment;
              }
            } else {
              if (rowIndexClicked !== -1) {
                this.rows[rowIndexClicked].loading = false;
              }

              row.allow_manual_payment = originalValue;

              this.toastr.danger(res.message, code.error.error);
            }
          },
          (err) => {
            this.error = code.error.internal_server_error;
            this.toastr.danger(this.error, code.error.error);

            if (rowIndexClicked !== -1) {
              this.rows[rowIndexClicked].loading = false;
            }

            row.allow_manual_payment = originalValue;

            this.ref.detectChanges();
          },
        );
    } catch (error) {
      // Jika API gagal, kembalikan nilai ke semula
      row.allow_manual_payment = originalValue;
      console.error('Gagal memperbarui pembayaran manual:', error);
    }
  }

  onClickStatusSync() {
    swal.fire({
      iconHtml: `
        <div class="my-nb-spinner"></div>
      `,
      customClass: {
        icon: 'no-default-icon',
      },
      html: `
        <div class="animated-text">
          Syncing data, please wait<span class="dot">.</span><span class="dot">.</span><span class="dot">.</span>
        </div>
      `,
      showConfirmButton: false,
      allowOutsideClick: false,
      allowEscapeKey: false,
    });

    const params = {
      academic_year: this.academic_year,
      school_location_id: this.school_location_id,
      school_level_id: this.school_level_id,
      batch_id: this.batch_id,
      search: this.search.value,
    };

    this.admissionService.finalPaymentStatusSync(params).subscribe({
      next: (response: any) => {
        swal.close();

        if (response.status === true && response['message'] === 'success') {
          this.toastr.success(code.success.data_updated, code.success.success);

          // get data & reset page
          this.setPage(null, true);
        } else {
          // this.toastr.danger('[' + this.heading + '] ' + response['message'], 'Invalid Response');

          swal.fire({
            icon: 'error',
            title: code.error.error,
            text: response['message'],
          });
        }
      },
      error: (error) => {
        swal.close();
        // this.toastr.danger(this.error, code.error.error);
        swal.fire({
          icon: 'error',
          title: code.error.error,
          text: this.error,
        });
      },
    });
  }
}
