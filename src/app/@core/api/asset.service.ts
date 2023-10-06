import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import {ConfigService} from '../utils/config.service';
import {ApiModel} from '../data/api';
import {ApiService} from './api.service';
import {Observable, of} from 'rxjs';
import { BuildingModel } from '../data/building';
import { RoomModel } from '../data/room';
import { TransportationModel } from '../data/transportation';
import { EquipmentModel } from '../data/equipment';
import { InventoryModel } from '../data/inventory';
import { InventoryTransactionModel } from '../data/inventory-transaction';
import {AssetTransaction} from '../data/asset-transaction';
import {PurchaseApproval} from '../data/asset-purchase-approval';
import {PurchaseRequisition} from '../data/asset-purchase-requisition';

@Injectable()
export class AssetService {

  private service = 'asset';
  private urlTenantHostnameV1 = 'api/v1';

  constructor(
    private http: HttpClient,
    private router: Router,
    private configService: ConfigService,
    private apiService: ApiService,
  ) {
  }

  buildingList(params: any, real: boolean = false): Observable<ApiModel<BuildingModel[]>> {
    return this.apiService.get(this.service, '/api/v1/master-asset/building-list', params, true, real);
  }

  roomList(params: any, real: boolean = false): Observable<ApiModel<RoomModel[]>> {
    return this.apiService.get(this.service, '/api/v1/master-asset/room-list', params, true, real);
  }

