import {Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef, ViewChild} from '@angular/core';
import {FormControl, FormGroup} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {AssetService} from '../../../../@core/api/asset.service';
import {PagedData, PageInfo, PageParam} from '../../../../@core/data/page';
import {SortDirection, SortType} from '@swimlane/ngx-datatable';
import {PurchaseApproval} from '../../../../@core/data/asset-purchase-approval';
import {Observable} from 'rxjs';
import {debounceTime, map} from 'rxjs/operators';
import {code} from '../../../../@core/data/code';

@Component({
  selector: 'skr-request-asset-list',
  templateUrl: './request-asset-list.component.html',
  styleUrls: ['./request-asset-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RequestAssetListComponent implements OnInit {

  @ViewChild('tableRequestList') requestTable;
  error = null;

  requestLoading = {
    requestTable: 0,
    get_request_list: false,
    purchase: false,
  };

  requestSubscriber = {
    get_request_list: null,
    get_search_result: null,
    purchase: null,
  };

  statusList = ['NOT SUBMITTED', 'SUBMITTED', 'APPROVED', 'REJECTED', 'PURCHASE', 'COMPLETE'];

  schoolLocationIds: number[] = [];
  assetTypes: string[] = [];
  status: string;
  selected = [];

  purchaseRequestList = [];

  requestSearch: FormControl = new FormControl(null);

  sortType = SortType;
  cache = {};
  form: FormGroup;

  pageParam = new PageParam({
    sorts: [
      {prop: 'asset_type', dir: SortDirection.asc},
      {prop: 'item_name', dir: SortDirection.asc},
      {prop: 'description', dir: SortDirection.asc},
      {prop: 'purpose', dir: SortDirection.asc},
      {prop: 'status', dir: SortDirection.asc},
      {prop: 'request_by', dir: SortDirection.asc},
      {prop: 'request_date', dir: SortDirection.asc},
    ],
  });

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private toast: NbToastrService,
    private assetService: AssetService,
    private ref: ChangeDetectorRef,
  ) {
  }

  ngOnInit(): void {
    this.initForm();
  }

  initForm(): void {
    this.form = new FormGroup({
    });
  }

  initSearchSubscription(): void {
    this.requestSubscriber.get_search_result = this.requestSearch.valueChanges
      .pipe(debounceTime(1000))
      .subscribe((): void => {
        this.setPage(null, true);
      });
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
      pageInfo = this.pageParam.resetPage(this.requestTable.pageSize);
      this.purchaseRequestList = [];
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
    this.requestLoading.requestTable++;
    this.ref.detectChanges();

    if (this.requestSubscriber.get_request_list) {
      this.requestSubscriber.get_request_list.unsubscribe();
    }

    this.requestSubscriber.get_request_list = this
      .getRequestApprovalList()
      .subscribe(pagedData => {

        if (!pagedData) {
          this.requestLoading.requestTable--;
          this.ref.detectChanges();
          return;
        }

        // update total count
        this.pageParam.total_elements = pagedData.page.total_elements;


        // create array to store data if missing
        if (!this.purchaseRequestList || this.purchaseRequestList.length === 0) {
          // length should be total count
          this.purchaseRequestList = new Array<PurchaseApproval>(pagedData.page.total_elements || 0);
        }

        // calc starting index
        const start = pagedData.page.offset - pagedData.page.size;

        // add new items in correct position
        const rows = [...this.purchaseRequestList];
        // Insert new rows into correct position
        rows.splice(start, pagedData.page.size, ...pagedData.data);
        // Set rows to our new rows for display
        this.purchaseRequestList = rows;

        this.requestLoading.requestTable--;

        // detect changes
        this.ref.detectChanges();
      }, error => {

        this.requestLoading.requestTable--;
      });
  }

  getRequestApprovalList(): Observable<PagedData<any>> {
    return this.assetService.purchaseRequestList({
      ...PageParam.encode(this.pageParam),
      school_location_ids: [this.schoolLocationIds],
      asset_types: [this.assetTypes],
      status: this.status,
      search: this.requestSearch.value,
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

  onChangeSchoolLocation(item: any): void {
    this.schoolLocationIds = [];
    for (const schoolLocationId of item) {
      this.schoolLocationIds.push(schoolLocationId.school_location_id);
    }
    this.setPage(null, true);
  }

  onChangeAssetType(item: any): void {
    this.assetTypes = [];
    for (const assetType of item) {
      this.assetTypes.push(assetType);
    }
    this.setPage(null, true);
  }

  onChangeStatus(item: any): void {
    this.status = (item ? item : null);
    this.setPage(null, true);
  }

  onClickUpdate(item, id: number = 1): void {
    if (item.asset_type === 'Room') {
      this.router.navigate([`./edit/room-list`], {relativeTo: this.route});
    } else if (item.asset_type === 'Building') {
      this.router.navigate([`./edit/building-list`], {relativeTo: this.route});
    } else if (item.asset_type === 'Transportation') {
      this.router.navigate([`./edit/transportation-list`], {relativeTo: this.route});
    } else if (item.asset_type === 'Equipment') {
      this.router.navigate([`./edit/equipment-list`], {relativeTo: this.route});
    }
  }

  onClickAdd(item): void {
    if (item.asset_type === 'Room') {
      this.router.navigate([`./add/room`], {relativeTo: this.route});
    } else if (item.asset_type === 'Building') {
      this.router.navigate([`./add/building-list`], {relativeTo: this.route});
    } else if (item.asset_type === 'Transportation') {
      this.router.navigate([`./add/transportation`], {relativeTo: this.route});
    } else if (item.asset_type === 'Equipment') {
      this.router.navigate([`./add/equipment`], {relativeTo: this.route});
    }
  }

  onSelect({selected}) {
    this.selected.splice(0, this.selected.length);
    this.selected.push(...selected);

    const checkBox = document.getElementById('checkBox') as unknown as HTMLInputElement;
    const filteredCheckboxes = this.purchaseRequestList.filter(f => f.status === 'PURCHASE');
    const filteredLength = filteredCheckboxes.length;

    if (checkBox.checked === false && this.selected.length === filteredLength) {
      checkBox.checked = true;
    }

    if (checkBox.checked === true && this.selected.length !== filteredLength) {
      checkBox.checked = false;
    }
  }

  onPurchase(item): void {
    this.requestLoading.purchase = true;
    this.selected.splice(0, this.selected.length);
    this.selected.push(item);

    this.requestSubscriber.purchase = this.assetService
      .purchaseApprovalUpdateStatus({
        selected: this.selected,
        status: 'PURCHASE',
      })
      .subscribe(
        (res) => {
          this.toast.success('Successfully Purchased !', code.success.success);
        },
        () => {
          this.toast.danger(code.error.internal_server_error, code.error.error);
        },
      );
    this.requestLoading.purchase = false;
    this.ref.detectChanges();
    this.setPage(null, true);
  }

  selectAllFiltered(): void {
    const checkBox = document.getElementById('checkBox') as unknown as HTMLInputElement;
    const length = document.getElementsByClassName('checkBoxes').length;
    const checkBoxes = document.getElementsByClassName('checkBoxes') as unknown as HTMLElement;
    const filteredCheckboxes = this.purchaseRequestList.filter(f => f.status === 'APPROVED');

    if (checkBox.checked === false) {
      for (let i = 0; i < length; i++) {
        checkBoxes[i].checked = false;
      }
      this.selected = [];
    } else {
      for (let i = 0; i < length; i++) {
        for (let j = 0; j < filteredCheckboxes.length; j++) {
          if (checkBoxes[i].value === filteredCheckboxes[j].status) {
            if (!checkBoxes[i].checked) {
              checkBoxes[i].checked = true;
            }
          }
        }
      }
      this.selected.push(...filteredCheckboxes);
    }

    this.ref.detectChanges();
  }

  onGenerateAll(): void {
    const checkBox = document.getElementById('checkBox') as unknown as HTMLInputElement;
    checkBox.checked = true;
    this.selectAllFiltered();

    for (const item of this.selected) {
      this.onPurchase(item);
    }
  }
}
