import {
  Component,
  OnInit,
  AfterViewInit,
  ChangeDetectionStrategy,
  ViewChild,
  ChangeDetectorRef, Input, OnChanges, SimpleChanges,
} from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { NbToastrService } from '@nebular/theme';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../../../../@core/api/auth.service';
import { PagedData, PageInfo, PageParam } from '../../../../../@core/data/page';
import { SortDirection, SortType } from '@swimlane/ngx-datatable';
import { Observable, Subscription } from 'rxjs';
import { AdmissionService } from '../../../../../@core/api/admission.service';
import { debounceTime, map } from 'rxjs/operators';
import { AdmissionCandidateModel } from '../../../../../@core/data/admission-candidate';
import { code } from '../../../../../@core/data/code';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { PERMISSION_ADMISSION_CANDIDATE_EXPORT } from '../../../../../@core/data/permissions';
import { PaginationHelper } from '../../../../../@core/utils/pagination';

@Component({
  selector: 'skr-registration-v2',
  templateUrl: './registration-v2.component.html',
  styleUrls: ['./registration-v2.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RegistrationV2Component implements OnInit, OnChanges, AfterViewInit {

  @ViewChild('tableRegistrationList') table: any;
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

  sortType = SortType;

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
  ) { }

  ngOnInit(): void {
    this.paginationHelper = new PaginationHelper<AdmissionCandidateModel>({
      getData: (pageParam) => this.getRegistrations(pageParam),
      pageParam: this.pageParam,
      getTablePageSize: () => this.table?.pageSize,
      changeDetectorRef: this.ref,
      toastr: this.toastr,
      onPageLoad: () => { this.datatableHide = false; },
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
    if (!this.academic_year || !this.activeTab || this.activeTab !== 'registration') return;
    if (reset) this.datatableHide = true;
    if (!this.paginationHelper) return;
    this.paginationHelper.setPage(pageInfo, reset);
  }

  toggleExpandRow(row) {
    this.table.rowDetail.toggleExpandRow(row);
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

  onDetailCandidate(row): void {
    this.router.navigate([`./information-v2/${row.candidate_id}/profile`], { relativeTo: this.route });
  }

  openModal(): void {
    this.open = !this.open;
  }

  closeModal(item) {
    this.open = !item;
  }

}
