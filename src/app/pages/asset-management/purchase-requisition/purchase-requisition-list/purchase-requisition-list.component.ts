import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit, ViewChild} from '@angular/core';
import {FormControl, FormGroup} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {AssetService} from '../../../../@core/api/asset.service';
import {PagedData, PageInfo, PageParam} from '../../../../@core/data/page';
import {SortDirection, SortType, SelectionType} from '@swimlane/ngx-datatable';
import {PurchaseRequisition} from '../../../../@core/data/asset-purchase-requisition';
import {Observable} from 'rxjs';
import {debounceTime, map} from 'rxjs/operators';
import {code} from '../../../../@core/data/code';
import {saveAs} from 'file-saver';
import {AuthService} from '../../../../@core/api/auth.service';
import {NgbModal} from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'skr-purchase-requisition-list',
  templateUrl: './purchase-requisition-list.component.html',
  styleUrls: ['./purchase-requisition-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PurchaseRequisitionListComponent implements OnInit {
  SelectionType = SelectionType;
  error = null;
  @ViewChild('tableRequisitionList') requisitionTable;
  @ViewChild('modalRejectMessage') modalRejectMessage;

  loading = {
    table: false,
  };

  requisitionLoading = {
    requisitionTable: 0,
    get_requisition_list: false,
    get_requisition_excel: false,
    send_to_approval: false,
    reject_message: false,
    reject_detail: false,
  };

  requisitionSubscriber = {
    get_requisition_list: null,
    get_search_result: null,
    get_requisition_excel: null,
    send_to_approval: null,
    reject_detail: null,
  };

  purchaseRequisitionList: PurchaseRequisition[] = [];
  requisitionSearch = new FormControl(null);

  schoolLocationIds: number[] = [];
  assetTypes: string[] = [];
  status: string;
  rejectDetail = null;

  statusList = ['NOT SUBMITTED', 'SUBMITTED', 'APPROVED', 'REJECTED', 'PURCHASE', 'COMPLETE'];

  selected = [];
  modalRef = null;

  pageParam = new PageParam({
    sorts: [
      {prop: 'asset_type', dir: SortDirection.asc},
      {prop: 'item_name', dir: SortDirection.asc},
      {prop: 'description', dir: SortDirection.asc},
      {prop: 'purpose', dir: SortDirection.asc},
      {prop: 'status', dir: SortDirection.asc},
    ],
  });

  sortType = SortType;
  cache: {} = {};
  form: FormGroup;
  index: number;
  allRowsSelected: boolean = false;
  me: any;
  userId: number;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private toast: NbToastrService,
    private assetService: AssetService,
    private ref: ChangeDetectorRef,
    private authService: AuthService,
    private modal: NgbModal,
  ) { }

  ngOnInit(): void {
    this.initForm();
    this.initSearchSubscription();
    this.getCurrAccountData();
  }

  initForm(): void {
    this.form = new FormGroup({
    });
  }

  initSearchSubscription(): void {
    this.requisitionSubscriber.get_search_result = this.requisitionSearch.valueChanges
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
      pageInfo = this.pageParam.resetPage(this.requisitionTable.pageSize);
      this.purchaseRequisitionList = [];
      this.requisitionLoading.requisitionTable = 0;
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
    this.requisitionLoading.requisitionTable++;
    this.ref.detectChanges();

    if (this.requisitionSubscriber.get_requisition_list) {
      this.requisitionSubscriber.get_requisition_list.unsubscribe();
    }

    this.requisitionSubscriber.get_requisition_list = this
      .getPurchaseRequisitionList()
      .subscribe(pagedData => {

        if (!pagedData) {
          this.requisitionLoading.requisitionTable--;
          this.ref.detectChanges();
          return;
        }

        // update total count
        this.pageParam.total_elements = pagedData.page.total_elements;


        // create array to store data if missing
        if (!this.purchaseRequisitionList || this.purchaseRequisitionList.length === 0) {
          // length should be total count
          this.purchaseRequisitionList = new Array<PurchaseRequisition>(pagedData.page.total_elements || 0);
        }

        // calc starting index
        const start = pagedData.page.offset - pagedData.page.size;

        // add new items in correct position
        const rows = [...this.purchaseRequisitionList];
        // Insert new rows into correct position
        rows.splice(start, pagedData.page.size, ...pagedData.data);
        // Set rows to our new rows for display
        this.purchaseRequisitionList = rows;

        for (const x of this.purchaseRequisitionList) {
          x.user_id = this.userId;
        }

        this.requisitionLoading.requisitionTable--;

        // detect changes
        this.ref.detectChanges();
      }, error => {

        this.requisitionLoading.requisitionTable--;
      });
  }

  getCurrAccountData() {
    this.authService.check()
      .subscribe(res => {
        if (res.status) {
          this.me = res.data;
          this.userId = +this.me.user_id;
        }
      }, error => {
        throw Error(error);
      });
  }

  getPurchaseRequisitionList(): Observable<PagedData<PurchaseRequisition>> {
    return this.assetService.purchaseRequisitionList({
      ...PageParam.encode(this.pageParam),
      school_location_ids: [this.schoolLocationIds],
      asset_types: [this.assetTypes],
      status: this.status,
      search: this.requisitionSearch.value,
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

  onClickEdit(id: number = 1): void {
    this.router.navigate([`./edit/${id}`], {relativeTo: this.route});
  }

  onClickDelete(id: number): void {
  }

  onSelect({selected}) {
    this.selected.splice(0, this.selected.length);
    this.selected.push(...selected);

    const checkBox = document.getElementById('checkBox') as unknown as HTMLInputElement;
    const filteredCheckboxes = this.purchaseRequisitionList.filter(f => f.status === 'NOT SUBMITTED');
    const filteredLength = filteredCheckboxes.length;

    if (checkBox.checked === false && this.selected.length === filteredLength) {
      checkBox.checked = true;
    }

    if (checkBox.checked === true && this.selected.length !== filteredLength) {
      checkBox.checked = false;
    }
  }

  onExportExcel(): void {
    this.requisitionLoading.get_requisition_excel = true;

    this.requisitionSubscriber.get_requisition_excel = this.assetService
      .purchaseRequisitionExcel({
        ...PageParam.encode(this.pageParam),
        school_location_ids: this.schoolLocationIds,
        asset_types: this.assetTypes,
        status: this.status,
        search: this.requisitionSearch.value,
      })
      .subscribe(
        (res) => {
          saveAs(res, 'library-collections.xlsx');
          this.requisitionLoading.get_requisition_excel = false;
          this.ref.markForCheck();
        },
        () => {
          this.toast.danger(code.error.internal_server_error, code.error.error);
          this.requisitionLoading.get_requisition_excel = false;
          this.ref.markForCheck();
        },
      );
  }

  sendToApproval(item) {
    if (item == null) {
      return;
    }
    this.requisitionLoading.send_to_approval = true;

    this.requisitionSubscriber.send_to_approval = this.assetService
      .purchaseRequisitionSendToApproval(this.selected)
      .subscribe(
        (res) => {
          this.toast.success('Successfully Sent To Approval', code.success.success);
        },
        () => {
          this.toast.danger(code.error.internal_server_error, code.error.error);
        },
      );
    this.requisitionLoading.send_to_approval = false;
    this.ref.detectChanges();
    this.setPage(null, true);
    this.reloadPage();
  }

  reloadPage() {
    setTimeout(() => {
      window.location.reload();
    }, 1000);
  }

  displayCheck(row) {
    return row;
  }

  selectAllFiltered(): void {
    const checkBox = document.getElementById('checkBox') as unknown as HTMLInputElement;
    const length = document.getElementsByClassName('checkBoxes').length;
    const checkBoxes = document.getElementsByClassName('checkBoxes') as unknown as HTMLElement;
    const filteredCheckboxes = this.purchaseRequisitionList.filter(f => f.status === 'NOT SUBMITTED');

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

  openRejectMessage(id: number): void {
    this.getRejectedData(id);
    this.requisitionLoading.reject_message = true;
    this.modalRef = this.modal.open(this.modalRejectMessage, {
      size: 'md',
      backdrop: 'static',
      keyboard: false,
      centered: true,
    });
    this.requisitionLoading.reject_message = false;
  }

  onCloseModal(): void {
    this.modal.dismissAll();
  }

  getRejectedData(id: number): void {
    this.requisitionLoading.reject_detail = true;

    if (this.requisitionSubscriber.reject_detail) {
      this.requisitionSubscriber.reject_detail.unsubscribe();
    }

    this.requisitionSubscriber.reject_detail = this.assetService.purchaseApprovalDetail(id).
    subscribe((response) => {
      if (response.status) {
        this.rejectDetail = response.data;
      } else {
        this.error = response.message;
        this.toast.danger(response.message, code.error.error);
      }
      this.requisitionLoading.reject_detail = false;
      this.ref.detectChanges();
    }, (error) => {
      this.error = code.error.internal_server_error;
      this.requisitionLoading.reject_detail = false;
      this.toast.danger(this.error, code.error.error);
    });
  }
}
