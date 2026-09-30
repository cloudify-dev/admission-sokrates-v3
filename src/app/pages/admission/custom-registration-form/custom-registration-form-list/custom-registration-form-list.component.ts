import { Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef, ViewChild } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../../../@core/api/auth.service';
import { NbToastrService } from '@nebular/theme';
import { code } from '../../../../@core/data/code';
import { AdmissionService } from '../../../../@core/api/admission.service';
import { AdmissionAgreementModel } from '../../../../@core/data/admission-agreement';
import { PagedData, PageInfo, PageParam } from '../../../../@core/data/page';
import { SortDirection, SortType } from '@swimlane/ngx-datatable';
import { Observable, Subscription } from 'rxjs';
import { map } from 'rxjs/operators';
import {
  PERMISSION_ADMISSION_AGREEMENT_ADD,
  PERMISSION_ADMISSION_AGREEMENT_EDIT,
  PERMISSION_ADMISSION_AGREEMENT_REMOVE,
  PERMISSION_ADMISSION_AGREEMENT_VIEW,
} from '../../../../@core/data/permissions';
import { NgbModal, NgbModalOptions } from '@ng-bootstrap/ng-bootstrap';
import { CkeditorService } from '../../../../@core/utils/ckeditor.service';

@Component({
  selector: 'skr-custom-registration-form-list',
  templateUrl: './custom-registration-form-list.component.html',
  styleUrls: ['./custom-registration-form-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CustomRegistrationFormListComponent implements OnInit {
  @ViewChild('tableCustomForm') table: any;
  @ViewChild('editor') editorRef: any;

  pageParam = new PageParam({
    sorts: [
      { prop: 'agreement_title', dir: SortDirection.asc },
      { prop: 'agreement_active_status', dir: SortDirection.asc },
      { prop: 'created_at', dir: SortDirection.asc },
      { prop: 'created_by', dir: SortDirection.asc },
    ],
  });

  loading = {
    view: false,
    submit: false,
    delete: {},
    page: 0,
    buttonStatus: {},
    buttonEdit: {},
    edit: {},
  };

  datatableHide = false;

  subscription = {
    list: null,
    delete: null,
    check: null,
  };

  permissions = {
    add: PERMISSION_ADMISSION_AGREEMENT_ADD,
    edit: PERMISSION_ADMISSION_AGREEMENT_EDIT,
    delete: PERMISSION_ADMISSION_AGREEMENT_REMOVE,
    view: PERMISSION_ADMISSION_AGREEMENT_VIEW,
  };

  error = null;
  rows: Array<any> = [];
  cache = {};
  sortType = SortType;
  search: FormControl = new FormControl(null);
  searchSubscription: Subscription;
  paramForm: FormGroup;
  agreementForm: FormGroup;
  addNewAgreementForm: FormGroup;
  editAgreementForm: FormGroup;
  editTempValueForm: FormGroup;
  modalRef;
  modalMentionRef;
  participants: Array<any>;

  ngbModalOptions: NgbModalOptions = {
    backdrop: 'static',
    keyboard: false,
    size: 'xl',
  };

  open = {
    edit_master: false,
  };

  agreementMasterId = null;

  agreementCurrentContent = null;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    public auth: AuthService,
    private modal: NgbModal,
    private admissionService: AdmissionService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    public ckeditorService: CkeditorService,
  ) {}

  ngOnInit(): void {
    this.initParamForm();
    this.initAgreementForm();
    this.initAddNewForm();
    this.initEditForm();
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
    });
  }

  initAddNewForm() {
    this.addNewAgreementForm = new FormGroup({
      title: new FormControl(null),
      agreement_content: new FormControl(null),
    });
  }

  initEditForm() {
    this.editAgreementForm = new FormGroup({
      title: new FormControl(null),
      agreement_content: new FormControl(null),
    });

    this.editTempValueForm = new FormGroup({
      title: new FormControl(null),
      agreement_content: new FormControl(null),
    });
  }

  initAgreementForm() {
    this.agreementForm = new FormGroup({
      batch_id: new FormControl(null),
      academic_year: new FormControl(null),
      school_location_id: new FormControl(null),
      school_location_name: new FormControl(null),
      agreement_title: new FormControl(null),
      agreement_status: new FormControl(null),
      agreement_content: new FormControl(null),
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
    this.ref.detectChanges();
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

  getCustomFormList(): Observable<PagedData<AdmissionAgreementModel>> {
    try {
      return this.admissionService
        .customFormList({
          ...PageParam.encode(this.pageParam),
          search: this.search.value,
          school_location_id: this.paramForm.value.school_location_id,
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
    } catch (err) {
      this.toastr.danger(code.error.internal_server_error, code.error.error);
    }
  }

  setPage(pageInfo: PageInfo = null, reset: boolean = false) {
    if (reset) {
      this.datatableHide = true;
      this.loading.page = 0;
      // reset Page
      pageInfo = this.pageParam.resetPage(this.table?.pageSize);
      this.rows = [];
      this.cache = {};
    }

    // current page number is determined by last call to setPage
    this.pageParam.fromPageInfo(pageInfo);

    const tempRows = this.rows.slice(this.pageParam.offset, this.pageParam.size * (this.pageParam.page_number + 1));
    if (tempRows.some((value) => !value) && this.loading.page === 0) {
      this.cache[this.pageParam.page_number] = false;
    }

    // don't load same data twice
    if (this.cache[this.pageParam.page_number]) {
      return;
    }
    this.cache[this.pageParam.page_number] = true;

    // counter of pages loading
    this.loading.page++;
    this.ref.detectChanges();

    this.getCustomFormList().subscribe(
      (pagedData) => {
        if (!pagedData) {
          this.loading.page--;
          this.ref.detectChanges();
          return;
        }

        // update total count
        this.pageParam.total_elements = pagedData.page.total_elements;

        // create array to store data if missing
        if (!this.rows || this.rows.length === 0) {
          // length should be total count
          this.rows = new Array<AdmissionAgreementModel>(pagedData.page.total_elements || 0);
        }

        // calc starting index
        const start = pagedData.page.offset - pagedData.page.size;
        // add new items in correct position
        const rows = [...this.rows];
        // Insert new rows into correct position
        rows.splice(start, pagedData.page.size, ...pagedData.data);
        // Set rows to our new rows for display
        this.rows = rows;

        this.loading.page--;

        this.datatableHide = false;

        // detect changes
        this.ref.detectChanges();
      },
      (error) => {
        this.datatableHide = false;

        this.cache[this.pageParam.page_number] = false;
        this.loading.page--;
        // detect changes
        this.ref.detectChanges();
      },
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
  onClickEdit(value) {
    this.router.navigate([`./edit/${value}`], { relativeTo: this.route });
  }

  getSchoolLocationNames(row: any): string {
    if (!row) {
      return '-';
    }

    const locations =
      row.school_locations ||
      row.school_location_names ||
      row.school_location_name ||
      row.school_location ||
      [];
    const values = Array.isArray(locations) ? locations : [locations];
    const names = values
      .map((location) =>
        location && typeof location === 'object'
          ? location.school_location_name || location.school_short_name || location.school_name
          : location,
      )
      .filter((name) => !!name);

    return names.length ? names.join(', ') : '-';
  }

  onClickDelete(value): void {
    this.loading.delete[value] = true;
    this.admissionService.customFormDelete(value).subscribe(
      (res) => {
        if (res.status) {
          this.toastr.success(code.success.data_saved, code.success.success);
          this.setPage(null, true);
        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading.delete[value] = false;
        this.ref.detectChanges();
      },
      (err) => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.delete[value] = false;
        this.ref.detectChanges();
      },
    );
  }
}
