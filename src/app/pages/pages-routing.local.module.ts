import { RouterModule, Routes } from '@angular/router';
import { NgModule } from '@angular/core';

import { PagesComponent } from './pages.component';
import { AuthGuard } from '../@core/guards/auth.guard';
import { PagesGuard } from '../@core/guards/pages.guard';

const routes: Routes = [
  {
    path: '',
    component: PagesComponent,
    canActivate: [PagesGuard],
    canActivateChild: [AuthGuard],
    children: [
      {
        path: '',
        redirectTo: 'admission',
        pathMatch: 'full',
      },
      {
        path: 'admission',
        loadChildren: () => import('./admission/admission.module')
          .then(m => m.AdmissionModule),
        data: {
          breadcrumb: {
            skip: true,
          },
        },
      },
      {
        path: 'setting',
        loadChildren: () => import('./setting/setting.module')
          .then(m => m.SettingModule),
      },
      {
        path: 'notification',
        loadChildren: () => import('./notification/notification.module')
          .then(m => m.NotificationModule),
        data: { breadcrumb: { label: 'Notifications', info: 'bell-outline' } },
      },
    ],
    data: {
      breadcrumb: {
        label: 'Admission',
        info: 'home-outline',
      },
    },
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PagesRoutingModule {}
