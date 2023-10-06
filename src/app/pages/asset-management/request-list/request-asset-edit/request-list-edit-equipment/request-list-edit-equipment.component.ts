import {Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef, ViewChild} from '@angular/core';
import {PagedData, PageInfo, PageParam} from '../../../../../@core/data/page';
import {SortDirection, SortType} from '@swimlane/ngx-datatable';
import {EquipmentModel} from '../../../../../@core/data/equipment';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {AssetService} from '../../../../../@core/api/asset.service';
import {FormControl, FormGroup} from '@angular/forms';
import {code} from '../../../../../@core/data/code';
import {Observable} from 'rxjs';
import {map} from 'rxjs/operators';

@Component({
  selector: 'skr-request-list-edit-equipment',
  templateUrl: './request-list-edit-equipment.component.html',
  styleUrls: ['./request-list-edit-equipment.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RequestListEditEquipmentComponent implements OnInit {
  @ViewChild('tableRequestAssetEquipmentList') tableEquipment;
  equipmentRows: Array<EquipmentModel> = [];
  equipmentCache = {};
  sortType = SortType;
  error = null;
  assetForm: FormGroup;

  loading = {
    table_equipment: 0,
  };

  subscriber = {
    equipment_list: null,
  };

  pageParamEquipment = new PageParam({
    sorts: [
      {prop: 'equipment_name', dir: SortDirection.asc},
      {prop: 'building_name', dir: SortDirection.asc},
      {prop: 'room_name', dir: SortDirection.asc},
      {prop: 'equipment_type', dir: SortDirection.asc},
      {prop: 'equipment_code', dir: SortDirection.asc},
      {prop: 'description', dir: SortDirection.asc},
      {prop: 'price', dir: SortDirection.asc},
      {prop: 'purchase_date', dir: SortDirection.asc},
    ],
  });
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

  // Set Page Equipment
  setPageSortEquipment($event): void {
    if (!$event) {
      return;
    }
    // set sorting
    this.pageParamEquipment.sorts = $event.sorts;
    // get data & reset page
    this.setPageEquipment(null, true);
  }

  setPageEquipment(pageInfo: PageInfo = null, reset: boolean = false): void {

    if (reset) {
      // reset Page
      pageInfo = this.pageParamEquipment.resetPage(this.tableEquipment.pageSize);
      this.equipmentRows = [];
      this.equipmentCache = {};
    }

    // current page number is determined by last call to setPage
    this.pageParamEquipment.fromPageInfo(pageInfo);

    // don't load same data twice
    if (this.equipmentCache[this.pageParamEquipment.page_number]) {
      return;
    }
    this.equipmentCache[this.pageParamEquipment.page_number] = true;

    // counter of pages loading
    this.loading.table_equipment++;
    this.ref.detectChanges();

    if (this.subscriber.equipment_list) {
      this.subscriber.equipment_list.unsubscribe();
    }

    this.subscriber.equipment_list =
      this
        .getEquipmentList()
        .subscribe(pagedData => {

          if (!pagedData) {
            this.loading.table_equipment = 0;
            this.ref.detectChanges();
            return;
          }

          // update total count
          this.pageParamEquipment.total_elements = pagedData.page.total_elements;
          // create array to store data if missing
          if (!this.equipmentRows || this.equipmentRows.length === 0) {
            // length should be total count
            this.equipmentRows = new Array<EquipmentModel>(pagedData.page.total_elements || 0);
          }

          // calc starting index
          const start = pagedData.page.offset - pagedData.page.size;

          // add new items in correct position
          const rows = [...this.equipmentRows];
          // Insert new rows into correct position
          rows.splice(start, pagedData.page.size, ...pagedData.data);
          // Set rows to our new rows for display
          this.equipmentRows = rows;

          this.loading.table_equipment = 0;

          // detect changes
          this.ref.detectChanges();
        }, (error) => {
          this.loading.table_equipment = 0;
          this.ref.detectChanges();
        });
  }

  getEquipmentList(): Observable<PagedData<EquipmentModel>> {
    return this.assetService.equipmentList({
      ...PageParam.encode(this.pageParamEquipment),
      building_id: this.assetForm.get('building_id_on_equipment').value,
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
