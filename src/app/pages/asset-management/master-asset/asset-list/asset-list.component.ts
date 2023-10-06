import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NbToastrService } from '@nebular/theme';
import {SortDirection, SortType} from '@swimlane/ngx-datatable';
import {Observable, Subscription} from 'rxjs';
import { AssetService } from '../../../../@core/api/asset.service';
import { BuildingModel } from '../../../../@core/data/building';
import {code} from '../../../../@core/data/code';
import { SchoolLocationModel } from '../../../../@core/data/school-location';
import { AcademicService } from '../../../../@core/api/academic.service';
import {saveAs} from 'file-saver';
import Swal from 'sweetalert2';
import {TranslateService} from '@ngx-translate/core';
import {PagedData, PageInfo, PageParam} from '../../../../@core/data/page';
import {map} from 'rxjs/operators';
import {RoomModel} from '../../../../@core/data/room';
import {EquipmentModel} from '../../../../@core/data/equipment';
import {TransportationModel} from '../../../../@core/data/transportation';

@Component({
  selector: 'skr-asset-list',
  templateUrl: './asset-list.component.html',
  styleUrls: ['./asset-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AssetListComponent implements OnInit, OnDestroy {
  @ViewChild('tableBuildingList') tableBuilding;
  @ViewChild('tableRoomList') tableRoom;
  @ViewChild('tableEquipmentList') tableEquipment;
  @ViewChild('tableTransportationList') tableTransportation;

  error = null;

  pageParamBuilding = new PageParam({
    sorts: [
      {prop: 'building_name', dir: SortDirection.asc},
      {prop: 'building_area', dir: SortDirection.asc},
      {prop: 'no_of_floors', dir: SortDirection.asc},
      {prop: 'description', dir: SortDirection.asc},
    ],
  });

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


  sortType = SortType;
  buildingRows: Array<BuildingModel> = [];
  roomRows: Array<RoomModel> = [];
  equipmentRows: Array<EquipmentModel> = [];
  transportationRows: Array<TransportationModel> = [];

  buildingCache = {};
  roomCache = {};
  equipmentCache = {};
  transportationCache = {};

  isLoading = 0;
  buildingList: BuildingModel[];

  schoolLocations: SchoolLocationModel[] = [];
  filterSubscription: Subscription;

  loading = {
    table_building: 0,
    table_room: 0,
    table_equipment: 0,
    table_transportation: 0,
    school_location: false,
    all_building: false,
    room_building_list: false,
    equipment_building_list: false,
    transportation_building_list: false,
    delete: false,
    building_status: false,
    export_excel_building: false,
    export_excel_room: false,
    export_excel_equipment: false,
    export_excel_transportation: false,
  };

  subscriber = {
    building_filter: null,
    building_list: null,
    room_list: null,
    equipment_list: null,
    transportation_list: null,
    export_excel_building: null,
    export_excel_room: null,
    export_excel_equipment: null,
    export_excel_transportation: null,
  };

  assetForm: FormGroup;

  schoolLocationName = null;
  buildingNameOnRoom = null;
  buildingNameOnEquipment = null;
  buildingNameOnTransportation = null;

  checkBuildingRoom = [];
  checkBuildingEquipment = [];
  checkBuildingTransportation = [];
  checkRoomEquipment = [];

  result_building: BuildingModel = {};
  result_room: RoomModel = {};
  result_equipment: EquipmentModel = {};
  result_transportation: TransportationModel = {};

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private assetService: AssetService,
    private academicService: AcademicService,
    private translateService: TranslateService,
  ) { }


  ngOnInit(): void {
    this.getBuildings();
    this.initForm();
  }

  ngOnDestroy = () => {
    if (this.filterSubscription) this.filterSubscription.unsubscribe();
  }

  initForm(): void {
    this.assetForm = new FormGroup({
      school_location_id: new FormControl(null),
      building_id_on_room: new FormControl(null),
      building_id_on_equipment: new FormControl(null),
      building_id_on_transportation: new FormControl(null),
    });
  }

  // Filter Building
  getBuildings() {
    this.loading.all_building = true;

    if (this.subscriber.building_filter) {
      this.subscriber.building_filter.unsubscribe();
    }

    this.subscriber.building_filter = this.assetService.allBuilding()
      .subscribe(res => {
        if (res.status) {
          this.buildingList = res.data;
        }
        this.loading.all_building = false;
        this.ref.detectChanges();
      }, (error) => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.all_building = false;
        this.ref.detectChanges();
      });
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

  checkBuildingOnRoom(id): void {
    this.assetService
      .checkBuildingOnRoom(id)
      .subscribe((response) => {
        if (response.status) {
          this.checkBuildingRoom = response.data;

          if (!this.checkBuildingRoom) {
            this.checkBuildingOnEquipment(id);
          } else {
            this.translateService.get('menu.master_asset')
              .subscribe(text => {
                Swal.fire({
                  icon: 'error',
                  title: 'Oops...',
                  html: text.BUILDING_USED + '<br>' + text.DELETE_OTHER,
                });
              });
          }
        } else {
          this.toastr.danger(response.message, 'Error');
        }
      }, (error) => {
        this.toastr.danger(code.error.internal_server_error, 'Error');
      });
  }

  onChangeSchoolLocation(item) {
    this.assetForm.get('school_location_id').setValue(item ? +item.school_location_id : null);
    this.schoolLocationName = (item ? item.school_location_name : null);
    this.ref.detectChanges();

    this.setPageBuilding(null, true);
  }

  onChangeBuildingOnRoom(item): void {
    this.assetForm.get('building_id_on_room').setValue(item ? item.building_id : null);
    this.buildingNameOnRoom = (item ? item.building_name : null);
    this.ref.detectChanges();

    this.setPageRoom(null, true);
  }

  onChangeBuildingOnEquipment(item): void {
    this.assetForm.get('building_id_on_equipment').setValue(item ? item.building_id : null);
    this.buildingNameOnEquipment = (item ? item.building_name : null);
    this.ref.detectChanges();

    this.setPageEquipment(null, true);
  }

  onChangeBuildingOnTransportation(item): void {
    this.assetForm.get('building_id_on_transportation').setValue(item ? item.building_id : null);
    this.buildingNameOnTransportation = (item ? item.building_name : null);
    this.ref.detectChanges();

    this.setPageTransportation(null, true);
  }

  checkBuildingOnEquipment(id): void {
    this.assetService
      .checkBuildingOnEquipment(id)
      .subscribe((response) => {
        if (response.status) {
          this.checkBuildingEquipment = response.data;

          if (!this.checkBuildingEquipment) {
            this.checkBuildingOnTransportation(id);
          } else {
            this.translateService.get('menu.master_asset')
              .subscribe(text => {
                Swal.fire({
                  icon: 'error',
                  title: 'Oops...',
                  html: text.BUILDING_USED + '<br>' + text.DELETE_OTHER,
                });
              });
          }
        } else {
          this.toastr.danger(response.message, 'Error');
        }
      }, (error) => {
        this.toastr.danger(code.error.internal_server_error, 'Error');
      });
  }

  checkBuildingOnTransportation(id): void {
    this.assetService
      .checkBuildingOnTransportation(id)
      .subscribe((response) => {
        if (response.status) {
          this.checkBuildingTransportation = response.data;

          if (!this.checkBuildingTransportation) {
            this.onDeleteBuilding(id);
          } else {
            this.translateService.get('menu.master_asset')
              .subscribe(text => {
                Swal.fire({
                  icon: 'error',
                  title: 'Oops...',
                  html: text.BUILDING_USED + '<br>' + text.DELETE_OTHER,
                });
              });
          }
        } else {
          this.toastr.danger(response.message, 'Error');
        }
      }, (error) => {
        this.toastr.danger(code.error.internal_server_error, 'Error');
      });
  }

  checkRoomOnEquipment(id): void {
    this.assetService
      .checkRoomOnEquipment(id)
      .subscribe((response) => {
        if (response.status) {
          this.checkRoomEquipment = response.data;

          if (!this.checkRoomEquipment) {
            this.onDeleteRoom(id);
          } else {
            this.translateService.get('menu.master_asset')
              .subscribe(text => {
                Swal.fire({
                  icon: 'error',
                  title: 'Oops...',
                  html: text.ROOM_USED + '<br>' + text.DELETE_OTHER,
                });
              });
          }
        } else {
          this.toastr.danger(response.message, 'Error');
        }
      }, (error) => {
        this.toastr.danger(code.error.internal_server_error, 'Error');
      });
  }

  onCheckBuildingUsed(id): void {
    this.checkBuildingOnRoom(id);
  }

  onDeleteBuilding(id) {
    this.loading.delete = true;
    this.assetService.buildingDelete(id)
      .subscribe(response => {
        if (response.status) {
          const index = this.buildingRows.findIndex(i => i.building_id === id);
          if (index !== -1) {
            this.buildingRows.splice(index, 1);
            this.toastr.success(code.success.data_deleted, 'Success');
          }
        } else {
          this.toastr.danger(response.message, 'Error');
        }
        this.loading.delete = false;
      }, (error) => {
        this.toastr.danger(code.error.internal_server_error, 'Error');
        this.loading.delete = false;
      });
  }

  onDeleteTransportation(id) {
    this.loading.delete = true;
    this.assetService.transportationDelete(id)
      .subscribe(response => {
        if (response.status) {
          const index = this.transportationRows.findIndex((i) => i.transportation_id === id);
          if (index !== -1) {
            this.transportationRows.splice(index, 1);
            this.toastr.success(code.success.data_deleted, 'Success');
          }
        } else {
          this.toastr.danger(response.message, 'Error');
        }
        this.loading.delete = false;
      }, (error) => {
        this.toastr.danger(code.error.internal_server_error, 'Error');
        this.loading.delete = false;
      });
  }

  onCheckRoom(id): void {
    this.checkRoomOnEquipment(id);
  }

  onDeleteRoom(id) {
    this.loading.delete = true;
    this.assetService.roomDelete(id)
      .subscribe(response => {
        if (response.status) {
          const index = this.roomRows.findIndex((i) => i.room_id === id);
          if (index !== -1) {
            this.roomRows.splice(index, 1);
            this.toastr.success(code.success.data_deleted, 'Success');
          }
        } else {
          this.toastr.danger(response.message, 'Error');
        }
        this.loading.delete = false;
      }, error => {
        this.toastr.danger(code.error.internal_server_error, 'Error');
        this.loading.delete = false;
      });
  }

  onDeleteEquipment(id) {
    this.loading.delete = true;
    this.assetService.equipmentDelete(id)
      .subscribe(response => {
        if (response.status) {
          const index = this.equipmentRows.findIndex((i) => i.equipment_id === id);
          if (index !== -1) {
            this.equipmentRows.splice(index, 1);
            this.toastr.success(code.success.data_deleted, 'Success');
          }
        } else {
          this.toastr.danger(response.message, 'Error');
        }
        this.loading.delete = false;
      }, (error) => {
        this.toastr.danger(code.error.internal_server_error, 'Error');
        this.loading.delete = false;
      });
  }

  onEditBuilding(id) {
    this.router.navigate([`./edit-building/${id}`], { relativeTo: this.route });
  }
  onEditRoom(id) {
    this.router.navigate([`./edit-room/${id}`], { relativeTo: this.route });
  }
  onEditEquipment(id: any) {
    this.router.navigate([`./edit-equipment/${id}`], { relativeTo: this.route });
  }
  onEditTransportation(id) {
    this.router.navigate([`./edit-transportation/${id}`], { relativeTo: this.route });
  }

  onClickBuildingStatus(id, status) {
    const building = id;
    this.assetService.buildingUpdateStatus(id, status)
      .subscribe(response => {
        if (response.status) {
          this.toastr.success('Building status sucessfully changed', 'Success');

          if (status === 'ACTIVE') {
            this.result_building = this.buildingRows.find(ID => {
              return ID.building_id === building;
            });
            this.result_building.status = 'INACTIVE';
          } else if (status === 'INACTIVE') {
            this.result_building = this.buildingRows.find(ID => {
              return ID.building_id === building;
            });
            this.result_building.status = 'ACTIVE';
          }
        } else {
          this.toastr.danger(response.message, 'Error');
        }
      }, (error) => {
        this.error = code.error.internal_server_error;
        this.toastr.danger(code.error.internal_server_error, 'Error');
      });
  }

  onClickRoomStatus(id, status) {
    const room = id;
    this.assetService.roomUpdateStatus(id, status)
      .subscribe(response => {
        if (response.status) {
          this.toastr.success('Room status sucessfully changed', 'Success');

          if (status === 'ACTIVE') {
            this.result_room = this.roomRows.find(ID => {
              return ID.room_id === room;
            });
            this.result_room.status = 'INACTIVE';
          } else if (status === 'INACTIVE') {
            this.result_room = this.roomRows.find(ID => {
              return ID.room_id === room;
            });
            this.result_room.status = 'ACTIVE';
          }
        } else {
          this.toastr.danger(response.message, 'Error');
        }
      }, (error) => {
        this.error = code.error.internal_server_error;
        this.toastr.danger(code.error.internal_server_error, 'Error');
      });
  }

  onClickEquipmentStatus(id, status) {
    const equipment = id;
    this.assetService.equipmentUpdateStatus(id, status)
      .subscribe(response => {
        if (response.status) {
          this.toastr.success('Equipment status sucessfully changed', 'Success');

          if (status === 'ACTIVE') {
            this.result_equipment = this.equipmentRows.find(ID => {
              return ID.equipment_id === equipment;
            });
            this.result_equipment.status = 'INACTIVE';
          } else if (status === 'INACTIVE') {
            this.result_equipment = this.equipmentRows.find(ID => {
              return ID.equipment_id === equipment;
            });
            this.result_equipment.status = 'ACTIVE';
          }
        } else {
          this.toastr.danger(response.message, 'Error');
        }
      }, (error) => {
        this.error = code.error.internal_server_error;
        this.toastr.danger(code.error.internal_server_error, 'Error');
      });
  }

  onClickTransportationStatus(id, status) {
    const transportation = id;
    this.assetService.transportationUpdateStatus(id, status)
      .subscribe(response => {
        if (response.status) {
          this.toastr.success('Transportation status sucessfully changed', 'Success');

          if (status === 'ACTIVE') {
            this.result_transportation = this.transportationRows.find(ID => {
              return ID.transportation_id === transportation;
            });
            this.result_transportation.status = 'INACTIVE';
          } else if (status === 'INACTIVE') {
            this.result_transportation = this.transportationRows.find(ID => {
              return ID.transportation_id === transportation;
            });
            this.result_transportation.status = 'ACTIVE';
          }
        } else {
          this.toastr.danger(response.message, 'Error');
        }
      }, (error) => {
        this.error = code.error.internal_server_error;
        this.toastr.danger(code.error.internal_server_error, 'Error');
      });
  }

  onExportExcelBuilding(): void {
    this.loading.export_excel_building = true;
    this.subscriber.export_excel_building =
      this.assetService
        .buildingExportExcel({
          ...PageParam.encode(this.pageParamBuilding),
          school_location_id: this.assetForm.get('school_location_id').value,
          school_location_name: this.schoolLocationName,
        })
        .subscribe(res => {
          saveAs(res, 'Buildings.xlsx');
          this.loading.export_excel_building = false;
          this.ref.markForCheck();
        }, err => {
          this.toastr.danger(code.error.internal_server_error, 'Error');
          this.loading.export_excel_building = false;
          this.ref.markForCheck();
        });
  }

  onExportExcelRoom(): void {
    this.loading.export_excel_room = true;

    this.subscriber.export_excel_room =
      this.assetService
        .roomExportExcel({
          ...PageParam.encode(this.pageParamRoom),
          building_id: this.assetForm.get('building_id_on_room').value,
          building_name: this.buildingNameOnRoom,
        })
        .subscribe(res => {
          saveAs(res, 'Rooms.xlsx');
          this.loading.export_excel_room = false;
          this.ref.markForCheck();
        }, err => {
          this.toastr.danger(code.error.internal_server_error, 'Error');
          this.loading.export_excel_room = false;
          this.ref.markForCheck();
        });
  }

  onExportExcelEquipment(): void {
    this.loading.export_excel_equipment = true;

    this.subscriber.export_excel_equipment =
      this.assetService
        .equipmentExportExcel({
          ...PageParam.encode(this.pageParamEquipment),
          building_id: this.assetForm.get('building_id_on_equipment').value,
          building_name: this.buildingNameOnEquipment,
        })
        .subscribe(res => {
          saveAs(res, 'Equipments.xlsx');
          this.loading.export_excel_equipment = false;
          this.ref.markForCheck();
        }, err => {
          this.toastr.danger(code.error.internal_server_error, 'Error');
          this.loading.export_excel_equipment = false;
          this.ref.markForCheck();
        });
  }

  onExportExcelTransportation(): void {
    this.loading.export_excel_transportation = true;

    this.subscriber.export_excel_transportation =
      this.assetService
        .transportationExportExcel({
          ...PageParam.encode(this.pageParamTransportation),
          building_id: this.assetForm.get('building_id_on_transportation').value,
          building_name: this.buildingNameOnTransportation,
        })
        .subscribe(res => {
          saveAs(res, 'Transportation.xlsx');
          this.loading.export_excel_equipment = false;
          this.ref.markForCheck();
        }, err => {
          this.toastr.danger(code.error.internal_server_error, 'Error');
          this.loading.export_excel_equipment = false;
          this.ref.markForCheck();
        });
  }
}
