import {
  Component,
  OnInit,
  AfterViewInit,
  ChangeDetectionStrategy,
  ViewChild,
  ChangeDetectorRef, Input, OnChanges, SimpleChanges,
} from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { NbToastrService } from '@nebular/theme';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../../../../@core/api/auth.service';
import { PagedData, PageInfo, PageParam } from '../../../../../@core/data/page';
import { SortDirection, SortType } from '@swimlane/ngx-datatable';
import { Observable } from 'rxjs';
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

@Component({
  selector: 'skr-completed-v2',
  templateUrl: './completed-v2.component.html',
  styleUrls: ['./completed-v2.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CompletedV2Component implements OnInit, OnChanges, AfterViewInit {

  @ViewChild('tabletable') table: any;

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
    generate_nis: false,
    download: {},
  };

  subscription = {
    search: null,
    download: null,
  };

  open = {
    export_excel: false,
    generate_nis: false,
    payment_detail: false,
  };

  paginationHelper: PaginationHelper<AdmissionCandidateModel>;
  sortType = SortType;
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
  ) { }

  ngOnInit(): void {
    this.paginationHelper = new PaginationHelper<AdmissionCandidateModel>({
      getData: (pageParam) => this.gettable(pageParam),
      pageParam: this.pageParam,
      getTablePageSize: () => this.table?.pageSize,
      changeDetectorRef: this.ref,
      toastr: this.toastr,
      onPageLoad: () => { this.datatableHide = false; },
      onPageError: () => { this.datatableHide = false; },
    });
    this.initParamForm();
    this.filter();
  }

  ngAfterViewInit(): void {
    if (this.activeTab === 'completed' && this.academic_year) {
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
      if (this.activeTab === 'completed') {
        this.setPage(null, true);
      }
    }

  }

  filter(): void {
    if (this.subscription.search) {
      this.subscription.search.unsubscribe();
    }
    this.subscription.search = this.search.valueChanges
      .pipe(debounceTime(1000))
      .subscribe(res => {
        this.setPage(null, true);
      });
  }

  initParamForm(): void {
    this.paramForm = new FormGroup({
      other_status: new FormControl(null),
    });
  }

  onChangeStatus(item: any): void {
    this.paramForm.controls['other_status'].setValue(item ? item.value : null);
    this.setPage(null, true);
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
    if (!this.academic_year || !this.activeTab || this.activeTab !== 'completed') return;
    if (reset) this.datatableHide = true;
    if (!this.paginationHelper) return;
    this.paginationHelper.setPage(pageInfo, reset);
  }

  toggleExpandRow(row) {
    this.table.rowDetail.toggleExpandRow(row);
  }

  onDetailCandidate(row): void {
    this.router.navigate([`./information-v2/${row.candidate_id}/profile`], { relativeTo: this.route });
  }

  openModal(tag: string, candidateId = null, currentStatus = null): void {
    this.currentStatus = null;
    if (tag === 'export_excel') {
      this.open.export_excel = !this.open.export_excel;
    } else if (tag === 'generate_nis') {
      this.open.generate_nis = !this.open.generate_nis;
    } else if (tag === 'payment_detail') {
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
    if (this.subscription.download) {
      this.subscription.download.unsubscribe();
    }

    this.loading.download[candidateId] = true;
    this.subscription.download[candidateId] =
      this
        .admissionService
        .downloadCandidateProfile(candidateId)
        .subscribe(res => {
          saveAs(res, 'candidate-profile.pdf');
          this.loading.download[candidateId] = false;
          this.ref.markForCheck();
        }, err => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.download[candidateId] = false;
          this.ref.markForCheck();
        });
  }

}
