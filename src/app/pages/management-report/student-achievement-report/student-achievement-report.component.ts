import {Component, OnInit, ChangeDetectionStrategy, ViewChild, ChangeDetectorRef} from '@angular/core';
import {PagedData, PageInfo, PageParam} from '../../../@core/data/page';
import {SortDirection, SortType} from '@swimlane/ngx-datatable';
import {FormControl, FormGroup} from '@angular/forms';
import {AcademicService} from '../../../@core/api/academic.service';
import {NbToastrService} from '@nebular/theme';
import {Observable} from 'rxjs';
import {map} from 'rxjs/operators';
import {code} from '../../../@core/data/code';
import {saveAs} from 'file-saver';

@Component({
  selector: 'skr-student-achievement-report',
  templateUrl: './student-achievement-report.component.html',
  styleUrls: ['./student-achievement-report.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StudentAchievementReportComponent implements OnInit {

  @ViewChild('tableStudentAchievementReport') table: any;
  pageParam = new PageParam({
    sorts: [
      {prop: 'school_location_name', dir: SortDirection.asc},
      {prop: 'username', dir: SortDirection.asc},
      {prop: 'contact', dir: SortDirection.asc},
      {prop: 'candidate_name', dir: SortDirection.asc},
      {prop: 'gender', dir: SortDirection.asc},
      {prop: 'date_of_birth', dir: SortDirection.asc},
      {prop: 'current_status', dir: SortDirection.asc},
      {prop: 'participant_category', dir: SortDirection.asc},
    ],
  });
  loading = {
    table: false,
    export_excel: false,
  };
  subscription = {
    table: null,
    export_excel: null,
  };
  rows = [];
  form: FormGroup;
  cache = {};
  sortType = SortType;
  constructor(
    private academicService: AcademicService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
  ) { }

  ngOnInit(): void {
    this.initForm();
  }

  initForm(): void {
    this.form = new FormGroup({
      academic_year: new FormControl(null),
      period_id: new FormControl(null),
      period_name: new FormControl(null),
      school_level_id: new FormControl(null),
      school_level_name: new FormControl(null),
      school_location_id: new FormControl(null),
      school_location_name: new FormControl(null),
      year_level_id: new FormControl(null),
      year_level_name: new FormControl(null),
      pathway_id: new FormControl(null),
      class_id: new FormControl(null),
      class_name: new FormControl(null),
    });
  }

  onChangeAcademicYear(item: any): void {
    this.form.controls['academic_year'].setValue(item ? item.academic_year : null);
    this.form.controls['period_id'].setValue(item ? item.period_id : null);
    this.form.controls['period_name'].setValue(item ? item.period_name : null);

    this.form.controls['school_level_id'].setValue(null);
    this.form.controls['school_level_name'].setValue(null);
    this.form.controls['school_location_id'].setValue(null);
    this.form.controls['school_location_name'].setValue(null);
    this.form.controls['year_level_id'].setValue(null);
    this.form.controls['year_level_name'].setValue(null);
    this.form.controls['pathway_id'].setValue(null);
    this.form.controls['class_id'].setValue(null);
    this.form.controls['class_name'].setValue(null);

    this.setPage(null, true);
  }

  onChangeSchoolLevelAndLocation(item: any): void {
    this.form.controls['school_level_id'].setValue(item ? item.school_level_id : null);
    this.form.controls['school_level_name'].setValue(item ? item.school_level_name : null);
    this.form.controls['school_location_id'].setValue(item ? item.school_location_id : null);
    this.form.controls['school_location_name'].setValue(item ? item.school_location_name : null);

    this.form.controls['year_level_id'].setValue(null);
    this.form.controls['year_level_name'].setValue(null);
    this.form.controls['pathway_id'].setValue(null);
    this.form.controls['class_id'].setValue(null);
    this.form.controls['class_name'].setValue(null);

    this.setPage(null, true);
  }

  onChangeYearLevel(item: any): void {
    this.form.controls['year_level_id'].setValue(item ? item.year_level_id : null);
    this.form.controls['year_level_name'].setValue(item ? item.year_level_name : null);
    this.form.controls['pathway_id'].setValue(item ? item.pathway_id : null);

    this.form.controls['class_id'].setValue(null);
    this.form.controls['class_name'].setValue(null);

    this.setPage(null, true);
  }

  onChangeClass(item: any): void {
    this.form.controls['class_id'].setValue(item ? item.class_id : null);
    this.form.controls['class_name'].setValue(item ? item.class_name : null);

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
      // reset Page
      pageInfo = this.pageParam.resetPage(this.table.pageSize);
      this.rows = [];
      this.cache = [];
    }

    // current page number is determined by last call to setPage
    this.pageParam.fromPageInfo(pageInfo);

    // don't load same data twice
    if (this.cache[this.pageParam.page_number]) {
      return;
    }
    this.cache[this.pageParam.page_number] = true;

    // counter of pages loading
    this.loading.table = true;
    this.ref.detectChanges();

    if (this.subscription.table) {
      this.subscription.table.unsubscribe();
    }

    this.subscription.table =
      this
        .getStudentAchievement()
        .subscribe(pagedData => {
          if (!pagedData) {
            this.loading.table = false;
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

          this.loading.table = false;

          // detect changes
          this.ref.detectChanges();
        }, error => {
          this.loading.table = false;
          // detect changes
          this.ref.detectChanges();
        });
  }

  toggleExpandRow(row) {
    this.table.rowDetail.toggleExpandRow(row);
  }

  getStudentAchievement(): Observable<PagedData<any>> {
    return this.academicService.getStudentAchievement({
      ...PageParam.encode(this.pageParam),
      ...this.form.value,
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
            this.toastr.danger(i.message, code.error.error);
          }
        }),
      );
  }

  onExportExcel(): void {
    if (this.subscription.export_excel && !this.subscription.export_excel.closed) {
      return;
    }

    this.loading.export_excel = true;
    this.subscription.export_excel = this.academicService.exportStudentAchievement(
      {
        ...this.form.value,
        ...PageParam.encode(this.pageParam),
      })
      .subscribe(res => {
        saveAs(res, 'Student Achievement Report.xlsx');
        this.loading.export_excel = false;
        this.ref.markForCheck();
      }, error => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.export_excel = false;
        this.ref.markForCheck();
      });
  }

}
