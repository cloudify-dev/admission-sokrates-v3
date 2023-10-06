import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit, ViewChild} from '@angular/core';
import {GraduateService} from '../../../../@core/api/graduate.service';
import {NbToastrService} from '@nebular/theme';
import {AuthService} from '../../../../@core/api/auth.service';
import {PageInfo, PageParam} from '../../../../@core/data/page';
import {map} from 'rxjs/internal/operators';
import {SortDirection, SortType} from '@swimlane/ngx-datatable';
import {code} from '../../../../@core/data/code';
import {FormControl, FormGroup} from '@angular/forms';

@Component({
  selector: 'skr-graduate-status-view',
  templateUrl: './graduate-status-view.component.html',
  styleUrls: ['./graduate-status-view.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GraduateStatusViewComponent implements OnInit {

  @ViewChild('tableGraduateList') table: any;

  pageParam = new PageParam({
    sorts: [{prop: 'student_name', dir: SortDirection.asc}],
  });

  subscription = {
    me: null,
    table: null,
    submit: null,
  };

  loading = {
    table: false,
    save: false,
  };

  form: FormGroup;

  rows: Array<any> = [];
  cache = {};
  sortType = SortType;
  generateStatus = false;
  constructor(
    private ref: ChangeDetectorRef,
    private graduateService: GraduateService,
    private toastr: NbToastrService,
    private authService: AuthService,
  ) { }

  ngOnInit(): void {
    this.initForm();
  }

  initForm(): void {
    this.form = new FormGroup({
      academic_year: new FormControl(null),
      school_level_id: new FormControl(null),
      school_location_id: new FormControl(null),
      year_level_id: new FormControl(null),
      pathway_id: new FormControl(null),
      class_name: new FormControl(null),
    });
  }

  onChangeSelected(item, index): void {
    this.rows[index].graduate_status_id = item;
  }

  onChangeAcademicYear(item) {
    this.form.controls['academic_year'].setValue(item ? item.academic_year : null);

    this.form.controls['school_level_id'].setValue(null);
    this.form.controls['school_location_id'].setValue(null);
    this.form.controls['year_level_id'].setValue(null);
    this.form.controls['pathway_id'].setValue(null);
    this.form.controls['class_name'].setValue(null);
  }

  onChangeSchoolLevelAndLocation(item) {
    this.form.controls['school_level_id'].setValue(item ? item.school_level_id : null);
    this.form.controls['school_location_id'].setValue(item ? item.school_location_id : null);

    this.form.controls['year_level_id'].setValue(null);
    this.form.controls['pathway_id'].setValue(null);
    this.form.controls['class_name'].setValue(null);
  }

  onChangeYearLevel(item): void {
    this.form.controls['year_level_id'].setValue(item ? item.year_level_id : null);
    this.form.controls['pathway_id'].setValue(item ? item.pathway_id : null);

    this.form.controls['class_name'].setValue(null);
  }

  onChangeClass(item) {
    this.form.controls['class_name'].setValue(item ? item.class_name : null);

    if (item) {
      this.setPage(null, true);
    }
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
    this.loading.table = true;
    this.ref.detectChanges();

    this.getStudentGraduateStatusList()
      .subscribe(pagedData => {

        if (!pagedData) {
          this.loading.table = true;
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


        this.loading.table = false;

        // detect changes
        this.ref.detectChanges();
      }, error => {
        this.loading.table = false;
        this.ref.detectChanges();
      });
  }

  getStudentGraduateStatusList() {
    return this.graduateService.studentGraduateStatusList({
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
          }
        }),
      );
  }

  submit(): void {
    if (this.subscription.submit) {
      this.subscription.submit.unsubscribe();
    }

    this.loading.save = true;
    this.subscription.submit =
      this
        .graduateService
        .studentGraduateStatusAdd({
          ...this.form.value,
          class_members: this.rows.map(row => {

            if (row.graduate_status_id || row.is_auto_generated) {
              row.student_graduate_approval_graduate_status_id = row.graduate_status_id;
              row.student_graduate_status_graduate_status_id = row.graduate_status_id;
            }

            return {
              student_id: row.student_id,
              class_id: row.class_id,
              student_graduate_status_id: row.student_graduate_status_id,
              graduate_criteria_setup_id: row.graduate_criteria_setup_id,
              student_graduate_status_graduate_status_id: row.student_graduate_status_graduate_status_id,
              student_graduate_approval_id: row.student_graduate_approval_id,
              graduate_status_id_new: row.graduate_status_id_new,
              is_approved: row.is_approved,
              approved_by: row.approved_by,
              reason: row.change_reason,
              requested_by: row.requested_by,
              student_graduate_approval_graduate_status_id: row.student_graduate_approval_graduate_status_id,
            };
          }),
        })
        .subscribe(res => {
          if (res.status) {
            this.toastr.success(code.success.data_saved, code.success.success);
            this.setPage(null, true);
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.save = false;
          this.ref.detectChanges();
        }, err => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.save = false;
          this.ref.detectChanges();
        });
  }

  trackLatestStatus(item) {
    return item.student_graduate_approval_graduate_status_name;
  }

  isReasonDisabled(item: any, index: number): boolean {
    return (this.rows[index].student_graduate_approval_graduate_status_id && !this.rows[index].graduate_status_id);
  }

  trackNewStatus(item) {
    if (item.student_graduate_approval_graduate_status_id) {
      return null;
    }
    return item.student_graduate_status_graduate_status_id;
  }

}
