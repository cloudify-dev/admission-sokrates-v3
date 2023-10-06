import {Component, OnInit, ChangeDetectionStrategy, ViewChild, ChangeDetectorRef} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {StoreService} from '../../../../../@core/api/store.service';
import {BookModel} from '../../../../../@core/data/store-book';
import {NbToastrService} from '@nebular/theme';
import {code} from '../../../../../@core/data/code';
import {ApiModel} from '../../../../../@core/data/api';
import {NgbModal} from '@ng-bootstrap/ng-bootstrap';
import {PagedData, PageInfo, PageParam} from '../../../../../@core/data/page';
import {SortDirection, SortType} from '@swimlane/ngx-datatable';
import {Observable} from 'rxjs';
import {debounceTime, map} from 'rxjs/operators';
import {saveAs} from 'file-saver';

@Component({
  selector: 'skr-item-approval-book-list',
  templateUrl: './item-approval-book-list.component.html',
  styleUrls: ['./item-approval-book-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ItemApprovalBookListComponent implements OnInit {

  @ViewChild('tableBookList') tableBookList;
  @ViewChild('modalViewBook') modalViewBook;

  storeForm: FormGroup;
  modalRef = null;
  book: BookModel;
  error = null;

  pageParam = new PageParam({
    sorts: [
      {prop: 'status', dir: SortDirection.asc},
    ],
  });

  sortType = SortType;
  rows: Array<BookModel> = [];
  cache = {};

  academicYear = new FormControl(null);
  periodId = new FormControl(null);
  angkatan1 = new FormControl(null);
  schoolLevelIds1 = new FormControl([]);
  schoolLocationIds1 = new FormControl([]);
  yearLevelIds1 = new FormControl([]);
  pathwayIds1 = new FormControl([]);
  statusBook = new FormControl(null);
  search = new FormControl(null);

  bookList = [];

  loading = {
    table: 0,
    delete: {},
    get_detail: {},
    modals: false,
    export_excel: false,
    save: false,
    approve: false,
    reject: false,
  };

  subscriber = {
    get_book_list: null,
    delete: {},
    get_detail: {},
    search: null,
    export_excel: null,
  };

  status_book = [
    {
      status: 'Not Submitted',
    },
    {
      status: 'Submitted',
    },
    {
      status: 'Approved',
    },
    {
      status: 'Rejected',
    },
  ];

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private toastr: NbToastrService,
    private storeService: StoreService,
    private ref: ChangeDetectorRef,
    private modal: NgbModal,
  ) {
  }

  ngOnInit(): void {
    this.getBookList();
    this.initSearchSubscription();
    this.initForm();

    // this.searchBookSubscription = this.search.valueChanges.debounceTime(1000).subscribe(() => {
    //   this.setPage(null, true);
    // });
  }

  initSearchSubscription(): void {
    this.subscriber.search = this.search.valueChanges
      .pipe(debounceTime(1000))
      .subscribe(res => {
        this.setPage(null, true);
      });
  }


  initForm(): void {
    this.storeForm = new FormGroup({
      academic_year: new FormControl(null),
      period_id: new FormControl(null),
      angkatan: new FormControl(null),
      school_level_ids: new FormControl([]),
      school_location_ids: new FormControl([]),
      year_level_ids: new FormControl([]),
      subject_name: new FormControl(null),
      pathway_ids: new FormControl([]),
      image: new FormControl(null), // tambahin Validators.required nanti
      book_title: new FormControl(null),
      book_isbn: new FormControl(null),
      book_author: new FormControl(null),
      book_publisher: new FormControl(null),
      book_edition: new FormControl(null),
      book_supplier: new FormControl(null),
      purchase_price: new FormControl(null),
      sell_price: new FormControl(null),
      min_sell_book: new FormControl(null),
      max_sell_book: new FormControl(null),
      continuity: new FormControl(false),
      status: new FormControl(null),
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
      pageInfo = this.pageParam.resetPage(this.tableBookList.pageSize);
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

    if (this.subscriber.get_book_list) {
      this.subscriber.get_book_list.unsubscribe();
    }

    this.subscriber.get_book_list = this.getBookList()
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
          this.rows = new Array<BookModel>(pagedData.page.total_elements || 0);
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

  getBookList(): Observable<PagedData<BookModel>> {
    return this.storeService.getItemApprovalBookList({
      ...PageParam.encode(this.pageParam),
      search: this.search.value,
      academic_year: this.academicYear.value,
      period_id: this.periodId.value,
      angkatan: this.angkatan1.value,
      school_level_ids: this.schoolLevelIds1.value,
      school_location_ids: this.schoolLocationIds1.value,
      year_level_ids: this.yearLevelIds1.value,
      pathway_ids: this.pathwayIds1.value,
      status: this.statusBook.value,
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

  getBookDetail(bookId): void {
    this.loading.get_detail[bookId] = true;
    this.loading.modals = true;
    this.storeService.getBookDetail(bookId).subscribe((response: ApiModel<BookModel>) => {
      if (response.status) {
        this.book = response.data;
      } else {
        this.error = response.message;
        this.toastr.danger(response.message, code.error.error);
      }
      this.loading.get_detail[bookId] = false;
      this.loading.modals = false;
      this.ref.detectChanges();
    }, (error) => {
      this.error = code.error.internal_server_error;
      this.loading.get_detail[bookId] = false;
      this.loading.modals = false;
      this.toastr.danger(this.error, code.error.error);
      this.ref.detectChanges();
    });
  }

  onExportExcel(): void {
    if (this.subscriber.export_excel && !this.subscriber.export_excel.closed) {
      return;
    }

    this.loading.export_excel = true;

    this.subscriber.export_excel = this.storeService.bookSimpleExportExcel({
      ...PageParam.encode(this.pageParam),
      ...this.storeForm.value,
    }).subscribe(res => {
      saveAs(res, 'books.xlsx');
      this.loading.export_excel = false;
      this.ref.markForCheck();
    }, err => {
      this.toastr.danger(code.error.internal_server_error, code.error.error);
      this.loading.export_excel = false;
      this.ref.markForCheck();
    });
  }

  onChangeAcademicYear(item): void {
    this.academicYear.setValue(item ? item.academic_year : null);

    this.periodId.setValue(item ? item.period_id : null);

    this.angkatan1.setValue(item ? item.angkatan : null);

    this.schoolLevelIds1.setValue([]);
    this.schoolLocationIds1.setValue([]);
    this.yearLevelIds1.setValue([]);

    this.setPage(null, true);
  }

  onChangeSchoolLevelAndLocation(item): void {
    if (item) {
      const schoolLevelIds2 = item.map(i => i.school_level_id);
      const schoolLocationIds2 = item.map(i => i.school_location_id);

      this.schoolLevelIds1.setValue(schoolLevelIds2.length === 0 ? [] : schoolLevelIds2);

      this.schoolLocationIds1.setValue(schoolLocationIds2.length === 0 ? [] : schoolLocationIds2);

      this.yearLevelIds1.setValue([]);

      this.setPage(null, true);
    }
  }

  onChangeYearLevel(item): void {
    const yearLevelIds2 = item.map(i => i.year_level_id);
    const pathwayIds2 = item.map(i => i.pathway_id);

    this.yearLevelIds1.setValue(yearLevelIds2.length === 0 ? [] : yearLevelIds2);

    this.pathwayIds1.setValue(pathwayIds2.length === 0 ? [] : pathwayIds2);

    this.setPage(null, true);
  }

  onChangeStatus(item): void {
    this.statusBook.setValue(item ? item.status : null);

    this.setPage(null, true);
  }

  onClickView(bookId): void {
    this.getBookDetail(bookId);
    this.modalRef = this.modal.open(this.modalViewBook, {
      size: 'lg',
      centered: true,
    });
  }

  onCloseModal(): void {
    this.modal.dismissAll();
  }

  onSelect(item) {
    this.bookList = item.selected;
    for (const i in this.rows) {
      if (this.rows[i]) {
        let changed = false;
        for (const selected of item.selected) {
          if (selected.book_id === this.rows[i].book_id) {
            this.rows[i].checked = true;
            changed = true;
          }
        }
        if (changed === false) {
          this.rows[i].checked = false;
        }
      }
    }

    for (const i in this.rows) {
      if (this.rows[i].checked !== true || !this.rows[i].checked) {
        this.rows[i].checked = false;
      }
    }
  }

  onApprove() {
    this.loading.approve = true;
    const data = {
      book_id: this.bookList,
      status: 'Approved',
    };
    this.storeService.updateBookApproval(data).subscribe(response => {
      if (response.status) {
        this.toastr.success('success');
        this.bookList = [];
        this.setPage(null, true);
      } else {
        this.toastr.danger(response.message, code.error.error);
      }
      this.loading.approve = false;
    }, error => {
      this.loading.approve = false;
      this.toastr.danger(error);
      this.ref.detectChanges();
    });
  }


  onReject() {
    this.loading.reject = true;
    const data = {
      book_id: this.bookList,
      status: 'Rejected',
    };
    this.storeService.updateBookApproval(data).subscribe(response => {
      if (response.status) {
        this.toastr.success('success');
        this.bookList = [];
        this.setPage(null, true);
      } else {
        this.toastr.danger(response.message, code.error.error);
      }
      this.loading.reject = false;
    }, error => {
      this.loading.reject = false;
      this.toastr.danger(error);
      this.ref.detectChanges();
    });
  }
}
