import {Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef, ViewChild} from '@angular/core';
import {GraduateService} from '../../../../@core/api/graduate.service';
import {FormControl, FormGroup} from '@angular/forms';
import {PageInfo, PageParam} from '../../../../@core/data/page';
import {map} from 'rxjs/internal/operators';
import {NbToastrService} from '@nebular/theme';
import {code} from '../../../../@core/data/code';

@Component({
  selector: 'skr-graduate-approval-view',
  templateUrl: './graduate-approval-view.component.html',
  styleUrls: ['./graduate-approval-view.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GraduateApprovalViewComponent implements OnInit {

  @ViewChild('tableGraduateList') table: any;

  loading = {
    table: false,
    submit: false,
  };

  subscription = {
    submit: null,
  };

  pageParam = new PageParam({});

  rows: Array<any>;
  cache = {};

  paramForm: FormGroup;
  graduateList = [];

  graduateStatusList = ['Approved', 'Rejected', 'Submitted'];

  allRowsSelected: boolean = false;
  selected = [];
  selectedRowArray: Map<number, number> = new Map();

  constructor(
    private graduateService: GraduateService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
  ) {


  }

  ngOnInit(): void {
    this.initForm();
  }

  initForm(): void {
    this.paramForm = new FormGroup({
      academic_year: new FormControl(null),
      period_id: new FormControl(null),
      school_level_id: new FormControl(null),
      school_location_id: new FormControl(null),
      year_level_id: new FormControl(null),
      pathway_id: new FormControl(null),
      class_name: new FormControl(null),
      status: new FormControl({value: null, disabled: true}),
    });
  }

  onChangeAcademicYear(item) {
    this.paramForm.controls['academic_year'].setValue(item ? item.academic_year : null);
    this.paramForm.controls['period_id'].setValue(item ? item.period_id : null);

    this.paramForm.controls['school_location_id'].setValue(null);
    this.paramForm.controls['school_level_id'].setValue(null);
    this.paramForm.controls['year_level_id'].setValue(null);
    this.paramForm.controls['pathway_id'].setValue(null);
    this.paramForm.controls['class_name'].setValue(null);
    this.paramForm.controls['status'].setValue(null);
  }

  onChangeSchoolLevelAndLocation(item) {
    this.paramForm.controls['school_location_id'].setValue(item ? item.school_location_id : null);
    this.paramForm.controls['school_level_id'].setValue(item ? item.school_level_id : null);

    this.paramForm.controls['year_level_id'].setValue(null);
    this.paramForm.controls['pathway_id'].setValue(null);
    this.paramForm.controls['class_name'].setValue(null);
    this.paramForm.controls['status'].setValue(null);

  }

  onChangeYearLevel(item) {
    this.paramForm.controls['year_level_id'].setValue(item ? item.year_level_id : null);
    this.paramForm.controls['pathway_id'].setValue(item ? item.pathway_id : null);

    this.paramForm.controls['class_name'].setValue(null);
    this.paramForm.controls['status'].setValue(null);

  }

  onChangeClass(item) {
    this.paramForm.controls['class_name'].setValue(item ? item.class_name : null);
    this.paramForm.controls['status'].setValue('Submitted');

    item ? this.paramForm.controls['status'].enable() : this.paramForm.controls['status'].disable();
    this.setPage(null, true);

  }

  onChangeGraduate(item): void {
    this.paramForm.controls['status'].setValue(item || 'Submitted');
    this.setPage(null, true);
  }

  onSelect({selected}) {
    this.selected.splice(0, this.selected.length);
    this.selected.push(...selected);
  }

  submit(isApproved: boolean): void {
    if (this.subscription.submit) {
      this.subscription.submit.unsubscribe();
    }

    this.loading.submit = true;
    this.subscription.submit =
      this
        .graduateService
        .studentGraduateApprovalSubmit({
          student_graduate_approval_ids: this.selected.map(i => +i.student_graduate_approval_id),
          is_approved: isApproved,
        })
        .subscribe(res => {
          if (res.status) {
            this.toastr.success(code.success.data_updated, code.success.success);
            this.setPage(null, true);
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.submit = false;
          this.ref.detectChanges();
        }, err => {
          this.loading.submit = false;
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.ref.detectChanges();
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

    this.getStudentGraduateApprovalList()
      .subscribe(pagedData => {

        if (!pagedData) {
          this.loading.table = false;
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

  getStudentGraduateApprovalList() {
    return this.graduateService.studentGraduateApprovalList({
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
          }
        }),
      );
  }

}
