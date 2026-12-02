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
import { code } from '../../../../../@core/data/code';
import {
  PERMISSION_ADMISSION_CANDIDATE_EXPORT,
  PERMISSION_ADMISSION_FEE_TRANSACTION_NUMBER_VIEW,
} from '../../../../../@core/data/permissions';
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
  selector: 'skr-test-result-v2',
  templateUrl: './test-result-v2.component.html',
  styleUrls: ['./test-result-v2.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TestResultV2Component implements OnInit, OnChanges, AfterViewInit {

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

  paginationHelper: PaginationHelper<AdmissionCandidateModel>;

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
    view_fee_transaction: PERMISSION_ADMISSION_FEE_TRANSACTION_NUMBER_VIEW,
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
    { prop: 'test_date', header: 'other.menu_admission.test_attendance.test_date', sortable: true },
    {
      prop: 'attendance_status',
      header: 'other.menu_admission.test_attendance.attendance',
      sortable: true,
    },
    {
      prop: 'test_room',
      header: 'other.menu_admission.candidate.list.test_schedule.test_room',
      sortable: true,
    },
    {
      prop: 'test_result',
      header: 'other.menu_admission.candidate.list.test_result.result',
      sortable: true,
    },
    {
      prop: 'score',
      header: 'other.menu_admission.candidate.list.test_result.score',
      sortable: true,
    },
    { prop: 'gender', header: 'other.menu_admission.test_attendance.gender', sortable: true },
    { prop: 'date_of_birth', header: 'other.menu_admission.test_attendance.dob', sortable: true },
    {
      prop: 'final_payment_status',
      header: 'other.menu_admission.candidate.list.test_schedule.final_payment_status',
      sortable: true,
    },
    { prop: 'actions', header: 'main.action', sortable: false },
  ];

  search: FormControl = new FormControl(null);

  searchSubscription: Subscription;

  loading = {
    view: false,
  };

  subscription = {};

  open = {
    export_excel: false,
    payment_detail: false,
  };

  error = null;

  paramForm: FormGroup;
  formView: FormGroup;

  candidateId = null;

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
    this.paginationHelper = new PaginationHelper<AdmissionCandidateModel>({
      getData: (pageParam) => this.getTestResults(pageParam),
      pageParam: this.pageParam,
      changeDetectorRef: this.ref,
      toastr: this.toastr,
      onPageLoad: () => {
        this.datatableHide = false;
        this.scrollTableToTop();
      },
      onPageError: () => {
        this.datatableHide = false;
      },
    });

    this.filter();
  }

  ngAfterViewInit(): void {
    if (this.activeTab === 'test_result' && this.academic_year) {
      this.setPage(null, true);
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
      if (this.activeTab === 'test_result') {
        this.setPage(null, true);
      }
    }

  }

  filter(): void {
    if (this.searchSubscription) {
      this.searchSubscription.unsubscribe();
    }

    this.searchSubscription = this.search.valueChanges
      .pipe(debounceTime(1000))
      .subscribe(res => {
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

  getTestResults(pageParam: PageParam): Observable<PagedData<AdmissionCandidateModel> | undefined> {
    return this.admissionService.candidateListV2({
      ...PageParam.encode(pageParam),
      search: this.search.value,
      academic_year: this.academic_year,
      school_location_id: this.school_location_id,
      school_level_id: this.school_level_id,
      batch_id: this.batch_id,
      step: 'Test Result',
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

    if (
      !this.academic_year
      || !this.activeTab
      || this.activeTab !== 'test_result'
    ) {
      return;
    }

    if (reset) {
      this.datatableHide = true;
    }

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
    }
  }

  closeModal(tag: string, item) {
    if (tag === 'export_excel') {
      this.open.export_excel = !item;
    } else if (tag === 'payment_detail') {
      this.open.payment_detail = !item;
    }
  }

  confirmed(_item): void {
    this.setPage(null, true);
  }
}
