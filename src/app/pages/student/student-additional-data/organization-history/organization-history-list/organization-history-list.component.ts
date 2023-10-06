import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {SortDirection, SortType} from '@swimlane/ngx-datatable';
import {FormControl, FormGroup} from '@angular/forms';
import {Observable} from 'rxjs';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {map} from 'rxjs/operators';
import {PagedData, PageInfo, PageParam} from '../../../../../@core/data/page';
import {StudentService} from '../../../../../@core/api/student.service';
import {TranslateService} from '@ngx-translate/core';
import {code} from '../../../../../@core/data/code';
import {saveAs} from 'file-saver';

@Component({
  selector: 'skr-organization-history-list',
  templateUrl: './organization-history-list.component.html',
  styleUrls: ['./organization-history-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OrganizationHistoryListComponent implements OnInit, OnDestroy {
  @ViewChild('tableOrganizationHistory') table: any;

  pageParam = new PageParam({
    sorts: [
      {prop: 'school_name', dir: SortDirection.asc},
      {prop: 'academic_year', dir: SortDirection.asc},
      {prop: 'join_date', dir: SortDirection.asc},
      {prop: 'end_date', dir: SortDirection.asc},
      {prop: 'class_name', dir: SortDirection.asc},
      {prop: 'student_name', dir: SortDirection.asc},
      {prop: 'organization_name', dir: SortDirection.asc},
      {prop: 'position', dir: SortDirection.asc},
    ],
  });

  paramForm: FormGroup;
  rows: Array<any>;
  sortType = SortType;
  cache = {};
  error = null;

  loading = {
    table: 0,
    delete: {},
    export_excel: false,
  };

  subscription = {
    export_excel: null,
  };

  constructor(
    private ref: ChangeDetectorRef,
    private router: Router,
    private route: ActivatedRoute,
    private toastr: NbToastrService,
    private translateService: TranslateService,
    private studentService: StudentService,
  ) { }

  ngOnInit() {
    this.initParamForm();
  }

  ngOnDestroy() {
  }

  initParamForm() {
    this.paramForm = new FormGroup({
      'academic_year': new FormControl(null),
      'period_id': new FormControl(null),
      'period_name': new FormControl(null),
      'school_location_id': new FormControl(null),
      'school_location_name': new FormControl(null),
      'school_level_id': new FormControl(null),
      'school_level_name': new FormControl(null),
    });
  }

  getOrganizationHistories(): Observable<PagedData<any>> {
    return this.studentService.getOrganizationHistory({
      ...PageParam.encode(this.pageParam),
      ...this.paramForm.value,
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

  setPage(pageInfo: PageInfo = null, reset: boolean = false) {

    if (!this.paramForm.get('school_location_id')) {
      return;
    }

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

    this
      .getOrganizationHistories()
      .subscribe(pagedData => {

        if (!pagedData) {
          this.loading.table--;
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

        this.loading.table--;

        // detect changes
        this.ref.detectChanges();
      }, error => {
        this.loading.table--;
      });
  }

  onChangeAcademicYear(item) {
    this.paramForm.get('academic_year').markAsTouched();
    this.paramForm.get('academic_year').setValue(item ? item.academic_year : null);

    this.paramForm.get('period_id').markAsTouched();
    this.paramForm.get('period_id').setValue(item ? item.period_id : null);

    this.paramForm.get('period_name').setValue(item ? item.period_name : null);

    this.paramForm.get('school_location_id').setValue(null);
    this.paramForm.get('school_location_name').setValue(null);
    this.paramForm.get('school_level_id').setValue(null);
    this.paramForm.get('school_level_name').setValue(null);

    this.ref.detectChanges();
    // this.setPage(null, true);
  }

  onChangeSchoolLevelAndLocation(item) {
    this.paramForm.get('school_location_id').markAsTouched();
    this.paramForm.get('school_location_id').setValue(item ? item.school_location_id : null);

    this.paramForm.get('school_level_id').markAsTouched();
    this.paramForm.get('school_level_id').setValue(item ? item.school_level_id : null);

    this.paramForm.get('school_location_name').setValue(item ? item.school_location_name : null);
    this.paramForm.get('school_level_name').setValue(item ? item.school_location_name : null);

    this.ref.detectChanges();
    this.setPage(null, true);
  }

  onClickEdit(index) {
    this.router.navigate([`./${index}/edit`], {relativeTo: this.route});
  }

  onClickDelete(event, index: number) {
    if (event) {
      this.loading.delete[index] = true;
      this.studentService.organizationHistoryDelete(this.rows[index].organization_history_id)
        .subscribe(response => {
          if (response.status) {
            if (index !== -1) {
              this.rows.splice(index, 1);
            }
            this.translateService.get('menu_student_additional_data.organization_history_list')
              .subscribe(text => {
                this.toastr.success(text.delete_data_success, code.success.success, {
                  destroyByClick: true,
                  duration: 2000,
                  icon: 'checkmark-circle-outline',
                });
              });
            this.table.count--;
            this.setPage(null, true);
          } else {
            this.error = response.message;
            this.toastr.danger(response.message);
          }
          this.loading.delete[index] = false;
          this.ref.detectChanges();
        }, error => {
          this.loading.delete[index] = false;
          this.error = code.error.internal_server_error;
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.ref.detectChanges();
        });
    }
  }

  onExportExcel(): void {
    if (this.subscription.export_excel && !this.subscription.export_excel.closed) {
      return;
    }

    this.loading.export_excel = true;
    this.subscription.export_excel = this.studentService.organizationHistoryExportExcel({
      ...this.paramForm.value,
    })
      .subscribe(res => {
        saveAs(res, 'Organization-History.xlsx');

        this.loading.export_excel = false;
        this.ref.markForCheck();
      }, error => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.export_excel = false;
        this.ref.markForCheck();
      });
  }
}
