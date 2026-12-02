import {
  Component,
  OnInit,
  OnDestroy,
  ChangeDetectionStrategy,
  ViewChild,
  ChangeDetectorRef,
  ElementRef,
} from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NbDialogService, NbToastrService } from '@nebular/theme';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { AuthService } from '../../../../@core/api/auth.service';
import { AdmissionService } from '../../../../@core/api/admission.service';
import { code } from '../../../../@core/data/code';
import { PagedData, PageParam } from '../../../../@core/data/page';
import { SortDirection } from '@swimlane/ngx-datatable';
import { SortableColumn, SortEvent } from '../../../../@theme/directives/sortable-column.directive';
import {
  PERMISSION_ADMISSION_TEST_CRITERIA_ADD,
  PERMISSION_ADMISSION_TEST_CRITERIA_ADD_EXISTING,
  PERMISSION_ADMISSION_TEST_CRITERIA_REMOVE,
  PERMISSION_ADMISSION_TEST_CRITERIA_VIEW,
  PERMISSION_ADMISSION_TEST_CRITERIA_EDIT,
} from '../../../../@core/data/permissions';
import { SplitAction } from '../../../../@core/components/split-button/split-button.model';
import { TranslateService } from '@ngx-translate/core';
import { scrollLayoutToTop } from '../../../../@core/utils/scroll-layout';

