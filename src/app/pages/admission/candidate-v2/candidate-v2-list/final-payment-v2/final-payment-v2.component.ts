import swal from 'sweetalert2';
import {
  Component,
  OnInit,
  AfterViewInit,
  ChangeDetectionStrategy,
  ViewChild,
  ChangeDetectorRef,
  Input,
  OnChanges,
  SimpleChanges,
  ElementRef,
} from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { NbToastrService } from '@nebular/theme';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../../../../@core/api/auth.service';
import { PagedData, PageParam } from '../../../../../@core/data/page';
import { SortDirection } from '@swimlane/ngx-datatable';
import { SortableColumn, SortEvent } from '../../../../../@theme/directives/sortable-column.directive';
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
import { PaginationHelper } from '../../../../../@core/utils/pagination';
import { TranslateService } from '@ngx-translate/core';
import { scrollLayoutToTop } from '../../../../../@core/utils/scroll-layout';
import { isFemaleGender, isMaleGender } from '../../../../../@core/utils/gender';
import {
  isAdmissionLastChecked,
  readAdmissionLastChecked,
  saveAdmissionActiveTab,
  saveAdmissionLastChecked,
} from '../../../../../@core/utils/admission-list-state';

@Component({
  selector: 'skr-final-payment-v2',
  templateUrl: './final-payment-v2.component.html',
  styleUrls: ['./final-payment-v2.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FinalPaymentV2Component implements OnInit, OnChanges, AfterViewInit {

  isMale = isMaleGender;
  isFemale = isFemaleGender;

  lastCheckedCandidateId: number | null = readAdmissionLastChecked()?.candidateId ?? null;
  @ViewChild('dataTable') dataTable: ElementRef;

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
    payment: false,
  };

  subscription = {
    payment: null,
    toggle_allow_payment: {} as { [key: number]: Subscription | null },
  };

  open = {
    export_excel: false,
    payment_detail: false,
    allow_generate_nis: false,
    discount_approval: false,
  };

  paginationHelper: PaginationHelper<AdmissionCandidateModel>;

  columns: Array<SortableColumn> = [
    { prop: 'candidate_name', header: 'other.menu_admission.test_attendance.candidate_name', sortable: true },
    { prop: 'origin_school', header: 'other.menu_admission.candidate.add.internal.school_origin', sortable: true },
    { prop: 'school_location_name', header: 'other.menu_admission.test_score.school_location', sortable: true },
    { prop: 'batch_name', header: 'other.menu_admission.candidate.list.all_candidate.batch_name', sortable: true },
    {
      prop: 'current_status_label',
      header: 'other.menu_admission.candidate.list.all_candidate.current_status',
      sortable: true,
    },
    { prop: 'gender', header: 'other.menu_admission.test_attendance.gender', sortable: true },
    { prop: 'date_of_birth', header: 'other.menu_admission.test_attendance.dob', sortable: true },
    {
      prop: 'final_payment_status',
      header: 'other.menu_admission.candidate.list.test_schedule.final_payment_status',
      sortable: true,
    },
    { prop: 'allow_manual_payment', header: 'Allow Manual Payment', sortable: false },
    { prop: 'actions', header: 'main.action', sortable: false },
  ];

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
    private translate: TranslateService,
  ) {
  }

  ngOnInit(): void {
    this.paginationHelper = new PaginationHelper<AdmissionCandidateModel>({
      getData: (pageParam) => this.getFinalPayments(pageParam),
      pageParam: this.pageParam,
      changeDetectorRef: this.ref,
      toastr: this.toastr,
      onPageLoad: () => {
        this.datatableHide = false;
        this.scrollTableToTop();
      },
      onPageError: () => { this.datatableHide = false; },
    });
    this.filter();
  }

  ngAfterViewInit(): void {
    if (this.activeTab === 'final_payment' && this.academic_year) {
      this.setPage(null, true);
    }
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

  getFinalPayments(pageParam: PageParam): Observable<PagedData<AdmissionCandidateModel> | undefined> {
    return this.admissionService
      .candidateListV2({
        ...PageParam.encode(pageParam),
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

  onSort(event: SortEvent) {
    if (!event) {
      return;
    }
    this.pageParam.sorts = [
      { prop: event.prop, dir: event.dir === SortDirection.desc ? SortDirection.desc : SortDirection.asc },
    ];
    this.setPage(1, true);
  }

  setPage(pageNumber: number = 1, reset: boolean = false) {
    if (!this.academic_year || !this.activeTab || this.activeTab !== 'final_payment') return;
    if (reset) this.datatableHide = true;
    if (!this.paginationHelper) return;
    this.paginationHelper.setPage(pageNumber, reset);
  }

  scrollTableToTop(): void {
    scrollLayoutToTop();
  }

  isLastChecked(row: { candidate_id?: number }): boolean {
    return isAdmissionLastChecked(row?.candidate_id, this.lastCheckedCandidateId);
  }

  private markLastChecked(candidateId: number | string | null | undefined): void {
    const id = Number(candidateId);
    if (!id) {
      return;
    }
    saveAdmissionActiveTab(this.activeTab);
    saveAdmissionLastChecked({
      candidateId: id,
      page: this.paginationHelper?.currentPage || 1,
      tabId: this.activeTab,
      academicYear: this.academic_year || null,
      batchId: this.batch_id ?? null,
      schoolLocationId: this.school_location_id ?? null,
      schoolLevelId: this.school_level_id ?? null,
    });
    this.lastCheckedCandidateId = id;
    this.ref.markForCheck();
  }

  onDetailCandidate(row): void {
    this.markLastChecked(row?.candidate_id);
    this.router.navigate([`./information-v2/${row.candidate_id}/profile`], { relativeTo: this.route });
  }

  openModal(tag: string, candidateId = null): void {
    if (tag === 'export_excel') {
      this.open.export_excel = !this.open.export_excel;
    } else if (tag === 'payment_detail') {
      this.markLastChecked(candidateId);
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
    const rowIndexClicked = this.paginationHelper.rows.findIndex(
      (rowData: any) => +rowData.candidate_id === +row.candidate_id,
    );
    const setLoading = (value: boolean) => {
      if (rowIndexClicked !== -1) {
        (this.paginationHelper.rows[rowIndexClicked] as any).loading = value;
      }
      row.loading = value;
      this.ref.markForCheck();
    };

    const originalValue = row.allow_manual_payment;
    row.allow_manual_payment = checked;
    setLoading(true);

    if (this.subscription.toggle_allow_payment[+row.candidate_id]) {
      this.subscription.toggle_allow_payment[+row.candidate_id].unsubscribe();
    }

    this.subscription.toggle_allow_payment[+row.candidate_id] = this.admissionService
      .candidateToggleAllowManualPayment(row.candidate_id, { allow_manual_payment: checked })
      .subscribe(
        (res) => {
          if (res?.status) {
            const payload = Array.isArray(res.data) ? res.data[0] : res.data;
            if (payload && typeof payload === 'object' && 'allow_manual_payment' in payload) {
              row.allow_manual_payment = !!(payload as any).allow_manual_payment;
            } else if (payload == null || payload === true) {
              row.allow_manual_payment = checked;
            } else {
              this.error = 'Failed to update allow_manual_payment!';
              this.toastr.danger(this.error, code.error.error);
              row.allow_manual_payment = originalValue;
            }
          } else {
            row.allow_manual_payment = originalValue;
            this.toastr.danger(res?.message || code.error.error, code.error.error);
          }
          setLoading(false);
        },
        () => {
          this.error = code.error.internal_server_error;
          this.toastr.danger(this.error, code.error.error);
          row.allow_manual_payment = originalValue;
          setLoading(false);
        },
      );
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
