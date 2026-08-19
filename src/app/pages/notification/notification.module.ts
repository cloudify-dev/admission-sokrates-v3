import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NbCardModule, NbIconModule, NbButtonModule, NbSpinnerModule } from '@nebular/theme';
import { RouterModule } from '@angular/router';
import { ThemeModule } from '../../@theme/theme.module';

import { NotificationComponent } from './notification.component';
import { NotificationListComponent } from './notification-list/notification-list.component';
import { NotificationRoutingModule } from './notification-routing.module';

@NgModule({
  declarations: [
    NotificationComponent,
    NotificationListComponent,
  ],
  imports: [
    CommonModule,
    NotificationRoutingModule,
    ThemeModule,
    RouterModule,
    NbCardModule,
    NbIconModule,
    NbButtonModule,
    NbSpinnerModule,
  ],
})
export class NotificationModule {}
