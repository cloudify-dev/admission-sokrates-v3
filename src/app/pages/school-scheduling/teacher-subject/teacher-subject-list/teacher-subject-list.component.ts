import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {FormControl, FormGroup} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {SortDirection, SortType} from '@swimlane/ngx-datatable';
import {Observable, Subscription} from 'rxjs';
import {PagedData, PageInfo, PageParam} from '../../../../@core/data/page';
import {map} from 'rxjs/internal/operators';
import {code} from '../../../../@core/data/code';
import {AcademicService} from '../../../../@core/api/academic.service';
import {LocalStorageService} from '../../../../@core/utils/local-storage.service';
import {saveAs} from 'file-saver';

@Component({
  selector: 'skr-teacher-subject-list',
  templateUrl: './teacher-subject-list.component.html',
  styleUrls: ['./teacher-subject-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TeacherSubjectListComponent implements OnInit, OnDestroy {
  @ViewChild('taleTeacherSubjectList') table: any;

  pageParam = new PageParam({
    sorts: [
      { prop: 'school_short_name', dir: SortDirection.asc },
      { prop: 'staff_name', dir: SortDirection.asc },
      { prop: 'pathway_name', dir: SortDirection.asc },
      { prop: 'year_level_name', dir: SortDirection.asc },
      { prop: 'subject_name', dir: SortDirection.asc },
      { prop: 'class_name', dir: SortDirection.asc },
    ],
  });

  localStorageName = {
    academic_year: 'client.select_academic_year',
    school_level_and_location: 'client.select_school_level_and_location_filtered',
    year_level: 'client.select_year_level_filtered',
    subject: 'client.select_subject',
  };

  filterPeriod: FormControl = new FormControl(null);
  filterSchoolLocation: FormControl = new FormControl(null);
  filterYearLevel: FormControl = new FormControl(null);
  filterSubject: FormControl = new FormControl(null);
  search: FormControl = new FormControl(null);

  filterPeriodSubscription: Subscription;
  filterSchoolLocationSubscription: Subscription;
  filterYearLevelSubscription: Subscription;
  filterSubjectSubscription: Subscription;
  searchSubscription: Subscription;

  rows: Array<any>;
  paramForm: FormGroup;
  sortType = SortType;
  cache = {};
  error = null;

  loading = {
    init: true,
    table: 0,
    delete: {},
    export_excel: false,
  };

  subscription = {
    export_excel: null,
  };

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private academicService: AcademicService,
    private localStorageService: LocalStorageService,
  ) { }

  ngOnInit(): void {
    this.onClearLocalStorage();
    this.initParamForm();
    this.onFilter();
    this.onSearch();
  }

  ngOnDestroy() {
    if (this.searchSubscription) {
      this.searchSubscription.unsubscribe();
    }
  }

  onClearLocalStorage(): void {
    this.router.events.subscribe(response => {
      this.localStorageService.removeItem(this.localStorageName.academic_year);
      this.localStorageService.removeItem(this.localStorageName.school_level_and_location);
      this.localStorageService.removeItem(this.localStorageName.year_level);
      this.localStorageService.removeItem(this.localStorageName.subject);
    });
  }

  initParamForm() {
    this.paramForm = new FormGroup({
      'academic_year': new FormControl(null),
      'period_id': new FormControl(null),
      'school_location_id': new FormControl(null),
      'school_level_id': new FormControl(null),
      'year_level_id': new FormControl(null),
      'pathway_id': new FormControl(null),
      'subject_id': new FormControl(null),
    });
  }

  onFilter(): void {
    this.filterPeriodSubscription = this.filterPeriod.valueChanges
      .debounceTime(1000)
      .subscribe(() => {
        this.setPage(null, true);
      });
    this.filterSchoolLocationSubscription = this.filterSchoolLocation.valueChanges
      .debounceTime(1000)
      .subscribe(() => {
        this.setPage(null, true);
      });
    this.filterYearLevelSubscription = this.filterYearLevel.valueChanges
      .debounceTime(1000)
      .subscribe(() => {
        this.setPage(null, true);
      });
    this.filterSubjectSubscription = this.filterSubject.valueChanges
      .debounceTime(1000)
      .subscribe(() => {
        this.setPage(null, true);
      });
  }

  onSearch(): void {
    this.searchSubscription = this.search.valueChanges
      .debounceTime(1000)
      .subscribe(res => {
        this.setPage(null, true);
      });
  }

  getTeacherSubjectList(): Observable<PagedData<any>> {
    return this.academicService.teacherSubjectList({
      ...PageParam.encode(this.pageParam),
      ...this.paramForm.value,
      search: this.search.value,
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

    this.getTeacherSubjectList()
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
          if (this.table) {
            const body = this.table.bodyComponent;
            if (body) body.offsetY = 0;
          }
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
    this.paramForm.controls['academic_year'].setValue(item ? item.academic_year : null);
    this.paramForm.controls['period_id'].setValue(item ? item.period_id : null);

    this.paramForm.controls['school_location_id'].setValue(null);
    this.paramForm.controls['school_level_id'].setValue(null);
    this.paramForm.controls['pathway_id'].setValue(null);
    this.paramForm.controls['year_level_id'].setValue(null);
    this.paramForm.controls['subject_id'].setValue(null);

    this.filterPeriod.setValue(item ? item.period_id : null);
  }

  onChangeSchoolLevelAndLocation(item) {
    this.paramForm.controls['school_location_id'].setValue(item ? item.school_location_id : null);
    this.paramForm.controls['school_level_id'].setValue(item ? item.school_level_id : null);

    this.paramForm.controls['pathway_id'].setValue(null);
    this.paramForm.controls['year_level_id'].setValue(null);
    this.paramForm.controls['subject_id'].setValue(null);

    this.filterSchoolLocation.setValue(item ? item.school_location_id : null);
  }

  onChangeYearLevel(item) {
    this.paramForm.controls['year_level_id'].setValue(item ? item.year_level_id : null);
    this.paramForm.controls['pathway_id'].setValue(item ? item.pathway_id : null);

    this.paramForm.controls['subject_id'].setValue(null);

    this.filterYearLevel.setValue(item ? item.year_level_id : null);
  }

  onChangeSubject(item) {
    this.paramForm.controls['subject_id'].setValue(item ? item.subject_id : null);

    this.filterSubject.setValue(item ? item.subject_id : null);
  }

  onClickEdit(id) {
    this.router.navigate([`./${id}/edit`], {relativeTo: this.route});
  }

  onClickDelete($event, index: number) {
    if ($event) {
      this.loading.delete[index] = true;
      this.academicService.teacherSubjectDelete(this.rows[index].teacher_subject_id)
        .subscribe(response => {
          if (response.status) {
            this.toastr.success('Data Successfully Deleted!', 'Success');
            if (index !== -1) {
              this.rows.splice(index, 1);
            }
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
    this.subscription.export_excel = this.academicService.teacherSubjectExportExcel({
      ...PageParam.encode(this.pageParam),
      ...this.paramForm.value,
      search: this.search.value,
    })
      .subscribe(res => {
        saveAs(res, 'Teacher-Subject.xlsx');

        this.loading.export_excel = false;
        this.ref.markForCheck();
      }, error => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.export_excel = false;
        this.ref.markForCheck();
      });
  }
}
