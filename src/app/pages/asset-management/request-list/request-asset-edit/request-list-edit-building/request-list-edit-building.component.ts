import {Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef, ViewChild} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {AssetService} from '../../../../../@core/api/asset.service';
import {PagedData, PageInfo, PageParam} from '../../../../../@core/data/page';
import {SortDirection, SortType} from '@swimlane/ngx-datatable';
import {BuildingModel} from '../../../../../@core/data/building';
import {Observable} from 'rxjs';
import {map} from 'rxjs/operators';
import {code} from '../../../../../@core/data/code';
import {FormControl, FormGroup} from '@angular/forms';

@Component({
  selector: 'skr-request-list-edit-building',
  templateUrl: './request-list-edit-building.component.html',
  styleUrls: ['./request-list-edit-building.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RequestListEditBuildingComponent implements OnInit {
  @ViewChild('tableRequestAssetBuildingList') tableBuilding;
  error = null;
  sortType = SortType;
  buildingRows: Array<BuildingModel> = [];
  buildingCache = {};

  loading = {
    table_building: 0,
  };

  subscriber = {
    building_filter: null,
    building_list: null,
  };

  assetForm: FormGroup;

  pageParamBuilding = new PageParam({
    sorts: [
      {prop: 'building_name', dir: SortDirection.asc},
      {prop: 'building_area', dir: SortDirection.asc},
      {prop: 'no_of_floors', dir: SortDirection.asc},
      {prop: 'description', dir: SortDirection.asc},
    ],
  });

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private toastr: NbToastrService,
    private assetService: AssetService,
    private ref: ChangeDetectorRef,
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

  onClickEdit(id: number): void {
    this.router.navigate([`./update/${id}`], { relativeTo: this.route });
  }

  // Set Page Building
  setPageSortBuilding($event): void {
    if (!$event) {
      return;
    }
    // set sorting
    this.pageParamBuilding.sorts = $event.sorts;
    // get data & reset page
    this.setPageBuilding(null, true);
  }

  setPageBuilding(pageInfo: PageInfo = null, reset: boolean = false): void {

    if (reset) {
      // reset Page
      pageInfo = this.pageParamBuilding.resetPage(this.tableBuilding.pageSize);
      this.buildingRows = [];
      this.buildingCache = {};
    }

    this.ref.detectChanges();

    // current page number is determined by last call to setPage
    this.pageParamBuilding.fromPageInfo(pageInfo);

    // don't load same data twice
    if (this.buildingCache[this.pageParamBuilding.page_number]) {
      return;
    }
    this.buildingCache[this.pageParamBuilding.page_number] = true;

    // counter of pages loading
    this.loading.table_building++;
    this.ref.detectChanges();

    if (this.subscriber.building_list) {
      this.subscriber.building_list.unsubscribe();
    }

    this.subscriber.building_list =
      this
        .getBuildingList()
        .subscribe(pagedData => {

          this.ref.detectChanges();

          if (!pagedData) {
            this.loading.table_building = 0;
            this.ref.detectChanges();
            return;
          }

          // update total count
          this.pageParamBuilding.total_elements = pagedData.page.total_elements;
          // create array to store data if missing
          if (!this.buildingRows || this.buildingRows.length === 0) {
            // length should be total count
            this.buildingRows = new Array<BuildingModel>(pagedData.page.total_elements || 0);
          }

          // calc starting index
          const start = pagedData.page.offset - pagedData.page.size;

          this.buildingRows.splice(start, pagedData.page.size, ...pagedData.data);

          // add new items in correct position
          const rows = [...this.buildingRows];
          // Insert new rows into correct position
          rows.splice(start, pagedData.page.size, ...pagedData.data);
          // Set rows to our new rows for display
          this.buildingRows = rows;

          this.loading.table_building = 0;

          // detect changes
          this.ref.detectChanges();
        }, (error) => {
          this.loading.table_building = 0;
          this.ref.detectChanges();
        });
  }

  getBuildingList(): Observable<PagedData<BuildingModel>> {
    this.ref.detectChanges();
    return this.assetService.buildingList({
      ...PageParam.encode(this.pageParamBuilding),
      school_location_id: this.assetForm.get('school_location_id').value,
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

}
