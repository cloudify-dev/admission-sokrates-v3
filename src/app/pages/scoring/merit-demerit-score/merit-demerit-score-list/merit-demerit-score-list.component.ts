import { environment } from './../../../../../environments/environment';
import { AuthService } from './../../../../@core/api/auth.service';
import {LocalStorageService} from './../../../../@core/utils/local-storage.service';
import {ScoringService} from './../../../../@core/api/scoring.service';
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import {FormControl, FormGroup} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {SortDirection, SortType} from '@swimlane/ngx-datatable';
import {Observable, Subscription} from 'rxjs';
import {debounceTime, map} from 'rxjs/operators';
import {code} from '../../../../@core/data/code';
import {PagedData, PageInfo, PageParam} from '../../../../@core/data/page';
import {DatePipe} from '@angular/common';
import {saveAs} from 'file-saver';

@Component({
  selector: 'skr-merit-demerit-score-list',
  templateUrl: './merit-demerit-score-list.component.html',
  styleUrls: ['./merit-demerit-score-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MeritDemeritScoreListComponent implements OnInit, OnDestroy, AfterViewInit {
  @ViewChild('tableMeritDemeritScoreList') table: any;

  categoryType = ['Merit', 'Demerit'];

  pageParam = new PageParam({
    sorts: [
      {prop: 'student_name', dir: SortDirection.asc},
      {prop: 'category_name', dir: SortDirection.asc},
      {prop: 'sub_category_name', dir: SortDirection.asc},
      {prop: 'date', dir: SortDirection.asc},
      {prop: 'staff_name', dir: SortDirection.asc},
      {prop: 'score', dir: SortDirection.asc},
    ],
  });

  paramForm: FormGroup;

  cache = {};
  search: FormControl;
  searchSubscription: Subscription;
  sortType = SortType;
  localStorageName = {
    academic_year: 'client.select_academic_year',
    school_level_and_location: 'client.select_school_level_and_location_filtered',
    year_level: 'client.select_year_level_filtered',
    class: 'client.select_class',
    student: 'client.select_student',
    teacher: 'client.select_teacher',
  };

  rows = [];
  pk = null;
  sk = null;

  isDeleting = false;
  loading = {
    loadData: false,
    buttonDelete: {},
    export_excel: false,
  };

  subscription = {
    loadData: null,
    export_excel: null,
  };

  message = {
    error: null,
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private scoringService: ScoringService,
    private authService: AuthService,
    private localStorageService: LocalStorageService,
  ) {
    this.paramForm = new FormGroup({
      academic_year: new FormControl(null),
      period_id: new FormControl(null),
      angkatan: new FormControl(null),
      school_level_id: new FormControl(null),
      school_location_id: new FormControl(null),
      year_level_id: new FormControl(null),
      class_id: new FormControl(null),
      class_name: new FormControl(null),
      category_type: new FormControl({value: null, disabled: true}),
    });
  }

  openUploadScore() {

    this.authService
      .getToken()
      .subscribe(res => {

        const data = {
          token: res,
          back_url: window.location.href,
          academic_year: this.paramForm.value.academic_year,
          period_id: this.paramForm.value.period_id,
          school_location_id: this.paramForm.value.school_location_id,
        };

        if (this.paramForm.value.school_level_id) {
          data['school_level_id'] = this.paramForm.value.school_level_id;
        }
        if (this.paramForm.value.year_level_id) {
          data['year_level_id'] = this.paramForm.value.year_level_id;
        }
        if (this.paramForm.value.class_id) {
          data['class_id'] = this.paramForm.value.class_id;
        }
        if (this.paramForm.value.category_type) {
          data['category_type'] = this.paramForm.value.category_type;
        }

        const searchParams = new URLSearchParams(data);

        window
          .open(`${environment.spreadsheets.url}/merit-demerit-score.html?${searchParams.toString()}`, '_self');
      });

  }

  ngOnInit(): void {
    this.search = new FormControl(null);
    this.router.events.subscribe(response => {
      this.localStorageService.removeItem(this.localStorageName.academic_year);
      this.localStorageService.removeItem(this.localStorageName.school_level_and_location);
      this.localStorageService.removeItem(this.localStorageName.year_level);
      this.localStorageService.removeItem(this.localStorageName.class);
      this.localStorageService.removeItem(this.localStorageName.student);
      this.localStorageService.removeItem(this.localStorageName.teacher);
    });
  }

  ngAfterViewInit(): void {
    this.searchSubscription = this.search.valueChanges
      .pipe(debounceTime(1000))
      .subscribe(res => {
        this.setPage(null, true);
      });
  }

  ngOnDestroy() {
    if (this.searchSubscription) {
      this.searchSubscription.unsubscribe();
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
    if (!this.paramForm.controls['academic_year'].value ||
        !this.paramForm.controls['period_id'].value ||
        !this.paramForm.controls['school_level_id'].value ||
        !this.paramForm.controls['school_location_id'].value) {
          return;
        }
    if (reset) {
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
    this.loading.loadData = true;
    this.ref.detectChanges();

    if (this.subscription.loadData) {
      this.subscription.loadData.unsubscribe();
    }
    this.subscription.loadData =
    this
      .getMeritDemeritScores()
      .subscribe(pagedData => {

        if (!pagedData) {
          this.loading.loadData = false;
          this.pk = null;
          this.sk = null;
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

        // add new items in correct positions
        const rows = [...this.rows];
        // Insert new rows into correct position
        rows.splice(start, pagedData.page.size, ...pagedData.data);
        // Set rows to our new rows for display
        this.rows = rows;

        if (this.rows.length) {
          this.pk = this.rows[this.rows.length - 1].pk ? this.rows[this.rows.length - 1].pk : null;
          this.sk = this.rows[this.rows.length - 1].sk ? this.rows[this.rows.length - 1].sk : null;
        } else {
          this.pk = null;
          this.sk = null;
        }

        this.loading.loadData = false;
        // detect changes
        this.ref.detectChanges();

      }, error => {
        this.loading.loadData = false;
        this.ref.detectChanges();
      });
  }

  getMeritDemeritScores(): Observable<PagedData<any>> {
    return this.scoringService.meritDemeritScoreGet({
      ...PageParam.encode(this.pageParam),
      search: this.search.value,
      period_id: this.paramForm.controls['period_id'].value,
      school_level_id: this.paramForm.controls['school_level_id'].value,
      school_location_id: this.paramForm.controls['school_location_id'].value,
      year_level_id: this.paramForm.controls['year_level_id'].value,
      class_id: this.paramForm.controls['class_id'].value,
      category_type: this.paramForm.controls['category_type'].value,
      pk: this.pk,
      sk: this.sk,
    })
      .pipe(
        map(i => {

          if (i.status) {
            const datePipe = new DatePipe('en-US');
            return {
              data: i.data.map(score => {
                const date = datePipe.transform(score.date_submitted, 'EEEE, dd MMM y');
                const staff_name = (score.staff_name) ? score.staff_name : null;
                return {
                  ...score,
                  date,
                  staff_name,
                };
              }),
              page: {
                offset: i.meta.page.offset,
                size: i.meta.page.size,
                pag_number: i.meta.page.page_number,
                total_elements: i.meta.page.total_elements,
              },
            };
          } else {

            this.message.error = i.message;
            this.toastr.danger(i.message, code.error.error);
          }
        }),
      );
  }

  onChangeAcademicYear(item) {
    this.paramForm.controls['academic_year'].setValue(item ? item.academic_year : null);
    this.paramForm.controls['period_id'].setValue(item ? item.period_id : null);

    this.paramForm.controls['school_level_id'].setValue(null);
    this.paramForm.controls['school_location_id'].setValue(null);
    this.paramForm.controls['year_level_id'].setValue(null);
    this.paramForm.controls['class_id'].setValue(null);
    this.paramForm.controls['class_name'].setValue(null);
    this.paramForm.controls['category_type'].setValue(null);

    this.paramForm.controls['category_type'].disable();

  }

  onChangeSchoolLevelAndLocation(item) {
    this.paramForm.controls['school_level_id'].setValue(item ? item.school_level_id : null);
    this.paramForm.controls['school_location_id'].setValue(item ? item.school_location_id : null);

    this.paramForm.controls['year_level_id'].setValue(null);
    this.paramForm.controls['class_id'].setValue(null);
    this.paramForm.controls['class_name'].setValue(null);
    this.paramForm.controls['category_type'].setValue(null);

    this.paramForm.controls['category_type'].disable();

  }

  onChangeYearLevel(item) {
    this.paramForm.controls['year_level_id'].setValue(item ? item.year_level_id : null);

    this.paramForm.controls['class_id'].setValue(null);
    this.paramForm.controls['class_name'].setValue(null);
    this.paramForm.controls['category_type'].setValue(null);

    this.paramForm.controls['category_type'].disable();

    if (this.paramForm.controls['year_level_id'].value) {
      this.setPage(null, true);
      this.ref.detectChanges();
    }
  }

  onChangeClass(item) {
    this.paramForm.controls['class_id'].setValue(item ? item.class_id : null);
    this.paramForm.controls['class_name'].setValue(item ? item.class_name : null);

    this.paramForm.controls['category_type'].setValue(null);

    this.paramForm.controls['category_type'].disable();
    if (this.paramForm.controls['class_id'].value) {
      this.paramForm.controls['category_type'].enable();
    }

    this.setPage(null, true);
    this.ref.detectChanges();
  }

  onChangeCategoryType(item) {
    this.paramForm.controls['category_type'].setValue(item ? item : null);
    this.setPage(null, true);
    this.ref.detectChanges();
  }

  onDelete(value) {
    const meritDemerit = this.rows.find(i => i.merit_demerit_score_id === value);
    const meritDemeritIdx = this.rows.findIndex(i => i.merit_demerit_score_id === value);

    this.loading.buttonDelete[value] = true;
    this.scoringService.meritDemeritScoreDelete(
      {
        pk: meritDemerit.pk,
        sk: meritDemerit.sk,
      },
    ).subscribe(response => {
      if (response.status) {
        if (response.message === 'success') {
          if (meritDemeritIdx !== -1) {
            this.toastr.success('Delete Merit Demerit Data Success', 'Success');
          }
          this.setPage(null, true);
        }
        this.loading.buttonDelete[value] = false;
        this.ref.detectChanges();
      } else {
        this.message.error = response.message;
        this.toastr.danger(response.message);
        this.loading.buttonDelete[value] = false;
      }
      this.ref.detectChanges();
    }, error => {
      this.message.error = code.error.internal_server_error;
      this.toastr.danger(code.error.internal_server_error);
      this.loading.buttonDelete[value] = false;
    });

  }

  onClickEdit(meritDemeritScoreId) {
    const meritDemeritScore = this.rows.find(i => i.merit_demerit_score_id === meritDemeritScoreId);

    this.router.navigate
    ([`../${meritDemeritScore.pk}/${meritDemeritScore.sk}/edit`], {relativeTo: this.route});
  }

  onClickExport() {

    if (this.subscription.export_excel && !this.subscription.export_excel.closed) {
      return;
    }

    this.loading.export_excel = true;
    this.subscription.export_excel = this.scoringService.meritDemeritScoreExcel({
      ...PageParam.encode(this.pageParam),
      search: this.search.value,
      academic_year: this.paramForm.controls['academic_year'].value,
      period_id: this.paramForm.controls['period_id'].value,
      school_level_id: this.paramForm.controls['school_level_id'].value,
      school_location_id: this.paramForm.controls['school_location_id'].value,
      year_level_id: this.paramForm.controls['year_level_id'].value,
      class_id: this.paramForm.controls['class_id'].value,
      category_type: this.paramForm.controls['category_type'].value,
      pk: this.pk,
      sk: this.sk,
    }).subscribe(res => {
      saveAs(res, 'Scoring - Kelas X - Matematika - Keterampilan.xlsx');

      this.loading.export_excel = false;
      this.ref.markForCheck();
    }, err => {
      this.toastr.danger(code.error.internal_server_error, code.error.error);

      this.loading.export_excel = false;
      this.ref.markForCheck();
    });
  }

}
