import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import {FormControl, FormGroup} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {Observable} from 'rxjs';
import {map} from 'rxjs/operators';
import {AuthService} from '../../../../@core/api/auth.service';
import {ScoringService} from '../../../../@core/api/scoring.service';
import {code} from '../../../../@core/data/code';
import {PagedData, PageInfo, PageParam} from '../../../../@core/data/page';
import {
  PERMISSION_SCORING_MERIT_DEMERIT_CATEGORY_ADD,
  PERMISSION_SCORING_MERIT_DEMERIT_CATEGORY_ADD_EXISTING,
  PERMISSION_SCORING_MERIT_DEMERIT_CATEGORY_DELETE,
  PERMISSION_SCORING_MERIT_DEMERIT_CATEGORY_EDIT,
  PERMISSION_SCORING_MERIT_DEMERIT_CATEGORY_VIEW,
} from '../../../../@core/data/permissions';
import {LocalStorageService} from '../../../../@core/utils/local-storage.service';
import {saveAs} from 'file-saver';

@Component({
  selector: 'skr-merit-demerit-category-list',
  templateUrl: './merit-demerit-category-list.component.html',
  styleUrls: ['./merit-demerit-category-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MeritDemeritCategoryListComponent implements OnInit, AfterViewInit {
  @ViewChild('tableMeritDemeritCategoryList') table: any;

  paramForm: FormGroup;
  categoryType = ['Merit', 'Demerit'];

  pageParam = new PageParam({
    sorts: [],
  });

  rows = [];

  loading = {
    loadData: false,
    delete: {},
    export_excel: false,
  };

  message = {
    error: null,
  };

  subscription = {
    loadData: null,
    export_excel: null,
    delete: null,
  };

  pk = null;
  sk = null;

  permission = {
    view: PERMISSION_SCORING_MERIT_DEMERIT_CATEGORY_VIEW,
    add: PERMISSION_SCORING_MERIT_DEMERIT_CATEGORY_ADD,
    edit: PERMISSION_SCORING_MERIT_DEMERIT_CATEGORY_EDIT,
    delete: PERMISSION_SCORING_MERIT_DEMERIT_CATEGORY_DELETE,
    add_existing: PERMISSION_SCORING_MERIT_DEMERIT_CATEGORY_ADD_EXISTING,
  };
  cache = {};
  localStorageName = {
    academic_year: 'client.select_academic_year',
    school_level_and_location: 'client.select_school_level_and_location_filtered',
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private ref: ChangeDetectorRef,
    private toastr: NbToastrService,
    private scoringService: ScoringService,
    private localStorageService: LocalStorageService,
    public authService: AuthService,
  ) {
    this.paramForm = new FormGroup({
      academic_year: new FormControl(null),
      period_id: new FormControl(null),
      angkatan: new FormControl(null),
      school_location_id: new FormControl(null),
      category_type: new FormControl({value: null, disabled: true}),
    });
  }

  ngOnInit() {
    this.router.events.subscribe(response => {
      this.localStorageService.removeItem(this.localStorageName.academic_year);
      this.localStorageService.removeItem(this.localStorageName.school_level_and_location);
    });
  }

  ngAfterViewInit(): void {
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
    this.subscription.loadData = this
      .getMeritDemeritScores()
      .subscribe(pagedData => {

        if (!pagedData) {
          this.loading.loadData = false;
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
    return this.scoringService.meritDemeritCategoryGet({
      ...PageParam.encode(this.pageParam),
      academic_year: this.paramForm.controls['academic_year'].value,
      school_location_id: this.paramForm.controls['school_location_id'].value,
      category_type: this.paramForm.controls['category_type'].value,
      pk: this.pk,
      sk: this.sk,
    })
      .pipe(
        map(i => {

          if (i.status) {
            // const datePipe = new DatePipe('en-US');
            return {
              data: i.data,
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
    this.paramForm.controls['angkatan'].setValue(item ? item.angkatan : null);

    this.paramForm.controls['school_location_id'].setValue(null);
    this.paramForm.controls['category_type'].setValue(null);
    this.paramForm.controls['category_type'].disable();

    this.setPage(null, true);
  }

  onChangeSchoolAndLocation(item) {
    this.paramForm.controls['school_location_id'].setValue(item ? item.school_location_id : null);

    this.paramForm.controls['category_type'].setValue(null);
    this.paramForm.controls['category_type'].disable();

    if (this.paramForm.controls['school_location_id'].value) {
      this.paramForm.controls['category_type'].enable();
    }

    this.setPage(null, true);
  }

  onChangeCategoryType(item) {
    this.paramForm.controls['category_type'].setValue(item);
    this.setPage(null, true);
  }

  onClickEdit(key) {
    this.router.navigate
    ([`../${key.pk}/${key.sk}/edit`], {relativeTo: this.route});
  }

  onDelete(key) {
    this.loading.delete[key.sk] = true;
    if (this.subscription.delete) {
      this.subscription.delete.unsubscribe();
    }
    this.subscription.delete = this
      .scoringService.meritDemeritCategoryDelete(
      {
        pk: key.pk,
        sk: key.sk,
      },
    ).subscribe(response => {
      if (response.status) {
        if (response.message === 'success') {
          if (Object.keys(key).length) {
            this.toastr.success('Delete merit demerit success', 'Success');
            this.setPage(null, true);
          }
        }
        this.loading.delete[key.sk] = false;
        this.ref.detectChanges();
      } else {
        this.message.error = response.message;
        this.toastr.danger(response.message);
        this.loading.delete[key.sk] = false;
      }
      this.ref.detectChanges();
    }, error => {
      this.message.error = code.error.internal_server_error;
      this.toastr.danger(code.error.internal_server_error);
      this.loading.delete[key.sk] = false;
    });

  }

  onClickExport() {

    if (this.subscription.export_excel && !this.subscription.export_excel.closed) {
      return;
    }

    this.loading.export_excel = true;
    this.subscription.export_excel = this.scoringService.meritDemeritCategoryExcel({
      ...PageParam.encode(this.pageParam),
      academic_year: this.paramForm.controls['academic_year'].value,
      school_location_id: this.paramForm.controls['school_location_id'].value,
      category_type: this.paramForm.controls['category_type'].value,
    }).subscribe(res => {
      saveAs(res, 'Scoring - Merit Demerit Category.xlsx');

      this.loading.export_excel = false;
      this.ref.markForCheck();
    }, err => {
      this.toastr.danger(code.error.internal_server_error, code.error.error);

      this.loading.export_excel = false;
      this.ref.markForCheck();
    });
  }

}
