import {Component, OnInit, ChangeDetectionStrategy, ViewChild, ChangeDetectorRef} from '@angular/core';
import {FormControl, FormGroup} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {AuthService} from '../../../../@core/api/auth.service';
import {NbDialogService, NbToastrService} from '@nebular/theme';
import {AdmissionService} from '../../../../@core/api/admission.service';
import {code} from '../../../../@core/data/code';
import {
  PERMISSION_ADMISSION_TEST_CRITERIA_ADD,
  PERMISSION_ADMISSION_TEST_CRITERIA_ADD_EXISTING,
  PERMISSION_ADMISSION_TEST_CRITERIA_EDIT,
  PERMISSION_ADMISSION_TEST_CRITERIA_REMOVE,
  PERMISSION_ADMISSION_TEST_CRITERIA_VIEW,
} from '../../../../@core/data/permissions';
import {PagedData, PageInfo, PageParam} from '../../../../@core/data/page';
import {Observable} from 'rxjs';
import {map} from 'rxjs/operators';

@Component({
  selector: 'skr-test-criteria-list',
  templateUrl: './test-criteria-list.component.html',
  styleUrls: ['./test-criteria-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TestCriteriaListComponent implements OnInit {

  @ViewChild('tableTestCriteria') table: any;

  pageParam = new PageParam();

  permissions = {
    add: PERMISSION_ADMISSION_TEST_CRITERIA_ADD,
    add_from_existing: PERMISSION_ADMISSION_TEST_CRITERIA_ADD_EXISTING,
    delete: PERMISSION_ADMISSION_TEST_CRITERIA_REMOVE,
    view: PERMISSION_ADMISSION_TEST_CRITERIA_VIEW,
    edit: PERMISSION_ADMISSION_TEST_CRITERIA_EDIT,
  };

  rows: Array<any> = [];
  cache = [];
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
  };

  paramForm: FormGroup;
  initialize = false;

  datatableHide = false;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    public auth: AuthService,
    private dialogService: NbDialogService,
    private admissionService: AdmissionService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
  ) { }

  ngOnInit(): void {
    this.initParamForm();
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

    if (reset) {
      this.datatableHide = true;
      this.loading.list = 0;
      // reset Page
      pageInfo = this.pageParam.resetPage(this.table?.pageSize);
      this.rows = [];
      this.cache = [];
    }

    // current page number is determined by last call to setPage
    this.pageParam.fromPageInfo(pageInfo);

    const tempRows = this.rows.slice(this.pageParam.offset, (this.pageParam.size * (this.pageParam.page_number + 1)));
    if (tempRows.some(value => !value) && this.loading.list === 0) {
      this.cache[this.pageParam.page_number] = false;
    }

    // don't load same data twice
    if (this.cache[this.pageParam.page_number]) {
      return;
    }
    this.cache[this.pageParam.page_number] = true;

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


        // create array to store data if missing
        if (!this.rows || this.rows.length === 0) {
          // length should be total count
          this.rows = new Array<any>(pagedData.page.total_elements || 0);
        }

        // calc starting index
        const start = pagedData.page.offset - pagedData.page.size;
        // add new items in correct position
        const rows = [...this.rows];
        // Insert new rows into correct position
        rows.splice(start, pagedData.page.size, ...pagedData.data);
        // Set rows to our new rows for display
        this.rows = rows;

        this.loading.list--;

        this.datatableHide = false;

        // detect changes
        this.ref.detectChanges();
      }, error => {
        this.datatableHide = false;
        this.cache[this.pageParam.page_number] = false;
        this.loading.list--;
        // detect changes
        this.ref.detectChanges();
      });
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
