import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  OnInit,
  ViewChild,
} from '@angular/core';
import {FormControl, FormGroup} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {SortDirection, SortType} from '@swimlane/ngx-datatable';
import {Observable} from 'rxjs';
import {debounceTime, map} from 'rxjs/operators';
import {ExtracurricularService} from '../../../../@core/api/extracurricular.service';
import {code} from '../../../../@core/data/code';
import {MasterCoachModel} from '../../../../@core/data/master-coach';
import {PagedData, PageInfo, PageParam} from '../../../../@core/data/page';
import {saveAs} from 'file-saver';
import {
  PERMISSION_MASTER_COACH_ADD,
  PERMISSION_MASTER_COACH_PROFILE_VIEW,
  PERMISSION_MASTER_COACH_VIEW,
} from '../../../../@core/data/permissions';
import {AuthService} from '../../../../@core/api/auth.service';

@Component({
  selector: 'skr-master-coach-list',
  templateUrl: './master-coach-list.component.html',
  styleUrls: ['./master-coach-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MasterCoachListComponent implements OnInit {

  @ViewChild('tableMasterCoachList') table: any;

  subscriber = {
    search: null,
    table: null,
    export_excel: null,
    status: null,
  };

  loading = {
    table: 0,
    export_excel: false,
    status: {},
  };

  permissions = {
    add: PERMISSION_MASTER_COACH_ADD,
    profile: PERMISSION_MASTER_COACH_PROFILE_VIEW,
    view: PERMISSION_MASTER_COACH_VIEW,
  };

  pageParam = new PageParam({
    sorts: [
      {prop: 'name', dir: SortDirection.asc},
    ],
  });

  sortType = SortType;
  cache = {};

  search: FormControl = new FormControl(null);
  rows = [];
  error = null;
  schoolLocationId = null;
  position = null;

  positionDatas = [
    {
      position: 'Coach',
    },
    {
      position: 'Coach Assistant',
    },
  ];

  form: FormGroup;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private extracurricularService: ExtracurricularService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    public authService: AuthService,
  ) {
  }

  ngOnInit() {
    this.initForm();
    this.initSearch();
  }

  initForm(): void {
    this.form = new FormGroup({
      position: new FormControl(null),
      school_level_id: new FormControl(null),
      school_location_id: new FormControl(null),
    });
  }

  initSearch(): void {
    if (this.subscriber.search) {
      this.subscriber.search.unsubscribe();
    }
    this.subscriber.search =
      this
        .search
        .valueChanges
        .pipe(debounceTime(1000))
        .subscribe(res => {
          this.setPage(null, true);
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
    this.loading.table++;
    this.ref.detectChanges();

    if (this.subscriber.table) {
      this.subscriber.table.unsubscribe();
    }

    this.subscriber.table =
    this
      .getMasterCoaches()
      .subscribe(pagedData => {

        if (!pagedData) {
          this.loading.table = 0;
          this.ref.detectChanges();
          return;
        }

        // update total count
        this.pageParam.total_elements = pagedData.page.total_elements;
        // create array to store data if missing
        if (!this.rows || this.rows.length === 0) {
          // length should be total count
          this.rows = new Array<MasterCoachModel>(pagedData.page.total_elements || 0);
        }

        // calc starting index
        const start = pagedData.page.offset - pagedData.page.size;

        // add new items in correct position
        const rows = [...this.rows];
        // Insert new rows into correct position
        rows.splice(start, pagedData.page.size, ...pagedData.data);
        // Set rows to our new rows for display
        this.rows = rows;

        this.loading.table = 0;
        // detect changes
        this.ref.detectChanges();
      }, error => {
        this.loading.table = 0;
        this.ref.detectChanges();
      });
  }

  getMasterCoaches(): Observable<PagedData<MasterCoachModel>> {
    return this.extracurricularService.masterCoachList({
      ...PageParam.encode(this.pageParam),
      search: this.search.value,
      position: this.form.get('position').value,
      school_location_id: this.form.get('school_location_id').value,
    }).pipe(
      map(i => {
        if (i.status) {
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
          this.error = i.message;
          this.toastr.danger(i.message, code.error.error);
        }
      }),
    );
  }

  onExportExcel(): void {
    if (this.subscriber.export_excel && !this.subscriber.export_excel.closed) {
      return;
    }
    this.loading.export_excel = true;
    this.subscriber.export_excel =
      this
        .extracurricularService
        .masterCoachExportExcel(
          {
            ...PageParam.encode(this.pageParam),
            search: this.search.value,
            position: this.form.get('position').value,
            school_location_id: this.form.get('school_location_id').value,
          })
        .subscribe(res => {
          saveAs(res, 'Coach List.xlsx');

          this.loading.export_excel = false;
          this.ref.markForCheck();
        }, error => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.export_excel = false;
          this.ref.markForCheck();
        });
  }

  onClickProfile(value) {
    this.router.navigate([`./${value}/profile`], {relativeTo: this.route});
  }

  onClickUpdate(item, index) {
    if (this.subscriber.status && !this.subscriber.status.closed) {
      return;
    }
    this.loading.status[index] = true;
    this.subscriber.status =
      this
        .extracurricularService
        .masterCoachActivation(item.coach_id)
        .subscribe(res => {
          if (res.status) {
            this.rows[index].deleted_at = res.data[0].deleted_at;
            this.toastr.success(`Status Changed!`, code.success.success);
          } else {
            this.error = res.message;
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.status[index] = false;
          this.ref.detectChanges();
        }, error => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.export_excel = false;
          this.ref.markForCheck();
        });
  }

  onChangeSchoolLocation(item) {
    this.form.controls['school_location_id'].setValue(item ? item.school_location_id : null);
    this.setPage(null, true);
  }

  onChangePosition(item) {
    if (!item) {
      this.form.controls['school_location_id'].setValue(null);
    }
    this.form.controls['position'].setValue(item ? item.position : null);
    this.setPage(null, true);
  }
}
