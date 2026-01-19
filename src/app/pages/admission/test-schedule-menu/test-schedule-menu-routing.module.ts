import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TestScheduleMenuComponent } from './test-schedule-menu.component';
import { TestScheduleMenuListComponent } from './test-schedule-menu-list/test-schedule-menu-list.component';
import { TestScheduleMenuAddComponent } from './test-schedule-menu-add/test-schedule-menu-add.component';
import { TestScheduleMenuAddV2Component } from './test-schedule-menu-add -v2/test-schedule-menu-add-v2.component';
import { TestScheduleMenuEditComponent } from './test-schedule-menu-edit/test-schedule-menu-edit.component';

const routes: Routes = [
  {
    path: '',
    component: TestScheduleMenuComponent,
    children: [
      {
        path: '',
        component: TestScheduleMenuListComponent,
        data: {
          breadcrumb: {
            label: 'menu.admission.test_schedule',
            info: 'clipboard-outline',
          },
        },
      },
      {
        path: 'add',
        component: TestScheduleMenuAddComponent,
        data: {
          breadcrumb: {
            label: 'other.menu_admission.test_schedule.add.title',
            info: 'plus-outline',
          },
        },
      },
      {
        path: 'add-v2',
        component: TestScheduleMenuAddV2Component,
        data: {
          breadcrumb: {
            label: 'other.menu_admission.test_schedule.add.title-v2',
            info: 'plus-outline',
          },
        },
      },
      {
        path: ':schedule_id/edit',
        component: TestScheduleMenuEditComponent,
        data: {
          breadcrumb: {
            label: 'other.menu_admission.test_schedule.list.edit_test_schedule',
            info: 'edit-outline',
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
export class TestScheduleMenuRoutingModule {}

