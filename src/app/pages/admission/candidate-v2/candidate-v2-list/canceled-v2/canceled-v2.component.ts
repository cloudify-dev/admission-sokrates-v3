import {
  Component,
  OnInit,
  AfterViewInit,
  ChangeDetectionStrategy,
  ViewChild,
  ChangeDetectorRef,
  Input,
  SimpleChanges,
  OnChanges,
  ElementRef,
} from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { NbDialogRef, NbDialogService, NbToastrService } from '@nebular/theme';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../../../../@core/api/auth.service';
import { PagedData, PageParam } from '../../../../../@core/data/page';
import { SortDirection } from '@swimlane/ngx-datatable';
import { SortableColumn, SortEvent } from '../../../../../@theme/directives/sortable-column.directive';
import { Observable, Subscription } from 'rxjs';
import { AdmissionService } from '../../../../../@core/api/admission.service';
import { debounceTime, map } from 'rxjs/operators';
import { AdmissionCandidateModel } from '../../../../../@core/data/admission-candidate';
import { code } from '../../../../../@core/data/code';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { TranslateService } from '@ngx-translate/core';
import swal from 'sweetalert2';
import { PERMISSION_ADMISSION_CANDIDATE_EXPORT } from '../../../../../@core/data/permissions';
import { PaginationHelper } from '../../../../../@core/utils/pagination';
import { scrollLayoutToTop } from '../../../../../@core/utils/scroll-layout';
import { isFemaleGender, isMaleGender } from '../../../../../@core/utils/gender';
import {
  isAdmissionLastChecked,
  readAdmissionLastChecked,
  saveAdmissionActiveTab,
  saveAdmissionLastChecked,
} from '../../../../../@core/utils/admission-list-state';

