import {Component, OnInit, ChangeDetectionStrategy, ViewChild, ChangeDetectorRef} from '@angular/core';
import {FormControl, FormGroup} from '@angular/forms';
import {SortType} from '@swimlane/ngx-datatable';
import {AcademicService} from '../../../@core/api/academic.service';
import {PagedData, PageInfo, PageParam} from '../../../@core/data/page';
import {NbToastrService} from '@nebular/theme';
import {Observable} from 'rxjs';

@Component({
  selector: 'skr-merit-demerit-score-summary',
  templateUrl: './merit-demerit-score-summary.component.html',
  styleUrls: ['./merit-demerit-score-summary.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MeritDemeritScoreSummaryComponent implements OnInit {

  @ViewChild('tableMeritDemeritScoreSummary') table: any;
  form: FormGroup;
  cache = {};
  sortType = SortType;
  rows = [];

  pageParam = new PageParam({
    sorts: [
    ],
  });
  loading = {
    table: false,
  };
  subscription = {
    table: null,
  };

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
      school_level_id: new FormControl(null),
      school_location_id: new FormControl(null),
      year_level_id: new FormControl(null),
      pathway_id: new FormControl(null),
      class_id: new FormControl(null),
    });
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
        .getMeritDemeritScoreSummary()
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

  onChangeAcademicYear(item: any): void {
    this.form.controls['academic_year'].setValue(item ? item.academic_year : null);
    this.form.controls['period_id'].setValue(item ? item.period_id : null);

    this.form.controls['school_level_id'].setValue(null);
    this.form.controls['school_location_id'].setValue(null);
    this.form.controls['year_level_id'].setValue(null);
    this.form.controls['pathway_id'].setValue(null);
    this.form.controls['class_id'].setValue(null);
    this.setPage(null, true);
  }

  onChangeSchoolLevelAndLocation(item: any): void {
    this.form.controls['school_level_id'].setValue(item ? item.school_level_id : null);
    this.form.controls['school_location_id'].setValue(item ? item.school_location_id : null);

    this.form.controls['year_level_id'].setValue(null);
    this.form.controls['pathway_id'].setValue(null);
    this.form.controls['class_id'].setValue(null);
    this.setPage(null, true);
  }

  onChangeYearLevel(item: any): void {
    this.form.controls['year_level_id'].setValue(item ? item.year_level_id : null);
    this.form.controls['pathway_id'].setValue(item ? item.pathway_id : null);
    this.setPage(null, true);
  }

  onChangeClass(item: any): void {
    this.form.controls['class_id'].setValue(item ? item.class_id : null);
    this.setPage(null, true);
  }

  getMeritDemeritScoreSummary(): Observable<PagedData<any>> {
    return null;
  }


}
