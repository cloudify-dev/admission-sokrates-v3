import { ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NbDialogService, NbToastrService } from '@nebular/theme';
import { SortDirection, SortType } from '@swimlane/ngx-datatable';
import { Observable, Subscription } from 'rxjs';
import { map } from 'rxjs/operators';
import { AcademicService } from '../../../../@core/api/academic.service';
import { AssetService } from '../../../../@core/api/asset.service';
import { AuthService } from '../../../../@core/api/auth.service';
import { BuildingModel } from '../../../../@core/data/building';
import { code } from '../../../../@core/data/code';
import { InventoryTransactionModel } from '../../../../@core/data/inventory-transaction';
import { PagedData, PageInfo, PageParam } from '../../../../@core/data/page';

@Component({
  selector: 'skr-inventory-transaction-list',
  templateUrl: './inventory-transaction-list.component.html',
  styleUrls: ['./inventory-transaction-list.component.scss'],
})
export class InventoryTransactionListComponent implements OnInit {
  @ViewChild('tableInventoryList') table;
  error = null;

  buildingList: BuildingModel[];
  rows = [];

  pageParam = new PageParam({
    sorts: [
      {prop: 'inventory_name', dir: SortDirection.asc},
    ],
  });

  cache = {};
  buildingId = null;
  searchSubscription: Subscription;
  sortType = SortType;
  transaction_type: string;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private dialogService: NbDialogService,
    private ref: ChangeDetectorRef,
    private academicService: AcademicService,
    private assetService: AssetService,
    private authService: AuthService,
    private toastr: NbToastrService,
  ) { }

  loading = {
    table_loading : 0,
    position_select_loading : false,
  };

  subscriber = {
    inventory_transaction : null,
  };

  ngOnInit(): void {
    this.getBuildingList();
  }

  getBuildingList() {
    this.assetService.allBuilding()
    .subscribe(res => {
      if (res.status) {
        this.buildingList = res.data;
      }
    }, error => {
      throw Error(error);
    });
  }

  onChangeBuilding(item) {
    this.buildingId = item ? item.building_id : null;
    this.setPage(null, true);
  }

  onChangeTransactionType(item) {
    this.transaction_type = item ? item : null;
    this.setPage(null, true);
  }

  // hasCache(pageSize) {
  //   if (!this.cache || this.cache.length === 0) {
  //     return false;
  //   }
  //
  //   const foundCacheIndex = this.cache
  //     .slice(this.pageParam.offset, this.pageParam.offset + pageSize - 1)
  //     .indexOf(false);
  //
  //   return foundCacheIndex < 0;
  // }

  setPage(pageInfo: PageInfo = null, reset: boolean = false): void {
    if (reset) {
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
    this.loading.table_loading++;
    this.ref.detectChanges();

    if (this.subscriber.inventory_transaction) {
      this.subscriber.inventory_transaction.unsubscribe();
    }

    this.subscriber.inventory_transaction = this.getInventoryTransaction()
      .subscribe(pagedData => {
        this.ref.detectChanges();
        if (!pagedData) {
          this.loading.table_loading = 0;
          this.ref.detectChanges();
          return;
        }

        // update total count
        this.pageParam.total_elements = pagedData.page.total_elements;

        // create array to store data if missing
        if (!this.rows || this.rows.length === 0) {
          // length should be total count
          this.rows = new Array<InventoryTransactionModel>(pagedData.page.total_elements || 0);
        }

        // calc starting index
        const start = pagedData.page.offset - pagedData.page.size;

        this.rows.splice(start, pagedData.page.size, ...pagedData.data);

        // add new items in correct position
        const rows2 = [...this.rows];
        // Insert new rows into correct position
        rows2.splice(start, pagedData.page.size, ...pagedData.data);
        // Set rows to our new rows for display
        this.rows = rows2;

        this.loading.table_loading = 0;

        // detect changes
        this.ref.detectChanges();
        }, error => {
          this.loading.table_loading = 0;
          this.ref.detectChanges();
        });
    }

    getInventoryTransaction(): Observable<PagedData<InventoryTransactionModel>> {
      this.ref.detectChanges();
      return this.assetService.inventoryTransactionList({
        ...PageParam.encode(this.pageParam),
        building_id: this.buildingId || null,
        transaction_type: this.transaction_type || '',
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
              this.ref.detectChanges();
              this.error = i.message;
              this.toastr.danger(i.message, code.error.error);
            }
          }),
        );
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

  onClickFollowUp(tr_asset_inventory_id) {
    this.router.navigate([`./${tr_asset_inventory_id}/edit`], { relativeTo: this.route });
  }
}
