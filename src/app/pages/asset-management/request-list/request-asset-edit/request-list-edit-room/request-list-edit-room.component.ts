import {Component, OnInit, ChangeDetectionStrategy, ViewChild, ChangeDetectorRef} from '@angular/core';
import {RoomModel} from '../../../../../@core/data/room';
import {PagedData, PageInfo, PageParam} from '../../../../../@core/data/page';
import {SortDirection, SortType} from '@swimlane/ngx-datatable';
import {FormControl, FormGroup} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {AssetService} from '../../../../../@core/api/asset.service';
import {code} from '../../../../../@core/data/code';
import {Observable} from 'rxjs';
import {map} from 'rxjs/operators';
import {BuildingModel} from '../../../../../@core/data/building';

@Component({
  selector: 'skr-request-list-edit-room',
  templateUrl: './request-list-edit-room.component.html',
  styleUrls: ['./request-list-edit-room.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RequestListEditRoomComponent implements OnInit {
  @ViewChild('tableRequestAssetRoomList') tableRoom;
  roomRows: Array<RoomModel> = [];
  error = null;
  assetForm: FormGroup;
  roomCache = {};
  sortType = SortType;
  pageParamRoom = new PageParam({
    sorts: [
      {prop: 'building_name', dir: SortDirection.asc},
      {prop: 'room_name', dir: SortDirection.asc},
      {prop: 'floor', dir: SortDirection.asc},
      {prop: 'capacity', dir: SortDirection.asc},
      {prop: 'area', dir: SortDirection.asc},
      {prop: 'room_description', dir: SortDirection.asc},
    ],
  });

  loading = {
    table_room: 0,
  };

  subscriber = {
    room_list: null,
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

  // Set Page Room
  setPageSortRoom($event): void {
    if (!$event) {
      return;
    }
    // set sorting
    this.pageParamRoom.sorts = $event.sorts;
    // get data & reset page
    this.setPageRoom(null, true);
  }

  setPageRoom(pageInfo: PageInfo = null, reset: boolean = false): void {

    if (reset) {
      // reset Page
      pageInfo = this.pageParamRoom.resetPage(this.tableRoom.pageSize);
      this.roomRows = [];
      this.roomCache = {};
    }

    // current page number is determined by last call to setPage
    this.pageParamRoom.fromPageInfo(pageInfo);

    // don't load same data twice
    if (this.roomCache[this.pageParamRoom.page_number]) {
      return;
    }
    this.roomCache[this.pageParamRoom.page_number] = true;

    // counter of pages loading
    this.loading.table_room++;
    this.ref.detectChanges();

    if (this.subscriber.room_list) {
      this.subscriber.room_list.unsubscribe();
    }

    this.subscriber.room_list =
      this
        .getRoomList()
        .subscribe(pagedData => {

          if (!pagedData) {
            this.loading.table_room = 0;
            this.ref.detectChanges();
            return;
          }

          // update total count
          this.pageParamRoom.total_elements = pagedData.page.total_elements;
          // create array to store data if missing
          if (!this.roomRows || this.roomRows.length === 0) {
            // length should be total count
            this.roomRows = new Array<RoomModel>(pagedData.page.total_elements || 0);
          }

          // calc starting index
          const start = pagedData.page.offset - pagedData.page.size;

          // add new items in correct position
          const rows = [...this.roomRows];
          // Insert new rows into correct position
          rows.splice(start, pagedData.page.size, ...pagedData.data);
          // Set rows to our new rows for display
          this.roomRows = rows;

          this.loading.table_room = 0;

          // detect changes
          this.ref.detectChanges();
        }, (error) => {
          this.loading.table_room = 0;
          this.ref.detectChanges();
        });
  }

  getRoomList(): Observable<PagedData<RoomModel>> {
    return this.assetService.roomList({
      ...PageParam.encode(this.pageParamRoom),
      building_id: this.assetForm.get('building_id_on_room').value,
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
