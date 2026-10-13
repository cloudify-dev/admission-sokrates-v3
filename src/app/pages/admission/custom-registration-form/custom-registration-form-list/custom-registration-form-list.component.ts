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
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import {
  PERMISSION_ADMISSION_CUSTOM_REGISTRATION_FORM_ADD,
  PERMISSION_ADMISSION_CUSTOM_REGISTRATION_FORM_EDIT,
  PERMISSION_ADMISSION_CUSTOM_REGISTRATION_FORM_REMOVE,
  PERMISSION_ADMISSION_CUSTOM_REGISTRATION_FORM_VIEW,
} from '../../../../@core/data/permissions';

@Component({
  selector: 'skr-custom-registration-form-list',
  templateUrl: './custom-registration-form-list.component.html',
  styleUrls: ['./custom-registration-form-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CustomRegistrationFormListComponent implements OnInit {
  @ViewChild('dataTable') dataTable: ElementRef;

  pageParam = new PageParam({
    sorts: [
      { prop: 'agreement_title', dir: SortDirection.asc },
      { prop: 'agreement_active_status', dir: SortDirection.asc },
      { prop: 'created_at', dir: SortDirection.asc },
      { prop: 'created_by', dir: SortDirection.asc },
    ],
  });

  loading = {
    delete: {},
    page: 0,
    edit: {},
  };

  datatableHide = false;

  permissions = {
    add: PERMISSION_ADMISSION_CUSTOM_REGISTRATION_FORM_ADD,
    edit: PERMISSION_ADMISSION_CUSTOM_REGISTRATION_FORM_EDIT,
    delete: PERMISSION_ADMISSION_CUSTOM_REGISTRATION_FORM_REMOVE,
    view: PERMISSION_ADMISSION_CUSTOM_REGISTRATION_FORM_VIEW,
  };

  rows: Array<any> = [];
  currentPage = 1;
  columns: Array<SortableColumn> = [
    {
      prop: 'custom_registration_form_name',
      header: 'other.menu_admission.custom_registration_form.custom_registration_form_name',
      sortable: true,
    },
    { prop: 'created_at', header: 'other.menu_admission.custom_registration_form.created_at', sortable: true },
  ];
  search: FormControl = new FormControl(null);
  paramForm: FormGroup;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    public auth: AuthService,
    private admissionService: AdmissionService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.initParamForm();
    // Trigger the initial load so the list shows data immediately on first render.
    // Previously only filter/search changes called setPage(), leaving the table empty.
    this.setPage(null, true);
  }

  initParamForm(): void {
    this.paramForm = new FormGroup({
      school_location_id: new FormControl(null),
    });
  }

  onChangeSchoolLevelAndLocation(item): void {
    this.paramForm.controls['school_location_id'].markAsTouched();
    this.paramForm.controls['school_location_id'].setValue(item ? item.school_location_id : null);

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
              this.toastr.danger(i.message, code.error.error);
            }
          }),
        );
    } catch {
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
      () => {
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
      () => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.delete[value] = false;
        this.ref.detectChanges();
      },
    );
  }
}
