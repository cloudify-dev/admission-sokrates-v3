import {Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef, ViewChild} from '@angular/core';
import {FormControl, FormGroup} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {AssetService} from '../../../../@core/api/asset.service';
import {PagedData, PageInfo, PageParam} from '../../../../@core/data/page';
import {SortDirection, SortType, SelectionType} from '@swimlane/ngx-datatable';
import {debounceTime, map} from 'rxjs/operators';
import {code} from '../../../../@core/data/code';
import {PurchaseApproval} from '../../../../@core/data/asset-purchase-approval';
import {Observable} from 'rxjs';
import {saveAs} from 'file-saver';
import {NgbModal} from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'skr-purchase-approval-list',
  templateUrl: './purchase-approval-list.component.html',
  styleUrls: ['./purchase-approval-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PurchaseApprovalListComponent implements OnInit {
  SelectionType = SelectionType;

  @ViewChild('modalRejectApproval') modalReject;
  @ViewChild('tableApprovalList') approvalTable;
  error = null;

  approvalLoading = {
    approvalTable: 0,
    get_approval_list: false,
    get_approval_excel: false,
    reject_approval: false,
    accept_approval: false,
    reason_reject: false,
  };

  approvalSubscriber = {
    get_approval_list: null,
    get_search_result: null,
    get_approval_excel: null,
    reject_approval: null,
    accept_approval: null,
  };

  purchaseApprovalList: Array<PurchaseApproval> = [];

  schoolLocationIds: number[] = [];
  assetTypes: string[] = [];
  status: string;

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
  sortType = SortType;
  cache = {};
  form: FormGroup;

  statusList = ['NOT SUBMITTED', 'SUBMITTED', 'APPROVED', 'REJECTED', 'PURCHASE', 'COMPLETE'];

  selected = [];

  approvalSearch: FormControl = new FormControl (null);
  modalRef = null;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private toast: NbToastrService,
    private assetService: AssetService,
    private ref: ChangeDetectorRef,
    private modal: NgbModal,
  ) { }

  ngOnInit(): void {
    this.initForm();
    this.initSearchSubscription();
  }

  initForm(): void {
    this.form = new FormGroup({
    });
  }

  initSearchSubscription(): void {
    this.approvalSubscriber.get_search_result = this.approvalSearch.valueChanges
      .pipe(debounceTime(1000))
      .subscribe((res): void => {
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
      pageInfo = this.pageParam.resetPage(this.approvalTable.pageSize);
      this.purchaseApprovalList = [];
      this.approvalLoading.approvalTable = 0;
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
    this.approvalLoading.approvalTable++;
    this.ref.detectChanges();

    if (this.approvalSubscriber.get_approval_list) {
      this.approvalSubscriber.get_approval_list.unsubscribe();
    }

    this.approvalSubscriber.get_approval_list = this
      .getPurchaseApprovalList()
      .subscribe(pagedData => {

        if (!pagedData) {
          this.approvalLoading.approvalTable--;
          this.ref.detectChanges();
          return;
        }

        // update total count
        this.pageParam.total_elements = pagedData.page.total_elements;


        // create array to store data if missing
        if (!this.purchaseApprovalList || this.purchaseApprovalList.length === 0) {
          // length should be total count
          this.purchaseApprovalList = new Array<PurchaseApproval>(pagedData.page.total_elements || 0);
        }

        // calc starting index
        const start = pagedData.page.offset - pagedData.page.size;

        // add new items in correct position
        const rows = [...this.purchaseApprovalList];
        // Insert new rows into correct position
        rows.splice(start, pagedData.page.size, ...pagedData.data);
        // Set rows to our new rows for display
        this.purchaseApprovalList = rows;

        this.approvalLoading.approvalTable--;

        // detect changes
        this.ref.detectChanges();
      }, error => {

        this.approvalLoading.approvalTable--;
      });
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

  onClickEdit(id: number = 1): void {
    this.router.navigate([`./${id}/edit`], {relativeTo: this.route});
  }

  onSelect({selected}) {
    this.selected.splice(0, this.selected.length);
    this.selected.push(...selected);

    const checkBox = document.getElementById('checkBox') as unknown as HTMLInputElement;
    const filteredCheckboxes = this.purchaseApprovalList.filter(f => f.status === 'SUBMITTED');
    const filteredLength = filteredCheckboxes.length;

    if (checkBox.checked === false && this.selected.length === filteredLength) {
      checkBox.checked = true;
    }

    if (checkBox.checked === true && this.selected.length !== filteredLength) {
      checkBox.checked = false;
    }
  }

  getPurchaseApprovalList(): Observable<PagedData<PurchaseApproval>> {
    return this.assetService.purchaseApprovalList({
      ...PageParam.encode(this.pageParam),
      school_location_ids: [this.schoolLocationIds],
      asset_types: [this.assetTypes],
      status: this.status,
      search: this.approvalSearch.value,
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

  onExportExcel(): void {
    this.approvalLoading.get_approval_excel = true;

    this.approvalSubscriber.get_approval_excel = this.assetService
      .purchaseApprovalExcel({
        ...PageParam.encode(this.pageParam),
      })
      .subscribe(
        (res) => {
          saveAs(res, 'library-collections.xlsx');
          this.approvalLoading.get_approval_excel = false;
          this.ref.markForCheck();
        },
        () => {
          this.toast.danger(code.error.internal_server_error, code.error.error);
          this.approvalLoading.get_approval_excel = false;
          this.ref.markForCheck();
        },
      );
  }

  onReject(reason): void {
    this.approvalLoading.reject_approval = true;

    this.approvalSubscriber.reject_approval = this.assetService
      .purchaseApprovalUpdateStatus({
        selected: this.selected,
        status: 'REJECTED',
        reason: reason,
      })
      .subscribe(
        (res) => {
          this.toast.success('Successfully Rejected !', code.success.success);
        },
        () => {
          this.toast.danger(code.error.internal_server_error, code.error.error);
        },
      );
    this.approvalLoading.reject_approval = false;
    this.ref.detectChanges();
    this.setPage(null, true);
  }

  onAccept(): void {
    this.approvalLoading.accept_approval = true;

    this.approvalSubscriber.accept_approval = this.assetService
      .purchaseApprovalUpdateStatus({
        selected: this.selected,
        status: 'APPROVED',
      })
      .subscribe(
        (res) => {
          this.toast.success('Successfully Approved !', code.success.success);
        },
        () => {
          this.toast.danger(code.error.internal_server_error, code.error.error);
        },
      );
    this.approvalLoading.accept_approval = false;
    this.ref.detectChanges();
    this.setPage(null, true);
    this.reloadPage();
  }

  selectAllFiltered(): void {
    const checkBox = document.getElementById('checkBox') as unknown as HTMLInputElement;
    const length = document.getElementsByClassName('checkBoxes').length;
    const checkBoxes = document.getElementsByClassName('checkBoxes') as unknown as HTMLElement;
    const filteredCheckboxes = this.purchaseApprovalList.filter(f => f.status === 'SUBMITTED');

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

  onClickReject(): void {
    this.approvalLoading.reason_reject = true;
    this.modalRef = this.modal.open(this.modalReject, {
      size: 'md',
      backdrop: 'static',
      keyboard: false,
      centered: true,
    });
    this.approvalLoading.reason_reject = false;
    this.ref.detectChanges();
    this.setPage(null, true);
    this.reloadPage();
  }

  onCloseModal(): void {
    const rejectReason: HTMLInputElement = document.getElementById('reject-reason') as unknown as HTMLInputElement;
    const rejectString: string = rejectReason.value;
    this.onReject(rejectString);
    this.modal.dismissAll();
  }

  reloadPage() {
    setTimeout(() => {
      window.location.reload();
    }, 1000);
  }
}
