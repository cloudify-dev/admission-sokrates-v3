import { Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef, ViewChild, ElementRef } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../../../@core/api/auth.service';
import { NbToastrService } from '@nebular/theme';
import { code } from '../../../../@core/data/code';
import { AdmissionService } from '../../../../@core/api/admission.service';
import { AdmissionAgreementModel } from '../../../../@core/data/admission-agreement';
import { PagedData, PageParam } from '../../../../@core/data/page';
import { SortDirection } from '@swimlane/ngx-datatable';
import { SortableColumn, SortEvent } from '../../../../@theme/directives/sortable-column.directive';
import { Observable, Subscription } from 'rxjs';
import { map } from 'rxjs/operators';
import {
  PERMISSION_ADMISSION_CUSTOM_REGISTRATION_FORM_ADD,
  PERMISSION_ADMISSION_CUSTOM_REGISTRATION_FORM_EDIT,
  PERMISSION_ADMISSION_CUSTOM_REGISTRATION_FORM_REMOVE,
  PERMISSION_ADMISSION_CUSTOM_REGISTRATION_FORM_VIEW,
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
  @ViewChild('dataTable') dataTable: ElementRef;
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
    add: PERMISSION_ADMISSION_CUSTOM_REGISTRATION_FORM_ADD,
    edit: PERMISSION_ADMISSION_CUSTOM_REGISTRATION_FORM_EDIT,
    delete: PERMISSION_ADMISSION_CUSTOM_REGISTRATION_FORM_REMOVE,
    view: PERMISSION_ADMISSION_CUSTOM_REGISTRATION_FORM_VIEW,
  };

  error = null;
  rows: Array<any> = [];
  currentPage = 1;
  columns: Array<SortableColumn> = [
    {
      prop: 'custom_registration_form_name',
      header: 'other.menu_admission.custom_registration_form.custom_registration_form_name',
      sortable: true,
    },
    {
      prop: 'school_locations',
      header: 'other.menu_admission.custom_registration_form.school_locations',
      sortable: false,
    },
    { prop: 'created_at', header: 'other.menu_admission.custom_registration_form.created_at', sortable: true },
  ];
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
    // Trigger the initial load so the list shows data immediately on first render.
    // Previously only filter/search changes called setPage(), leaving the table empty.
    this.setPage(null, true);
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
                data: (i.data || []).map((row) => this.normalizeCustomFormSchoolLocations(row)),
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

  setPage(pageNumber: number = 1, reset: boolean = false) {
    pageNumber = reset ? 1 : (pageNumber || this.currentPage || 1);
    if (reset) {
      this.datatableHide = true;
      this.loading.page = 0;
      this.pageParam.resetPage(15);
      this.rows = [];
      this.currentPage = 1;
    }

    this.currentPage = pageNumber;
    this.pageParam.page_number = pageNumber - 1;
    this.pageParam.size = 15;
    this.pageParam.offset = (pageNumber - 1) * 15;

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

        this.rows = pagedData.data || [];

        this.loading.page--;

        this.datatableHide = false;

        // detect changes
        this.ref.detectChanges();

        this.scrollTableToTop();
      },
      (error) => {
        this.datatableHide = false;

        this.loading.page--;
        // detect changes
        this.ref.detectChanges();
      },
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

  scrollTableToTop(): void {
    if (this.dataTable) {
      this.dataTable.nativeElement.scrollIntoView();
    }
  }

  onClickEdit(value) {
    this.router.navigate([`./edit/${value}`], { relativeTo: this.route });
  }

  getSchoolLocationNames(row: any): string {
    if (!row) {
      return '-';
    }

    const locations =
      (Array.isArray(row.school_locations) && row.school_locations.length ? row.school_locations : null) ||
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

  hasSchoolLocations(row: any): boolean {
    return this.normalizeSchoolLocationIds(row && row.school_location_ids).length > 0;
  }

  private normalizeCustomFormSchoolLocations(row: any): any {
    const schoolLocations = Array.isArray(row.school_locations) ? row.school_locations : [];
    const locationIdsFromObjects = schoolLocations
      .map((location) => +(location && location.school_location_id))
      .filter((id) => !!id);

    return {
      ...row,
      school_location_ids: this.normalizeSchoolLocationIds(row.school_location_ids || locationIdsFromObjects),
      school_locations: schoolLocations,
    };
  }

  private normalizeSchoolLocationIds(value: any): number[] {
    let values = value;

    if (typeof values === 'string') {
      try {
        values = JSON.parse(values);
      } catch {
        values = [];
      }
    }

    if (!Array.isArray(values)) {
      return [];
    }

    return Array.from(new Set(values.map(Number).filter((id) => Number.isInteger(id) && id > 0)));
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
