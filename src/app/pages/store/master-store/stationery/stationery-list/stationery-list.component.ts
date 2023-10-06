import {Component, OnInit, ChangeDetectionStrategy, ViewChild, ChangeDetectorRef} from '@angular/core';
import {FormControl, FormGroup} from '@angular/forms';
import {StationeryModel} from '../../../../../@core/data/store-stationery';
import {PagedData, PageInfo, PageParam} from '../../../../../@core/data/page';
import {SortDirection, SortType} from '@swimlane/ngx-datatable';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {StoreService} from '../../../../../@core/api/store.service';
import {NgbModal} from '@ng-bootstrap/ng-bootstrap';
import {debounceTime, map} from 'rxjs/operators';
import {Observable} from 'rxjs';
import {code} from '../../../../../@core/data/code';
import {ApiModel} from '../../../../../@core/data/api';
import {saveAs} from 'file-saver';

@Component({
  selector: 'skr-stationery-list',
  templateUrl: './stationery-list.component.html',
  styleUrls: ['./stationery-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StationeryListComponent implements OnInit {

  @ViewChild('tableStationeryList') tableStationeryList;
  @ViewChild('modalViewStationery') modalViewStationery;

  storeForm: FormGroup;
  modalRef = null;
  stationery: StationeryModel;
  error = null;

  pageParam = new PageParam({
    sorts: [
      {prop: 'status', dir: SortDirection.asc},
    ],
  });

  sortType = SortType;
  rows: Array<StationeryModel> = [];
  cache = {};

  stationeryList = [];

  schoolLevelIds1 = new FormControl([]);
  schoolLocationIds1 = new FormControl([]);
  statusStationery = new FormControl(null);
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

  status_stationery = [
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
  ) { }

  ngOnInit(): void {
    this.getStationeryList();
    this.initSearchSubscription();
    this.initForm();
  }

  initForm(): void {
    this.storeForm = new FormGroup({
      school_level_ids: new FormControl([]),
      school_location_ids: new FormControl([]),
      min_sell: new FormControl(null),
      max_sell: new FormControl(null),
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
      pageInfo = this.pageParam.resetPage(this.tableStationeryList.pageSize);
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

    this.subscriber.get_list = this.getStationeryList()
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
          this.rows = new Array<StationeryModel>(pagedData.page.total_elements || 0);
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

  getStationeryList(): Observable<PagedData<StationeryModel>> {
    return this.storeService.getStationeryList({
      ...PageParam.encode(this.pageParam),
      search: this.search.value,
      school_level_ids: this.schoolLevelIds1.value,
      school_location_ids: this.schoolLocationIds1.value,
      status: this.statusStationery.value,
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

  getStationeryDetail(stationeryId): void {
    this.loading.get_detail[stationeryId] = true;
    this.loading.modals = true;
    this.storeService.getStationeryDetail(stationeryId).subscribe((response: ApiModel<StationeryModel>) => {
      if (response.status) {
        this.stationery = response.data;
      } else {
        this.error = response.message;
        this.toastr.danger(response.message, code.error.error);
      }
      this.loading.get_detail[stationeryId] = false;
      this.loading.modals = false;
      this.ref.detectChanges();
    }, (error) => {
      this.error = code.error.internal_server_error;
      this.loading.get_detail[stationeryId] = false;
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

    this.subscriber.export_excel = this.storeService.stationerySimpleExportExcel({
      ...PageParam.encode(this.pageParam),
      ...this.storeForm.value,
    }).subscribe(res => {
      saveAs(res, 'stationeries.xlsx');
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
    this.statusStationery.setValue(item ? item.status : null);

    this.setPage(null, true);
  }

  onClickView(stationeryId): void {
    this.getStationeryDetail(stationeryId);
    this.modalRef = this.modal.open(this.modalViewStationery, {
      size: 'xl',
      centered: true,
    });
  }

  onCloseModal(): void {
    this.modal.dismissAll();
  }

  onClickEdit(stationeryId): void {
    this.router.navigate([`${stationeryId}/stationery-edit`], {relativeTo: this.route});
  }

  onClickDelete(stationeryId): void {
    this.loading.delete[stationeryId] = true;
    this.storeService.deleteStationery(stationeryId).subscribe((response: ApiModel<StationeryModel>) => {
      if (response.status) {
        const index = this.rows.findIndex((stationery: StationeryModel) => stationery.stationery_id === stationeryId);
        if (index !== -1) {
          this.rows.splice(index, 1);
          this.toastr.success('[Stationery] Deleted!', code.success.success);
        }
      } else {
        this.toastr.danger(response.message, code.error.error);
      }
      this.loading.delete[stationeryId] = false;
      this.ref.detectChanges();
    }, (error) => {
      this.toastr.danger(code.error.internal_server_error, code.error.error);
      this.loading.delete[stationeryId] = false;
      this.ref.detectChanges();
    });
  }

  onSelect(item) {
    this.stationeryList = item.selected;
    for (const i in this.rows) {
      if (this.rows[i]) {
        let changed = false;
        for (const selected of item.selected) {
          if (selected.stationery_id === this.rows[i].stationery_id) {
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
      stationery_id: this.stationeryList,
      status: 'Submitted',
    };
    this.storeService.updateStationeryApproval(data).subscribe(response => {
      if (response.status) {
        this.toastr.success('success');
        this.stationeryList = [];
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
