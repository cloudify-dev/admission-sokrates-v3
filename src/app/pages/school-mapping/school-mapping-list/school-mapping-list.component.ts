import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit, ViewChild} from '@angular/core';
import {FormControl} from '@angular/forms';
import {AcademicData} from '../../../@core/data/academic-data';
import {PageInfo, PageParam} from '../../../@core/data/page';
import {SortDirection, SortType} from '@swimlane/ngx-datatable';
import {AcademicService} from '../../../@core/api/academic.service';
import {debounceTime, map} from 'rxjs/operators';
import {NbToastrService} from '@nebular/theme';
import {ActivatedRoute, Router} from '@angular/router';
import {code} from '../../../@core/data/code';
import {saveAs} from 'file-saver';
import {Subscription} from 'rxjs';
import {LocalStorageService} from '../../../@core/utils/local-storage.service';

@Component({
  selector: 'skr-school-mapping-list',
  templateUrl: './school-mapping-list.component.html',
  styleUrls: ['./school-mapping-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SchoolMappingListComponent implements OnInit {
  @ViewChild('tableList') table: any;

  pageParam = new PageParam({
    sorts: [
      {prop: 'school_location_name', dir: SortDirection.asc},
      {prop: 'school_name', dir: SortDirection.asc},
      {prop: 'school_short_name', dir: SortDirection.asc},
    ],
  });

  localStorageName = 'client.select_school';
  sortType = SortType;
  search: FormControl = new FormControl(null);
  searchSubscription: Subscription;
  rows: AcademicData[];
  cache = {};
  error = null;

  schoolId = null;

  loading = {
    delete: {},
    table: 0,
    export_excel: false,
  };

  subscription = {
    export_excel: null,
  };

  constructor(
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
      this.localStorageService.removeItem(this.localStorageName);
    });
    this.searchSubscription = this.search.valueChanges
      .pipe(debounceTime(1000))
      .subscribe(res => {
        this.setPage(null, true);
      });
  }

  onChangeSchool(item) {

    if (item) {
      this.schoolId = item.school_id;
    } else {
      this.schoolId = null;
    }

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
      .getAcademicData()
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
          this.rows = new Array<AcademicData>(pagedData.page.total_elements || 0);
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

  getAcademicData() {
    return this.academicService.getAcademicData({
      ...PageParam.encode(this.pageParam),
      filter: this.schoolId,
      search: this.search.value,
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
        } else {
          this.error = i.message;
          this.toastr.danger(i.message, code.error.error);
        }
      }),
    );
  }

  toggleExpandRow(row) {
    this.table.rowDetail.toggleExpandRow(row);
  }

  onDetailToggle(event) {
  }

  onClickEdit(schoolId) {
    this.router.navigate([`../${schoolId}/edit`], {relativeTo: this.route});
  }

  onClickDelete(event: boolean, index) {
    if (event) {
      this.loading.delete[index] = true;
      this.academicService.deleteAcademicData({
        id: this.rows[index].school_id,
        name: this.rows[index].school_short_name,
      })
        .subscribe(res => {
          if (res.status) {
            this.toastr.success('Delete data succeed', 'Success');
            if (index !== -1) {
              this.rows.splice(index, 1);
            }
            this.table.count--;
            this.setPage(null, true);
          } else {
            this.toastr.danger(res.message);
          }
          this.loading.delete[index] = false;
          this.ref.detectChanges();
        }, err => {
          this.loading.delete[index] = false;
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
    this.subscription.export_excel = this.academicService.academicDataExportExcel(
      {
        ...PageParam.encode(this.pageParam),
        filter: this.schoolId,
        search: this.search.value || null,
      })
      .subscribe(res => {
        saveAs(res, 'Academic-Data.xlsx');

        this.loading.export_excel = false;
        this.ref.markForCheck();
      }, error => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.export_excel = false;
        this.ref.markForCheck();
      });
  }

}
