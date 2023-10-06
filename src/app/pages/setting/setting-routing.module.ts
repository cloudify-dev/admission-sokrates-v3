import { ApproverSetupAddComponent } from './approver-setup/approver-setup-add/approver-setup-add.component';
import { ApproverSetupEditComponent } from './approver-setup/approver-setup-edit/approver-setup-edit.component';
import { ApproverSetupListComponent } from './approver-setup/approver-setup-list/approver-setup-list.component';
import { ApproverSetupComponent } from './approver-setup/approver-setup.component';
import {NgModule} from '@angular/core';
import {Routes, RouterModule} from '@angular/router';
import {SettingComponent} from './setting.component';
import {RoleListComponent} from './role/role-list/role-list.component';
import {RoleAddComponent} from './role/role-add/role-add.component';
import {RoleComponent} from './role/role.component';
import {RoleEditComponent} from './role/role-edit/role-edit.component';
import {UserComponent} from './user/user.component';
import {ReportCardSettingComponent} from './report-card/report-card.component';
import {ReportCardSettingListComponent} from './report-card/report-card-list/report-card-list.component';
import {ReportCardSettingAddComponent} from './report-card/report-card-add/report-card-add.component';
import {ReportCardSettingEditComponent} from './report-card/report-card-edit/report-card-edit.component';
import {UserListComponent} from './user/user-list/user-list.component';
import {UserAddComponent} from './user/user-add/user-add.component';
import {AccountComponent} from './account/account.component';
import {RolePermissionComponent} from './role/role-permission/role-permission.component';
import {UserRoleComponent} from './user/user-role/user-role.component';
import {PeriodSetupComponent} from './period-setup/period-setup.component';
import {PeriodSetupListComponent} from './period-setup/period-setup-list/period-setup-list.component';
import {PeriodSetupAddComponent} from './period-setup/period-setup-add/period-setup-add.component';
import {PeriodSetupEditComponent} from './period-setup/period-setup-edit/period-setup-edit.component';
import { PaymentGatewayComponent } from './payment-gateway/payment-gateway.component';
import { PaymentGatewayListComponent } from './payment-gateway/payment-gateway-list/payment-gateway-list.component';
import { PaymentGatewayBankComponent } from './payment-gateway/payment-gateway-bank/payment-gateway-bank.component';
import { PaymentGatewayVaAddComponent } from './payment-gateway/payment-gateway-va-add/payment-gateway-va-add.component';
import { PaymentGatewayDebitAddComponent } from './payment-gateway/payment-gateway-debit-add/payment-gateway-debit-add.component';
import { PaymentGatewayVaEditComponent } from './payment-gateway/payment-gateway-va-edit/payment-gateway-va-edit.component';
import { PaymentGatewayDebitEditComponent } from './payment-gateway/payment-gateway-debit-edit/payment-gateway-debit-edit.component';

import { PaymentCategoryComponent } from './payment-category/payment-category.component';
import { PaymentCategoryListComponent } from './payment-category/payment-category-list/payment-category-list.component';
import { PaymentCategoryAddComponent } from './payment-category/payment-category-add/payment-category-add.component';
import { PaymentCategorySettingEditComponent } from './payment-category/payment-category-edit/payment-category-edit.component';

// import { PaymentGatewaySettingComponent } from './payment-gateway/payment-gateway-setting/payment-gateway-setting.component';



