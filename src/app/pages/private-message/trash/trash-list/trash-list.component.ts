import {Component, OnInit, ChangeDetectionStrategy, ViewChild, ChangeDetectorRef} from '@angular/core';
import {PageInfo, PageParam} from '../../../../@core/data/page';
import {SortDirection, SortType} from '@swimlane/ngx-datatable';
import {MessageService} from '../../../../@core/api/message.service';
import {map} from 'rxjs/internal/operators';

@Component({
  selector: 'skr-trash-list',
  templateUrl: './trash-list.component.html',
  styleUrls: ['./trash-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TrashListComponent implements OnInit {


  @ViewChild('tableTrashList') table: any;

  loading = {
    table: false,
  };

  subscription = {
    table: null,
  };

  pageParam = new PageParam({
    sorts: [{prop: 'student_name', dir: SortDirection.asc}],
  });

  sortType = SortType;
  cache = {};
  rows = [];
  selected = [];


  constructor(
    private messageService: MessageService,
    private ref: ChangeDetectorRef,
  ) { }

  ngOnInit(): void {
  }

  setPageSort($event) {
    if (!$event) {
      return;
    }
    this.pageParam.sorts = $event.sorts;
    this.setPage(null, true);
  }

  setPage(pageInfo: PageInfo = null, reset: boolean = false) {

    if (reset) {
      pageInfo = this.pageParam.resetPage(this.table.pageSize);
      this.rows = [];
      this.cache = {};
    }

    this.pageParam.fromPageInfo(pageInfo);

    // don't load same data twice
    if (this.cache[this.pageParam.page_number]) {
      return;
    }
    this.cache[this.pageParam.page_number] = true;

    this.loading.table = true;
    this.ref.detectChanges();

    // get student data
    this
      .getTrashList()
      .subscribe(pagedData => {

        if (!pagedData) {
          this.loading.table = false;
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

        // add new items in correct position
        const students = [...this.rows];
        // Insert new rows into correct position
        students.splice(start, pagedData.page.size, ...pagedData.data);
        // Set rows to our new rows for display
        this.rows = students;

        this.loading.table = false;

        // detect changes
        this.ref.detectChanges();
      }, error => {

        this.loading.table = false;
        // detect changes
        this.ref.detectChanges();
      });
  }

  getTrashList() {
    return this.messageService.getTrashList({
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
          }
        }),
      );
  }
  markAsRead(): void {

  }

  markAsUnread(): void {

  }

  moveToTrash(): void {

  }
}
