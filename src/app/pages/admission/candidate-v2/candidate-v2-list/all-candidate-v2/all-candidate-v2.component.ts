import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  Input,
  OnChanges,
  OnInit,
  AfterViewInit,
  SimpleChanges,
  ViewChild,
  ElementRef,
} from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { NbMenuService, NbToastRef, NbToastrService } from '@nebular/theme';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../../../../@core/api/auth.service';
import { debounceTime, filter, map } from 'rxjs/operators';
import { PagedData, PageParam } from '../../../../../@core/data/page';
import { SortDirection } from '@swimlane/ngx-datatable';
import { SortableColumn, SortEvent } from '../../../../../@theme/directives/sortable-column.directive';
import { Observable } from 'rxjs';
import { AdmissionService } from '../../../../../@core/api/admission.service';
import { code } from '../../../../../@core/data/code';
import { AdmissionCandidateModel } from '../../../../../@core/data/admission-candidate';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { FileService } from '../../../../../@core/utils/file.service';
import {
  PERMISSION_ADMISSION_CANDIDATE_CANCEL,
  PERMISSION_ADMISSION_CANDIDATE_DELETE,
  PERMISSION_ADMISSION_CANDIDATE_EXPORT,
  PERMISSION_ADMISSION_ADMIN_REGISTRATION,
} from '../../../../../@core/data/permissions';
import { io } from 'socket.io-client';
import { ConfigService } from '../../../../../@core/utils/config.service';
import swal from 'sweetalert2';
import { SplitAction } from '../../../../../@core/components/split-button/split-button.model';
import { TranslateService } from '@ngx-translate/core';
import { PaginationHelper } from '../../../../../@core/utils/pagination';

