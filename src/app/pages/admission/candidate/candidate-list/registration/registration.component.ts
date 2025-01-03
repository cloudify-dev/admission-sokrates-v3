import {
  Component,
  OnInit,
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

@Component({
  selector: 'skr-registration',
  templateUrl: './registration.component.html',
  styleUrls: ['./registration.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RegistrationComponent implements OnInit, OnChanges {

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
  @Input() isMobile = false;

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

  rows: Array<any> = [];

  cache = [];

  sortType = SortType;

  search: FormControl = new FormControl(null);
  searchSubscription: Subscription;

  loading = {
    view: false,
    registrationList: 0,
    resend: false,
    page: false,
  };

  subscription = {
    list: null,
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
    this.filter();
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

    if (changes.isMobile && !changes.isMobile.firstChange) {
      this.table.rowDetail.collapseAllRows();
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

  getRegistrations(): Observable<PagedData<AdmissionCandidateModel>> {
    return this.admissionService.candidateList({
      ...PageParam.encode(this.pageParam),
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

    if (
      !this.academic_year
      || !this.activeTab
      || this.activeTab !== 'registration'
    ) {
      return;
    }

    this.loading.page = true;

    if (reset) {
      this.datatableHide = true;
      this.loading.registrationList = 0;
      // reset Page
      pageInfo = this.pageParam.resetPage(this.table?.pageSize);
      this.rows = [];
      this.cache = [];
    }

    // current page number is determined by last call to setPage
    this.pageParam.fromPageInfo(pageInfo);

    const tempRows = this.rows.slice(this.pageParam.offset, (this.pageParam.size * (this.pageParam.page_number + 1)));
    if (tempRows.some(value => !value) && this.loading.registrationList === 0) {
      this.cache[this.pageParam.page_number] = false;
    }

    // don't load same data twice
    if (this.cache[this.pageParam.page_number]) {
      this.loading.page = false;
      return;
    }
    this.cache[this.pageParam.page_number] = true;

    // counter of pages loading
    this.loading.registrationList++;
    this.ref.detectChanges();

    this.getRegistrations()
      .subscribe(pagedData => {
        if (!pagedData) {
          this.loading.page = false;
          this.loading.registrationList--;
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

        this.loading.registrationList--;
        this.loading.page = false;

        this.datatableHide = false;

        // detect changes
        this.ref.detectChanges();
      }, error => {
        this.datatableHide = false;
        this.cache[this.pageParam.page_number] = false;

        this.loading.registrationList--;

        // detect changes
        this.ref.detectChanges();
      });
  }

  toggleExpandRow(row: any) {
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
    this.router.navigate([`./information/${row.candidate_id}/profile`], { relativeTo: this.route });
  }

  openModal(): void {
    this.open = !this.open;
  }

  closeModal(item) {
    this.open = !item;
  }

}
