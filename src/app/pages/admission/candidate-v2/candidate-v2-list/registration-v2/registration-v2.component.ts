import {
  Component,
  OnInit,
  AfterViewInit,
  ChangeDetectionStrategy,
  ViewChild,
  ChangeDetectorRef, Input, OnChanges, SimpleChanges, ElementRef,
} from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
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
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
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
  selector: 'skr-registration-v2',
  templateUrl: './registration-v2.component.html',
  styleUrls: ['./registration-v2.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RegistrationV2Component implements OnInit, OnChanges, AfterViewInit {

  isMale = isMaleGender;
  isFemale = isFemaleGender;

  lastCheckedCandidateId: number | null = readAdmissionLastChecked()?.candidateId ?? null;

  @ViewChild('dataTable') dataTable: ElementRef;
  @ViewChild('modalResendEmail') modalResendEmail: any;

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
      { prop: 'school_level_name', dir: SortDirection.asc },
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
    { prop: 'contact', header: 'other.menu_admission.candidate.list.all_candidate.contact', sortable: false },
    { prop: 'actions', header: 'main.action', sortable: false },
  ];

  search: FormControl = new FormControl(null);
  searchSubscription: Subscription;

  loading = {
    view: false,
    resend: false,
  };

  subscription = {
    resend: null,
  };

  open = false;
  error = null;

  candidateId: number;
  email = new FormControl(null, Validators.email);
  modalRef;

  datatableHide = false;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    public auth: AuthService,
    private modal: NgbModal,
    private toastr: NbToastrService,
    private admissionService: AdmissionService,
    private ref: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.paginationHelper = new PaginationHelper<AdmissionCandidateModel>({
      getData: (pageParam) => this.getRegistrations(pageParam),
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
    if (this.activeTab === 'registration' && this.academic_year) {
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
      if (this.activeTab === 'registration') {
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

  getRegistrations(pageParam: PageParam): Observable<PagedData<AdmissionCandidateModel> | undefined> {
    return this.admissionService.candidateListV2({
      ...PageParam.encode(pageParam),
      search: this.search.value,
      academic_year: this.academic_year,
      school_location_id: this.school_location_id,
      school_level_id: this.school_level_id,
      batch_id: this.batch_id,
      step: 'Registration',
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
    if (!this.academic_year || !this.activeTab || this.activeTab !== 'registration') return;
    if (reset) this.datatableHide = true;
    if (!this.paginationHelper) return;
    this.paginationHelper.setPage(pageNumber, reset);
  }

  scrollTableToTop(): void {
    scrollLayoutToTop();
  }

  onClickResendMail(item) {
    this.modalRef = this.modal.open(this.modalResendEmail, {
      centered: true,
    });
    this.candidateId = item.candidate_id;
    this.email.setValue(item.email);
  }

  resendEmail(): void {
    if (this.subscription.resend) {
      this.subscription.resend.unsubscribe();
    }

    this.loading.resend = true;
    this.subscription.resend =
      this
        .admissionService
        .resendEmail(
          this.candidateId, {
          email: this.email.value,
        })
        .subscribe(res => {
          if (res.status) {
            this.modal.dismissAll();
            this.toastr.success(code.success.data_saved, code.success.success);
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.resend = false;
          this.ref.detectChanges();
        }, err => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.resend = false;
          this.ref.detectChanges();
        });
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

  openModal(): void {
    this.open = !this.open;
  }

  closeModal(item) {
    this.open = !item;
  }

}