@Component({
  selector: 'skr-test-criteria-list',
  templateUrl: './test-criteria-list.component.html',
  styleUrls: ['./test-criteria-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TestCriteriaListComponent implements OnInit, OnDestroy {

  @ViewChild('dataTable') dataTable: ElementRef;

  pageParam = new PageParam();

  permissions = {
    add: PERMISSION_ADMISSION_TEST_CRITERIA_ADD,
    add_from_existing: PERMISSION_ADMISSION_TEST_CRITERIA_ADD_EXISTING,
    delete: PERMISSION_ADMISSION_TEST_CRITERIA_REMOVE,
    view: PERMISSION_ADMISSION_TEST_CRITERIA_VIEW,
    edit: PERMISSION_ADMISSION_TEST_CRITERIA_EDIT,
  };

  rows: Array<any> = [];
  currentPage = 1;
  columns: Array<SortableColumn> = [
    { prop: '_expand', header: '', sortable: false },
    { prop: 'academic_year', header: 'other.menu_admission.test_criteria.list.academic_year', sortable: false },
    { prop: 'school_location_name', header: 'other.menu_admission.test_criteria.list.school_location', sortable: false },
    { prop: 'criterias', header: 'other.menu_admission.test_criteria.list.total_criteria', sortable: false },
    { prop: 'total_assessment', header: 'other.menu_admission.test_criteria.list.total_assessment', sortable: false },
    { prop: 'actions', header: 'other.menu_admission.test_criteria.list.action', sortable: false },
  ];
  error = null;
  criteria: any = null;

  loading = {
    list: 0,
    criteria: {},
    assessment: {},
  };

  subscriber = {
    list: null,
    criteria: null,
    assessment: null,
    language: null,
  };

  paramForm: FormGroup;
  initialize = false;

  datatableHide = false;

  /** Dropdown actions for the "Tambah Kriteria" split button. */
  addActions: SplitAction[] = [];
  expandedDetailRow: any = null;
  constructor(
    private router: Router,
    private route: ActivatedRoute,
    public auth: AuthService,
    private dialogService: NbDialogService,
    private admissionService: AdmissionService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private translate: TranslateService,
  ) {
  }

  ngOnInit(): void {
    this.buildAddActions();
    this.subscriber.language = this.translate.onLangChange.subscribe(() => {
      this.buildAddActions();
      this.ref.markForCheck();
    });
    this.initParamForm();
    // Trigger the initial load so the list shows data immediately on first render.
    // Previously only filter changes called setPage(), leaving the table empty.
    this.setPage(null, true);
  }

  ngOnDestroy(): void {
    Object.values(this.subscriber).forEach(sub => sub && sub.unsubscribe());
  }

  private buildAddActions(): void {
    this.addActions = [
      {
        id: 'add',
        label: this.translate.instant('other.menu_admission.test_criteria.list.add_criteria'),
        icon: 'file-add-outline',
      },
      {
        id: 'add-from-existing',
        label: this.translate.instant('other.menu_admission.test_criteria.list.add_from_existing'),
        icon: 'archive-outline',
        disabled: !this.auth.userPermission[this.permissions.add_from_existing],
      },
    ];
  }

  onAddActionSelect(action: SplitAction): void {
    if (action.id === 'add') {
      this.router.navigate(['./add'], {relativeTo: this.route});
    } else if (action.id === 'add-from-existing') {
      this.router.navigate(['./add-from-existing'], {relativeTo: this.route});
    }
  }

  initParamForm(): void {
    this.paramForm = new FormGroup({
      'academic_year': new FormControl(null),
      'school_location_id': new FormControl(null),
      'school_level_id': new FormControl(null),
      'year_level_id': new FormControl(null),
      'pathway_id': new FormControl(null),
    });
  }

  onChangeAcademicYear(item) {
    this.paramForm.controls['academic_year'].setValue(item ? item.academic_year_val : null);

    this.paramForm.controls['school_location_id'].setValue(null);
    this.paramForm.controls['school_level_id'].setValue(null);

    this.setPage(null, true);
  }

  onChangeSchoolLevelAndLocation(item) {
    this.paramForm.controls['school_location_id'].setValue(item ? item.school_location_id : null);
    this.paramForm.controls['school_level_id'].setValue(item ? item.school_level_id : null);

    this.setPage(null, true);
  }

  toggleExpandRow(row): void {
    row.expanded = !row.expanded;
    this.expandedDetailRow = row.expanded ? row : null;
    this.ref.markForCheck();
  }

  onSort(event: SortEvent): void {
    if (!event) {
      return;
    }
    this.pageParam.sorts = [
      { prop: event.prop, dir: event.dir === SortDirection.desc ? SortDirection.desc : SortDirection.asc },
    ];
    // get data & reset page
    this.setPage(1, true);
  }

  setPage(pageNumber: number = 1, reset: boolean = false) {
    pageNumber = reset ? 1 : (pageNumber || this.currentPage || 1);

    if (reset) {
      this.datatableHide = true;
      this.loading.list = 0;
      this.pageParam.resetPage(50);
      this.rows = [];
      this.currentPage = 1;
      this.expandedDetailRow = null;
    }

    this.currentPage = pageNumber;
    this.pageParam.page_number = pageNumber - 1;
    this.pageParam.size = 50;
    this.pageParam.offset = (pageNumber - 1) * 15;

    // counter of pages loading
    this.loading.list++;
    this.ref.detectChanges();

    if (this.subscriber.list) {
      this.subscriber.list.unsubscribe();
    }

    this.subscriber.list = this.getCriteriaList()
      .subscribe(pagedData => {
        if (!pagedData) {
          this.loading.list--;
          this.ref.detectChanges();
          return;
        }

        // update total count
        this.pageParam.total_elements = pagedData.page.total_elements;

        this.rows = pagedData.data || [];

        this.loading.list--;

        this.datatableHide = false;

        // detect changes
        this.ref.detectChanges();

        this.scrollTableToTop();
      }, error => {
        this.datatableHide = false;
        this.loading.list--;
        // detect changes
        this.ref.detectChanges();
      });
  }

  scrollTableToTop(): void {
    scrollLayoutToTop();
  }

  getCriteriaList(): Observable<PagedData<any>> {
    return this.admissionService.criteriaList({
      ...PageParam.encode(this.pageParam),
      academic_year: this.paramForm.value.academic_year,
      school_level_id: this.paramForm.value.school_level_id,
      school_location_id: this.paramForm.value.school_location_id,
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

  onClickEdit(academicYear, schoolLevelId, schoolLocationId): void {
    this.router.navigate([`./${academicYear}/${schoolLevelId}/${schoolLocationId}/edit`], {relativeTo: this.route});
  }

  onDeleteCriteria(rowIndex: number, criteriaId: number): void {
    if (this.subscriber.criteria) {
      this.subscriber.criteria.unsubscribe();
    }
    this.loading.criteria[rowIndex] = true;
    this.subscriber.criteria =
      this
        .admissionService
        .criteriaDelete(criteriaId)
        .subscribe(res => {
          if (res.status) {
            this.rows.splice(rowIndex, 1);
            this.toastr.success(code.success.data_deleted, code.success.success);
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.criteria[rowIndex] = false;
          this.ref.detectChanges();
        }, err => {
          this.loading.criteria[rowIndex] = false;
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.ref.detectChanges();
        });
  }

  onDeleteAssessment(rowIndex: number, assessmentId: number): void {
    if (this.subscriber.assessment) {
      this.subscriber.assessment.unsubscribe();
    }

    this.subscriber.assessment =
      this
        .admissionService
        .assessmentDelete(assessmentId)
        .subscribe(res => {
          if (res.status) {
            const index = this.rows[rowIndex].assessments.findIndex(i => +i.assessment_id === assessmentId);
            if (index !== -1) {
              this.rows[rowIndex].assessments.splice(index, 1);
              this.toastr.success(code.success.data_deleted, code.success.success);
            }
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.ref.detectChanges();
        }, err => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.ref.detectChanges();
        });
  }
}
