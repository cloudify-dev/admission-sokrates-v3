import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit, ViewChild} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {NbDialogService, NbToastrService} from '@nebular/theme';
import {TranslateService} from '@ngx-translate/core';
import {AcademicService} from '../../../../@core/api/academic.service';
import {FormControl, FormGroup} from '@angular/forms';
import {PagedData, PageInfo, PageParam} from '../../../../@core/data/page';
import {Observable} from 'rxjs';
import {map} from 'rxjs/internal/operators';
import {code} from '../../../../@core/data/code';
import {SortDirection, SortType} from '@swimlane/ngx-datatable';
import {saveAs} from 'file-saver';
import {
  PERMISSION_SPECIAL_SUBJECT_ALLOCATION_ADD,
  PERMISSION_SPECIAL_SUBJECT_ALLOCATION_EDIT,
  PERMISSION_SPECIAL_SUBJECT_ALLOCATION_DELETE,
  PERMISSION_SPECIAL_SUBJECT_ALLOCATION_VIEW,
} from '../../../../@core/data/permissions';
import {AuthService} from '../../../../@core/api/auth.service';

@Component({
  selector: 'skr-special-subject-allocation-list',
  templateUrl: './special-subject-allocation-list.component.html',
  styleUrls: ['./special-subject-allocation-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SpecialSubjectAllocationListComponent implements OnInit {

  @ViewChild('tableSpecialSubjectAllocation') table: any;

  pageParam = new PageParam({
    sorts: [
      {prop: 'school_name', dir: SortDirection.asc},
      {prop: 'year_level_name', dir: SortDirection.asc},
      {prop: 'class_name', dir: SortDirection.asc},
      {prop: 'subject_name', dir: SortDirection.asc},
    ],
  });

  permissions = {
    add: PERMISSION_SPECIAL_SUBJECT_ALLOCATION_ADD,
    view: PERMISSION_SPECIAL_SUBJECT_ALLOCATION_VIEW,
    delete: PERMISSION_SPECIAL_SUBJECT_ALLOCATION_DELETE,
    edit: PERMISSION_SPECIAL_SUBJECT_ALLOCATION_EDIT,
  };

  loading = {
    table: 0,
    delete: {},
    view: {},
    export_excel: false,
  };

  subscription = {
    export_excel: null,
    table: null,
    delete: null,
    view: null,
  };

  data = {
    academic_year: null,
    period_name: null,
    year_level_name: null,
    subject_name: null,
    subject_description: null,
  };

  rows: Array<any> = [];
  sortType = SortType;
  cache = {};

  form: FormGroup;
  error = null;
  details = null;
  classes = null;
  students = null;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private translateService: TranslateService,
    private academicService: AcademicService,
    private nbDialogService: NbDialogService,
    public authService: AuthService,
  ) { }

  ngOnInit(): void {
    this.initForm();
  }

  initForm(): void {
    this.form = new FormGroup({
      academic_year: new FormControl(null),
      period_id: new FormControl(null),
      school_level_id: new FormControl(null),
      school_location_id: new FormControl(null),
      year_level_id: new FormControl(null),
    });
  }

  getSpecialSubjectAllocationDetail(index) {
    if (this.subscription.view) {
      this.subscription.view.unsubscribe();
    }
    this.loading.view[index] = true;
    this.subscription.view =
      this
        .academicService
        .getSpecialSubjectAllocationDetail({
          staff_id: this.rows[index].staff_id,
          subject_id: this.rows[index].subject_id,
          class_name: encodeURIComponent(this.rows[index].class_name),
        })
        .subscribe(res => {
          if (res.status) {
            this.details = res.data;
            this.data.academic_year = this.details.academic_year;
            this.data.period_name = this.details.period_name;
            this.data.year_level_name = this.details.year_level_name;
            this.data.subject_name = this.details.subject_name;
            this.data.subject_description = this.details.subject_description;
            this.classes = this.details.classes;
          } else {
            this.error = res.message;
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.view[index] = false;
          this.ref.detectChanges();
        }, err => {
          this.loading.view[index] = false;
          this.error = code.error.internal_server_error;
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.ref.detectChanges();
        });
  }

  getSpecialSubjectAllocationList(): Observable<PagedData<any>> {
    return this.academicService.getSpecialSubjectAllocationListFiltered({
      ...PageParam.encode(this.pageParam),
      filter: JSON.stringify({
        academic_year: this.form.value.academic_year,
        period_id: this.form.value.period_id,
        school_level_id: this.form.value.school_level_id,
        school_location_id: this.form.value.school_location_id,
        year_level_id: this.form.value.year_level_id,
      }),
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
  /**
   *
   * @param pageInfo -> property/variable dari ngx-datatable (frontend)
   * @param reset
   */
  setPage(pageInfo: PageInfo = null, reset: boolean = false) {

    if (reset) {
      // reset Page
      pageInfo = this.pageParam.resetPage(this.table.pageSize);
      this.rows = [];
      this.cache = {};
    }

    // current page number is determined by last call to setPage
    this.pageParam.fromPageInfo(pageInfo);

    // don't load same data twice
    if (this.cache[this.pageParam.page_number]) {
      return;
    }

    this.cache[this.pageParam.page_number] = true;

    // counter of pages loading
    this.loading.table++;
    this.ref.detectChanges();

    if (this.subscription.table) {
      this.subscription.table.unsubscribe();
    }

    this.subscription.table =
      this
        .getSpecialSubjectAllocationList()
        .subscribe(pagedData => {

          if (!pagedData) {
            this.loading.table = 0;
            this.ref.detectChanges();
            return;
          }

          /**
           * pageData -> backend
           */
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


          this.loading.table = 0;

          // detect changes
          this.ref.detectChanges();
        }, error => {
          this.loading.table = 0;
          this.ref.detectChanges();
        });
  }

  onChangeAcademicYear(item) {
    this.form.get('academic_year').setValue(item ? item.academic_year : null);
    this.form.get('period_id').setValue(item ? item.period_id : null);

    this.form.get('school_level_id').setValue(null);
    this.form.get('school_location_id').setValue(null);
    this.form.get('year_level_id').setValue(null);
    this.setPage(null, true);
  }

  onChangeSchoolLevelAndLocation(item) {
    this.form.get('school_level_id').setValue(item ? item.school_level_id : null);
    this.form.get('school_location_id').setValue(item ? item.school_location_id : null);
    this.form.get('year_level_id').setValue(null);
    this.setPage(null, true);
  }

  onChangeYearLevel(item) {
    this.form.get('year_level_id').setValue(item ? item.year_level_id : null);
    this.setPage(null, true);
  }

  onClickView(index, dialog: any) {
    this.getSpecialSubjectAllocationDetail(index);
    this.nbDialogService.open(dialog);
  }

  onClickEdit(index) {
    const subjectId = this.rows[index].subject_id;
    const staffId = this.rows[index].staff_id;
    const className = this.rows[index].class_name;
    this.router.navigate([`./${staffId}/${subjectId}/${className}/edit`], {relativeTo: this.route});
  }

  onExportExcel(): void {
    if (this.subscription.export_excel && !this.subscription.export_excel.closed) {
      return;
    }

    this.loading.export_excel = true;
    this.subscription.export_excel = this.academicService.specialSubjectExportExcel(
      {
        ...PageParam.encode(this.pageParam),
        filter: JSON.stringify({
          academic_year: this.form.value.academic_year,
          period_id: this.form.value.period_id,
          school_level_id: this.form.value.school_level_id,
          school_location_id: this.form.value.school_location_id,
          year_level_id: this.form.value.year_level_id,
        }),
      })
      .subscribe(res => {
        saveAs(res, 'Special-Subject-Allocation.xlsx');
        this.loading.export_excel = false;
        this.ref.markForCheck();
      }, error => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.export_excel = false;
        this.ref.markForCheck();
      });
  }

  onClickDelete(event, index) {
    if (event) {

      if (this.subscription.delete) {
        this.subscription.delete.unsubscribe();
      }

      this.loading.delete[index] = true;
      const params = {
        staff_id: this.rows[index].staff_id,
        subject_id: this.rows[index].subject_id,
        class_name: encodeURIComponent(this.rows[index].class_name),
      };
      this.subscription.delete =
        this
          .academicService
          .deleteSpecialSubjectAllocation(params)
          .subscribe(response => {
            if (response.status) {
              this.rows.splice(index, 1);
              this.translateService.get('other.special_subject')
                .subscribe(text => {
                  this.toastr.success(text.delete_data_success, code.success.success);
                });
            } else  {
              this.error = response.message;
              this.toastr.danger(this.error);
            }
            this.loading.delete[index] = false;
            this.ref.detectChanges();
          }, error => {
            this.loading.delete[index] = false;
            this.error = error;
            this.toastr.danger(this.error);
          });
    }
  }

}
