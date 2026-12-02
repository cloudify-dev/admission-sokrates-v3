import {
  Component,
  OnInit,
  OnDestroy,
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
import { code } from '../../../../../@core/data/code';
import {
  PERMISSION_ADMISSION_CANDIDATE_EXPORT,
  PERMISSION_ADMISSION_GENERATE_NIS,
  PERMISSION_ADMISSION_FEE_TRANSACTION_NUMBER_VIEW,
} from '../../../../../@core/data/permissions';
import { saveAs } from 'file-saver';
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
  selector: 'skr-completed-v2',
  templateUrl: './completed-v2.component.html',
  styleUrls: ['./completed-v2.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CompletedV2Component implements OnInit, OnChanges, AfterViewInit, OnDestroy {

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
    generate_nis: PERMISSION_ADMISSION_GENERATE_NIS,
    view_fee_transaction: PERMISSION_ADMISSION_FEE_TRANSACTION_NUMBER_VIEW,
  };

  completedStatus = [
    {
      label: 'Wait For Generate',
      value: 'nis_waiting',
    },
    {
      label: 'Completed',
      value: 'completed',
    },
  ];

  loading = {
    list: false,
    table: 0, // Used by the template: [loadingIndicator]="loading.table > 0"
    generate_nis: false,
    download: {} as { [key: number]: boolean },
  };

  subscription = {
    search: null as Subscription | null,
    download: {} as { [key: number]: Subscription | null },
    toggle_allow_payment: {} as { [key: number]: Subscription | null },
  };

  open = {
    export_excel: false,
    generate_nis: false,
    payment_detail: false,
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
    { prop: 'allow_manual_payment', header: 'Allow Manual Payment', sortable: false },
    { prop: 'actions', header: 'main.action', sortable: false },
  ];
  search: FormControl = new FormControl(null);

  paramForm: FormGroup;

  error = null;
  candidateId: number;

  datatableHide = false;

  currentStatus = null;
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
      getData: (pageParam) => this.gettable(pageParam),
      pageParam: this.pageParam,
      changeDetectorRef: this.ref,
      toastr: this.toastr,
      onPageLoad: () => {
        this.datatableHide = false;
        this.scrollTableToTop();
      },
      onPageError: () => { this.datatableHide = false; },
    });
    this.initParamForm();
    this.filter();
  }

  ngAfterViewInit(): void {
    if (this.activeTab === 'completed' && this.academic_year) {
      this.setPage(1, true);
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (
      changes.academic_year
      || changes.school_level_id
      || changes.school_location_id
      || changes.batch_id
      || changes.activeTab
    ) {
      if (this.activeTab === 'completed') {
        this.setPage(1, true);
      }
    }
  }

  ngOnDestroy(): void {
    this.subscription.search?.unsubscribe();
    Object.values(this.subscription.download).forEach(s => s?.unsubscribe());
    Object.values(this.subscription.toggle_allow_payment).forEach(s => s?.unsubscribe());
  }

  filter(): void {
    this.subscription.search?.unsubscribe();
    this.subscription.search = this.search.valueChanges
      .pipe(debounceTime(1000))
      .subscribe(() => {
        this.setPage(1, true);
      });
  }

  initParamForm(): void {
    this.paramForm = new FormGroup({
      other_status: new FormControl(null),
    });
  }

  onChangeStatus(item: any): void {
    this.paramForm.controls['other_status'].setValue(item ? item.value : null);
    this.setPage(1, true);
  }

  gettable(pageParam: PageParam): Observable<PagedData<AdmissionCandidateModel> | undefined> {
    return this.admissionService.candidateListV2({
      ...PageParam.encode(pageParam),
      search: this.search.value,
      academic_year: this.academic_year,
      school_location_id: this.school_location_id,
      school_level_id: this.school_level_id,
      batch_id: this.batch_id,
      completed_status: this.paramForm.value.other_status,
      step: 'Completed',
    })
      .pipe(
        map(i => {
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
          }

          this.error = i.message;
          this.toastr.danger(i.message, code.error.error);
          return undefined;
        }),
      );
  }

  onSort(event: SortEvent): void {
    if (!event) {
      return;
    }
    this.pageParam.sorts = [
      { prop: event.prop, dir: event.dir === SortDirection.desc ? SortDirection.desc : SortDirection.asc },
    ];
    this.setPage(1, true);
  }

  setPage(pageNumber: number = 1, reset: boolean = false): void {
    if (!this.academic_year || !this.activeTab || this.activeTab !== 'completed') return;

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

  openModal(tag: string, candidateId = null, currentStatus = null): void {
    this.currentStatus = null;
    if (tag === 'export_excel') {
      this.open.export_excel = !this.open.export_excel;
    } else if (tag === 'generate_nis') {
      this.open.generate_nis = !this.open.generate_nis;
    } else if (tag === 'payment_detail') {
      this.markLastChecked(candidateId);
      this.currentStatus = currentStatus;
      this.candidateId = candidateId;
      this.open.payment_detail = !this.open.payment_detail;
    }

    this.ref.detectChanges();
  }

  closeModal(tag: string, item) {
    if (tag === 'export_excel') {
      this.open.export_excel = !item;
    } else if (tag === 'generate_nis') {
      this.open.generate_nis = !item;
    } else if (tag === 'payment_detail') {
      this.open.payment_detail = !item;
    }
  }

  onDownLoad(candidateId: number): void {
    this.subscription.download[candidateId]?.unsubscribe();

    this.loading.download[candidateId] = true;
    this.subscription.download[candidateId] = this.admissionService
      .downloadCandidateProfile(candidateId)
      .subscribe(
        res => {
          saveAs(res, 'candidate-profile.pdf');
          this.loading.download[candidateId] = false;
          this.ref.markForCheck();
        },
        () => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.download[candidateId] = false;
          this.ref.markForCheck();
        },
      );
  }

  onToggleManualPayment(row: any, checked: boolean): void {
    const rows = (this.paginationHelper.rows || []) as any[];
    const rowIndexClicked = rows.findIndex((rowData: any) => +rowData.candidate_id === +row.candidate_id);
    const originalValue = row.allow_manual_payment;

    if (rowIndexClicked !== -1) {
      rows[rowIndexClicked].loading = true;
    }

    row.allow_manual_payment = checked;

    this.subscription.toggle_allow_payment[+row.candidate_id]?.unsubscribe();

    this.subscription.toggle_allow_payment[+row.candidate_id] = this.admissionService
      .candidateToggleAllowManualPayment(row.candidate_id, { allow_manual_payment: checked })
      .subscribe(
        res => {
          if (rowIndexClicked !== -1) {
            rows[rowIndexClicked].loading = false;
          }

          if (res.status && res.data.length > 0) {
            row.allow_manual_payment = res.data[0].allow_manual_payment;
          } else {
            row.allow_manual_payment = originalValue;
            this.error = res.status ? 'Failed to update allow_manual_payment!' : res.message;
            this.toastr.danger(this.error, code.error.error);
          }

          this.ref.detectChanges();
        },
        () => {
          if (rowIndexClicked !== -1) {
            rows[rowIndexClicked].loading = false;
          }

          row.allow_manual_payment = originalValue;
          this.error = code.error.internal_server_error;
          this.toastr.danger(this.error, code.error.error);
          this.ref.detectChanges();
        },
      );
  }
}
