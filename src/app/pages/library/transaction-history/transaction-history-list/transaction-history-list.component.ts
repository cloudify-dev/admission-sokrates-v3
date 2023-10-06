import {Component, OnInit, ChangeDetectionStrategy, ViewChild, ChangeDetectorRef} from '@angular/core';
import {FormControl, FormGroup} from '@angular/forms';
import {LibraryTransactionHistory} from '../../../../@core/data/library-transaction-history';
import {SortDirection, SortType} from '@swimlane/ngx-datatable';
import {PageParam} from '../../../../@core/data/page';
import {LibraryService} from '../../../../@core/api/library.service';
import {NbToastrService} from '@nebular/theme';
import {
  PERMISSION_LIBRARY_TRANSACTION_HISTORY_ADD, PERMISSION_LIBRARY_TRANSACTION_HISTORY_EXPORT_EXCEL,
  PERMISSION_LIBRARY_TRANSACTION_HISTORY_UPLOAD,
  PERMISSION_LIBRARY_TRANSACTION_HISTORY_VIEW,
} from '../../../../@core/data/permissions';
import {AuthService} from '../../../../@core/api/auth.service';

@Component({
  selector: 'skr-transaction-history-list',
  templateUrl: './transaction-history-list.component.html',
  styleUrls: ['./transaction-history-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TransactionHistoryListComponent implements OnInit {

  @ViewChild('tableTransactionHistoryList') tableTransactionHistoryList;

  transactionHistoryForm: FormGroup;
  search = new FormControl(null);
  rows: Array<LibraryTransactionHistory> = [
    {
      'transaction_history_id': 1,
      'collection_title': 'dummy',
      'account_number': 'dummy',
      'school_level_name': 'dummy',
      'class': 'dummy',
      'borrower_name': 'dummy',
      'borrow_date': 'dummy',
      'due_date': 'dummy',
      'return_date': 'dummy',
      'academic_year': 'dummy',
      'status': 'dummy',
    },
    {
      'transaction_history_id': 2,
      'collection_title': 'dummy',
      'account_number': 'dummy',
      'school_level_name': 'dummy',
      'class': 'dummy',
      'borrower_name': 'dummy',
      'borrow_date': 'dummy',
      'due_date': 'dummy',
      'return_date': 'dummy',
      'academic_year': 'dummy',
      'status': 'dummy',
    },
    {
      'transaction_history_id': 3,
      'collection_title': 'dummy',
      'account_number': 'dummy',
      'school_level_name': 'dummy',
      'class': 'dummy',
      'borrower_name': 'dummy',
      'borrow_date': 'dummy',
      'due_date': 'dummy',
      'return_date': 'dummy',
      'academic_year': 'dummy',
      'status': 'dummy',
    },
  ];
  sortType = SortType;
  cache = {};
  error = null;

  pageParam = new PageParam({
    sorts: [
      {prop: 'status', dir: SortDirection.asc},
    ],
  });

  collectionStatus = [
    {
      status: 'Borrowed',
    },
    {
      status: 'Returned',
    },
  ];

  permissions =  {
    add: PERMISSION_LIBRARY_TRANSACTION_HISTORY_ADD,
    view: PERMISSION_LIBRARY_TRANSACTION_HISTORY_VIEW,
    export_excel: PERMISSION_LIBRARY_TRANSACTION_HISTORY_EXPORT_EXCEL,
    upload: PERMISSION_LIBRARY_TRANSACTION_HISTORY_UPLOAD,
  };

  loading = {
    table: 0,
    export_excel: false,
  };

  subscriber = {
    get_transaction_history_list: null,
    search: null,
    export_excel: null,
  };

  constructor(
    private libraryService: LibraryService,
    private ref: ChangeDetectorRef,
    private toastr: NbToastrService,
    public authService: AuthService,
  ) { }

  ngOnInit(): void {
    this.initForm();
  }

  initForm(): void {
    this.transactionHistoryForm = new FormGroup({
      transaction_history_id: new FormControl(null),
      collection_series_title: new FormControl(null),
      collection_title: new FormControl(null),
      account_number: new FormControl(null),
      class: new FormControl(null),
      borrower_name: new FormControl(null),
      borrow_date: new FormControl(null),
      due_date: new FormControl(null),
      return_date: new FormControl(null),
      academic_year: new FormControl(null),
      period_id: new FormControl(null),
      angkatan: new FormControl(null),
      school_level_id: new FormControl(null),
      school_location_id: new FormControl(null),
      status: new FormControl(null),
    });
  }

  // setPageSort($event) {
  //   if (!$event) {
  //     return;
  //   }
  //   // set sorting
  //   this.pageParam.sorts = $event.sorts;
  //   // get data & reset page
  //   this.setPage(null, true);
  // }
  //
  // setPage(pageInfo: PageInfo = null, reset: boolean = false) {
  //   if (reset) {
  //     // reset Page
  //     pageInfo = this.pageParam.resetPage(this.tableTransactionHistoryList.pageSize);
  //     this.rows = [];
  //     this.cache = {};
  //   }
  //
  //   // current page number is determined by last call to setPage
  //   this.pageParam.fromPageInfo(pageInfo);
  //
  //   // don't load same data twice
  //   if (this.cache[this.pageParam.page_number]) {
  //     return;
  //   }
  //   this.cache[this.pageParam.page_number] = true;
  //
  //   // counter of pages loading
  //   this.loading.table++;
  //   this.ref.detectChanges();
  //
  //   if (this.subscriber.get_transaction_history_list) {
  //     this.subscriber.get_transaction_history_list.unsubscribe();
  //   }
  //
  //   this.subscriber.get_transaction_history_list = this.getTransactionHistoryList().subscribe(pagedData => {
  //     if (!pagedData) {
  //       this.loading.table--;
  //       this.ref.detectChanges();
  //       return;
  //     }
  //
  //     // update total count
  //     this.pageParam.total_elements = pagedData.page.total_elements;
  //
  //     // create array to store data if missing
  //     if (!this.rows || this.rows.length === 0) {
  //       // length should be total count
  //       this.rows = new Array<LibraryTransactionHistory>(pagedData.page.total_elements || 0);
  //     }
  //
  //     // calc starting index
  //     const start = pagedData.page.offset - pagedData.page.size;
  //
  //     // add new items in correct position
  //     const rows = [...this.rows];
  //     // Insert new rows into correct position
  //     rows.splice(start, pagedData.page.size, ...pagedData.data);
  //     // Set rows to our new rows for display
  //     this.rows = rows;
  //
  //     this.loading.table--;
  //
  //     // detect changes
  //     this.ref.detectChanges();
  //
  //     }, error => {
  //     this.loading.table--;
  //   });
  // }
  //
  // getTransactionHistoryList(): Observable<PagedData<LibraryTransactionHistory>> {
  //   return this.libraryService.getTransactionHistoryList({
  //     ...PageParam.encode(this.pageParam),
  //     search: this.search.value,
  //     academic_year: this.transactionHistoryForm.get('academic_year').value,
  //     period_id: this.transactionHistoryForm.get('period_id').value,
  //     angkatan: this.transactionHistoryForm.get('angkatan').value,
  //     school_level_id: this.transactionHistoryForm.get('school_level_id').value,
  //     school_location_id: this.transactionHistoryForm.get('school_level_name').value,
  //     status: this.transactionHistoryForm.get('status').value,
  //   })
  //     .pipe(
  //       map(i => {
  //         if (i.status) {
  //           return {
  //             data: i.data,
  //             page: {
  //               offset: i.meta.page.offset,
  //               size: i.meta.page.size,
  //               page_number: i.meta.page.page_number,
  //               total_elements: i.meta.page.total_elements,
  //             },
  //           };
  //         } else {
  //           this.error = i.message;
  //           this.toastr.danger(i.message, code.error.error);
  //         }
  //       }),
  //     );
  // }

  onChangeAcademicYear(item): void {
    this.transactionHistoryForm.get('academic_year').setValue(item ? item.academic_year : null);

    this.transactionHistoryForm.get('period_id').setValue(item ? item.period_id : null);

    this.transactionHistoryForm.get('angkatan').setValue(item ? item.angkatan : null);

    // this.setPage(null, true);
  }

  onChangeSchoolLevelAndLocation(item): void {
    this.transactionHistoryForm.get('school_level_id').setValue(item ? item.school_level_id : null);

    this.transactionHistoryForm.get('school_location_id').setValue(item ? item.school_location_id : null);

    // this.setPage(null, true);
  }

  onChangeStatus(item): void {
    this.transactionHistoryForm.get('status').setValue(item ? item.status : null);

    // this.setPage(null, true);
  }

}
