import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit, ViewChild} from '@angular/core';
import {PagedData, PageInfo, PageParam} from '../../../../@core/data/page';
import {SortDirection, SortType} from '@swimlane/ngx-datatable';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {Observable} from 'rxjs';
import {map} from 'rxjs/internal/operators';
import {code} from '../../../../@core/data/code';
import {Student} from '../../../../@core/data/student';
import {StudentDataService} from '../../../../@core/api/student-data.service';

@Component({
  selector: 'skr-my-student-list',
  templateUrl: './my-student-list.component.html',
  styleUrls: ['./my-student-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MyStudentListComponent implements OnInit {

  @ViewChild('taleMyStudentList') table: any;
  error = null;
  pageParam = new PageParam({
    sorts: [
      {prop: 'student_name', dir: SortDirection.asc},
    ],
  });
  sortType = SortType;
  rows: Array<Student>;
  cache: Array<boolean>;
  loading = {
    page: false,
  };

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private toast: NbToastrService,
    private studentService: StudentDataService,
    private ref: ChangeDetectorRef,
  ) {
  }

  ngOnInit(): void {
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
      this.cache = [];
    }

    // current page number is determined by last call to setPage
    this.pageParam.fromPageInfo(pageInfo);

    // don't load same data twice
    if (this.hasCache(pageInfo.pageSize)) {
      return;
    }

    if (this.cache) {
      // set cache
      this.cache = this.cache.fill(true, this.pageParam.offset, this.pageParam.offset + this.pageParam.size);
    }

    // counter of pages loading
    this.loading.page = true;
    this.ref.detectChanges();

    this.getMyStudents()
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
          this.rows = new Array<Student>(pagedData.page.total_elements || 0);
        }

        // create array to store cache
        if (!this.cache || this.cache.length === 0) {
          this.cache = new Array<boolean>(pagedData.page.total_elements || 0).fill(false);
        }

        // calc starting index
        const start = pagedData.page.offset - pagedData.page.size;

        // add new items in correct position
        this.rows.splice(start, pagedData.page.size, ...pagedData.data);

        this.loading.page = false;

        // detect changes
        this.ref.detectChanges();
      }, error => {
        this.loading.page = false;
      });
  }

  hasCache(pageSize) {
    if (!this.cache || this.cache.length === 0) {
      return false;
    }

    const foundCacheIndex = this.cache
      .slice(this.pageParam.offset, this.pageParam.offset + pageSize - 1)
      .indexOf(false);

    return foundCacheIndex < 0;
  }


  getMyStudents(): Observable<PagedData<Student>> {
    return this.studentService.myStudents({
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
            this.toast.danger(i.message, code.error.error);
          }
        }),
      );
  }

  onClickProfile(value) {
    this.router.navigate([`../../student-data/${value}/profile`], {relativeTo: this.route});
  }


}
