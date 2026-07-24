import { RouterModule, Routes } from '@angular/router';
import { NgModule } from '@angular/core';
import { NotificationComponent } from './notification.component';
import { NotificationListComponent } from './notification-list/notification-list.component';

const routes: Routes = [
  {
    path: '',
    component: NotificationComponent,
    children: [
      {
        path: '',
        component: NotificationListComponent,
        data: { breadcrumb: { label: 'Notifications', info: 'bell-outline' } },
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class NotificationRoutingModule {}
