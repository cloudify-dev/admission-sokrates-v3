import {
  AfterViewInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  Input,
  OnChanges,
  OnInit,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { NbMenuService, NbToastRef, NbToastrService } from '@nebular/theme';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../../../../../@core/api/auth.service';
import { debounceTime, filter, map } from 'rxjs/operators';
import { PagedData, PageInfo, PageParam } from '../../../../../../@core/data/page';
import { SortDirection, SortType } from '@swimlane/ngx-datatable';
import { Observable } from 'rxjs';
import { AdmissionService } from '../../../../../../@core/api/admission.service';
import { code } from '../../../../../../@core/data/code';
import { AdmissionCandidateModel } from '../../../../../../@core/data/admission-candidate';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { FileService } from '../../../../../../@core/utils/file.service';
import {
  PERMISSION_WAITING_LIST_ADD,
  PERMISSION_WAITING_LIST_DELETE,
  PERMISSION_ADMISSION_CANDIDATE_EXPORT,
  PERMISSION_WAITING_LIST_DELETE_TYPO,
} from '../../../../../../@core/data/permissions';
import { saveAs } from 'file-saver';
import { TranslateService } from '@ngx-translate/core';
@Component({
  selector: 'skr-all-re-register-candidate-list',
  templateUrl: './re-register-candidate-list-all.component.html',
  styleUrls: ['./re-register-candidate-list-all.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [
    `
      button {
        display: inline-flex;
        align-items: center;
      }
      button ng-icon {
        font-size: 1.2em;
        margin-right: 0.5rem;
      }
    `,
  ],
})
export class AllReRegisterCandidateListComponent implements OnInit, OnChanges, AfterViewInit {
  @ViewChild('tableAllCandidateList') table: any;
  @ViewChild('modalViewDetail') modalViewDetail: any;

  @Input() academic_year: any = null;
  @Input() school_location_id: any = null;
  @Input() schoolLocationName = null;
  @Input() school_level_id: any = null;
  @Input() schoolLevelName = null;
  @Input() batch_id: any = null;
  @Input() batchName = null;

  viewInitialized = false;

  pageParam = new PageParam({
    sorts: [
      { prop: 'batch_target.school_location_name', dir: SortDirection.asc },
      { prop: 'batch_current.batch_name', dir: SortDirection.asc },
      { prop: 'batch_target.batch_name', dir: SortDirection.asc },
      { prop: 'batch_step_target', dir: SortDirection.asc },
      { prop: 'is_payment_data_moved', dir: SortDirection.asc },
      { prop: 'user_staff.fullname', dir: SortDirection.asc },
    ],
  });

  permissions = {
    add: PERMISSION_WAITING_LIST_ADD,
    export: PERMISSION_ADMISSION_CANDIDATE_EXPORT,
    delete: PERMISSION_WAITING_LIST_DELETE,
    delete_typo: PERMISSION_WAITING_LIST_DELETE_TYPO,
    cancel: PERMISSION_WAITING_LIST_DELETE,
  };

  subscription = {
    list: null,
    search: null,
    export_excel: null,
  };

  loading = {
    allCandidateList: 0,
    export_excel: false,
  };

  open = false;

  paramForm: FormGroup;
  formView: FormGroup;
  search: FormControl = new FormControl(null);
  error = null;
  candidateId = null;
  candidateDetail = null;
  rows: Array<any> = [];
  cache = [];
  sortType = SortType;
  modalRef;

  datatableHide = false;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    public auth: AuthService,
    private toastr: NbToastrService,
    private modal: NgbModal,
    private admissionService: AdmissionService,
    private ref: ChangeDetectorRef,
    private translate: TranslateService,
  ) {}

  ngOnInit(): void {
    this.initParamForm();
    this.filter();
  }

  ngAfterViewInit(): void {
    this.viewInitialized = true;
    // Trigger initial load if academic_year is already set
    if (this.academic_year) {
      this.setPage(null, true);
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes.academic_year || changes.school_location_id || changes.school_level_id || changes.batch_id) {
      // Only call setPage if view is initialized
      if (this.viewInitialized) {
        this.setPage(null, true);
      }
    }
  }

  filter(): void {
    if (this.subscription.search) {
      this.subscription.search.unsubscribe();
    }
    this.subscription.search = this.search.valueChanges.pipe(debounceTime(1000)).subscribe((res) => {
      this.setPage(null, true);
    });
  }

  getAllCandidates(): Observable<PagedData<AdmissionCandidateModel>> {
    return this.admissionService
      .getReRegisterCandidateListFiltered({
        ...PageParam.encode(this.pageParam),
        search: this.search.value,
        academic_year: this.academic_year,
        school_location_id: this.school_location_id,
        school_level_id: this.school_level_id,
        batch_id: this.batch_id,
        action: 're-register',
        is_http_request: 'false',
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
    if (!this.academic_year) {
      return;
    }

    if (reset) {
      this.datatableHide = true;
      this.loading.allCandidateList = 0;

      pageInfo = this.pageParam.resetPage(this.table?.pageSize);
      this.rows = [];
      this.cache = [];
    }

    // current page number is determined by last call to setPage
    this.pageParam.fromPageInfo(pageInfo);

    const tempRows = this.rows.slice(this.pageParam.offset, this.pageParam.size * (this.pageParam.page_number + 1));
    if (tempRows.some((value) => !value) && this.loading.allCandidateList === 0) {
      this.cache[this.pageParam.page_number] = false;
    }

    // don't load same data twice
    if (this.cache[this.pageParam.page_number]) {
      return;
    }
    this.cache[this.pageParam.page_number] = true;

    // counter of pages loading
    this.loading.allCandidateList++;
    this.ref.detectChanges();

    this.getAllCandidates().subscribe(
      (pagedData) => {
        if (!pagedData) {
          this.loading.allCandidateList--;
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

        this.loading.allCandidateList--;

        this.datatableHide = false;

        // detect changes
        this.ref.detectChanges();
      },
      (error) => {
        this.datatableHide = false;
        this.cache[this.pageParam.page_number] = false;
        this.loading.allCandidateList--;
        // detect changes
        this.ref.detectChanges();
      },
    );
  }

  toggleExpandRow(row) {
    this.table.rowDetail.toggleExpandRow(row);
  }

  initParamForm(): void {
    this.paramForm = new FormGroup({
      candidate_id: new FormControl(null),
      school_level_name: new FormControl(null),
      username: new FormControl(null),
      contact: new FormControl(null),
      email: new FormControl(null),
      phone_number: new FormControl(null),
      candidate_name: new FormControl(null),
      gender: new FormControl(null),
      date_of_birth: new FormControl(null),
      current_status: new FormControl(null),
      participant_category: new FormControl(null),
      academic_year: new FormControl(null),
      period_id: new FormControl(null),
      angkatan: new FormControl(null),
      school_location_id: new FormControl(null),
      school_level_id: new FormControl(null),
      year_level_id: new FormControl(null),
      pathway_id: new FormControl(null),
    });
  }

  addReRegisterCandidate(): void {
    this.router.navigate(['./add-re-register-candidate'], { relativeTo: this.route });
  }

  onDetailCandidate(row: any): void {
    this.router.navigate([`/pages/admission/candidate/information/${row.candidate_id}/profile`]);
  }

  onViewDetailList(row: any): void {
    this.candidateDetail = row;
    this.modalRef = this.modal.open(this.modalViewDetail, {
      size: 'xl',
      centered: true,
      scrollable: true,
    });
  }

  onClickExportToExcel(): void {
    this.loading.export_excel = true;
    this.subscription.export_excel = this.admissionService
      .candidateReRegisterExportExcel({
        ...PageParam.encode(this.pageParam),
        search: this.search.value,
        academic_year: this.academic_year,
        school_location_id: this.school_location_id,
        school_location_name: this.schoolLocationName,
        school_level_id: this.school_level_id,
        batch_id: this.batch_id,
        batch_name: this.batchName,
        action: 're-register',
        is_http_request: 'true', // set jadi true biar ngga return success atau failure, tapi langsung hasilnya
        lang: this.translate.currentLang,
      })
      .subscribe(
        (res) => {
          saveAs(res, 'Sokrates_Admission_Re-Register-Candidate.xlsx');
          this.loading.export_excel = false;
          this.ref.markForCheck();
        },
        (error) => {
          this.loading.export_excel = false;
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.ref.markForCheck();
        },
      );
  }
}
