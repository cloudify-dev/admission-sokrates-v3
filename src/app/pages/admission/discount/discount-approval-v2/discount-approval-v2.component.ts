import {
  Component,
  OnInit,
  OnDestroy,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  ViewChild,
  ElementRef,
} from '@angular/core';
import {
  PERMISSION_ADMISSION_DISCOUNT_APPROVAL_APPROVE,
  PERMISSION_ADMISSION_DISCOUNT_APPROVAL_VIEW,
} from '../../../../@core/data/permissions';
import { FormControl, FormGroup } from '@angular/forms';
import { AdmissionService } from '../../../../@core/api/admission.service';
import { NbToastrService } from '@nebular/theme';
import { AuthService } from '../../../../@core/api/auth.service';
import { code } from '../../../../@core/data/code';
import { PagedData, PageParam } from '../../../../@core/data/page';
import { AdmissionCandidateModel } from '../../../../@core/data/admission-candidate';
import { Observable, Subscription } from 'rxjs';
import { debounceTime, map } from 'rxjs/operators';
import { SortDirection } from '@swimlane/ngx-datatable';
import { SortableColumn, SortEvent } from '../../../../@theme/directives/sortable-column.directive';
import { FinanceService } from '../../../../@core/api/finance.service';
import { ActivatedRoute, Router } from '@angular/router';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import swal from 'sweetalert2';
import { TranslateService } from '@ngx-translate/core';
import { scrollLayoutToTop } from '../../../../@core/utils/scroll-layout';

