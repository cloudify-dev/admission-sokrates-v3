import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {SortDirection, SortType} from '@swimlane/ngx-datatable';
import {FormControl, FormGroup} from '@angular/forms';
import {Observable} from 'rxjs';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {map} from 'rxjs/operators';
import 'rxjs/add/operator/debounceTime';
import {PagedData, PageInfo, PageParam} from '../../../../../@core/data/page';
import {StudentService} from '../../../../../@core/api/student.service';
import {code} from '../../../../../@core/data/code';
import {saveAs} from 'file-saver';
import {TranslateService} from '@ngx-translate/core';

@Component({
  selector: 'skr-achievement-list',
  templateUrl: './achievement-list.component.html',
  styleUrls: ['./achievement-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AchievementListComponent implements OnInit, OnDestroy {
  @ViewChild('tableAchievementList') table: any;

  pageParam = new PageParam({
    sorts: [
      {prop: 'student_name', dir: SortDirection.asc},
      {prop: 'nis', dir: SortDirection.asc},
      {prop: 'achievement_year', dir: SortDirection.asc},
      {prop: 'achievement_event_name', dir: SortDirection.asc},
      {prop: 'achievement_name', dir: SortDirection.asc},
      {prop: 'description', dir: SortDirection.asc},
    ],
  });

  paramForm: FormGroup;
  rows: Array<any>;
  cache = {};
  sortType = SortType;
  error = null;

  loading = {
    init: true,
    table: 0,
    delete: {},
    export_excel: false,
  };

  subscription = {
    export_excel: null,
    list: null,
    delete: null,
  };

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private studentService: StudentService,
    private translateService: TranslateService,
  ) {
  }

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
      'year_level_id': new FormControl(null),
      'year_level_name': new FormControl(null),
      'pathway_id': new FormControl(null),
      'pathway_name': new FormControl(null),
      'class_id': new FormControl(null),
      'class_name': new FormControl(null),
    });
  }

  getAchievements(): Observable<PagedData<any>> {
    return this.studentService.getAchievement({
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

    if (!this.paramForm.controls['class_id'].value) {
      this.rows = [];
      this.cache = {};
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

    if (this.subscription.list) {
      this.subscription.list.unsubscribe();
    }

    this.subscription.list = this.getAchievements()
      .subscribe(pagedData => {

        if (!pagedData) {
          this.loading.table--;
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


        this.loading.table--;

        // detect changes
        this.ref.detectChanges();
      }, error => {
        this.loading.table--;
      });
  }

  onChangeAcademicYear(item) {
    this.paramForm.controls['academic_year'].markAsTouched();
    this.paramForm.controls['academic_year'].setValue(item ? item.academic_year : null);

    this.paramForm.controls['period_id'].markAsTouched();
    this.paramForm.controls['period_id'].setValue(item ? item.period_id : null);

    this.paramForm.controls['period_name'].setValue(item ? item.period_name : null);

    this.paramForm.controls['school_location_id'].setValue(null);
    this.paramForm.controls['school_location_name'].setValue(null);
    this.paramForm.controls['school_level_id'].setValue(null);
    this.paramForm.controls['school_level_name'].setValue(null);
    this.paramForm.controls['pathway_id'].setValue(null);
    this.paramForm.controls['pathway_name'].setValue(null);
    this.paramForm.controls['year_level_id'].setValue(null);
    this.paramForm.controls['year_level_name'].setValue(null);
    this.paramForm.controls['class_id'].setValue(null);
    this.paramForm.controls['class_name'].setValue(null);

    this.setPage(null, true);
  }

  onChangeSchoolLevelAndLocation(item) {
    this.paramForm.controls['school_location_id'].markAsTouched();
    this.paramForm.controls['school_location_id'].setValue(item ? item.school_location_id : null);

    this.paramForm.controls['school_level_id'].markAsTouched();
    this.paramForm.controls['school_level_id'].setValue(item ? item.school_level_id : null);

    this.paramForm.controls['school_location_name'].setValue(item ? item.school_location_name : null);
    this.paramForm.controls['school_level_name'].setValue(item ? item.school_location_name : null);

    this.paramForm.controls['pathway_id'].setValue(null);
    this.paramForm.controls['pathway_name'].setValue(null);
    this.paramForm.controls['year_level_id'].setValue(null);
    this.paramForm.controls['year_level_name'].setValue(null);
    this.paramForm.controls['class_id'].setValue(null);
    this.paramForm.controls['class_name'].setValue(null);

    this.setPage(null, true);
  }

  onChangeYearLevel(item) {
    this.paramForm.controls['year_level_id'].markAsTouched();
    this.paramForm.controls['year_level_id'].setValue(item ? item.year_level_id : null);

    this.paramForm.controls['pathway_id'].markAsTouched();
    this.paramForm.controls['pathway_id'].setValue(item ? item.pathway_id : null);

    this.paramForm.controls['year_level_name'].setValue(item ? item.year_level_name : null);
    this.paramForm.controls['pathway_name'].setValue(item ? item.pathway_name : null);

    this.paramForm.controls['class_id'].setValue(null);
    this.paramForm.controls['class_name'].setValue(null);

    this.setPage(null, true);
  }

  onChangeClass(item) {
    this.paramForm.controls['class_id'].markAsTouched();
    this.paramForm.controls['class_id'].setValue(item ? item.class_id : null);

    this.paramForm.controls['class_name'].setValue(item ? item.class_name : null);

    this.setPage(null, true);
  }

  onClickEdit(id) {
    this.router.navigate([`./${id}/edit`], {relativeTo: this.route});
  }

  onClickDelete($event, id) {
    if ($event) {
      this.loading.delete[id] = true;

      if (this.subscription.delete) {
        this.subscription.delete.unsubscribe();
      }

      this.subscription.delete = this.studentService.achievementDelete(id)
        .subscribe(response => {
          if (response.status) {
            const studentAchievementIdx = this.rows.findIndex(i => {
              return i.student_achievement_id === id;
            });
            if (studentAchievementIdx !== -1) {
              this.rows.splice(studentAchievementIdx, 1);
            }
            this.translateService.get('menu_student_additional_data.achievement_list')
              .subscribe(text => {
                this.toastr.success(text.delete_data_success, code.success.success, {
                  destroyByClick: true,
                  duration: 2000,
                  icon: 'checkmark-circle-outline',
                });
              });
          } else {
            this.error = response.message;
            this.toastr.danger(response.message);
          }
          this.loading.delete[id] = false;
          this.ref.detectChanges();
        }, error => {
          this.loading.delete[id] = false;
          this.error = code.error.internal_server_error;
          this.toastr.danger(code.error.internal_server_error);
        });
    }
  }

  onExportExcel(): void {
    if (this.subscription.export_excel && !this.subscription.export_excel.closed) {
      return;
    }

    this.loading.export_excel = true;
    this.subscription.export_excel = this.studentService.achievementExportExcel({
      ...PageParam.encode(this.pageParam),
      ...this.paramForm.value,
    })
      .subscribe(res => {
        saveAs(res, 'Achievement.xlsx');

        this.loading.export_excel = false;
        this.ref.markForCheck();
      }, error => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.export_excel = false;
        this.ref.markForCheck();
      });
  }
}