  roomListFiltered(data: any): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, '/api/v1/rooms-filtered', data);
  }

  transportationList(params: any, real: boolean = false): Observable<ApiModel<TransportationModel[]>> {
    return this.apiService.get(this.service, '/api/v1/master-asset/transportation-list', params, true, real);
  }

  equipmentList(params: any, real: boolean = false): Observable<ApiModel<EquipmentModel[]>> {
    return this.apiService.get(this.service, '/api/v1/master-asset/equipment-list', params, true, real);
  }

  allBuilding(): Observable<ApiModel<BuildingModel[]>> {
    return this.apiService.get(this.service, '/api/v1/master-asset/buildings');
  }

  getRoomName(id: number, data: any): Observable<ApiModel<RoomModel[]>> {
    return this.apiService.get(this.service, `/api/v1/master-asset/get-room-name/${id}`, data);
  }

  buildingDelete(id: number): Observable<ApiModel<BuildingModel>> {
    return this.apiService.delete(this.service, `/api/v1/master-asset/building/${id}`);
  }

  roomDelete(id: number): Observable<ApiModel<RoomModel>> {
    return this.apiService.delete(this.service, `/api/v1/master-asset/room/${id}`);
  }

  equipmentDelete(id: number): Observable<ApiModel<EquipmentModel>> {
    return this.apiService.delete(this.service, `/api/v1/master-asset/equipment/${id}`);
  }

  transportationDelete(id: number): Observable<ApiModel<TransportationModel>> {
    return this.apiService.delete(this.service, `/api/v1/master-asset/transportation/${id}`);
  }

  buildingUpdate(id: number, data: any): Observable<ApiModel<any>> {
    return this.apiService.patch(this.service, `/api/v1/master-asset/building/${id}`, data);
  }

  roomUpdate(id: number,  data: any): Observable<ApiModel<any>> {
    return this.apiService.patch(this.service, `/api/v1/master-asset/room/${id}`, data);
  }

  equipmentUpdate(id: number,  data: any): Observable<ApiModel<any>> {
    return this.apiService.patch(this.service, `/api/v1/master-asset/equipment/${id}`, data);
  }

  transportationUpdate(id: number,  status: string): Observable<ApiModel<any>> {
    return this.apiService.patch(this.service, `/api/v1/master-asset/transportation/${id}`, status);
  }

  buildingUpdateStatus(id: number, data: any): Observable<ApiModel<any>> {
    return this.apiService.patch(this.service, `/api/v1/master-asset/building-status/${id}`, data);
  }

  roomUpdateStatus(id: number, data: any): Observable<ApiModel<any>> {
    return this.apiService.patch(this.service, `/api/v1/master-asset/room-status/${id}`, data);
  }

  equipmentUpdateStatus(id: number, data: any): Observable<ApiModel<any>> {
    return this.apiService.patch(this.service, `/api/v1/master-asset/equipment-status/${id}`, data);
  }

  transportationUpdateStatus(id: number, data: any): Observable<ApiModel<any>> {
    return this.apiService.patch(this.service, `/api/v1/master-asset/transportation-status/${id}`, data);
  }

  buildingAdd(data: BuildingModel): Observable<ApiModel<BuildingModel>> {
    return this.apiService.put(this.service, '/api/v1/master-asset/building', data);
  }

  roomAdd(data: RoomModel): Observable<ApiModel<RoomModel>> {
    return this.apiService.put(this.service, '/api/v1/master-asset/room', data);
  }

  equipmentAdd(data: EquipmentModel): Observable<ApiModel<EquipmentModel>> {
    return this.apiService.put(this.service, '/api/v1/master-asset/equipment', data);
  }

  transportationAdd(data: TransportationModel): Observable<ApiModel<TransportationModel>> {
    return this.apiService.put(this.service, '/api/v1/master-asset/transportation', data);
  }

  getBuildingDetail(id: number): Observable<ApiModel<BuildingModel>> {
    return this.apiService.get(this.service, `/api/v1/master-asset/building/${id}`);
  }

  getRoomDetail(id: number): Observable<ApiModel<RoomModel>> {
    return this.apiService.get(this.service, `/api/v1/master-asset/room/${id}`);
  }

  getEquipmentDetail(id: number): Observable<ApiModel<EquipmentModel>> {
    return this.apiService.get(this.service, `/api/v1/master-asset/equipment/${id}`);
  }

  getTransportationDetail(id: number): Observable<ApiModel<TransportationModel>> {
    return this.apiService.get(this.service, `/api/v1/master-asset/transportation/${id}`);
  }

  checkBuildingOnRoom(id: number): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, `/api/v1/master-asset/building-room/${id}`);
  }

  checkBuildingOnEquipment(id: number): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, `/api/v1/master-asset/building-equipment/${id}`);
  }

  checkBuildingOnTransportation(id: number): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, `/api/v1/master-asset/building-transportation/${id}`);
  }

  checkRoomOnEquipment(id: number): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, `/api/v1/master-asset/room-equipment/${id}`);
  }

  buildingExportExcel(params: any) {
    return this.apiService.get(this.service, '/api/v1/master-asset/excel/sheet/building', params, true, false, {
      responseType: 'blob',
    });
  }

  roomExportExcel(params: any) {
    return this.apiService.get(this.service, '/api/v1/master-asset/excel/sheet/room', params, true, false, {
      responseType: 'blob',
    });
  }

  transportationExportExcel(params: any) {
    return this.apiService.get(this.service, '/api/v1/master-asset/excel/sheet/transportation', params, true, false, {
      responseType: 'blob',
    });
  }

  equipmentExportExcel(params: any) {
    return this.apiService.get(this.service, '/api/v1/master-asset/excel/sheet/equipment', params, true, false, {
      responseType: 'blob',
    });
  }

  inventoryList(params: any, real: boolean = false): Observable<ApiModel<InventoryModel[]>> {
    return this.apiService.get(this.service, '/api/v1/master-inventory/inventory-list', params, true, real);
  }
  inventoryListExportExcel(params: any) {
    return this.apiService.get(this.service, '/api/v1/master-inventory/export-excel', params, true, false, {
      responseType: 'blob',
    });
  }

  inventoryAdd(params: any): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, `/api/v1/master-inventory/add-inventory`, params);
  }

  inventoryUpdate(id: number,  params: any): Observable<ApiModel<any>> {
    return this.apiService.patch(this.service, `/api/v1/master-inventory/update-inventory/${id}`, params);
  }

  inventoryDelete(id: number): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, `/api/v1/master-inventory/delete-inventory/${id}`);
  }

  inventoryGet(id: number): Observable<ApiModel<InventoryModel>> {
    return this.apiService.get(this.service, `/api/v1/master-inventory/get-inventory/${id}`);
  }

  inventoryTransactionList(params: any, real: boolean = false): Observable<ApiModel<InventoryTransactionModel[]>> {
    return this.apiService.get(this.service , '/api/v1/inventory-transaction/list', params, true, real);
  }

  inventoriesGet(id: number): Observable<ApiModel<InventoryModel>> {
    return this.apiService.get(this.service, `/api/v1/master-inventory/get-inventory/${id}`);
  }

  inventoryTransactionUpdate(params: any): Observable<ApiModel<InventoryTransactionModel>> {
    return this.apiService.post(this.service , `/api/v1/inventory-transaction/update`, params);
  }

  inventoryTransactionGet(id: number): Observable<ApiModel<InventoryTransactionModel>> {
    return this.apiService.get(this.service , `/api/v1/inventory-transaction/get/${id}`);
  }

  inventoryTransactionApprove(id: number, data: AssetTransaction): Observable<ApiModel<InventoryTransactionModel>> {
    return this.apiService.patch(this.service, `/api/v1/inventory-transaction/approve/${id}`, data);
  }

  inventoryTransactionReject(id: number, data: AssetTransaction): Observable<ApiModel<InventoryTransactionModel>> {
    return this.apiService.patch(this.service, `/api/v1/inventory-transaction/reject/${id}`, data);
  }

  inventoryTransactionAdd(params: any): Observable<ApiModel<InventoryTransactionModel>> {
    return this.apiService.post(this.service , `/api/v1/inventory-transaction/create`, params);
  }

  roomOptionList(): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, '/api/v1/master-asset/room-option-list');
  }

  assetTransactionList(params: any, real: boolean = false): Observable<ApiModel<Array<AssetTransaction>>> {
    return this.apiService.get(this.service, '/api/v1/asset-transaction/list', params, true, real);
  }

  assetTransactionAdd(data: AssetTransaction): Observable<ApiModel<AssetTransaction>> {
    return this.apiService.put(this.service, '/api/v1/asset-transaction/create', data);
  }

  assetTransactionApprove(id: number, data: AssetTransaction): Observable<ApiModel<AssetTransaction>> {
    return this.apiService.patch(this.service, `/api/v1/asset-transaction/approve/${id}`, data);
  }

  assetTransactionReject(id: number, data: AssetTransaction): Observable<ApiModel<AssetTransaction>> {
    return this.apiService.patch(this.service, `/api/v1/asset-transaction/reject/${id}`, data);
  }

  assetTransactionDetail(id: number): Observable<ApiModel<AssetTransaction>> {
    return this.apiService.get(this.service, `/api/v1/asset-transaction/get/${id}`);
  }

  purchaseRequisitionList(params: any, real: boolean = false): Observable<ApiModel<PurchaseRequisition[]>> {
    return this.apiService.get(this.service, '/api/v1/purchase/purchase-requisition', params, true, real);
  }

  purchaseRequisitionExcel(params: any) {
    return this.apiService.get(this.service, '/api/v1/purchase/export-purchase-requisition', params, true, false, {
      responseType: 'blob',
    });
  }
  purchaseRequisitionDelete(id: any) {
    return this.apiService.post(this.service, `/api/v1/purchase/delete-purchase/${id}`);
  }
  purchaseRequisitionAdd(data: any) {
    return this.apiService.post(this.service, '/api/v1/purchase/purchase-requisition', data);
  }

  purchaseRequisitionSendToApproval(params: any) {
    return this.apiService.post(this.service, '/api/v1/purchase/send-to-approval', params);
  }

  purchaseRequisitionDetail(id: any) {
    return this.apiService.get(this.service, `/api/v1/purchase/purchase-requisition/${id}`);
  }

  purchaseRequisitionUpdate(id: any, params: any) {
    return this.apiService.patch(this.service, `/api/v1/purchase/purchase-requisition/${id}`, params);
  }

  purchaseApprovalList(params: any, real: boolean = false): Observable<ApiModel<PurchaseApproval[]>> {
    return this.apiService.get(this.service, '/api/v1/purchase/purchase-approval', params, true, real);
  }

  purchaseApprovalExcel(params: any) {
    return this.apiService.get(this.service, '/api/v1/purchase/export-purchase-approval', params, true, false, {
      responseType: 'blob',
    });
  }

  purchaseApprovalUpdateStatus(params: any) {
    return this.apiService.post(this.service, '/api/v1/purchase/update-status', params);
  }

  purchaseApprovalDetail(id: number) {
    return this.apiService.get(this.service, `/api/v1/purchase/purchase-approval/${id}`);
  }

  purchaseRequestList(params: any, real: boolean = false): Observable<ApiModel<Array<any>>> {
    return this.apiService.get(this.service, '/api/v1/purchase/request-list', params, true, real);
  }
}
