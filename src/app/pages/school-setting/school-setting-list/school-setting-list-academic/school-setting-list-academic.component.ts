import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit, ViewChild} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {FormBuilder, FormControl, FormGroup} from '@angular/forms';
import {PageInfo, PageParam} from '../../../../@core/data/page';
import {SortDirection, SortType} from '@swimlane/ngx-datatable';
import {AcademicService} from '../../../../@core/api/academic.service';
import {NbToastrService} from '@nebular/theme';
import {map} from 'rxjs/operators';
import {Subscription} from 'rxjs';
import {code} from '../../../../@core/data/code';
import 'rxjs-compat/add/operator/debounceTime';
import {saveAs} from 'file-saver';
import {LocalStorageService} from '../../../../@core/utils/local-storage.service';

@Component({
  selector: 'skr-school-setting-list-academic',
  templateUrl: './school-setting-list-academic.component.html',
  styleUrls: ['./school-setting-list-academic.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SchoolSettingListAcademicComponent implements OnInit {
  @ViewChild('tableList') table: any;

  academicFilterForm: FormGroup;

  rows = [];
  error = null;

  pageParam = new PageParam({
    sorts: [
      {prop: 'academic_year', dir: SortDirection.asc},
      {prop: 'pathway_name', dir: SortDirection.asc},
      {prop: 'year_level_name', dir: SortDirection.asc},
      {prop: 'school_name', dir: SortDirection.asc},
      {prop: 'school_location_name', dir: SortDirection.asc},
      {prop: 'school_level_name', dir: SortDirection.asc},
      {prop: 'period_name', dir: SortDirection.asc},
      {prop: 'start_date', dir: SortDirection.asc},
      {prop: 'end_date', dir: SortDirection.asc},
      {prop: 'attendance_start_date', dir: SortDirection.asc},
      {prop: 'attendance_end_date', dir: SortDirection.asc},
    ],
  });

  cache = {};
  sortType = SortType;

  filterPeriod: FormControl = new FormControl(null);
  filterSchoolLocation: FormControl = new FormControl(null);
  filterYearLevel: FormControl = new FormControl(null);
  filterAcademicYear = null;

  filterPeriodSubscription: Subscription;
  filterSchoolLocationSubscription: Subscription;
  filterYearLevelSubscription: Subscription;

  loading = {
    table: 0,
    export_excel: false,
    delete: {},
  };

  localStorageName = {
    academic_year: 'client.select_academic_year',
    school_level_and_location: 'client.select_school_level_and_location_filtered',
    year_level: 'client.select_year_level_filtered_group_by_school_level',
  };

  subscription = {
    export_excel: null,
  };

  constructor(
    private formBuilder: FormBuilder,
    private ref: ChangeDetectorRef,
    private academicService: AcademicService,
    private toastr: NbToastrService,
    private router: Router,
    private route: ActivatedRoute,
    private localStorageService: LocalStorageService,
  ) {
  }

  ngOnInit(): void {
    this.router.events.subscribe(response => {
      this.localStorageService.removeItem(this.localStorageName.academic_year);
      this.localStorageService.removeItem(this.localStorageName.school_level_and_location);
      this.localStorageService.removeItem(this.localStorageName.year_level);
    });
    this.initForm();
    this.checkAcademicData();
    this.filter();
  }

  filter(): void {
    this.filterPeriodSubscription = this.filterPeriod.valueChanges
      .debounceTime(1000)
      .subscribe(() => {
      });
    this.filterSchoolLocationSubscription = this.filterSchoolLocation.valueChanges
      .debounceTime(1000)
      .subscribe(() => {
      });
    this.filterYearLevelSubscription = this.filterYearLevel.valueChanges
      .debounceTime(1000)
      .subscribe(() => {
      });
  }

  initForm(): void {
    this.academicFilterForm = this.formBuilder.group({
      academic_year: new FormControl(null),
      period_id: new FormControl(null),
      school_location_id: new FormControl(null),
      school_level_id: new FormControl(null),
      school_level_name: new FormControl(null),
      year_level_id: new FormControl(null),
      year_level_name: new FormControl(null),
      keyword: new FormControl(null),
    });
  }

  checkAcademicData(): void {
  }

  getAcademicList(): any {
    return this.academicService.getAcademicCalendarList({
      ...PageParam.encode(this.pageParam),
      filter: JSON.stringify({
        academic_year: this.academicFilterForm.value.academic_year,
        period_id: this.filterPeriod.value,
        school_location_id: this.filterSchoolLocation.value,
        year_level_id: this.filterYearLevel.value,
      }),
    }).pipe(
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

  onExportExcel(): void {
  if (this.subscription.export_excel && !this.subscription.export_excel.closed) {
      return;
    }

    this.loading.export_excel = true;
    this.subscription.export_excel = this.academicService.academicCalendarExportExcel(
      {
        ...PageParam.encode(this.pageParam),
        filter: JSON.stringify({
          academic_year: this.academicFilterForm.value.academic_year,
          period_id: this.filterPeriod.value,
          school_location_id: this.filterSchoolLocation.value,
          year_level_id: this.filterYearLevel.value,
        }),
      })
      .subscribe(res => {
        saveAs(res, 'Academic-Calendar.xlsx');

        this.loading.export_excel = false;
        this.ref.markForCheck();
      }, error => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.export_excel = false;
        this.ref.markForCheck();
      });
  }

  onChangeAcademicYear(event): void {
    if (!event) {
      this.academicFilterForm.get('school_level_id').setValue(null);
      this.academicFilterForm.get('school_location_id').setValue(null);
      this.filterSchoolLocation.setValue(null);
      this.filterYearLevel.setValue(null);
    }
    this.academicFilterForm.get('academic_year').setValue(event ? event.academic_year : null);
    this.academicFilterForm.get('period_id').setValue(event ? event.period_id : null);
    this.filterPeriod.setValue(event ? event.period_id : null);
    this.setPage(null, true);
    this.ref.detectChanges();
  }

  onChangeSchoolLevelAndLocation(event): void {
    if (!event) {
      this.filterYearLevel.setValue(null);
    }
    this.academicFilterForm.get('school_level_id').setValue(event ? event.school_level_id : null);
    this.academicFilterForm.get('school_location_id').setValue(event ? event.school_location_id : null);
    this.filterSchoolLocation.setValue(event ? event.school_location_id : null);
    this.setPage(null, true);
  }

  onChangeYearLevel(event): void {
    this.filterYearLevel.setValue(event ? event.year_level_id : null);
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
      .getAcademicList()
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

  onClickEdit(id: number) {
    this.router.navigate([`../../academic-edit/${id}`], {relativeTo: this.route});
  }

  onClickDelete(event, index: number) {
    if (event) {
      this.loading.delete[index] = true;
      this.academicService.deleteAcademicCalendar(this.rows[index].academic_calendar_id)
        .subscribe(response => {
          if (response.status) {
            this.toastr.success('Delete data succeed', 'Success');
            if (index !== -1) {
              this.rows.splice(index, 1);
            }
            this.table.count--;
            this.setPage(null, true);
          } else {
            this.error = response.message;
          }
          this.loading.delete[index] = false;
          this.ref.detectChanges();
        }, error => {
          this.loading.delete[index] = false;
          this.error = code.error.internal_server_error;
          this.ref.detectChanges();
        });
    }
  }

}
