import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AssetComponent } from './asset.component';
import { MasterAssetComponent } from './master-asset/master-asset.component';
import {
    NbAccordionModule, NbAlertModule, NbButtonModule,
    NbCalendarModule, NbCardModule, NbCheckboxModule,
    NbContextMenuModule, NbDatepickerModule, NbDialogModule,
    NbFormFieldModule, NbIconModule, NbInputModule,
    NbRouteTabsetModule, NbSelectModule, NbSpinnerModule,
    NbStepperModule, NbTabsetModule, NbTimepickerModule, NbToastrModule,
    NbToggleModule, NbTooltipModule} from '@nebular/theme';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { DirectiveModule } from '../../@core/directives/directive.module';
import { AlertIntroduceSokratesNextModule,
} from '../../@core/components/alert-introduce-sokrates-next/alert-introduce-sokrates-next.module';
import { AssetListComponent } from './master-asset/asset-list/asset-list.component';
import { AssetEditComponent } from './master-asset/asset-edit/asset-edit.component';
import { AssetAddComponent } from './master-asset/asset-add/asset-add.component';
import { AssetEditBuildingComponent } from './master-asset/asset-edit/asset-edit-building/asset-edit-building.component';
import { AssetEditRoomComponent } from './master-asset/asset-edit/asset-edit-room/asset-edit-room.component';
import { AssetEditTransportationComponent } from './master-asset/asset-edit/asset-edit-transportation/asset-edit-transportation.component';
import { AssetEditEquipmentComponent } from './master-asset/asset-edit/asset-edit-equipment/asset-edit-equipment.component';
import { MasterInventoryComponent } from './master-inventory/master-inventory.component';
import { InventoryTransactionComponent } from './inventory-transaction/inventory-transaction.component';
import { AssetTransactionComponent } from './asset-transaction/asset-transaction.component';
import { PurchaseRequisitionComponent } from './purchase-requisition/purchase-requisition.component';
import { RequestListComponent } from './request-list/request-list.component';
import { PurchaseApprovalComponent } from './purchase-approval/purchase-approval.component';
import { InventoryListComponent } from './master-inventory/inventory-list/inventory-list.component';
import { InventoryAddComponent } from './master-inventory/inventory-add/inventory-add.component';
import { InventoryEditComponent } from './master-inventory/inventory-edit/inventory-edit.component';
import { AssetTransactionListComponent } from './asset-transaction/asset-transaction-list/asset-transaction-list.component';
import { AssetTransactionAddComponent } from './asset-transaction/asset-transaction-add/asset-transaction-add.component';
import { AssetTransactionEditComponent } from './asset-transaction/asset-transaction-edit/asset-transaction-edit.component';
import { InventoryTransactionAddComponent } from './inventory-transaction/inventory-transaction-add/inventory-transaction-add.component';
import { InventoryTransactionEditComponent } from './inventory-transaction/inventory-transaction-edit/inventory-transaction-edit.component';
import { InventoryTransactionListComponent } from './inventory-transaction/inventory-transaction-list/inventory-transaction-list.component';
import { AcademicService } from '../../@core/api/academic.service';
import { AssetRoutingModule } from './asset-routing.module';
import { AssetService } from '../../@core/api/asset.service';
import { PurchaseRequisitionEditComponent } from './purchase-requisition/purchase-requisition-edit/purchase-requisition-edit.component';
import { PurchaseRequisitionListComponent } from './purchase-requisition/purchase-requisition-list/purchase-requisition-list.component';
import { SchoolLocationModule } from '../../@theme/components/select-options/school-location/school-location.module';
import { SweetAlert2Module } from '@sweetalert2/ngx-sweetalert2';
import { SelectSchoolModule } from '../../@theme/components/select-options/school/school.module';
import { SchoolLevelAndLocationFilteredModule } from '../../@theme/components/select-options/school-level-and-location-filtered/school-level-and-location-filtered.module';
import { AuthService } from '../../@core/api/auth.service';
import { NgSelectModule } from '@ng-select/ng-select';
import {NbDateFnsDateModule} from '@nebular/date-fns';
import {SchoolLevelModule} from '../../@theme/components/select-options/school-level/school-level.module';
import {
    SelectMultipleSchoolLocationModule,
} from '../../@core/components/select-multiple-school-location/select-multiple-school-location.module';
import {
  SelectMultipleAssetTypeModule,
} from '../../@core/components/select-multiple-asset-type/select-multiple-asset-type.module';
import { PurchaseRequisitionAddComponent } from './purchase-requisition/purchase-requisition-add/purchase-requisition-add.component';
import { PurchaseApprovalListComponent } from './purchase-approval/purchase-approval-list/purchase-approval-list.component';
import { RequestListEditBuildingComponent } from './request-list/request-asset-edit/request-list-edit-building/request-list-edit-building.component';
import { RequestAssetListComponent } from './request-list/request-asset-list/request-asset-list.component';
import {RoomModule} from '../../@theme/components/select-options/room/room.module';
import {SelectEquipmentModule} from '../../@core/components/select-equipment/select-equipment.module';
import {SelectTransportationModule} from '../../@core/components/select-transportation/select-transportation.module';
import { RequestListAddBuildingComponent } from './request-list/request-list-add/request-list-add-building/request-list-add-building.component';
import { RequestListAddEquipmentComponent } from './request-list/request-list-add/request-list-add-equipment/request-list-add-equipment.component';
import { RequestListAddRoomComponent } from './request-list/request-list-add/request-list-add-room/request-list-add-room.component';
import { RequestListAddTransportationComponent } from './request-list/request-list-add/request-list-add-transportation/request-list-add-transportation.component';
import { RequestListEditEquipmentComponent } from './request-list/request-asset-edit/request-list-edit-equipment/request-list-edit-equipment.component';
import { RequestListEditRoomComponent } from './request-list/request-asset-edit/request-list-edit-room/request-list-edit-room.component';
import { RequestListEditTransportationComponent } from './request-list/request-asset-edit/request-list-edit-transportation/request-list-edit-transportation.component';

