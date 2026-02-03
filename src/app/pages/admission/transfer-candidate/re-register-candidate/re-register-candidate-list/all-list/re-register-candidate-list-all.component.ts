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
import Swal from 'sweetalert2';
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
    save_changes: null,
  };

  loading = {
    allCandidateList: 0,
    export_excel: false,
    save_changes: false,
  };

  open = false;

  paramForm: FormGroup;
  formView: FormGroup;
  search: FormControl = new FormControl(null);
  error = null;
  candidateId = null;
  reRegisterDetail = null;
  reRegisterDetailOriginal = null;
  rows: Array<any> = [];
  cache = [];
  sortType = SortType;
  modalRef;
  toggleAllPaymentDataModal = false;
  hasUnsavedChanges = false;

  datatableHide = false;
  isEditingMode = false;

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

  onDetailCandidate(candidate: any): void {
    this.router.navigate([`/pages/admission/candidate-v2/information-v2/${candidate.candidate_id}/profile`], {
      relativeTo: this.route,
    });
  }

  onViewDetailList(row: any): void {
    this.reRegisterDetail = JSON.parse(JSON.stringify(row));
    this.reRegisterDetailOriginal = JSON.parse(JSON.stringify(row));

    // Initialize is_payment_data_moved for each candidate if not exists
    if (this.reRegisterDetail.candidates) {
      this.reRegisterDetail.candidates = this.reRegisterDetail.candidates.map((candidate) => ({
        ...candidate,
        is_payment_data_moved: candidate.is_payment_data_moved !== undefined ? candidate.is_payment_data_moved : false,
      }));
      this.reRegisterDetailOriginal.candidates = this.reRegisterDetailOriginal.candidates.map((candidate) => ({
        ...candidate,
        is_payment_data_moved: candidate.is_payment_data_moved !== undefined ? candidate.is_payment_data_moved : false,
      }));
    }

    this.hasUnsavedChanges = false;
    this.updateToggleAllPaymentDataModalStatus();

    this.modalRef = this.modal.open(this.modalViewDetail, {
      size: 'xl',
      centered: true,
      scrollable: true,
      backdrop: 'static',
      keyboard: false,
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

  onToggleAllPaymentDataModal(value: boolean): void {
    this.isEditingMode = true;
    if (this.reRegisterDetail && this.reRegisterDetail.candidates) {
      this.reRegisterDetail.candidates.forEach((candidate) => {
        candidate.is_payment_data_moved = value;
      });
      this.checkForUnsavedChanges();
      this.ref.detectChanges();
    }
  }

  onCandidatePaymentDataChanged(candidate: any): void {
    this.isEditingMode = true;
    this.updateToggleAllPaymentDataModalStatus();
    this.checkForUnsavedChanges();
  }

  updateToggleAllPaymentDataModalStatus(): void {
    if (!this.reRegisterDetail || !this.reRegisterDetail.candidates || this.reRegisterDetail.candidates.length === 0) {
      this.toggleAllPaymentDataModal = false;
      return;
    }

    // Checkbox "Toggle All" hanya checked jika SEMUA kandidat ter-toggle (true)
    // Jika ada minimal 1 kandidat yang false, maka checkbox menjadi false
    const allTrue = this.reRegisterDetail.candidates.every((candidate) => candidate.is_payment_data_moved === true);
    this.toggleAllPaymentDataModal = allTrue;
  }

  checkForUnsavedChanges(): void {
    if (!this.reRegisterDetail || !this.reRegisterDetailOriginal) {
      this.hasUnsavedChanges = false;
      return;
    }

    this.hasUnsavedChanges = this.reRegisterDetail.candidates.some((candidate, index) => {
      const originalCandidate = this.reRegisterDetailOriginal.candidates[index];
      return candidate.is_payment_data_moved !== originalCandidate.is_payment_data_moved;
    });
  }

  isCandidateChanged(candidate: any, index: number): boolean {
    if (!this.reRegisterDetailOriginal || !this.reRegisterDetailOriginal.candidates) {
      return false;
    }

    const originalCandidate = this.reRegisterDetailOriginal.candidates[index];
    if (!originalCandidate) {
      return false;
    }

    return candidate.is_payment_data_moved !== originalCandidate.is_payment_data_moved;
  }

  onCloseModal(closeFunc: any, dismissFunc: any): void {
    if (this.hasUnsavedChanges) {
      this.translate
        .get([
          'other.menu_admission.re_register_candidate.list.unsaved_changes_title',
          'other.menu_admission.re_register_candidate.list.unsaved_changes_text',
          'main.yes',
          'main.no',
        ])
        .subscribe((translations) => {
          Swal.fire({
            title: translations['other.menu_admission.re_register_candidate.list.unsaved_changes_title'],
            text: translations['other.menu_admission.re_register_candidate.list.unsaved_changes_text'],
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: translations['main.yes'],
            cancelButtonText: translations['main.no'],
            reverseButtons: true,
          }).then((result) => {
            if (result.isConfirmed) {
              this.hasUnsavedChanges = false;
              this.isEditingMode = false;
              closeFunc('close');
            }
          });
        });
    } else {
      this.isEditingMode = false;
      closeFunc('close');
    }
  }

  getCandidatePaymentDataMovedValue(candidate: any): boolean {
    return candidate.is_payment_data_moved || this.reRegisterDetail.is_payment_data_moved;
  }

  onSaveChanges(): void {
    if (!this.reRegisterDetail || !this.hasUnsavedChanges) {
      return;
    }

    // Show confirmation dialog
    Swal.fire({
      title: this.translate.instant('other.menu_admission.re_register_candidate.list.confirm_save_title'),
      html: this.translate.instant('other.menu_admission.re_register_candidate.list.confirm_save_text'),
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: this.translate.instant('main.yes'),
      cancelButtonText: this.translate.instant('main.cancel'),
      reverseButtons: true,
    }).then((result) => {
      if (result.isConfirmed) {
        this.performSaveChanges();
      }
    });
  }

  performSaveChanges(): void {
    this.loading.save_changes = true;
    this.ref.detectChanges();

    // Get only changed candidates
    const changedCandidates = this.reRegisterDetail.candidates
      .map((candidate, index) => {
        const originalCandidate = this.reRegisterDetailOriginal.candidates[index];
        if (candidate.is_payment_data_moved !== originalCandidate.is_payment_data_moved) {
          return {
            candidate_id: candidate.candidate_id,
            is_payment_data_moved: candidate.is_payment_data_moved,
          };
        }
        return null;
      })
      .filter((candidate) => candidate !== null);

    const submittedData = {
      candidate_registration_log_id: this.reRegisterDetail.candidate_registration_log_id,
      candidates: changedCandidates,
    };

    this.subscription.save_changes = this.admissionService.candidateReRegisterEdit(submittedData).subscribe(
      (res: any) => {
        if (res.status) {
          this.toastr.success(res.message, code.success.success);
          this.loading.save_changes = false;
          this.hasUnsavedChanges = false;

          // Update original data to reflect saved changes
          this.reRegisterDetailOriginal = JSON.parse(JSON.stringify(this.reRegisterDetail));

          // Refresh the list
          this.setPage(null, true);
          this.isEditingMode = false;

          this.ref.detectChanges();

          // Close modal after successful save
          if (this.modalRef) {
            this.modalRef.close();
          }
        } else {
          this.toastr.danger(res.message, code.error.error);
          this.loading.save_changes = false;
          this.ref.detectChanges();
        }
      },
      (error) => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.save_changes = false;
        this.ref.detectChanges();
      },
    );
  }
}
