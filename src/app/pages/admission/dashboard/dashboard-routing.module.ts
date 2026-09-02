import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// Dashboard
import { DashboardComponent } from './dashboard/dashboard.component';
import { DashboardListComponent } from './dashboard/dashboard-list/dashboard-list.component';

const routes: Routes = [
  {
    path: '',
    component: DashboardComponent,
    data: {
      breadcrumb: {
        label: 'menu.admission.dashboard',
        info: 'file-text-outline',
      },
    },
    children: [
      {
        path: '',
        component: DashboardListComponent,
        data: {
          breadcrumb: {
            label: 'menu.admission.dashboard',
            info: 'file-text-outline',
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
export class DashboardRoutingModule {}