const configDialog = {
  closeOnEsc: false,
  closeOnBackdropClick: false,
};


@NgModule({
  declarations: [
    AssetComponent,
    MasterAssetComponent,
    AssetListComponent,
    AssetEditComponent,
    AssetAddComponent,
    AssetEditBuildingComponent,
    AssetEditRoomComponent,
    AssetEditTransportationComponent,
    AssetEditEquipmentComponent,
    MasterInventoryComponent,
    InventoryTransactionComponent,
    AssetTransactionComponent,
    PurchaseRequisitionComponent,
    RequestListComponent,
    PurchaseApprovalComponent,
    InventoryListComponent,
    InventoryAddComponent,
    InventoryEditComponent,
    AssetTransactionListComponent,
    AssetTransactionAddComponent,
    AssetTransactionEditComponent,
    InventoryTransactionAddComponent,
    InventoryTransactionEditComponent,
    InventoryTransactionListComponent,
    PurchaseRequisitionEditComponent,
    PurchaseRequisitionListComponent,
    PurchaseRequisitionAddComponent,
    RequestListComponent,
    PurchaseRequisitionAddComponent,
    PurchaseApprovalListComponent,
    RequestListEditBuildingComponent,
    RequestAssetListComponent,
    RequestListAddBuildingComponent,
    RequestListAddEquipmentComponent,
    RequestListAddRoomComponent,
    RequestListAddTransportationComponent,
    RequestListEditEquipmentComponent,
    RequestListEditRoomComponent,
    RequestListEditTransportationComponent,
  ],
  imports: [
    CommonModule,
    AssetRoutingModule,
    SchoolLocationModule,
    SelectSchoolModule,
    SchoolLevelAndLocationFilteredModule,
    DirectiveModule,
    ReactiveFormsModule,
    AlertIntroduceSokratesNextModule,
    TranslateModule,
    NbCardModule,
    NbButtonModule,
    DirectiveModule,
    NbFormFieldModule,
    NbInputModule,
    NbIconModule,
    NbSpinnerModule,
    NbAlertModule,
    ReactiveFormsModule,
    NbSelectModule,
    NgSelectModule,
    NbContextMenuModule,
    FormsModule,
    NgxDatatableModule,
    NbStepperModule,
    NbCalendarModule,
    NbDatepickerModule,
    NbCheckboxModule,
    NbTabsetModule,
    NbAccordionModule,
    NbToggleModule,
    NbRouteTabsetModule,
    NbDialogModule.forChild(configDialog),
    NbToastrModule,
    NbIconModule,
    NbTooltipModule,
    SweetAlert2Module,
    NbDateFnsDateModule.forRoot({
      parseOptions: { useAdditionalWeekYearTokens: true, useAdditionalDayOfYearTokens: true },
      formatOptions: { useAdditionalWeekYearTokens: true, useAdditionalDayOfYearTokens: true },
    }),
    SchoolLevelModule,
    SelectMultipleSchoolLocationModule,
    SelectMultipleAssetTypeModule,
    NbTimepickerModule,
    RoomModule,
    SelectEquipmentModule,
    SelectTransportationModule,
  ],
  providers: [
    AcademicService,
    AssetService,
    AuthService,
  ],
})
export class AssetModule { }
