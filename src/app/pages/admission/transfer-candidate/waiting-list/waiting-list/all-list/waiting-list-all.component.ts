import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  Input,
  OnChanges,
  OnInit,
  SimpleChanges,
  ViewChild,
  ElementRef,
} from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { NbMenuService, NbToastRef, NbToastrService } from '@nebular/theme';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../../../../../@core/api/auth.service';
import { debounceTime, filter, map } from 'rxjs/operators';
import { PagedData, PageParam } from '../../../../../../@core/data/page';
import { SortDirection } from '@swimlane/ngx-datatable';
import { SortableColumn, SortEvent } from '../../../../../../@theme/directives/sortable-column.directive';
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
import { scrollLayoutToTop } from '../../../../../../@core/utils/scroll-layout';

@Component({
  selector: 'skr-all-waiting-list',
  templateUrl: './waiting-list-all.component.html',
  styleUrls: ['./waiting-list-all.component.scss'],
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
export class AllCandidateWaitingListComponent implements OnInit, OnChanges {
  @ViewChild('dataTable') dataTable: ElementRef;
  @ViewChild('modalExportExcel') modalExportExcel: any;
  @ViewChild('modalViewFiles') modalViewFiles: any;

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
      { prop: 'contact', dir: SortDirection.asc },
      { prop: 'candidate_name', dir: SortDirection.asc },
      { prop: 'gender', dir: SortDirection.asc },
      { prop: 'date_of_birth', dir: SortDirection.asc },
      { prop: 'current_status', dir: SortDirection.asc },
      { prop: 'participant_category', dir: SortDirection.asc },
    ],
  });

  dropdownAddCandidate = [
    { title: 'Internal', icon: 'person-outline' },
    { title: 'External', icon: 'globe-2-outline' },
  ];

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
    update: null,
    delete: null,
    upload: null,
    cancel: null,
    file: null,
    user: null,
    delete_file: null,
  };

  loading = {
    page: false,
    view: false,
    delete: {},
    allCandidateList: 0,
    upload: false,
    cancel: {},
    file: false,
    delete_file: null,
  };

  open = false;

  myFiles = [];
  staffs = [];
  files = [];
  addedFiles = [];

  paramForm: FormGroup;
  formView: FormGroup;
  search: FormControl = new FormControl(null);
  error = null;
  candidateId = null;
  rows: Array<any> = [];
  currentPage = 1;
  columns: Array<SortableColumn> = [
    { prop: 'school_location_name', header: 'other.menu_admission.test_score.school_level', sortable: true },
    { prop: 'username', header: 'Username', sortable: true },
    { prop: 'contact', header: 'other.menu_admission.candidate.list.all_candidate.contact', sortable: false },
    { prop: 'candidate_name', header: 'other.menu_admission.test_attendance.candidate_name', sortable: true },
    { prop: 'gender', header: 'other.menu_admission.test_attendance.gender', sortable: true },
    { prop: 'date_of_birth', header: 'other.menu_admission.test_attendance.dob', sortable: true },
    { prop: 'current_status_label', header: 'other.menu_admission.candidate.list.all_candidate.current_status', sortable: true },
    { prop: 'waiting_list_assigned_by', header: 'other.menu_admission.waiting_list.all_list.assigned_by', sortable: true },
    { prop: 'batch_details_previous', header: 'other.menu_admission.waiting_list.all_list.batch_previous', sortable: true },
    { prop: 'batch_details_targets', header: 'other.menu_admission.waiting_list.all_list.batch_target', sortable: true },
    {
      prop: 'participant_category',
      header: 'other.menu_admission.candidate.list.all_candidate.participant_category',
      sortable: true,
    },
  ];
  staffId = null;
  modalRef;

  datatableHide = false;
  expandedRowId: any = null;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    public auth: AuthService,
    private toastr: NbToastrService,
    private nbMenuService: NbMenuService,
    private modal: NgbModal,
    private admissionService: AdmissionService,
    private ref: ChangeDetectorRef,
    private fileService: FileService,
  ) {}

  ngOnInit(): void {
    this.getCurrentUser();
    this.initContextMenuAddCandidate();
    this.initParamForm();
    this.filter();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (
      changes.academic_year ||
      changes.school_level_id ||
      changes.school_location_id ||
      changes.batch_id ||
      changes.activeTab
    ) {
      if (this.activeTab === 'all') {
        this.setPage(null, true);
      }
    }
  }

  getCurrentUser(): void {
    if (this.subscription.user) {
      this.subscription.user.unsubscribe();
    }

    this.subscription.user = this.auth.getUser().subscribe(
      (user) => {
        this.staffId = user ? user.staff_id : null;
        this.ref.detectChanges();
      },
      (err) => {
        this.ref.detectChanges();
      },
    );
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
      .candidateWaitingList({
        ...PageParam.encode(this.pageParam),
        search: this.search.value,
        academic_year: this.academic_year,
        school_location_id: this.school_location_id,
        school_level_id: this.school_level_id,
        batch_id: this.batch_id,
        step: 'All',
        action: 'waiting-list',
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

  onSort(event: SortEvent) {
    if (!event) {
      return;
    }
    // set sorting
    this.pageParam.sorts = [
      { prop: event.prop, dir: event.dir === SortDirection.desc ? SortDirection.desc : SortDirection.asc },
    ];
    // get data & reset page
    this.setPage(1, true);
  }

  setPage(pageNumber: number = 1, reset: boolean = false) {
    pageNumber = reset ? 1 : (pageNumber || this.currentPage || 1);
    if (!this.academic_year || !this.activeTab || this.activeTab !== 'all') {
      return;
    }

    if (reset) {
      this.datatableHide = true;
      this.pageParam.resetPage(50);
      this.rows = [];
      this.currentPage = 1;
    }

    this.currentPage = pageNumber;
    this.pageParam.page_number = pageNumber - 1;
    this.pageParam.size = 50;
    this.pageParam.offset = (pageNumber - 1) * 15;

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

        this.rows = pagedData.data || [];

        this.loading.allCandidateList--;

        this.datatableHide = false;

        // detect changes
        this.ref.detectChanges();

        this.scrollTableToTop();
      },
      (error) => {
        this.datatableHide = false;
        this.loading.allCandidateList--;
        // detect changes
        this.ref.detectChanges();
      },
    );
  }

  scrollTableToTop(): void {
    scrollLayoutToTop();
  }

  initContextMenuAddCandidate(): void {
    this.nbMenuService
      .onItemClick()
      .pipe(
        filter(({ tag }) => tag === 'add-candidate-menu'),
        map(({ item: { title } }) => title),
      )
      .subscribe((title) => {
        if (title === 'Internal') {
          this.onAddInternalCandidate();
        } else if (title === 'External') {
          this.onAddExternalCandidate();
        }
      });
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

  onClickCancel(candidateId: number) {
    if (this.subscription.cancel) {
      this.subscription.cancel.unsubscribe();
    }

    this.loading.cancel[candidateId] = true;
    this.subscription.cancel = this.admissionService.cancelCandidate(candidateId).subscribe(
      (res) => {
        if (res.status) {
          const index = this.rows.findIndex((row) => +row.candidate_id === candidateId);
          this.rows.splice(index, 1);
          this.toastr.success(code.success.data_updated, code.success.success);
          this.setPage(null, true);
        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading.cancel[candidateId] = false;
        this.ref.detectChanges();
      },
      (err) => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.cancel[candidateId] = false;
        this.ref.detectChanges();
      },
    );
  }

  onClickDelete(data: any) {
    if (this.subscription.delete) {
      this.subscription.delete.unsubscribe();
    }

    // this.loading.delete[candidateId] = true;
    this.subscription.cancel = this.admissionService.deleteCandidateWaitingList(data).subscribe(
      (res) => {
        if (res.status) {
          const index = this.rows.findIndex((row) => +row.candidate_id === data.candidate_id);
          this.rows.splice(index, 1);
          this.toastr.success(code.success.data_updated, code.success.success);
          this.setPage(null, true);
        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading.delete[data.candidate_id] = false;
        this.ref.detectChanges();
      },
      (err) => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.delete[data.candidate_id] = false;
        this.ref.detectChanges();
      },
    );
  }

  onClickFiles(candidateId: number) {
    this.modalRef = this.modal.open(this.modalViewFiles, {
      size: 'lg',
      centered: true,
      scrollable: true,
    });
    this.candidateId = candidateId;
    this.getFiles(candidateId);
  }

  addWaitingListCandidate(): void {
    this.router.navigate(['./add-waiting-list'], { relativeTo: this.route });
  }

  onAddInternalCandidate(): void {
    this.router.navigate(['./add-internal'], { relativeTo: this.route });
  }

  onAddExternalCandidate(): void {
    this.router.navigate(['../registration'], { relativeTo: this.route });
  }

  onDetailCandidate(row): void {
    this.router.navigate([`/pages/admission/candidate/information/${row.candidate_id}/profile`]);
  }

  onDetailBatch(batchId: number): void {
    this.router.navigate([`/pages/admission/batch/${batchId}/edit`]);
  }

  getFiles(candidateId: number): void {
    if (this.subscription.file) {
      this.subscription.file.unsubscribe();
    }

    this.loading.file = true;
    this.subscription.file = this.admissionService.candidateFiles(candidateId).subscribe(
      (res) => {
        if (res.status) {
          this.myFiles = [];
          this.staffs = [];
          this.myFiles = res.data.my_files;
          this.staffs = res.data.staffs;
        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading.file = false;
        this.ref.detectChanges();
      },
      (err) => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.file = false;
        this.ref.detectChanges();
      },
    );
  }

  onFilesAdded(files) {
    this.files.push(...files.addedFiles);
    this.addedFiles.splice(0, this.addedFiles.length);
    for (const file of files.addedFiles) {
      this.addedFiles.push({
        candidate_pathfile: {
          name: file.name,
          type: file.type,
        },
        is_uploaded_by_staff: true,
        staff_id: this.staffId,
      });
    }

    if (this.addedFiles.length === 0) {
      return;
    }

    setTimeout(() => {
      this.ref.detectChanges();

      if (this.subscription.upload) {
        this.subscription.upload.unsubscribe();
      }

      let toast: NbToastRef | null = null;
      if (this.addedFiles.length > 0) {
        toast = this.toastr.info(code.info.running_in_background, 'Uploading Candidate Files', {
          destroyByClick: false,
          duration: 0,
          icon: 'square',
          toastClass: 'bg-none',
          hasIcon: true,
        });
      }

      this.loading.upload = true;
      this.subscription.upload = this.admissionService
        .uploadCandidateFiles(this.candidateId, {
          candidate_id: this.candidateId,
          files: this.addedFiles,
        })
        .subscribe(
          async (res) => {
            if (res.status) {
              let isError = false;
              let index = 0;
              for (const item of res.data) {
                try {
                  await this.fileService.uploadFile(item.s3, this.files[index]).toPromise();
                } catch (e) {
                  isError = true;
                  this.loading.upload = false;
                  toast.close();
                  this.toastr.danger(code.error.file_upload_error, code.error.error);
                  break;
                }
                index++;
              }
              if (!isError) {
                this.toastr.success(code.success.file_upload_succeed, code.success.success);
                this.loading.upload = false;
                toast.close();
                this.files = [];
                this.addedFiles = [];
                this.getFiles(this.candidateId);
                this.ref.detectChanges();
              }
            } else {
              this.toastr.danger(res.message, code.error.error);
            }
            this.loading.upload = false;
            this.ref.detectChanges();
          },
          (err) => {
            this.toastr.danger(code.error.internal_server_error, code.error.error);
            this.loading.upload = false;
            this.ref.detectChanges();
          },
        );
    }, 1000);
  }

  onDeleteFile(filesId: number): void {
    if (this.subscription.delete_file) {
      this.subscription.delete_file.unsubscribe();
    }

    this.loading.delete_file = true;
    this.subscription.delete_file = this.admissionService.deleteCandidateFile(this.candidateId, filesId).subscribe(
      (res) => {
        if (res.status) {
          const index = this.staffs.findIndex((staff) => +staff.files_id === filesId);
          this.staffs.splice(index, 1);
          this.toastr.success(code.success.data_deleted, code.success.success);
        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading.delete_file = false;
        this.ref.detectChanges();
      },
      (err) => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.delete_file = false;
        this.ref.detectChanges();
      },
    );
  }

  openModal(): void {
    this.open = !this.open;
  }

  closeModal(item) {
    this.open = !item;
  }
}