const routes: Routes = [
  {
    path: '',
    component: SettingComponent,
    children: [
      {
        path: 'payment-category',
        component: PaymentCategoryComponent,
        data: {
          breadcrumb: {
            label: 'Payment Category',
            info: 'settings-outline',
          },
        },
        children: [{
            path: '',
            redirectTo: 'list',
          },
          {
            path: 'list',
            component: PaymentCategoryListComponent,
            data: {breadcrumb: {skip: true}},
          },
          {
            path: ':type/add',
            component: PaymentCategoryAddComponent,
            data: {breadcrumb: {label: 'Add'}},
          },
          {
            path: ':type/:id/edit',
            component: PaymentCategorySettingEditComponent,
            data: {breadcrumb: {label: 'Edit'}},
          },
        ],
      },
      {
        path: 'report-card',
        component: ReportCardSettingComponent,
        data: {
          breadcrumb: {
            label: 'Report Card Setting',
            info: 'settings-outline',
          },
        },
        children: [{
            path: '',
            redirectTo: 'list',
          },
          {
            path: 'list',
            component: ReportCardSettingListComponent,
            data: {breadcrumb: {skip: true}},
          },
          {
            path: ':type/add',
            component: ReportCardSettingAddComponent,
            data: {breadcrumb: {label: 'Add'}},
          },
          {
            path: ':type/:id/edit',
            component: ReportCardSettingEditComponent,
            data: {breadcrumb: {label: 'Edit'}},
          },
        ],
      },
      {
        path: 'user',
        component: UserComponent,
        data: {
          breadcrumb: {
            label: 'menu.user.user',
            info: 'people-outline',
          },
        },
        children: [
          {
            path: '',
            redirectTo: 'list',
          },
          {
            path: 'list',
            component: UserListComponent,
            data: {breadcrumb: {skip: true}},
          },
          {
            path: 'add',
            component: UserAddComponent,
            data: {breadcrumb: {label: 'main.add'}},
          },
          {
            path: ':id/role',
            component: UserRoleComponent,
            data: {breadcrumb: {label: 'main.role'}},
          },
        ],
      },
      {
        path: 'role',
        component: RoleComponent,
        data: {
          breadcrumb: {
            label: 'menu.user.role',
            info: 'people-outline',
          },
        },
        children: [
          {
            path: '',
            redirectTo: 'list',
          },
          {
            path: 'list',
            component: RoleListComponent,
            data: {breadcrumb: {skip: true}},
          },
          {
            path: 'add',
            component: RoleAddComponent,
            data: {breadcrumb: {label: 'main.add'}},
          },
          {
            path: ':id/edit',
            component: RoleEditComponent,
            data: {breadcrumb: {label: 'main.edit'}},
          },
          {
            path: ':id/permission',
            component: RolePermissionComponent,
            data: {breadcrumb: {label: 'main.permission'}},
          },
        ],
      },
      {
        path: 'account',
        component: AccountComponent,
        data: {
          breadcrumb: {
            label: 'menu.account.account',
            info: 'person-outline',
          },
        },
      },
      {
        path: 'approver-setup',
        component: ApproverSetupComponent,
        data: {
          breadcrumb: {
            label: 'Approver Setup',
            info: 'settings-outline',
          },
        },
        children: [
          {
            path: '',
            redirectTo: 'list',
          },
          {
            path: 'list',
            component: ApproverSetupListComponent,
            data: {breadcrumb: {skip: true}},
          },
          {
            path: 'add',
            component: ApproverSetupAddComponent,
            data: {breadcrumb: {label: 'main.add'}},
          },
          {
            path: ':approverSetupSettingId/edit',
            component: ApproverSetupEditComponent,
            data: {breadcrumb: {label: 'main.edit'}},
          },
          // {
          //   path: ':id/permission',
          //   component: RolePermissionComponent,
          //   data: {breadcrumb: {label: 'main.permission'}},
          // },
        ],
      },
      {
        path: 'period-setup',
        component: PeriodSetupComponent,
        data: {
          breadcrumb: {
            label: 'Period Setup',
            info: 'settings-outline',
          },
        },
        children: [
          {
            path: '',
            component: PeriodSetupListComponent,
          },
          {
            path: 'add',
            component: PeriodSetupAddComponent,
            data: {
              breadcrumb: {
                label: 'Add Period Setup',
                info: 'plus-outline',
              },
            },
          },
          {
            path: 'edit/:id',
            component: PeriodSetupEditComponent,
            data: {
              breadcrumb: {
                label: 'Edit Period Setup',
                info: 'edit-outline',
              },
            },
          },
        ],
      },
      {
        path: 'payment-gateway',
        component: PaymentGatewayComponent,
        data: {
          breadcrumb: {
            label: 'Payment Gateway',
            info: 'settings-outline',
          },
        },
        children: [
          {
            path: '',
            redirectTo: 'list',
          },
          {
            path: 'list',
            component: PaymentGatewayListComponent,
            data: {breadcrumb: {skip: true}},
          },
          {
            path: 'bank/:code',
            component: PaymentGatewayBankComponent,
            data: {
              breadcrumb: {
                label: 'Bank',
              },
            },
          },
          {
            path: 'va/:code/add',
            component: PaymentGatewayVaAddComponent,
            data: {
              breadcrumb: {
                label: 'Add Virtual Account Setting',
                info: 'plus-outline',
              },
            },
          },
          {
            path: 'va/:code/:value/edit',
            component: PaymentGatewayVaEditComponent,
            data: {
              breadcrumb: {
                label: 'Edit Virtual Account Setting',
                info: 'edit-outline',
              },
            },
          },
          {
            path: 'debit/:code/add',
            component: PaymentGatewayDebitAddComponent,
            data: {
              breadcrumb: {
                label: 'Add Debit Setting',
                info: 'plus-outline',
              },
            },
          },
          {
            path: 'debit/:code/:value/edit',
            component: PaymentGatewayDebitEditComponent,
            data: {
              breadcrumb: {
                label: 'Edit Debit Setting',
                info: 'edit-outline',
              },
            },
          },
        ],
      },
    ],
    data: {
      breadcrumb: {
        label: 'menu.setting.setting',
        info: 'settings-outline',
        disable: true,
      },
    },
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class SettingRoutingModule {
}
