import { ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NbToastrService } from '@nebular/theme';
import { SortDirection, SortType } from '@swimlane/ngx-datatable';
import { Observable, Subscription } from 'rxjs';
import { map } from 'rxjs/operators';
import { AssetService } from '../../../../@core/api/asset.service';
import { BuildingModel } from '../../../../@core/data/building';
import { code } from '../../../../@core/data/code';
import { InventoryModel } from '../../../../@core/data/inventory';
import { PagedData, PageInfo, PageParam } from '../../../../@core/data/page';
// import {saveAs} from 'file-saver';
import {FormControl, FormGroup} from '@angular/forms';

@Component({
  selector: 'skr-inventory-list',
  templateUrl: './inventory-list.component.html',
  styleUrls: ['./inventory-list.component.scss'],
})
export class InventoryListComponent implements OnInit {
  @ViewChild('tableInventoryList') table: any;

  error = null;
  buildingList: BuildingModel[];
  active = null;
  rows = [];
  schoolLevelName = null;

  pageParam = new PageParam({
    sorts:
      [
        {prop: 'inventory_name', dir: SortDirection.asc},
        {prop: 'building_name', dir: SortDirection.asc},
        {prop: 'inventory_code', dir: SortDirection.asc},
        {prop: 'uom', dir: SortDirection.asc},
        {prop: 'onhand', dir: SortDirection.asc},
        {prop: 'description', dir: SortDirection.asc},
        {prop: 'active', dir: SortDirection.asc},
      ],
  });

  cache: Array<boolean>;
  buildingId = null;
  searchSubscription: Subscription;
  sortType = SortType;

  constructor(
    private assetService: AssetService,
    private route: ActivatedRoute,
    private router: Router,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
  ) { }


  loading = {
    table_loading : 0,
    position_select_loading : false,
    export_inventory_list: false,
  };
  subscriber = {
    export_inventory_list: null,
  };
  ngOnInit(): void {
    this.getBuildingList();
    this.initForm();
  }

  onChangeStatus(item) {
    this.active = item;
    this.setPage(null, true);
  }
  assetForm: FormGroup;
  initForm(): void {
    this.assetForm = new FormGroup({
      school_level_id: new FormControl(null),
    });
  }
  // onExportExcel(): void {
  //   this.assetForm = new FormGroup({
  //     school_level_id: new FormControl(null),
  //   });
  //   this.loading.export_inventory_list = true;
  //
  //   this.subscriber.export_inventory_list =
  //     this.assetService
  //       .inventoryListExportExcel({
  //         ...PageParam.encode(this.pageParam),
  //         school_location_id: this.assetForm.get('school_level_id').value,
  //         school_level_name: this.schoolLevelName,
  //       })
  //       .subscribe(res => {
  //         saveAs(res, 'Inventory.xlsx');
  //         this.loading.export_inventory_list = false;
  //         this.ref.markForCheck();
  //       }, err => {
  //         this.toastr.danger(code.error.internal_server_error, 'Error');
  //         this.loading.export_inventory_list = false;
  //         this.ref.markForCheck();
  //       });
  // }
  onChangeBuilding(item) {
    this.buildingId = item ? item.building_id : null;
    // console.log(item);
    this.setPage(null, true);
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


  setPageSort($event) {
    if (!$event) {
      return;
    }
    // set sorting
    this.pageParam.sorts = $event.sorts;
    // get data & reset page
    this.setPage(null, true);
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

  setPage(pageInfo: PageInfo = null, reset: boolean = false) {
    if (reset) {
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
    this.loading.table_loading++;
    this.ref.detectChanges();

    this
      .getInventoryList()
      .subscribe(pagedData => {


        if (!pagedData) {
          this.loading.table_loading--;
          this.ref.detectChanges();
          return;
        }

        // update total count
        this.pageParam.total_elements = pagedData.page.total_elements;

        // create array to store data if missing
        if (!this.rows || this.rows.length === 0) {
          // length should be total count
          this.rows = new Array<InventoryModel>(pagedData.page.total_elements || 0);
          }
          // create array to store cache
          if (!this.cache || this.cache.length === 0) {
            this.cache = new Array<boolean>(pagedData.page.total_elements || 0).fill(false);
          }

          // calc starting index
          const start = pagedData.page.offset - pagedData.page.size;

          // add new items in correct positions
          this.rows.splice(start, pagedData.page.size, ...pagedData.data);

          this.loading.table_loading--;

          // detect changes
          this.filterInventory();
          this.ref.detectChanges();
        }, error => {
          this.loading.table_loading--;
        });
    }

    filterInventory(): void {
      this.rows = this.rows.filter(j => typeof j.school_level_name !== 'undefined');
    }

    getInventoryList(): Observable<PagedData<InventoryModel>> {
      return this.assetService.inventoryList({
        ...PageParam.encode (this.pageParam),
        building_id: this.buildingId || null,
        active: this.active,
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

    onDeleteInventory($event, id) {

      if ($event) {
        this.assetService.inventoryDelete(id)
          .subscribe(response => {
            if (response.status) {

              this.toastr.success('Inventory Deleted!', 'Success');
              this.setPage(null, true);
            } else {
              this.error = response.message;
              this.toastr.danger(response.message);
            }
            this.ref.detectChanges();
          }, error => {
            this.error = code.error.internal_server_error;
            this.toastr.danger(code.error.internal_server_error, code.error.error);
          });
      }

    }

    onEditInventory(id: string): void {
      this.router.navigate([`./${id}/edit-inventory`], { relativeTo: this.route });
    }

}
