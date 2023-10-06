import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit, ViewChild} from '@angular/core';
import {NbToastrService} from '@nebular/theme';
import {ActivatedRoute, Router} from '@angular/router';
import {AssetService} from '../../../../@core/api/asset.service';
import {code} from '../../../../@core/data/code';
import {AssetTransaction} from '../../../../@core/data/asset-transaction';
import {FormControl, FormGroup} from '@angular/forms';
import {PagedData, PageInfo, PageParam} from '../../../../@core/data/page';
import {NgbModal} from '@ng-bootstrap/ng-bootstrap';
import {SortDirection, SortType} from '@swimlane/ngx-datatable';
import {map} from 'rxjs/operators';
import {Observable} from 'rxjs';

@Component({
  selector: 'skr-asset-transaction-list',
  templateUrl: './asset-transaction-list.component.html',
  styleUrls: ['./asset-transaction-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AssetTransactionListComponent implements OnInit {

  @ViewChild('modalViewAssetTransaction') modalViewAssetTransaction;
  @ViewChild('tableAssetTransactionList') table;

  pageParam = new PageParam({
    sorts: [{prop: 'status', dir: SortDirection.asc}],
  });
  sortType = SortType;
  cache = {};

  rows: Array<AssetTransaction> = [];
  transaction: AssetTransaction;
  error = null;

  modalRef = null;

  status = [
    {
      label: 'Submitted',
      value: 'Submitted',
    },
    {
      label: 'Approved',
      value: 'Approved',
    },
    {
      label: 'Rejected',
      value: 'Rejected',
    },
  ];

  statusValue = new FormControl(null);

  loading = {
    get_list: false,
    table: 0,
    get_detail: false,
  };

  subscriber = {
    get_list: null,
  };

  constructor(
    private toastr: NbToastrService,
    private router: Router,
    private route: ActivatedRoute,
    private assetService: AssetService,
    private ref: ChangeDetectorRef,
    private modal: NgbModal,
  ) { }

  ngOnInit(): void {
    this.getAssetTransactionList();
  }

  onClickAdd(): void {
    this.router.navigate([`./add-asset`], {relativeTo: this.route});
  }

  setPageSort($event): void {
    if (!$event) {
      return;
    }
    // set sorting
    this.pageParam.sorts = $event.sorts;
    // get data & reset page
    this.setPage(null, true);
  }

  setPage(pageInfo: PageInfo = null, reset: boolean = false): void {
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

    if (this.subscriber.get_list) {
      this.subscriber.get_list.unsubscribe();
    }

    this.subscriber.get_list = this
      .getAssetTransactionList()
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
          this.rows = new Array<AssetTransaction>(pagedData.page.total_elements || 0);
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

  getAssetTransactionList(): Observable<PagedData<AssetTransaction>> {
    // this.loading.get_list = true;
    // this.assetService
    //   .assetTransactionList(this.statusValue)
    //   .subscribe((response) => {
    //     if (response.status) {
    //       for (const row of response.data) {
    //         row.borrow_date = new Date(row.borrow_date).toLocaleDateString();
    //         row.start_date = new Date(row.start_date).toLocaleDateString();
    //         row.end_date = new Date(row.end_date).toLocaleDateString();
    //       }
    //       this.rows = response.data;
    //     } else {
    //       this.toastr.danger(response.message, code.error.error);
    //     }
    //     this.loading.get_list = false;
    //     this.ref.detectChanges();
    //   }, (error) => {
    //     this.toastr.danger(code.error.internal_server_error, code.error.error);
    //     this.loading.get_list = false;
    //     this.ref.detectChanges();
    //   });
    return this.assetService.assetTransactionList({
      ...PageParam.encode(this.pageParam),
      status: this.statusValue.value,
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

  getDetail(transactionId): void {
    this.loading.get_detail = true;
    this.assetService
      .assetTransactionDetail(transactionId)
      .subscribe((response) => {
        if (response.status) {
          this.transaction = response.data;
        } else {
          this.error = response.message;
          this.toastr.danger(response.message, code.error.error);
        }
        this.loading.get_detail = false;
      }, (error) => {
        this.error = code.error.internal_server_error;
        this.loading.get_detail = false;
        this.toastr.danger(this.error, code.error.error);
      });
  }

  onChangeStatus(item): void {
    this.statusValue.setValue(item ? item.value : null);
    this.setPage(null, true);
  }

  onClickFollowUp(transactionId): void {
    this.router.navigate([`./${transactionId}/edit`], { relativeTo: this.route });
  }

  onClickView(transactionId): void {
    this.modalRef = this.modal.open(this.modalViewAssetTransaction, {
      size: 'lg',
      backdrop: 'static',
      keyboard: false,
      centered: true,
    });
    this.getDetail(transactionId);
  }

  onCloseModal(): void {
    this.modal.dismissAll();
  }
}
