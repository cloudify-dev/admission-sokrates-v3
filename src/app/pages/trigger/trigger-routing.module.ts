import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {TriggerComponent} from './trigger.component';
import {TriggerListComponent} from './trigger-list/trigger-list.component';

const routes: Routes = [
  {
    path: '',
    component: TriggerComponent,
    data: {
      breadcrumb: {
        label: 'menu.trigger',
        info: 'file-text-outline',
      },
    },
    children: [
      {
        path: '',
        component: TriggerListComponent,
        data: {
          breadcrumb: {
            label: 'Trigger',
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
export class TriggerRoutingModule {}
