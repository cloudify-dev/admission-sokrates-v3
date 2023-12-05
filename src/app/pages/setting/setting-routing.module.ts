import {NgModule} from '@angular/core';
import {Routes, RouterModule} from '@angular/router';
import {SettingComponent} from './setting.component';
import {AccountComponent} from './account/account.component';

const routes: Routes = [
  {
    path: '',
    component: SettingComponent,
    children: [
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
