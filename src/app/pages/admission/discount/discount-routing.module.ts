import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DiscountComponent } from './discount.component';
import { MasterDiscountListComponent } from './master-discount-list/master-discount-list.component';
import { MappingDiscountComponent } from './mapping-discount/mapping-discount.component';
import { MappingDiscountV2Component } from './mapping-discount-v2/mapping-discount-v2.component';
import { DiscountApprovalComponent } from './discount-approval/discount-approval.component';
import { DiscountApprovalV2Component } from './discount-approval-v2/discount-approval-v2.component';

const routes: Routes = [
  {
    path: '',
    component: DiscountComponent,
    data: {
      breadcrumb: {
        label: 'menu.discount.discount',
        info: 'percent-outline',
      },
    },
    children: [
      {
        path: 'master',
        component: MasterDiscountListComponent,
        data: {
          breadcrumb: {
            label: 'menu.discount.master_discount',
            info: 'settings-outline',
          },
        },
      },
      {
        path: 'mapping',
        component: MappingDiscountComponent,
        data: {
          breadcrumb: {
            label: 'menu.discount.mapping_discount',
            info: 'settings-outline',
          },
        },
      },
      {
        path: 'mapping-v2',
        component: MappingDiscountV2Component,
        data: {
          breadcrumb: {
            label: 'menu.discount.mapping_discount',
            info: 'settings-outline',
          },
        },
      },
      {
        path: 'approval',
        component: DiscountApprovalComponent,
        data: {
          breadcrumb: {
            label: 'menu.discount.discount_approval',
            info: 'checkmark-square-outline',
          },
        },
      },
      {
        path: 'approval-v2',
        component: DiscountApprovalV2Component,
        data: {
          breadcrumb: {
            label: 'menu.discount.discount_approval',
            info: 'checkmark-square-outline',
          },
        },
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class DiscountRoutingModule {}

