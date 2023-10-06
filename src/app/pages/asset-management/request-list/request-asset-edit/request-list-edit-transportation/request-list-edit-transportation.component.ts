import {Component, OnInit, ChangeDetectionStrategy, ViewChild, ChangeDetectorRef} from '@angular/core';
import {TransportationModel} from '../../../../../@core/data/transportation';
import {SortDirection, SortType} from '@swimlane/ngx-datatable';
import {PagedData, PageInfo, PageParam} from '../../../../../@core/data/page';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {AssetService} from '../../../../../@core/api/asset.service';
import {FormControl, FormGroup} from '@angular/forms';
import {code} from '../../../../../@core/data/code';
import {Observable} from 'rxjs';
import {map} from 'rxjs/operators';

@Component({
  selector: 'skr-request-list-edit-transportation',
  templateUrl: './request-list-edit-transportation.component.html',
  styleUrls: ['./request-list-edit-transportation.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RequestListEditTransportationComponent implements OnInit {
  @ViewChild('tableRequestAssetTransportationList') tableTransportation;
  error = null;
  transportationRows: Array<TransportationModel> = [];
  sortType = SortType;
  transportationCache = {};
  assetForm: FormGroup;

  pageParamTransportation = new PageParam({
    sorts: [
      {prop: 'transportation_name', dir: SortDirection.asc},
      {prop: 'building_name', dir: SortDirection.asc},
      {prop: 'police_number', dir: SortDirection.asc},
      {prop: 'purchase_date', dir: SortDirection.asc},
      {prop: 'expired_date', dir: SortDirection.asc},
      {prop: 'price', dir: SortDirection.asc},
      {prop: 'description', dir: SortDirection.asc},
    ],
  });

  loading = {
    table_transportation: 0,
  };

  subscriber = {
    transportation_list: null,
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private assetService: AssetService,
  ) { }


  ngOnInit(): void {
    this.initForm();
  }

  initForm(): void {
    this.assetForm = new FormGroup({
      school_location_id: new FormControl(null),
      building_id_on_room: new FormControl(null),
      building_id_on_equipment: new FormControl(null),
      building_id_on_transportation: new FormControl(null),
    });
  }

  // Set Page Transportation
  setPageSortTransportation($event): void {
    if (!$event) {
      return;
    }
    // set sorting
    this.pageParamTransportation.sorts = $event.sorts;
    // get data & reset page
    this.setPageTransportation(null, true);
  }

  setPageTransportation(pageInfo: PageInfo = null, reset: boolean = false): void {

    if (reset) {
      // reset Page
      pageInfo = this.pageParamTransportation.resetPage(this.tableTransportation.pageSize);
      this.transportationRows = [];
      this.transportationCache = {};
    }

    // current page number is determined by last call to setPage
    this.pageParamTransportation.fromPageInfo(pageInfo);

    // don't load same data twice
    if (this.transportationCache[this.pageParamTransportation.page_number]) {
      return;
    }
    this.transportationCache[this.pageParamTransportation.page_number] = true;

    // counter of pages loading
    this.loading.table_transportation++;
    this.ref.detectChanges();

    if (this.subscriber.transportation_list) {
      this.subscriber.transportation_list.unsubscribe();
    }

    this.subscriber.transportation_list =
      this
        .getTransportationList()
        .subscribe(pagedData => {

          if (!pagedData) {
            this.loading.table_transportation = 0;
            this.ref.detectChanges();
            return;
          }

          // update total count
          this.pageParamTransportation.total_elements = pagedData.page.total_elements;
          // create array to store data if missing
          if (!this.transportationRows || this.transportationRows.length === 0) {
            // length should be total count
            this.transportationRows = new Array<TransportationModel>(pagedData.page.total_elements || 0);
          }

          // calc starting index
          const start = pagedData.page.offset - pagedData.page.size;

          // add new items in correct position
          const rows = [...this.transportationRows];
          // Insert new rows into correct position
          rows.splice(start, pagedData.page.size, ...pagedData.data);
          // Set rows to our new rows for display
          this.transportationRows = rows;

          this.loading.table_transportation = 0;

          // detect changes
          this.ref.detectChanges();
        }, (error) => {
          this.loading.table_transportation = 0;
          this.ref.detectChanges();
        });
  }

  getTransportationList(): Observable<PagedData<TransportationModel>> {
    return this.assetService.transportationList({
      ...PageParam.encode(this.pageParamTransportation),
      building_id: this.assetForm.get('building_id_on_transportation').value,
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

  onClickEdit(id: number) {
    this.router.navigate([`./update/${id}`], { relativeTo: this.route });
  }
}
