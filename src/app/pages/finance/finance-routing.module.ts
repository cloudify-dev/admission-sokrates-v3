import {NgModule} from '@angular/core';
import {Routes, RouterModule} from '@angular/router';
import {FinanceComponent} from './finance.component';
import {SettingSchoolFeeComponent} from './setting-school-fee/setting-school-fee.component';
import {
  SettingSchoolFeeAddComponent,
} from './setting-school-fee/setting-school-fee-add/setting-school-fee-add.component';
import {
  SettingSchoolFeeListComponent,
} from './setting-school-fee/setting-school-fee-list/setting-school-fee-list.component';
import {
  SettingSchoolFeeEditComponent,
} from './setting-school-fee/setting-school-fee-edit/setting-school-fee-edit.component';
import {SchoolFeeApprovalComponent} from './school-fee-approval/school-fee-approval.component';
import {
  SchoolFeeApprovalListComponent,
} from './school-fee-approval/school-fee-approval-list/school-fee-approval-list.component';
import {SchoolFeeTransactionComponent} from './school-fee-transaction/school-fee-transaction.component';
import {
  SchoolFeeTransactionListComponent,
} from './school-fee-transaction/school-fee-transaction-list/school-fee-transaction-list.component';


const routes: Routes = [
  {
    path: '',
    component: FinanceComponent,
    data: {breadcrumb: {
      label: 'finance',
      info: 'book-open-outline',
      }},
    children: [
      {
        path: 'setting-school-fee',
        component: SettingSchoolFeeComponent,
        children: [
          {
            path: '',
            component: SettingSchoolFeeListComponent,
            data: {
              breadcrumb: {
                label: '',
              },
            },
          },
          {
            path: 'add',
            component: SettingSchoolFeeAddComponent,
            data: {
              breadcrumb: {
                label: 'add',
              },
            },
          },
          {
            path: 'edit/:id',
            component: SettingSchoolFeeEditComponent,
            data: {
              breadcrumb: {
                label: 'edit',
              },
            },
          },
        ],
      },
      {
        path: 'school-fee-approval',
        component: SchoolFeeApprovalComponent,
        children: [
          {
            path: '',
            component: SchoolFeeApprovalListComponent,
            data: {
              breadcrumb: {
                label: '',
              },
            },
          },
        ],
      },
      {
        path: 'school-fee-transaction',
        component: SchoolFeeTransactionComponent,
        children: [
          {
            path: '',
            component: SchoolFeeTransactionListComponent,
            data: {
              breadcrumb: {
                label: '',
              },
            },
          },
        ],
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class FinanceRoutingModule {
}
