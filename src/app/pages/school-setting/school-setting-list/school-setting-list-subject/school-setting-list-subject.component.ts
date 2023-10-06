import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {FormControl, FormGroup} from '@angular/forms';
import {PagedData, PageInfo, PageParam} from '../../../../@core/data/page';
import {SortDirection, SortType} from '@swimlane/ngx-datatable';
import {Observable, Subscription} from 'rxjs';
import {ActivatedRoute, Router} from '@angular/router';
import {code} from '../../../../@core/data/code';
import {NbToastrService} from '@nebular/theme';
import {SchoolSettingSubjectsModel} from '../../../../@core/data/school-setting-subjects';
import {AcademicService} from '../../../../@core/api/academic.service';
import {debounceTime} from 'rxjs/internal/operators';
import {map} from 'rxjs/operators';
import {saveAs} from 'file-saver';
import {LocalStorageService} from '../../../../@core/utils/local-storage.service';
import {environment} from '../../../../../environments/environment';
import {AuthService} from '../../../../@core/api/auth.service';

@Component({
  selector: 'skr-school-setting-list-subject',
  templateUrl: './school-setting-list-subject.component.html',
  styleUrls: ['./school-setting-list-subject.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SchoolSettingListSubjectComponent implements OnInit {
  @ViewChild('tableSubjects') table: any;
  error = null;
  paramForm: FormGroup;
  pageParam = new PageParam({
    sorts: [
      {prop: 'school_name', dir: SortDirection.asc},
      {prop: 'year_level', dir: SortDirection.asc},
      {prop: 'subject_name', dir: SortDirection.asc},
      {prop: 'year_level', dir: SortDirection.asc},
      {prop: 'pathway', dir: SortDirection.asc},
      {prop: 'period', dir: SortDirection.asc},
      {prop: 'subject_min_score', dir: SortDirection.asc},
    ],
  });

  sortType = SortType;
  cache = {};
  rows: Array<any>;
  search: FormControl = new FormControl(null);
  filter: FormControl = new FormControl(null);
  searchSubscription: Subscription;
  loading = {
    view: false,
    delete: {},
    page: false,
    export_excel: false,
  };
  subscription = {
    export_excel: null,
    delete: {},
  };

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private ref: ChangeDetectorRef,
    private toastr: NbToastrService,
    private academicService: AcademicService,
    private localStorageService: LocalStorageService,
    public authService: AuthService,
  ) { }

  ngOnInit(): void {
    this.initParamForm();
    this.searchSubscription = this.search.valueChanges
      .pipe(debounceTime(1000))
      .subscribe(() => {
        this.setPage(null, true);
      });
  }

  initParamForm() {
    this.paramForm = new FormGroup({
      'academic_year': new FormControl(null),
      'period_id': new FormControl(null),
      'period_name': new FormControl(null),
      'angkatan': new FormControl(null),
      'school_location_id': new FormControl(null),
      'school_location_name': new FormControl(null),
      'school_level_id': new FormControl(null),
      'school_level_name': new FormControl(null),
      'year_level_id': new FormControl(null),
      'year_level_name': new FormControl(null),
      'pathway_id': new FormControl(null),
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

  toggleExpandRow(row) {
    this.table.rowDetail.toggleExpandRow(row);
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
    this.loading.page = true;
    this.ref.detectChanges();

    this
      .getSubjects()
      .subscribe(pagedData => {

        if (!pagedData) {
          this.loading.page = false;
          this.ref.detectChanges();
          return;
        }

        // update total count
        this.pageParam.total_elements = pagedData.page.total_elements;

        // create array to store data if missing
        if (!this.rows || this.rows.length === 0) {
          // length should be total count
          this.rows = new Array<SchoolSettingSubjectsModel>(pagedData.page.total_elements || 0);
          // console.log('rows', this.rows);
        }

        // calc starting index
        const start = pagedData.page.offset - pagedData.page.size;

        // add new items in correct position
        const rows = [...this.rows];
        // Insert new rows into correct position
        rows.splice(start, pagedData.page.size, ...pagedData.data);
        // Set rows to our new rows for display
        this.rows = rows;

        this.loading.page = false;

        // detect changes
        this.ref.detectChanges();
      }, error => {

        this.loading.page = false;
      });
  }

  getSubjects(): Observable<PagedData<SchoolSettingSubjectsModel>> {
    return this.academicService.schoolSettingSubjectList({
      academic_year: this.paramForm.value.academic_year || null,
      school_location_id: this.paramForm.value.school_location_id || null,
      year_level_id: this.paramForm.value.year_level_id || null,
      period_id: this.paramForm.value.period_id || null,
      school_level_id: this.paramForm.value.school_level_id || null,
      pathway_id: this.paramForm.value.pathway_id || null,
      search: this.search.value || null,
      ...PageParam.encode(this.pageParam),
    })
      .pipe(
        map(i => {
          if (i.status) {
            // console.log('data', i);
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

  onChangeAcademicYear(item): void {
    this.paramForm.controls['academic_year'].markAsTouched();
    this.paramForm.controls['academic_year'].setValue(item ? item.academic_year : null);

    this.paramForm.controls['period_id'].markAsTouched();
    this.paramForm.controls['period_id'].setValue(item ? item.period_id : null);

    this.paramForm.controls['period_id'].markAsTouched();
    this.paramForm.controls['period_name'].setValue(item ? item.period_name : null);

    this.paramForm.controls['angkatan'].markAsTouched();
    this.paramForm.controls['angkatan'].setValue(item ? item.angkatan : null);

    this.paramForm.controls['school_location_id'].setValue(null);
    this.paramForm.controls['school_location_name'].setValue(null);
    this.paramForm.controls['school_level_id'].setValue(null);
    this.paramForm.controls['school_level_name'].setValue(null);
    this.paramForm.controls['pathway_id'].setValue(null);
    this.paramForm.controls['year_level_id'].setValue(null);
    this.paramForm.controls['year_level_name'].setValue(null);

    this.setPage(null, true);
  }

  onChangeSchoolLevelAndLocation(item): void {
    this.paramForm.controls['school_location_id'].markAsTouched();
    this.paramForm.controls['school_location_name'].setValue(item ? item.school_location_name : null);

    this.paramForm.controls['school_location_id'].markAsTouched();
    this.paramForm.controls['school_location_id'].setValue(item ? item.school_location_id : null);

    this.paramForm.controls['school_level_id'].markAsTouched();
    this.paramForm.controls['school_level_id'].setValue(item ? item.school_level_id : null);

    this.paramForm.controls['school_level_id'].markAsTouched();
    this.paramForm.controls['school_level_name'].setValue(item ? item.school_level_name : null);

    this.paramForm.controls['pathway_id'].setValue(null);
    this.paramForm.controls['year_level_id'].setValue(null);
    this.paramForm.controls['year_level_name'].setValue(null);

    this.setPage(null, true);
  }

  onChangeYearLevel(item): void {
    this.paramForm.controls['year_level_id'].markAsTouched();
    this.paramForm.controls['year_level_id'].setValue(item ? item.year_level_id : null);

    this.paramForm.controls['year_level_id'].markAsTouched();
    this.paramForm.controls['year_level_name'].setValue(item ? item.year_level_name : null);

    this.paramForm.controls['pathway_id'].markAsTouched();
    this.paramForm.controls['pathway_id'].setValue(item ? item.pathway_id : null);

    this.setPage(null, true);
  }

  onExportExcel(): void {
    if (this.subscription.export_excel && !this.subscription.export_excel.closed) {
      return;
    }

    this.loading.export_excel = true;
    this.subscription.export_excel = this.academicService.schoolSettingSubjectExportExcel(
      {
        academic_year: this.paramForm.value.academic_year || null,
        school_location_id: this.paramForm.value.school_location_id || null,
        year_level_id: this.paramForm.value.year_level_id || null,
        period_id: this.paramForm.value.period_id || null,
        school_level_id: this.paramForm.value.school_level_id || null,
        pathway_id: this.paramForm.value.pathway_id || null,
        search: this.search.value,
        ...PageParam.encode(this.pageParam),
      })
      .subscribe(res => {
        saveAs(res, 'Subjects.xlsx');

        this.loading.export_excel = false;
        this.ref.markForCheck();
      }, error => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.export_excel = false;
        this.ref.markForCheck();
      });
  }

  onEditSubjectData() {
    this.authService
      .getToken()
      .subscribe(res => {

        const data = {
          token: res,
          back_url: window.location.href,
          academic_year: this.paramForm.value.academic_year || null,
          period_id: this.paramForm.value.period_id || null,
          school_level_id: this.paramForm.value.school_level_id || null,
          school_location_id: this.paramForm.value.school_location_id || null,
          year_level_id: this.paramForm.value.year_level_id || null,
          pathway_id: this.paramForm.value.pathway_id || null,
          search: this.search.value || null,
        };

        const searchParams = new URLSearchParams(data);

        window
          .open(`${environment.spreadsheets.url}/subject.html?${searchParams.toString()}`, '_self');

        // window
        //   .open(`http://localhost:3000/school-setting-subject.html?${searchParams.toString()}`, '_self');
      });
  }

  onEdit(subjectId: number): void {
    this.router.navigate([`./../../subject-edit/${subjectId}`], {relativeTo: this.route});
  }

  onDelete(value): void {
    if (this.subscription.delete[value]) {
      this.subscription.delete[value].unsubscribe();
    }

    this.loading.delete[value] = true;

    this.subscription.delete[value] =
      this
        .academicService
        .schoolSettingSubjectDelete(value)
        .subscribe(response => {
          if (response.status) {
            this.setPage(null, true);
            this.toastr.success('Subject Deleted!', 'Success');
          } else {
            this.error = response.message;
            this.toastr.danger(response.message);
          }
          this.loading.delete[value] = false;
          this.ref.detectChanges();
          this.setPage(null, true);
        }, error => {
          this.loading.delete[value] = false;
          this.error = code.error.internal_server_error;
          this.toastr.danger(code.error.internal_server_error);
        });
  }
}
