import {Component, OnInit, ChangeDetectionStrategy, ViewChild, ChangeDetectorRef} from '@angular/core';
import {FormControl, FormGroup} from '@angular/forms';
import {debounceTime, map} from 'rxjs/operators';
import {PagedData, PageInfo, PageParam} from '../../../../../@core/data/page';
import {Observable} from 'rxjs';
import {code} from '../../../../../@core/data/code';
import {ApiModel} from '../../../../../@core/data/api';
import {SortDirection, SortType} from '@swimlane/ngx-datatable';
import {OtherProductModel} from '../../../../../@core/data/store-others';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {StoreService} from '../../../../../@core/api/store.service';
import {NgbModal} from '@ng-bootstrap/ng-bootstrap';
import {saveAs} from 'file-saver';

@Component({
  selector: 'skr-others-list',
  templateUrl: './others-list.component.html',
  styleUrls: ['./others-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OthersListComponent implements OnInit {

  @ViewChild('tableOtherProductList') tableOtherProductList;
  @ViewChild('modalViewOtherProduct') modalViewOtherProduct;

  storeForm: FormGroup;
  modalRef = null;
  otherProduct: OtherProductModel;
  error = null;

  status_others = [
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

  pageParam = new PageParam({
    sorts: [
      {prop: 'product_code', dir: SortDirection.asc},
      {prop: 'product_name', dir: SortDirection.asc},
      {prop: 'status', dir: SortDirection.asc},
    ],
  });

  sortType = SortType;
  rows: Array<OtherProductModel> = [];
  cache = {};

  otherProductsList = [];

  schoolLevelIds1 = new FormControl([]);
  schoolLocationIds1 = new FormControl([]);
  statusOtherProduct = new FormControl(null);
  search = new FormControl(null);

  loading = {
    table: 0,
    delete: {},
    get_detail: {},
    modals: false,
    export_excel: false,
    approve: false,
  };

  subscriber = {
    get_list: null,
    delete: {},
    get_detail: {},
    search: null,
    export_excel: null,
  };

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private toastr: NbToastrService,
    private storeService: StoreService,
    private ref: ChangeDetectorRef,
    private modal: NgbModal,
  ) { }

  ngOnInit(): void {
    this.getOtherProductList();
    this.initSearchSubscription();
    this.initForm();
  }

  initForm(): void {
    this.storeForm = new FormGroup({
      school_level_ids: new FormControl([]),
      school_location_ids: new FormControl([]),
      status: new FormControl(null),
    });
  }

  initSearchSubscription(): void {
    this.subscriber.search = this.search.valueChanges
      .pipe(debounceTime(1000))
      .subscribe(res => {
        this.setPage(null, true);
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
      pageInfo = this.pageParam.resetPage(this.tableOtherProductList.pageSize);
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

    this.subscriber.get_list = this.getOtherProductList()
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
          this.rows = new Array<OtherProductModel>(pagedData.page.total_elements || 0);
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

  getOtherProductList(): Observable<PagedData<OtherProductModel>> {
    return this.storeService.getOtherProductList({
      ...PageParam.encode(this.pageParam),
      search: this.search.value,
      school_level_ids: this.schoolLevelIds1.value,
      school_location_ids: this.schoolLocationIds1.value,
      status: this.statusOtherProduct.value,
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

  getOtherProductDetail(otherProductId): void {
    this.loading.get_detail[otherProductId] = true;
    this.loading.modals = true;
    this.storeService.getOtherProductDetail(otherProductId).subscribe((response: ApiModel<OtherProductModel>) => {
      if (response.status) {
        this.otherProduct = response.data;
      } else {
        this.error = response.message;
        this.toastr.danger(response.message, code.error.error);
      }
      this.loading.get_detail[otherProductId] = false;
      this.loading.modals = false;
      this.ref.detectChanges();
    }, (error) => {
      this.error = code.error.internal_server_error;
      this.loading.get_detail[otherProductId] = false;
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

    this.subscriber.export_excel = this.storeService.otherProductSimpleExportExcel({
      ...PageParam.encode(this.pageParam),
      ...this.storeForm.value,
    }).subscribe(res => {
      // console.log(this.storeForm.value);
      saveAs(res, 'other-products.xlsx');
      this.loading.export_excel = false;
      this.ref.markForCheck();
    }, err => {
      this.toastr.danger(code.error.internal_server_error, code.error.error);
      this.loading.export_excel = false;
      this.ref.markForCheck();
    });
  }

  onChangeSchoolLevelAndLocation(item): void {
    if (item) {
      const schoolLevelIds2 = item.map(i => i.school_level_id);
      const schoolLocationIds2 = item.map(i => i.school_location_id);

      this.storeForm.get('school_level_ids').setValue(schoolLevelIds2.length === 0 ? [] : schoolLevelIds2);
      this.schoolLevelIds1.setValue(schoolLevelIds2.length === 0 ? [] : schoolLevelIds2);

      this.storeForm.get('school_location_ids').setValue(schoolLocationIds2.length === 0 ? [] : schoolLocationIds2);
      this.schoolLocationIds1.setValue(schoolLocationIds2.length === 0 ? [] : schoolLocationIds2);

      this.setPage(null, true);
    }
  }

  onChangeStatus(item): void {
    this.storeForm.get('status').setValue(item ? item.status : null);
    this.statusOtherProduct.setValue(item ? item.status : null);

    this.setPage(null, true);
  }

  onClickView(otherProductId): void {
    this.getOtherProductDetail(otherProductId);
    this.modalRef = this.modal.open(this.modalViewOtherProduct, {
      size: 'xl',
      centered: true,
    });
  }

  onCloseModal(): void {
    this.modal.dismissAll();
  }

  onClickEdit(otherProductId): void {
    this.router.navigate([`${otherProductId}/others-edit`], {relativeTo: this.route});
  }

  onClickDelete(otherProductId): void {
    this.loading.delete[otherProductId] = true;
    this.storeService.deleteOtherProduct(otherProductId).subscribe((response: ApiModel<OtherProductModel>) => {
      if (response.status) {
        const index = this.rows.findIndex((otherProduct: OtherProductModel) => otherProduct.other_product_id === otherProductId);
        if (index !== -1) {
          this.rows.splice(index, 1);
          this.toastr.success('[Others] Deleted!', code.success.success);
        }
      } else {
        this.toastr.danger(response.message, code.error.error);
      }
      this.loading.delete[otherProductId] = false;
      this.ref.detectChanges();
    }, (error) => {
      this.toastr.danger(code.error.internal_server_error, code.error.error);
      this.loading.delete[otherProductId] = false;
      this.ref.detectChanges();
    });
  }

  onSelect(item) {
    this.otherProductsList = item.selected;
    for (const i in this.rows) {
      if (this.rows[i]) {
        let changed = false;
        for (const selected of item.selected) {
          if (selected.other_product_id === this.rows[i].other_product_id) {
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

  onClickSendToApproval() {
    this.loading.approve = true;
    const data = {
      other_product_id: this.otherProductsList,
      status: 'Submitted',
    };
    this.storeService.updateOtherProductApproval(data).subscribe(response => {
      if (response.status) {
        this.toastr.success('success');
        this.otherProductsList = [];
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
}
