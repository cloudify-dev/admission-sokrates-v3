import {AfterViewInit, ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit, ViewChild} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {AcademicService} from '../../../../../@core/api/academic.service';
import {NbToastrService} from '@nebular/theme';
import {PagedData, PageInfo, PageParam} from '../../../../../@core/data/page';
import {SortDirection, SortType} from '@swimlane/ngx-datatable';
import {code} from '../../../../../@core/data/code';
import {Observable} from 'rxjs';
import {map} from 'rxjs/internal/operators';
import {PeriodModel} from '../../../../../@core/data/period';
import {FormControl} from '@angular/forms';
import {
  PERMISSION_PERIOD_EDIT,
  PERMISSION_PERIOD_REMOVE,
  PERMISSION_PERIOD_VIEW,
} from '../../../../../@core/data/permissions';
import {AuthService} from '../../../../../@core/api/auth.service';

@Component({
  selector: 'skr-master-period',
  templateUrl: './master-period.component.html',
  styleUrls: ['./master-period.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MasterPeriodComponent implements OnInit, AfterViewInit {
  @ViewChild('tablePeriodList') table: any;

  dummy = [
    {
      period_id: 1,
      period_name: 'nama period satu',
      period_shortname: 'nama pendek period satu',
    },
    {
      period_id: 2,
      period_name: 'nama period dua',
      period_shortname: 'nama pendek period dua',
    },
  ];
  rows = [];
  loading = {
    get_period_list: false,
    delete: {},
  };
  cache = {};
  error: any;
  pageParam = new PageParam({
    sorts: [
      {prop: 'period_name', dir: SortDirection.asc},
      {prop: 'period_shortname', dir: SortDirection.asc},
      {prop: 'group_name', dir: SortDirection.asc},
    ],
  });
  sortType = SortType;

  search: FormControl = new FormControl(null);
  subscriber = null;

  permission = {
    view: PERMISSION_PERIOD_VIEW,
    edit: PERMISSION_PERIOD_EDIT,
    remove: PERMISSION_PERIOD_REMOVE,
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private academicService: AcademicService,
    private ref: ChangeDetectorRef,
    private toastr: NbToastrService,
    public authService: AuthService,
  ) {
  }

  ngOnInit() {
  }

  ngAfterViewInit() {
    this.setPage(null, true);
  }

  onClickEdit(value: number) {
    this.router.navigate([`./${value}/edit-period`], {relativeTo: this.route});
  }

  onClickDelete(event: boolean, id: number) {
    if (event) {
      this.loading.delete[id] = true;
      this.academicService.schoolMasterDeletePeriod(
        id,
      ).subscribe(response => {
        if (response.status) {
          const periodIdx = this.rows.findIndex(i => {
            return i.period_id === id;
          });

          if (periodIdx !== -1) {
            this.rows.splice(periodIdx, 1);
          }
          this.table.count--;
          this.ref.detectChanges();
          this.toastr.success('Berhasil hapus data', 'Success');
        } else {
          this.error = response.message;
          this.toastr.danger(this.error);
        }
        this.loading.delete[id] = false;
      }, error => {
        this.error = code.error.internal_server_error;
        this.toastr.danger(this.error);
        this.loading.delete[id] = false;
      });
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
    this.ref.detectChanges();
    // current page number is determined by last call to setPage
    this.pageParam.fromPageInfo(pageInfo);

    // don't load same data twice
    if (this.cache[this.pageParam.page_number]) {
      return;
    }
    this.cache[this.pageParam.page_number] = true;

    // counter of pages loading
    this.loading.get_period_list = true;
    this.ref.detectChanges();

    // console.log(this.filter.value);

    if (this.subscriber) {
      this.subscriber.unsubscribe();
    }

    this.subscriber = this.getPeriodList()
      .subscribe(pagedData => {

        if (!pagedData) {
          this.loading.get_period_list = false;
          this.ref.detectChanges();
          return;
        }

        // update total count
        this.pageParam.total_elements = pagedData.page.total_elements;

        // create array to store data if missing
        if (!this.rows || this.rows.length === 0) {
          // length should be total count
          this.rows = new Array<PeriodModel>(pagedData.page.total_elements || 0);
        }

        // calc starting index
        const start = pagedData.page.offset - pagedData.page.size;

        // add new items in correct position
        this.rows.splice(start, pagedData.page.size, ...pagedData.data);

        // add new items in correct position
        const rows = [...this.rows];
        // Insert new rows into correct position
        rows.splice(start, pagedData.page.size, ...pagedData.data);
        // Set rows to our new rows for display
        this.rows = rows;

        this.loading.get_period_list = false;

        // detect changes
        this.ref.detectChanges();
      }, error => {

        this.loading.get_period_list = false;
      });
  }

  getPeriodList(): Observable<PagedData<PeriodModel>> {
    return this.academicService.schoolMasterGetPeriodList({
      ...PageParam.encode(this.pageParam),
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
}
