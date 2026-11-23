import { Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef, ViewChild } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { AuthService } from '../../../../@core/api/auth.service';
import { NbToastrService } from '@nebular/theme';
import { TranslateService } from '@ngx-translate/core';
import { code } from '../../../../@core/data/code';
import { AdmissionService } from '../../../../@core/api/admission.service';
import { AdmissionAgreementModel } from '../../../../@core/data/admission-agreement';
import { PagedData, PageInfo, PageParam } from '../../../../@core/data/page';
import { SortDirection, SortType } from '@swimlane/ngx-datatable';
import { Observable } from 'rxjs';
import { debounceTime, map } from 'rxjs/operators';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import {
  PERMISSION_ADMISSION_AGREEMENT_ADD,
  PERMISSION_ADMISSION_AGREEMENT_EDIT,
  PERMISSION_ADMISSION_AGREEMENT_REMOVE,
  PERMISSION_ADMISSION_AGREEMENT_VIEW,
} from '../../../../@core/data/permissions';
import { AdmissionCandidateAgreementUpsertComponent } from '../../../../@core/components/admission-candidate-agreement-upsert/admission-candidate-agreement-upsert.component';

@Component({
  selector: 'skr-agreement-list',
  templateUrl: './agreement-list.component.html',
  styleUrls: ['./agreement-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AgreementListComponent implements OnInit {
  @ViewChild('tableAgreementList') table: any;
  @ViewChild('agreementUpsertComponent') agreementUpsertComponent: AdmissionCandidateAgreementUpsertComponent;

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
    buttonStatus: {},
    buttonEdit: {},
    edit: {},
    detail: {},
  };

  subscription = {
    list: null,
    delete: null,
    check: null,
    search: null,
  };

  permissions = {
    add: PERMISSION_ADMISSION_AGREEMENT_ADD,
    edit: PERMISSION_ADMISSION_AGREEMENT_EDIT,
    delete: PERMISSION_ADMISSION_AGREEMENT_REMOVE,
    view: PERMISSION_ADMISSION_AGREEMENT_VIEW,
  };

  error = null;
  rows: Array<any> = [];
  cache = [];
  sortType = SortType;
  search: FormControl = new FormControl(null);
  paramForm: FormGroup;
  agreementForm: FormGroup;

  agreementMasterId = null;
  openAgreementSignatureModal = false;

  datatableHide = false;
  hasLoaded = false;
  expandedRowId: any = null;
  lastSearchTerm: any;

  get displayRows(): Array<any> {
    return (this.rows || []).filter((row) => !!row);
  }

  constructor(
    public auth: AuthService,
    private admissionService: AdmissionService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private translate: TranslateService,
  ) {}

  ngOnInit(): void {
    this.initParamForm();
    this.initAgreementForm();
    this.searchAgreementList();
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

    // this.setPage(null, true);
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

  searchAgreementList(): void {
    if (this.subscription.search) {
      this.subscription.search.unsubscribe();
    }
    this.subscription.search = this.search.valueChanges.pipe(debounceTime(1000)).subscribe(() => {
      this.onSearch();
    });
  }

  onSearch(): void {
    if (this.search.value === this.lastSearchTerm) {
      return;
    }

    this.lastSearchTerm = this.search.value;
    this.setPage(null, true);
  }

  getAgreements(): Observable<PagedData<AdmissionAgreementModel>> {
    try {
      return this.admissionService
        .agreementList({
          ...PageParam.encode(this.pageParam),
          search: this.search.value,
          school_location_id: this.paramForm.value.school_location_id || null,
        })
        .pipe(
          map((i) => {
            if (i.status) {
              return {
                data: (i.data || []).map((row) => this.normalizeAgreementSchoolLocations(row)),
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
      this.cache = [];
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

    this.getAgreements().subscribe(
      (pagedData) => {
        if (!pagedData) {
          this.loading.page--;
          this.hasLoaded = true;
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
        this.hasLoaded = true;

        this.datatableHide = false;

        // detect changes
        this.ref.detectChanges();
      },
      (error) => {
        this.datatableHide = false;
        this.cache[this.pageParam.page_number] = false;
        this.loading.page--;
        this.hasLoaded = true;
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

  toggleExpandRow(row) {
    this.table.rowDetail.toggleExpandRow(row);
  }

  onClickDetail(agreementMasterId: number): void {
    this.loading.detail[agreementMasterId] = true;
    this.agreementMasterId = agreementMasterId;
    this.openAgreementSignatureModal = true;
    this.ref.detectChanges();
  }

  onAgreementSignatureLoadingComplete(completed: boolean): void {
    if (completed && this.agreementMasterId) {
      this.loading.detail[this.agreementMasterId] = false;
      this.ref.detectChanges();
    }
  }

  onCloseAgreementSignatureModal(): void {
    this.openAgreementSignatureModal = false;
    this.agreementMasterId = null;
    this.ref.detectChanges();
  }

  onClickDelete(id: number): void {
    try {
      this.loading.delete[id] = true;
      this.ref.detectChanges();

      // First, check signature count
      this.admissionService.loadAgreementMasterDetail(id).subscribe(
        (response) => {
          if (response.status) {
            const signatureCount = response.data.signature_count || 0;

            // If there are signatures, show warning and prevent deletion
            if (signatureCount > 0) {
              this.loading.delete[id] = false;
              this.ref.detectChanges();

              const warningText = this.translate.instant('other.menu_admission.agreement.edit.cannot_edit_warning');
              const signaturesText = this.translate.instant('other.menu_admission.agreement.edit.signatures_text');

              Swal.fire({
                title: 'Warning!',
                html: `${warningText} <strong>${signatureCount}</strong> ${signaturesText}`,
                icon: 'warning',
                confirmButtonColor: '#3085d6',
                confirmButtonText: 'OK',
                allowOutsideClick: false,
              });
              return;
            }

            // If no signatures, proceed with delete confirmation
            Swal.fire({
              title: 'Confirmation',
              text: 'Are you sure want to delete this data ?',
              icon: 'warning',
              showCancelButton: true,
              showCloseButton: false,
              cancelButtonColor: '#cc8800',
              confirmButtonColor: '#3085d6',
              cancelButtonText: 'Cancel',
              confirmButtonText: 'OK',
              allowOutsideClick: false,
              reverseButtons: true,
            }).then((res) => {
              if (res.isConfirmed) {
                this.admissionService.deleteAgreementById(id).subscribe(
                  (deleteResponse) => {
                    if (deleteResponse.status) {
                      Swal.fire({
                        title: 'Information!',
                        text: 'Data deleted successfully',
                        icon: 'success',
                        confirmButtonColor: '#3085d6',
                        confirmButtonText: 'OK',
                        allowOutsideClick: false,
                      }).then((res2) => {
                        if (res2.isConfirmed) {
                          this.loading.delete[id] = false;
                          this.setPage(null, true);
                        }
                      });
                    } else {
                      this.loading.delete[id] = false;
                      this.toastr.danger(deleteResponse.message, code.error.error);
                    }
                    this.ref.detectChanges();
                  },
                  (err) => {
                    this.loading.delete[id] = false;
                    this.toastr.danger(code.error.internal_server_error, code.error.error);
                    this.ref.detectChanges();
                  },
                );
              } else {
                this.loading.delete[id] = false;
                this.ref.detectChanges();
              }
            });
          } else {
            this.loading.delete[id] = false;
            this.toastr.danger(response.message, code.error.error);
            this.ref.detectChanges();
          }
        },
        (err) => {
          this.loading.delete[id] = false;
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.ref.detectChanges();
        },
      );
    } catch (err) {
      console.error(err);
      this.loading.delete[id] = false;
      this.toastr.danger(code.error.internal_server_error, code.error.error);
      this.ref.detectChanges();
    }
  }

  onClickAddAgreement(): void {
    if (this.agreementUpsertComponent) {
      this.agreementUpsertComponent.mode = 'add';
      this.agreementUpsertComponent.open();
    }
  }

  openModalEditAgreement(id: number): void {
    this.agreementMasterId = id;

    if (this.agreementUpsertComponent) {
      this.agreementUpsertComponent.mode = 'edit';
      this.agreementUpsertComponent.agreementMasterId = id;
      this.agreementUpsertComponent.open();
    }
  }

  onAgreementUpsertSuccess(): void {
    if (this.agreementMasterId) {
      this.loading.edit[this.agreementMasterId] = false;
    }
    this.agreementMasterId = null;
    this.setPage(null, true);
    this.ref.detectChanges();
  }

  onAgreementUpsertClose(): void {
    if (this.agreementMasterId) {
      this.loading.edit[this.agreementMasterId] = false;
    }
    this.agreementMasterId = null;
    this.ref.detectChanges();
  }

  onAgreementUpsertLoadingChange(isLoading: boolean): void {
    if (this.agreementMasterId) {
      this.loading.edit[this.agreementMasterId] = isLoading;
      this.ref.detectChanges();
    }
  }

  confirmed(item): void {
    this.setPage(null, true);
    this.ref.detectChanges();
  }

  getSchoolLocationNames(row: any): string {
    const names = row && row.school_location_names;
    if (typeof names === 'string' && names.trim()) {
      return names;
    }
    const locations = row && Array.isArray(row.school_locations) ? row.school_locations : [];
    const values = locations
      .map(
        (location) => location && (location.school_location_name || location.school_short_name || location.school_name),
      )
      .filter(Boolean);
    return values.length ? values.join(', ') : '-';
  }

  hasSchoolLocations(row: any): boolean {
    return this.normalizeSchoolLocationIds(row && row.school_location_ids).length > 0;
  }

  private normalizeAgreementSchoolLocations(row: any): any {
    const schoolLocations = Array.isArray(row.school_locations) ? row.school_locations : [];
    const fallbackIds = schoolLocations
      .map((location) => +(location && location.school_location_id))
      .filter((id) => id > 0);
    return {
      ...row,
      school_location_ids: this.normalizeSchoolLocationIds(row.school_location_ids || fallbackIds),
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
}