@Component({
  selector: 'skr-canceled-v2',
  templateUrl: './canceled-v2.component.html',
  styleUrls: ['./canceled-v2.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CanceledV2Component implements OnInit, OnChanges, AfterViewInit {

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
    ],
  });

  permissions = {
    export: PERMISSION_ADMISSION_CANDIDATE_EXPORT,
  };

  paginationHelper: PaginationHelper<AdmissionCandidateModel>;

  subscription = {
    restore: null,
  };

  loading = {
    view: false,
    buttonRestoreStudent: {},
    restore: {},
  };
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
    { prop: 'actions', header: 'main.action', sortable: false },
  ];
  search: FormControl = new FormControl(null);
  searchSubscription: Subscription;
  paramForm: FormGroup;
  open = false;
  error = null;
  formView: FormGroup;

  datatableHide = false;
  constructor(
    private router: Router,
    private route: ActivatedRoute,
    public auth: AuthService,
    private toastr: NbToastrService,
    private admissionService: AdmissionService,
    private modalService: NgbModal,
    private ref: ChangeDetectorRef,
    private translate: TranslateService,
  ) {
  }

  ngOnInit(): void {
    this.paginationHelper = new PaginationHelper<AdmissionCandidateModel>({
      getData: (pageParam) => this.getCanceledList(pageParam),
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
    if (this.activeTab === 'canceled' && this.academic_year) {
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
      if (this.activeTab === 'canceled') {
        this.setPage(null, true);
      }
    }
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
    });
  }

  filter(): void {
    if (this.searchSubscription) {
      this.searchSubscription.unsubscribe();
    }

    this.searchSubscription = this.search.valueChanges.pipe(debounceTime(1000)).subscribe((res) => {
      this.setPage(null, true);
    });
  }

  getCanceledList(pageParam: PageParam): Observable<PagedData<AdmissionCandidateModel> | undefined> {
    return this.admissionService
      .candidateListV2({
        ...PageParam.encode(pageParam),
        search: this.search.value,
        academic_year: this.academic_year,
        school_location_id: this.school_location_id,
        school_level_id: this.school_level_id,
        batch_id: this.batch_id,
        step: 'Canceled',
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
            return undefined;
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

  confirmRestore(row: AdmissionCandidateModel): void {
    swal
      .fire({
        title: this.translate.instant('main.confirmation'),
        text:
          this.translate.instant('other.menu_admission.candidate.list.canceled.restore_admission_process') +
          row.candidate_name,
        showCloseButton: true,
        showCancelButton: true,
        cancelButtonColor: '#cc8800',
        confirmButtonColor: '#3085d6',
        icon: 'warning',
        cancelButtonText: this.translate.instant('main.cancel'),
        confirmButtonText: this.translate.instant('main.yes'),
        reverseButtons: true,
      })
      .then((result) => {
        if (result.isConfirmed) {
          this.onRestoreStudent(row.candidate_id);
        }
      });
  }

  setPage(pageNumber: number = 1, reset: boolean = false) {
    if (!this.academic_year || !this.activeTab || this.activeTab !== 'canceled') return;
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

  onDetailCandidate(row): void {
    saveAdmissionActiveTab(this.activeTab);
    saveAdmissionLastChecked({
      candidateId: Number(row.candidate_id),
      page: this.paginationHelper?.currentPage || 1,
      tabId: this.activeTab,
      academicYear: this.academic_year || null,
      batchId: this.batch_id ?? null,
      schoolLocationId: this.school_location_id ?? null,
      schoolLevelId: this.school_level_id ?? null,
    });
    this.lastCheckedCandidateId = Number(row.candidate_id);
    this.router.navigate([`./information-v2/${row.candidate_id}/profile`], { relativeTo: this.route });
  }

  onRestoreStudent(candidateId: number): void {
    if (this.subscription.restore) {
      this.subscription.restore.unsubscribe();
    }

    this.loading.restore[candidateId] = true;
    this.subscription.restore = this.admissionService.restoreCandidate(candidateId).subscribe(
      (res) => {
        if (res.status) {
          const index = this.paginationHelper.findRowIndex((row: any) => +row.candidate_id === candidateId);
          if (index >= 0) {
            this.paginationHelper.removeRowAt(index);
          }
          this.toastr.success(code.success.data_updated, code.success.success);
        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading.restore[candidateId] = false;
        this.ref.detectChanges();
      },
      (err) => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.restore[candidateId] = false;
        this.ref.detectChanges();
      },
    );
  }

  capitalizeFirstLetter(val: string): string {
    return String(val).charAt(0).toUpperCase() + String(val).slice(1);
  }

  onShowCancelReason(row: any): void {
    const t = (key: string) => this.translate.instant(`other.menu_admission.candidate.list.canceled.${key}`);
    const reason = row.notes || t('no_reason_provided');
    const canceledDate = this.formatCanceledDate(row.status_updated_at);
    const statusLabel = row.current_status_label || t('canceled');

    swal.fire({
      width: 480,
      showCloseButton: true,
      showConfirmButton: true,
      confirmButtonText: this.capitalizeFirstLetter(this.translate.instant('main.close')),
      confirmButtonColor: '#3366cc',
      showClass: { popup: 'swal2-show', backdrop: 'swal2-backdrop-show' },
      html: `
        <style>
          @keyframes cancelPulse {
            0% { transform: translate(-50%, -50%) scale(0.5); opacity: 0; }
            60% { transform: translate(-50%, -50%) scale(1.15); }
            100% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
          }
          @keyframes cancelPop {
            0% { transform: scale(0) rotate(0deg); opacity: 0; }
            50% { transform: scale(1.2) rotate(10deg); }
            100% { transform: scale(1) rotate(0deg); opacity: 1; }
          }
          @keyframes dotShoot {
            0% { opacity: 0; transform: translate(0, 0) scale(0); }
            50% { opacity: 1; transform: translate(var(--tx), var(--ty)) scale(1.3); }
            100% { opacity: 1; transform: translate(var(--tx), var(--ty)) scale(1); }
          }
          @keyframes dotHover1 {
            0%, 100% { transform: translate(var(--tx), var(--ty)); }
            50% { transform: translate(calc(var(--tx) + var(--dx)), calc(var(--ty) + var(--dy))); }
          }
          @keyframes dotHover2 {
            0%, 100% { transform: translate(var(--tx), var(--ty)); }
            33% { transform: translate(calc(var(--tx) - var(--dy)), calc(var(--ty) + var(--dx))); }
            66% { transform: translate(calc(var(--tx) + var(--dx)), calc(var(--ty) - var(--dy))); }
          }
          .cancel-dot {
            position: absolute;
            width: var(--size); height: var(--size);
            border-radius: 50%;
            background: var(--color);
            top: 50%; left: 50%;
            margin-top: calc(var(--size) / -2);
            margin-left: calc(var(--size) / -2);
            opacity: 0;
            animation: dotShoot 0.25s ease-out var(--delay) forwards;
          }
          .cancel-dot-h1 {
            animation: dotShoot 0.25s ease-out var(--delay) forwards,
                       dotHover1 3s ease-in-out calc(var(--delay) + 0.25s) infinite;
          }
          .cancel-dot-h2 {
            animation: dotShoot 0.25s ease-out var(--delay) forwards,
                       dotHover2 4s ease-in-out calc(var(--delay) + 0.25s) infinite;
          }
        </style>
        <div style="text-align: center; padding-top: 8px;">
          <div style="
            width: 110px; height: 110px; margin: 0 auto 12px; position: relative;
          ">
            <div style="
              width: 76px; height: 76px; border-radius: 50%;
              background: #fde8e8; position: absolute;
              top: 50%; left: 50%; transform: translate(-50%, -50%);
              display: flex; align-items: center; justify-content: center;
              animation: cancelPulse 0.6s ease-out forwards;
            ">
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#e53935" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="animation: cancelPop 0.4s ease-out 0.2s both;">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </div>
            <div class="cancel-dot cancel-dot-h1" style="--tx:-44px; --ty:-16px; --dx:-3px; --dy:-4px; --size:4px; --color:#e53935; --delay:0.45s;"></div>
            <div class="cancel-dot cancel-dot-h2" style="--tx:40px; --ty:-22px; --dx:4px; --dy:-3px; --size:3px; --color:#ff7043; --delay:0.48s;"></div>
            <div class="cancel-dot cancel-dot-h1" style="--tx:-32px; --ty:34px; --dx:-4px; --dy:3px; --size:5px; --color:#e53935; --delay:0.52s;"></div>
            <div class="cancel-dot cancel-dot-h2" style="--tx:46px; --ty:18px; --dx:3px; --dy:4px; --size:3px; --color:#ff8a65; --delay:0.46s;"></div>
            <div class="cancel-dot cancel-dot-h1" style="--tx:-8px; --ty:-46px; --dx:2px; --dy:-3px; --size:3px; --color:#ef5350; --delay:0.50s;"></div>
            <div class="cancel-dot cancel-dot-h2" style="--tx:16px; --ty:44px; --dx:-2px; --dy:4px; --size:4px; --color:#e53935; --delay:0.47s;"></div>
            <div class="cancel-dot cancel-dot-h1" style="--tx:-46px; --ty:6px; --dx:-3px; --dy:-2px; --size:3px; --color:#ff7043; --delay:0.53s;"></div>
            <div class="cancel-dot cancel-dot-h2" style="--tx:30px; --ty:-40px; --dx:2px; --dy:-3px; --size:4px; --color:#ef5350; --delay:0.49s;"></div>
          </div>
          <h2 style="font-size: 22px; font-weight: 700; color: #333; margin: 0 0 6px;">${t('cancellation_details')}</h2>
          <p style="color: #6c757d; font-size: 14px; margin: 0 0 20px;">${t('candidate_registration_canceled')}</p>
        </div>

        <div style="
          background: #fff5f5; border-radius: 10px; padding: 16px 20px; margin-bottom: 20px;
          display: flex; align-items: center; justify-content: space-between; gap: 12px;
        ">
          <div style="text-align: center; flex: 1;">
            <div style="
              width: 36px; height: 36px; border-radius: 50%;
              background: #fde8e8; margin: 0 auto 6px;
              display: flex; align-items: center; justify-content: center;
            ">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#e53935" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="16" y1="2" x2="16" y2="6"></line>
                <line x1="8" y1="2" x2="8" y2="6"></line>
                <line x1="3" y1="10" x2="21" y2="10"></line>
              </svg>
            </div>
            <div style="color: #6c757d; font-size: 11px;">${t('canceled_on')}</div>
            <div style="font-weight: 700; font-size: 13px; color: #333;">${canceledDate}</div>
          </div>

          <div style="width: 1px; height: 50px; background: #e0c5c5;"></div>

          <div style="text-align: center; flex: 1;">
            <div style="
              display: inline-flex; align-items: center; gap: 5px;
              background: #fde8e8; border-radius: 20px; padding: 5px 14px;
              color: #e53935; font-weight: 600; font-size: 12px;
            ">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#e53935" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="15" y1="9" x2="9" y2="15"></line>
                <line x1="9" y1="9" x2="15" y2="15"></line>
              </svg>
              ${statusLabel}
            </div>
            <div style="color: #6c757d; font-size: 11px; margin-top: 6px;">${t('current_status')}</div>
          </div>
        </div>

        <div style="text-align: left; margin-bottom: 8px;">
          <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 10px;">
            <div style="
              width: 30px; height: 30px; border-radius: 50%;
              background: #fde8e8;
              display: flex; align-items: center; justify-content: center; flex-shrink: 0;
            ">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#e53935" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
              </svg>
            </div>
            <span style="font-weight: 600; font-size: 14px; color: #333;">${t('cancellation_reason')}</span>
          </div>
          <div style="
            background: #f8f9fa; border: 1px solid #e9ecef; border-radius: 8px;
            padding: 14px 16px; max-height: 150px; overflow-y: auto;
          ">
            <p style="margin: 0; font-size: 14px; color: #333; line-height: 1.6;">${reason}</p>
          </div>
        </div>
      `,
    });
  }

  private formatCanceledDate(timestamp: string): string {
    if (!timestamp) {
      return '-';
    }

    const date = new Date(timestamp);
    const lang = this.translate.currentLang || 'en';
    const locale = lang === 'id' ? 'id-ID' : 'en-US';

    const dateStr = date.toLocaleDateString(locale, {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });

    const timeStr = date.toLocaleTimeString(locale, {
      hour: '2-digit',
      minute: '2-digit',
      hour12: lang !== 'id',
    });

    return `${dateStr}, ${timeStr}`;
  }

  openModal(): void {
    this.open = !this.open;
  }

  closeModal(item) {
    this.open = !item;
  }
}
