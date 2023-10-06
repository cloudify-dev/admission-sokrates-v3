import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AssetTransactionAddComponent } from './asset-transaction/asset-transaction-add/asset-transaction-add.component';
import { AssetTransactionEditComponent } from './asset-transaction/asset-transaction-edit/asset-transaction-edit.component';
import { AssetTransactionListComponent } from './asset-transaction/asset-transaction-list/asset-transaction-list.component';
import { AssetTransactionComponent } from './asset-transaction/asset-transaction.component';
import { InventoryTransactionAddComponent } from './inventory-transaction/inventory-transaction-add/inventory-transaction-add.component';
import { InventoryTransactionEditComponent } from './inventory-transaction/inventory-transaction-edit/inventory-transaction-edit.component';
import { InventoryTransactionListComponent } from './inventory-transaction/inventory-transaction-list/inventory-transaction-list.component';
import { InventoryTransactionComponent } from './inventory-transaction/inventory-transaction.component';
import { AssetAddComponent } from './master-asset/asset-add/asset-add.component';
import { AssetEditBuildingComponent } from './master-asset/asset-edit/asset-edit-building/asset-edit-building.component';
import { AssetEditEquipmentComponent } from './master-asset/asset-edit/asset-edit-equipment/asset-edit-equipment.component';
import { AssetEditRoomComponent } from './master-asset/asset-edit/asset-edit-room/asset-edit-room.component';
import { AssetEditTransportationComponent } from './master-asset/asset-edit/asset-edit-transportation/asset-edit-transportation.component';
import { AssetListComponent } from './master-asset/asset-list/asset-list.component';
import { MasterAssetComponent } from './master-asset/master-asset.component';
import { InventoryAddComponent } from './master-inventory/inventory-add/inventory-add.component';
import { InventoryListComponent } from './master-inventory/inventory-list/inventory-list.component';
import { MasterInventoryComponent } from './master-inventory/master-inventory.component';
import { PurchaseApprovalComponent } from './purchase-approval/purchase-approval.component';
import { PurchaseRequisitionEditComponent } from './purchase-requisition/purchase-requisition-edit/purchase-requisition-edit.component';
import { PurchaseRequisitionListComponent } from './purchase-requisition/purchase-requisition-list/purchase-requisition-list.component';
import { PurchaseRequisitionComponent } from './purchase-requisition/purchase-requisition.component';
import { RequestListComponent } from './request-list/request-list.component';
import {AssetComponent} from './asset.component';
import {
  PurchaseRequisitionAddComponent,
} from './purchase-requisition/purchase-requisition-add/purchase-requisition-add.component';
import {
  PurchaseApprovalListComponent,
} from './purchase-approval/purchase-approval-list/purchase-approval-list.component';
import {RequestAssetListComponent} from './request-list/request-asset-list/request-asset-list.component';
import {
  RequestListEditBuildingComponent,
} from './request-list/request-asset-edit/request-list-edit-building/request-list-edit-building.component';
import {InventoryEditComponent} from './master-inventory/inventory-edit/inventory-edit.component';
import {
  RequestListAddBuildingComponent,
} from './request-list/request-list-add/request-list-add-building/request-list-add-building.component';
import {RequestListAddRoomComponent} from './request-list/request-list-add/request-list-add-room/request-list-add-room.component';
import { RequestListAddEquipmentComponent } from './request-list/request-list-add/request-list-add-equipment/request-list-add-equipment.component';
import {
  RequestListAddTransportationComponent,
} from './request-list/request-list-add/request-list-add-transportation/request-list-add-transportation.component';
import {
  RequestListEditRoomComponent,
} from './request-list/request-asset-edit/request-list-edit-room/request-list-edit-room.component';
import {
  RequestListEditEquipmentComponent,
} from './request-list/request-asset-edit/request-list-edit-equipment/request-list-edit-equipment.component';
import {
  RequestListEditTransportationComponent,
} from './request-list/request-asset-edit/request-list-edit-transportation/request-list-edit-transportation.component';