@Component({
  selector: 'skr-all-candidate-v2',
  templateUrl: './all-candidate-v2.component.html',
  styleUrls: ['./all-candidate-v2.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AllCandidateV2Component implements OnInit, OnChanges, AfterViewInit {
  @ViewChild('dataTable') dataTable: ElementRef;
  @ViewChild('modalExportExcel') modalExportExcel: any;
  @ViewChild('modalViewFiles') modalViewFiles: any;
  @ViewChild('templateModalExportPdf', { static: true }) templateModalExportPdf: NgbModalRef | undefined;
  @ViewChild('modalUploadExternal') modalUploadExternal: any;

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
      { prop: 'created_at', dir: SortDirection.asc },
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

  dropdownAddCandidate = [{ title: 'Internal' }, { title: 'External' }];

  permissions = {
    export: PERMISSION_ADMISSION_CANDIDATE_EXPORT,
    delete: PERMISSION_ADMISSION_CANDIDATE_DELETE,
    cancel: PERMISSION_ADMISSION_CANDIDATE_CANCEL,
    adminRegistration: PERMISSION_ADMISSION_ADMIN_REGISTRATION,
  };

  /** Actions for the Export split button. Rebuilt whenever the UI language changes. */
  downloadActions: SplitAction[] = [];

  onDownloadSelect(action: SplitAction): void {
    if (action.id === 'excel') {
      this.openModal('exportExcel');
    } else if (action.id === 'pdf') {
      this.onExportPDFCandidateProfilePerBatch();
    }
  }

  subscription = {
    search: null,
    update: null,
    delete: null,
    upload: null,
    cancel: null,
    file: null,
    user: null,
    delete_file: null,
    generate_pdf: null,
    language: null,
  };

  loading = {
    view: false,
    delete: {},
    upload: false,
    cancel: {},
    file: false,
    delete_file: null,
  };

  progress = {
    filtered: 0,
    percentage: 0,
    total: 0,
    completed: 0,
    word: '',
    is_done: false,
  };

  open = {
    exportExcel: false,
    uploadExternal: false,
  };

  socket = null;
  socketId = null;
  exportTypeFile = 'PDF';

  exitTimer = 5;

  myFiles = [];
  staffs = [];
  files = [];
  addedFiles = [];

  paramForm: FormGroup;
  formView: FormGroup;
  search: FormControl = new FormControl(null);
  error = null;
  candidateId = null;
  columns: Array<SortableColumn> = [
    { prop: 'candidate_name', header: 'other.menu_admission.test_attendance.candidate_name', sortable: true },
    { prop: 'origin_school', header: 'other.menu_admission.candidate.add.internal.school_origin', sortable: true },
    { prop: 'school_location_name', header: 'other.menu_admission.test_score.school_location', sortable: true },
    { prop: 'batch_name', header: 'other.menu_admission.candidate.list.all_candidate.batch_name', sortable: true },
    { prop: 'current_status_label', header: 'other.menu_admission.candidate.list.all_candidate.current_status', sortable: true },
    { prop: 'gender', header: 'other.menu_admission.test_attendance.gender', sortable: true },
    { prop: 'date_of_birth', header: 'other.menu_admission.test_attendance.dob', sortable: true },
    { prop: 'username', header: 'Username', sortable: true },
    { prop: 'contact', header: 'other.menu_admission.candidate.list.all_candidate.contact', sortable: false },
  ];
  staffId = null;
  tenantUuid = null;
  modalRef;

  datatableHide = false;

  /** Guards against the initial load firing twice across ngOnInit/ngAfterViewInit. */
  private initialLoadDone = false;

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
    private configService: ConfigService,
    private translate: TranslateService,
  ) {}

  ngOnInit(): void {
    this.buildDownloadActions();
    this.subscription.language = this.translate.onLangChange.subscribe(() => {
      this.buildDownloadActions();
      this.ref.markForCheck();
    });
    this.paginationHelper = new PaginationHelper<AdmissionCandidateModel>({
      getData: (pageParam) => this.getAllCandidates(pageParam),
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

    this.getCurrentUser();
    this.initContextMenuAddCandidate();
    this.initParamForm();
    this.filter();

    // The first ngOnChanges fires before ngOnInit runs (so paginationHelper was still
    // undefined and the initial load got dropped). Now that the helper exists, trigger
    // the initial load here so the table shows data immediately on first render.
    this.loadInitialData();
  }

  /** Fires the first data load once inputs are available. Safe to call from multiple hooks. */
  private loadInitialData(): void {
    if (this.initialLoadDone) {
      return;
    }
    if (this.activeTab === 'all' && this.academic_year && this.paginationHelper) {
      this.initialLoadDone = true;
      this.setPage(null, true);
    }
  }

  private buildDownloadActions(): void {
    this.downloadActions = [
      { id: 'excel', label: this.translate.instant('main.export_excel'), icon: 'file-text-outline' },
      { id: 'pdf', label: this.translate.instant('main.export_pdf'), icon: 'file-outline' },
    ];
  }

  ngAfterViewInit(): void {
    // Fallback: ensure the initial load runs if it hasn't already (handles the
    // lazy tab-render timing where inputs arrive before the helper is ready).
    this.loadInitialData();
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
        // ngOnChanges can run before ngOnInit on the very first change, at which point
        // paginationHelper doesn't exist yet. Defer to loadInitialData() in that case.
        if (!this.paginationHelper) {
          return;
        }
        // Reset so subsequent filter changes always reload, and the initial-load
        // guard doesn't block them.
        this.initialLoadDone = true;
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
        this.tenantUuid = user ? user.tenant_uuid : null;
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

  getAllCandidates(pageParam: PageParam): Observable<PagedData<AdmissionCandidateModel> | undefined> {
    return this.admissionService
      .candidateListV2({
        ...PageParam.encode(pageParam),
        search: this.search.value,
        academic_year: this.academic_year,
        school_location_id: this.school_location_id,
        school_level_id: this.school_level_id,
        batch_id: this.batch_id,
        step: 'All',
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
    this.pageParam.sorts = [
      { prop: event.prop, dir: event.dir === SortDirection.desc ? SortDirection.desc : SortDirection.asc },
    ];
    this.setPage(1, true);
  }

  setPage(pageNumber: number = 1, reset: boolean = false) {
    if (!this.academic_year || !this.activeTab || this.activeTab !== 'all') {
      return;
    }

    if (reset) {
      this.datatableHide = true;
    }

    if (!this.paginationHelper) return;
    this.paginationHelper.setPage(pageNumber, reset);
  }

  scrollTableToTop(): void {
    if (this.dataTable) {
      this.dataTable.nativeElement.scrollIntoView();
    }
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

  onClickCancel(candidateId: number, cancellation: Event) {
    if (this.subscription.cancel) {
      this.subscription.cancel.unsubscribe();
    }

    this.loading.cancel[candidateId] = true;
    this.subscription.cancel = this.admissionService
      .cancelCandidate(candidateId, {
        reason: cancellation,
      })
      .subscribe(
        (res) => {
          if (res.status) {
            const index = this.paginationHelper.findRowIndex((row: any) => +row.candidate_id === candidateId);
            if (index >= 0) {
              this.paginationHelper.removeRowAt(index);
            }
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

  onClickDelete(candidateId: number) {
    if (this.subscription.delete) {
      this.subscription.delete.unsubscribe();
    }

    this.loading.delete[candidateId] = true;
    this.subscription.cancel = this.admissionService.deleteCandidate(candidateId).subscribe(
      (res) => {
        if (res.status) {
          const index = this.paginationHelper.findRowIndex((row: any) => +row.candidate_id === candidateId);
          if (index >= 0) {
            this.paginationHelper.removeRowAt(index);
          }
          this.toastr.success(code.success.data_updated, code.success.success);
          this.setPage(null, true);
        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading.delete[candidateId] = false;
        this.ref.detectChanges();
      },
      (err) => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.delete[candidateId] = false;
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

  onAddInternalCandidate(): void {
    if (this.auth.userPermission[this.permissions.adminRegistration]) {
      this.router.navigate(['./add-internal-v2'], { relativeTo: this.route });
    } else {
      swal.fire({
        title: this.translate.instant('main.warning').concat('!'),
        text: this.translate
          .instant(`other.menu_admission.candidate.list.registration.you_are_not_authorized_to_register_candidates`)
          .concat('!'),
        icon: 'warning',
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#cc8800',
        confirmButtonText: this.translate.instant('OK'),
        reverseButtons: true,
      });
    }
  }

  onAddExternalCandidate(): void {
    if (this.auth.userPermission[this.permissions.adminRegistration]) {
      this.router.navigate(['../registration-v2'], { relativeTo: this.route });
    } else {
      swal.fire({
        title: this.translate.instant('main.warning').concat('!'),
        text: this.translate
          .instant(`other.menu_admission.candidate.list.registration.you_are_not_authorized_to_register_candidates`)
          .concat('!'),
        icon: 'warning',
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#cc8800',
        confirmButtonText: this.translate.instant('OK'),
        reverseButtons: true,
      });
    }
  }

  onDetailCandidate(row): void {
    this.router.navigate([`./information-v2/${row.candidate_id}/profile`], { relativeTo: this.route });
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

  openModal(item): void {
    if (item === 'uploadExternal') {
      if (this.auth.userPermission[this.permissions.adminRegistration]) {
        this.open[item] = !this.open[item];
      } else {
        swal.fire({
          title: this.translate.instant('main.warning').concat('!'),
          text: this.translate
            .instant(`other.menu_admission.candidate.list.registration.you_are_not_authorized_to_register_candidates`)
            .concat('!'),
          icon: 'warning',
          confirmButtonColor: '#3085d6',
          cancelButtonColor: '#cc8800',
          confirmButtonText: this.translate.instant('OK'),
          reverseButtons: true,
        });
      }
    } else {
      this.open[item] = !this.open[item];
    }
  }

  closeModal(item) {
    this.open[item] = !this.open[item];
  }

  onExportPDFCandidateProfilePerBatch() {
    // Reset Progress
    this.progress = {
      filtered: 0,
      percentage: 0,
      total: 0,
      completed: 0,
      word: 'Fetching Data...',
      is_done: false,
    };

    this.exportTypeFile = 'PDF';

    if (this.subscription.generate_pdf) {
      this.subscription.generate_pdf.unsubscribe();
    }

    this.modal.open(this.templateModalExportPdf, {
      size: 'lg',
      windowClass: 'cancel-dialog',
      backdrop: 'static',
      centered: true,
      keyboard: false,
    });

    // Connect to socket io server
    if (this.socket) {
      this.socket.disconnect();
    }

    this.socket = io(this.configService.getConfig('export.url'), {
      reconnection: false,
    });

    this.socket.on('connect', () => {
      this.socketId = this.socket.id;
      // Generate PDF in EC2
      this.subscription.generate_pdf = this.admissionService
        .exportPDFCandidateProfileBulkBatch(this.batch_id, {
          socketId: this.socketId,
          filename: `${this.academic_year}_${this.schoolLocationName}_${this.batchName}_candidates_profile.pdf`.replace(
            /\//g,
            '-',
          ),
        })
        .subscribe(
          (res) => {
            // Download blob response as file - Changed from ZIP to PDF
            const url = window.URL.createObjectURL(res);
            const a = document.createElement('a');
            document.body.appendChild(a);
            a.style.display = 'none';
            a.href = url;
            // Download as single PDF file instead of ZIP
            a.download = `${this.academic_year}_${this.schoolLocationName}_${this.batchName}_candidates_profile.pdf`;
            a.click();
            window.URL.revokeObjectURL(url);
            document.body.removeChild(a);

            // this.modalService.dismissAll();
            this.socket.disconnect();
            this.toastr.success('Download success', 'Success');

            // reset timer jadi 5 detik lagi
            this.exitTimer = 5;
            this.runTimer();
          },
          (err) => {
            this.toastr.danger(code.error.internal_server_error, code.error.error);

            this.progress = {
              filtered: 0,
              percentage: 0,
              total: 0,
              completed: 0,
              word: code.error.internal_server_error,
              is_done: true,
            };

            this.socket.disconnect();
            this.exitTimer = 5;
            this.runTimer();

            this.ref.detectChanges();
          },
        );
    });

    // Receive message from server
    this.socket.on('progress', (data) => {
      this.progress = data;
    });
  }

  runTimer() {
    if (this.exitTimer > 0) {
      setTimeout(() => {
        this.exitTimer--;
        this.runTimer(); // Call recursively
      }, 1000);
    } else {
      this.cancelExportPdf();
    }
  }

  cancelExportPdf() {
    if (this.subscription.generate_pdf) {
      this.subscription.generate_pdf.unsubscribe();
    }

    this.socket.disconnect();
    this.modal.dismissAll();
  }
}
