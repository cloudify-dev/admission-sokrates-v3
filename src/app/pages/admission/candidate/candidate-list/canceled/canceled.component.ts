import {
  Component,
  OnInit,
  ChangeDetectionStrategy,
  ViewChild,
  ChangeDetectorRef,
  Input, SimpleChanges, OnChanges,
} from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { NbDialogRef, NbDialogService, NbToastrService } from '@nebular/theme';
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
  selector: 'skr-canceled',
  templateUrl: './canceled.component.html',
  styleUrls: ['./canceled.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CanceledComponent implements OnInit, OnChanges {

  @ViewChild('tableCanceledList') table: any;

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

  subscription = {
    list: null,
    restore: null,
  };

  loading = {
    view: false,
    buttonRestoreStudent: {},
    restore: {},
    canceledList: 0,
    page: false,
  };

  rows: Array<any> = [];

  cache = [];
  sortType = SortType;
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
      if (this.activeTab === 'canceled') {
        this.setPage(null, true);
      }
    }

    if (changes.isMobile && !changes.isMobile.firstChange) {
      this.table.rowDetail.collapseAllRows();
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

    this.searchSubscription = this.search.valueChanges
      .pipe(debounceTime(1000))
      .subscribe(res => {
        this.setPage(null, true);
      });
  }

  getCanceledList(): Observable<PagedData<AdmissionCandidateModel>> {
    return this.admissionService.candidateList({
      ...PageParam.encode(this.pageParam),
      search: this.search.value,
      academic_year: this.academic_year,
      school_location_id: this.school_location_id,
      school_level_id: this.school_level_id,
      batch_id: this.batch_id,
      step: 'Canceled',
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
      || this.activeTab !== 'canceled'
    ) {
      return;
    }

    this.loading.page = true;

    if (reset) {
      this.datatableHide = true;
      this.loading.canceledList = 0;

      // reset Page
      pageInfo = this.pageParam.resetPage(this.table?.pageSize);
      this.rows = [];
      this.cache = [];
    }

    // current page number is determined by last call to setPage
    this.pageParam.fromPageInfo(pageInfo);

    const tempRows = this.rows.slice(this.pageParam.offset, (this.pageParam.size * (this.pageParam.page_number + 1)));
    if (tempRows.some(value => !value) && this.loading.canceledList === 0) {
      this.cache[this.pageParam.page_number] = false;
    }

    // don't load same data twice
    if (this.cache[this.pageParam.page_number]) {
      this.loading.page = false;
      return;
    }
    this.cache[this.pageParam.page_number] = true;

    // counter of pages loading
    this.loading.canceledList++;
    this.ref.detectChanges();

    this.getCanceledList()
      .subscribe(pagedData => {
        if (!pagedData) {
          this.loading.page = false;
          this.loading.canceledList--;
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

        this.loading.canceledList--;
        this.loading.page = false;

        this.datatableHide = false;

        // detect changes
        this.ref.detectChanges();
      }, error => {
        this.loading.page = false;
        this.datatableHide = false;
        this.cache[this.pageParam.page_number] = false;
        this.loading.canceledList--;

        // detect changes
        this.ref.detectChanges();
      });
  }

  toggleExpandRow(row: any) {
    this.table.rowDetail.toggleExpandRow(row);
  }

  onDetailCandidate(row): void {
    this.router.navigate([`./information/${row.candidate_id}/profile`], { relativeTo: this.route });
  }

  onRestoreStudent(candidateId: number): void {
    if (this.subscription.restore) {
      this.subscription.restore.unsubscribe();
    }

    this.loading.restore[candidateId] = true;
    this.subscription.restore =
      this
        .admissionService
        .restoreCandidate(candidateId)
        .subscribe(res => {
          if (res.status) {
            const index = this.rows.findIndex(row => +row.candidate_id === candidateId);
            this.rows.splice(index, 1);
            this.toastr.success(code.success.data_updated, code.success.success);
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.restore[candidateId] = false;
          this.ref.detectChanges();
        }, err => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.restore[candidateId] = false;
          this.ref.detectChanges();
        });
  }

  openModal(): void {
    this.open = !this.open;
  }

  closeModal(item) {
    this.open = !item;
  }
}