const routes: Routes = [
  {
    path: '',
    component: AssetComponent,
    children: [
      {
        path: 'master-asset',
        component: MasterAssetComponent,
        data: {
          breadcrumb: {
            label: 'menu.asset_management.master_asset',
            info: 'car-outline',
          },
        },
        children: [
          {
            path: '',
            component: AssetListComponent,
          },
          {
            path: 'edit-building/:building_id',
            component: AssetEditBuildingComponent,
            data: {
              breadcrumb: {
                label: 'menu.master_asset.edit_building',
              },
            },
          },
          {
            path: 'edit-equipment/:equipment_id',
            component: AssetEditEquipmentComponent,
            data: {
              breadcrumb: {
                label: 'menu.master_asset.edit_equipment',
              },
            },
          },
          {
            path: 'edit-room/:room_id',
            component: AssetEditRoomComponent,
            data: {
              breadcrumb: {
                label: 'menu.master_asset.edit_room',
              },
            },
          },
          {
            path: 'edit-transportation/:transportation_id',
            component: AssetEditTransportationComponent,
            data: {
              breadcrumb: {
                label: 'menu.master_asset.edit_transportation',
              },
            },
          },
          {
            path: 'add-asset',
            component: AssetAddComponent,
            data: {
              breadcrumb: {
                label: 'menu.master_asset.ADD_ASSET',
              },
            },
          },
        ],
      },
      {
        path: 'asset-transaction',
        component: AssetTransactionComponent,
        children: [
          {
            path: '',
            component: AssetTransactionListComponent,
            data: {
              breadcrumb: {
                label: 'menu.asset_management.asset_transaction',
                info: 'globe-outline',
              },
            },
          },
          {
            path: 'asset-transaction-list',
            component: AssetTransactionListComponent,
            data: {
              breadcrumb: {
                label: 'menu.asset_management.asset_transaction',
                info: 'globe-outline',
              },
            },
          },
          {
            path: ':id/edit',
            component: AssetTransactionEditComponent,
            data: {
              breadcrumb: {
                label: 'Edit Asset Transaction',
                info: 'globe-outline',
              },
            },
          },
          {
            path: 'add-asset',
            component: AssetTransactionAddComponent,
            data: {
              breadcrumb: {
                label: 'menu.master_asset.ADD_ASSET',
                info: 'globe-outline',
              },
            },
          },

        ],
        data: {
          breadcrumb: {
            label: 'menu.asset_management.asset_transaction',
            info: 'color-palette-outline',
            disable: true,
          },
        },
      },
      {
        path: 'inventory-transaction',
        component: InventoryTransactionComponent,
        children: [
          {
            path: '',
            component: InventoryTransactionListComponent,
            data: {
              breadcrumb: {
                label: 'menu.asset_management.inventory_transaction',
                info: 'globe-outline',
              },
            },
          },
          {
            path: 'inventory-transaction-list',
            component: InventoryTransactionListComponent,
            data: {
              breadcrumb: {
                label: 'menu.asset_management.inventory_transaction',
                info: 'globe-outline',
              },
            },
          },
          {
            path: ':tr_asset_inventory_id/edit',
            component: InventoryTransactionEditComponent,
            data: {
              breadcrumb: {
                label: 'menu_inventory_transaction.edit_inventory_transaction',
                info: 'globe-outline',
              },
            },
          },
          {
            path: 'add-inventory-transaction',
            component: InventoryTransactionAddComponent,
            data: {
              breadcrumb: {
                label: 'menu_inventory_transaction.add_inventory_transaction',
                info: 'globe-outline',
              },
            },
          },

        ],
        data: {
          breadcrumb: {
            label: 'menu.asset_management.inventory_transaction',
            info: 'color-palette-outline',
            disable: true,
          },
        },
      },
      {
        path: 'master-inventory',
        component: MasterInventoryComponent,
        children: [
          {
            path: '',
            component: InventoryListComponent,
            data: {
              breadcrumb: {
                label: 'menu.asset_management.master_inventory',
                info: 'globe-outline',
              },
            },
          },
          {
            path: 'inventory-list',
            component: InventoryListComponent,
            data: {
              breadcrumb: {
                label: 'menu.asset_management.master_inventory',
                info: 'globe-outline',
              },
            },
          },
          {
            path: ':id/edit-inventory',
            component: InventoryEditComponent,
            data: {
              breadcrumb: {
                label: 'menu.master_inventory.edit_inventory',
                info: 'globe-outline',
              },
            },
          },
          {
            path: 'add-inventory',
            component: InventoryAddComponent,
            data: {
              breadcrumb: {
                label: 'menu.master_inventory.add_inventory',
                info: 'globe-outline',
              },
            },
          },

        ],
        data: {
          breadcrumb: {
            label: 'menu.asset_management.master_inventory',
            info: 'color-palette-outline',
            disable: true,
          },
        },
      },
      {
        path: 'purchase-requisition',
        component: PurchaseRequisitionComponent,
        children: [
          {
            path: '',
            component: PurchaseRequisitionListComponent,
            data: {
              breadcrumb: {
                label: 'menu.asset_management.purchase_requisition',
                info: 'globe-outline',
              },
            },
          },
          {
            path: 'add',
            component: PurchaseRequisitionAddComponent,
            data: {
              breadcrumb: {
                label: 'main.add',
                info: 'globe-outline',
              },
            },
          },
          {
            path: 'list',
            component: PurchaseRequisitionListComponent,
            data: {
              breadcrumb: {
                label: 'Purchase Requisition',
                info: 'globe-outline',
              },
            },
          },
          {
            path: 'edit/:id',
            component: PurchaseRequisitionEditComponent,
            data: {
              breadcrumb: {
                label: 'main.edit',
                info: 'globe-outline',
              },
            },
          },

        ],
        data: {
          breadcrumb: {
            label: 'menu.asset_management.purchase_requisition',
            info: 'color-palette-outline',
            disable: true,
          },
        },
      },
      {
        path: 'purchase-approval',
        component: PurchaseApprovalComponent,
        data: {
          breadcrumb: {
            label: 'menu.asset_management.purchase_approval',
            info: 'color-palette-outline',
            disable: true,
          },
        },
        children: [
          {
            path: '',
            component: PurchaseApprovalListComponent,
            data: {
              breadcrumb: {
                skip: true,
              },
            },
          },
          {
            path: 'list',
            component: PurchaseApprovalListComponent,
            data: {
              breadcrumb: {
                skip: true,
              },
            },
          },
        ],
      },
      {
        path: 'request-list',
        component: RequestListComponent,
        data: {
          breadcrumb: {
            label: 'menu.asset_management.request_list',
            info: 'color-palette-outline',
            disable: true,
          },
        },
        children: [
          {
            path: '',
            component: RequestAssetListComponent,
            data: {
              breadcrumb: {
                label: 'menu.asset_management.request_list',
                info: 'color-palette-outline',
                disable: true,
              },
            },
          },
          {
            path: 'edit/building-list',
            component: RequestListEditBuildingComponent,
            data: {
              breadcrumb: {
                label: 'Request Building List',
                info: 'color-palette-outline',
                disable: true,
              },
            },
          },
          {
            path: 'edit/building-list/update/:building_id',
            component: AssetEditBuildingComponent,
            data: {
              breadcrumb: {
                label: 'Edit Building',
              },
            },
          },
          {
            path: 'edit/room-list',
            component: RequestListEditRoomComponent,
            data: {
              breadcrumb: {
                label: 'Request Room List',
                info: 'color-palette-outline',
                disable: true,
              },
            },
          },
          {
            path: 'edit/room-list/update/:room_id',
            component: AssetEditRoomComponent,
            data: {
              breadcrumb: {
                label: 'Edit Room',
              },
            },
          },
          {
            path: 'edit/equipment-list',
            component: RequestListEditEquipmentComponent,
            data: {
              breadcrumb: {
                label: 'Request Equipment List',
                info: 'color-palette-outline',
                disable: true,
              },
            },
          },
          {
            path: 'edit/equipment-list/update/:equipment_id',
            component: AssetEditEquipmentComponent,
            data: {
              breadcrumb: {
                label: 'Edit Equipment',
              },
            },
          },
          {
            path: 'edit/transportation-list',
            component: RequestListEditTransportationComponent,
            data: {
              breadcrumb: {
                label: 'Request Transportation List',
                info: 'color-palette-outline',
                disable: true,
              },
            },
          },
          {
            path: 'edit/transportation-list/update/:transportation_id',
            component: AssetEditTransportationComponent,
            data: {
              breadcrumb: {
                label: 'Edit Transportation',
              },
            },
          },
          {
            path: 'add/building',
            component: RequestListAddBuildingComponent,
            data: {
              breadcrumb: {
                label: 'Add Building Data',
                info: 'color-palette-outline',
                disable: true,
              },
            },
          },
          {
            path: 'add/room',
            component: RequestListAddRoomComponent,
            data: {
              breadcrumb: {
                label: 'Add Room Data',
                info: 'color-palette-outline',
                disable: true,
              },
            },
          },
          {
            path: 'add/equipment',
            component: RequestListAddEquipmentComponent,
            data: {
              breadcrumb: {
                label: 'Add Equipment Data',
                info: 'color-palette-outline',
                disable: true,
              },
            },
          },
          {
            path: 'add/transportation',
            component: RequestListAddTransportationComponent,
            data: {
              breadcrumb: {
                label: 'Add Transportation Data',
                info: 'color-palette-outline',
                disable: true,
              },
            },
          },
        ],
      },
    ],
    data: {
      breadcrumb: {
        label: 'menu.asset_management.asset_management',
        info: 'car-outline',
        disable: true,
      },
    },
  },
];


@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AssetRoutingModule { }