@Component({
  selector: 'skr-discount-approval-v2',
  templateUrl: './discount-approval-v2.component.html',
  styleUrls: ['./discount-approval-v2.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DiscountApprovalV2Component implements OnInit, OnDestroy {
  @ViewChild('dataTable') dataTable: ElementRef;
  @ViewChild('modalTableAddDiscount') modalTableAddDiscount: any;
  @ViewChild('modalTableShowFeeRelation') modalTableShowFeeRelation: any;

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

  columns: Array<SortableColumn> = [
    { prop: 'school_location_name', header: 'other.menu_admission.test_score.school_level', sortable: true },
    { prop: 'username', header: 'Username', sortable: true },
    {
      prop: 'candidate_id',
      header: 'other.menu_admission.candidate.list.registration.candidate_name',
      sortable: true,
    },
    { prop: 'total_remaining', header: 'other.menu_admission.candidate.list.all_candidate.total_fee', sortable: true },
    {
      prop: 'total_remaining_before_discount',
      header: 'other.menu_admission.candidate.list.all_candidate.total_fee_before_discount',
      sortable: true,
    },
  ];

  loading = {
    candidateList: false,
    discountList: [],
    submit: false,
    relation: false,
    save_discount: [],
    save_approval: false,
  };

  subscriber = {
    discount_list: null,
    submit: null,
    relation: null,
  };

  searchSubscription: Subscription;

  error = {
    academic_year: 'Please select Academic Year',
    no_data_found: 'No Data Found!',
    list: null,
  };

  permissions = {
    view: PERMISSION_ADMISSION_DISCOUNT_APPROVAL_VIEW,
    approve: PERMISSION_ADMISSION_DISCOUNT_APPROVAL_APPROVE,
  };

  paramForm: FormGroup;
  search: FormControl = new FormControl(null);
  rows: Array<any> = [];
  currentPage = 1;
  open = false;
  candidateId = null;
  modalRef;

  feeRelations = [];
  totalRemaining = 0;
  isCompleted = false;
  isTotallyPaid = false;

  editing = false;

  discountCandidate = null;

  summary = false;

  selectedCandidates = [];

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    public authService: AuthService,
    public admissionService: AdmissionService,
    public financeService: FinanceService,
    private translate: TranslateService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private modal: NgbModal,
  ) {
  }

  ngOnInit(): void {
    this.initParamForm();
    this.filter();
  }

  ngOnDestroy() {
    this.modal.dismissAll();
  }

  filter(): void {
    if (this.searchSubscription) {
      this.searchSubscription.unsubscribe();
    }
    this.searchSubscription =
      this
        .search
        .valueChanges
        .pipe(debounceTime(1000))
        .subscribe(res => {
          this.setPage(null, true);
        });
  }

  initParamForm() {
    this.paramForm = new FormGroup({
      academic_year: new FormControl(null),
      school_level_id: new FormControl(null),
      school_level_name: new FormControl(null),
      school_location_id: new FormControl(null),
      school_location_name: new FormControl(null),
      batch_id: new FormControl(null),
      batch_name: new FormControl(null),
      search: new FormControl(null),
    });
  }

  onChangeAcademicYear(item): void {
    this.paramForm.controls['academic_year'].setValue(item ? item.academic_year_val : null);

    this.paramForm.controls['school_location_id'].setValue(null);
    this.paramForm.controls['school_location_name'].setValue(null);
    this.paramForm.controls['school_level_id'].setValue(null);
    this.paramForm.controls['school_level_name'].setValue(null);
    this.paramForm.controls['batch_id'].setValue(null);
    this.paramForm.controls['batch_name'].setValue(null);
  }

  onChangeSchoolLevelAndLocation(item) {
    this.paramForm.controls['school_location_id'].markAsTouched();
    this.paramForm.controls['school_location_id'].setValue(item ? item.school_location_id : null);
    this.paramForm.controls['school_location_name'].setValue(item ? item.school_location_name : null);

    this.paramForm.controls['school_level_id'].markAsTouched();
    this.paramForm.controls['school_level_id'].setValue(item ? item.school_level_id : null);
    this.paramForm.controls['school_level_name'].setValue(item ? item.school_level_name : null);

    this.paramForm.controls['batch_id'].setValue(null);
    this.paramForm.controls['batch_name'].setValue(null);

    this.setPage(null, true);
  }

  onChangeBatch(item): void {
    this.paramForm.controls['batch_id'].setValue(item ? item.batch_id : null);
    this.paramForm.controls['batch_name'].setValue(item ? item.batch_name : null);

    this.setPage(null, true);
  }

  getCandidateListV2(): Observable<PagedData<AdmissionCandidateModel>> {
    return this.admissionService.candidateListV2({
      ...PageParam.encode(this.pageParam),
      search: this.search.value,
      academic_year: this.paramForm.value.academic_year,
      school_location_id: this.paramForm.value.school_location_id,
      school_level_id: this.paramForm.value.school_level_id,
      batch_id: this.paramForm.value.batch_id,
      step: 'Discount Approval',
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

            this.error.list = i.message;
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
    pageNumber = reset ? 1 : (pageNumber || this.currentPage || 1);
    if (!this.paramForm.controls['academic_year'].value && !this.paramForm.controls['school_location_id'].value) {
      return;
    }

    if (reset) {
      this.pageParam.resetPage(50);
      this.rows = [];
      this.currentPage = 1;
      this.selectedCandidates = [];
    }

    this.currentPage = pageNumber;
    this.pageParam.page_number = pageNumber - 1;
    this.pageParam.size = 50;
    this.pageParam.offset = (pageNumber - 1) * 20;

    this.loading.candidateList = true;
    this.ref.detectChanges();

    this.getCandidateListV2()
      .subscribe(pagedData => {
        if (!pagedData) {
          this.loading.candidateList = false;
          this.ref.detectChanges();
          return;
        }

        // update total count
        this.pageParam.total_elements = pagedData.page.total_elements;

        // replace rows with current page data
        this.rows = pagedData.data || [];

        this.loading.candidateList = false;

        // detect changes
        this.ref.detectChanges();
        this.scrollTableToTop();
      }, error => {
        this.loading.candidateList = false;
        // detect changes
        this.ref.detectChanges();
      });
  }

  openModal(): void {
    this.open = !this.open;
  }

  closeModal(item) {
    this.open = !item;
  }

  onDetailCandidate(row): void {
    this.router.navigate([`./information-v2/${row.candidate_id}/profile`], { relativeTo: this.route });
  }

  close(): void {
    this.modal.dismissAll();
  }

  getCandidateFeeRelationV2(row, edit = false): void {
    this.editing = edit;
    if (this.subscriber.relation) {
      this.subscriber.relation.unsubscribe();
    }

    this.candidateId = row.candidate_id;
    this.discountCandidate = row;
    this.loading.relation = true;
    this.subscriber.relation =
      this
        .admissionService
        .candidateFeeRelationV2(this.candidateId, { discount: true, discount_approval: true })
        .subscribe(res => {
          if (res.status) {
            this.feeRelations = res.data?.fees || [];
            this.isCompleted = res.data?.is_completed || false;
            this.totalRemaining = res.data?.total_remaining || 0;
            this.feeRelations.forEach(item => {
              item.payment = item.fee_amount - item.remaining;
            });

            if (res.data?.total_remaining < 1) {
              this.isTotallyPaid = true;
            }

            this.modalRef = this.modal.open(this.modalTableShowFeeRelation, {
              ariaLabelledBy: 'modal-basic-title',
              keyboard: false,
              backdrop: 'static',
              fullscreen: true,
              centered: true,
              size: 'xl',
            });
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.relation = false;
          this.ref.detectChanges();
        }, err => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.relation = false;
          this.ref.detectChanges();
        });
  }

  scrollTableToTop(): void {
    scrollLayoutToTop();
  }

  onSelectCandidate(row: any, checked: boolean): void {
    if (checked) {
      if (!this.isCandidateSelected(row.candidate_id)) {
        this.selectedCandidates.push(row);
      }
    } else {
      this.selectedCandidates = this.selectedCandidates.filter(
        (candidate) => typeof candidate !== 'object' || +candidate.candidate_id !== +row.candidate_id,
      );
    }
  }

  isCandidateSelected(candidateId: number): boolean {
    return this.selectedCandidates.some(
      (candidate) =>
        (typeof candidate === 'object' && +candidate.candidate_id === +candidateId) || +candidate === +candidateId,
    );
  }

  isAllPageSelected(): boolean {
    return this.rows.length > 0 && this.rows.every((row) => this.isCandidateSelected(row.candidate_id));
  }

  onSelectAllCurrentPage(checked: boolean): void {
    if (checked) {
      this.rows.forEach((row) => {
        if (!this.isCandidateSelected(row.candidate_id)) {
          this.selectedCandidates.push(row);
        }
      });
    } else {
      this.selectedCandidates = this.selectedCandidates.filter(
        (candidate) =>
          typeof candidate !== 'object' ||
          !this.rows.some((row) => +row.candidate_id === +candidate.candidate_id),
      );
    }
  }

  candidateApproval(approval: boolean, candidateId = null) {
    this.loading.save_approval = true;
    if (candidateId) {
      this.selectedCandidates = [];
      this.selectedCandidates.push(candidateId);
    }

    this.admissionService.candidateFeeDiscountApprovalV2(
      {
        candidate_ids: candidateId ? this.selectedCandidates : this.selectedCandidates.map(candidate => candidate.candidate_id),
        school_location_id: this.paramForm.controls['school_location_id'].value,
        approval: approval,
      },
    ).subscribe(response => {
      if (response.status) {
        this.toastr.success(code.success.data_saved, code.success.success);
        this.modal.dismissAll();
        this.setPage(null, true);
      }

      this.loading.save_approval = false;
      this.ref.detectChanges();
    }, error => {
      this.loading.save_approval = false;
      this.error.list = error.message;
      this.toastr.danger(error.message, code.error.error);
      this.ref.detectChanges();
    });
  }
}

