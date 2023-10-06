import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import {CalendarComponent} from './calendar.component';
import {PeriodComponent} from './period/period.component';
import {PeriodListComponent} from './period/period-list/period-list.component';
import {PeriodEditComponent} from './period/period-edit/period-edit.component';
import {PeriodAddComponent} from './period/period-add/period-add.component';
import {EventCategoryComponent} from './event-category/event-category.component';
import {EventCategoryListComponent} from './event-category/event-category-list/event-category-list.component';
import {EventCategoryEditComponent} from './event-category/event-category-edit/event-category-edit.component';
import {EventCategoryAddComponent} from './event-category/event-category-add/event-category-add.component';
import {EventCalendarComponent} from './event-calendar/event-calendar.component';
import {EventCalendarListComponent} from './event-calendar/event-calendar-list/event-calendar-list.component';
import {EventCalendarAddComponent} from './event-calendar/event-calendar-add/event-calendar-add.component';
import {EventCalendarEditComponent} from './event-calendar/event-calendar-edit/event-calendar-edit.component';
import {SchoolCalendarComponent} from './school-calendar/school-calendar.component';
import {SchoolCalendarViewComponent} from './school-calendar/school-calendar-view/school-calendar-view.component';

const routes: Routes = [
  {
    path: '',
    component: CalendarComponent,
    data: {
      breadcrumb: {
        label: 'Calendar',
        info: 'calendar-outline',
      },
    },
    children: [
      {
        path: 'school-calendar',
        component: SchoolCalendarComponent,
        data: {
          breadcrumb: {
            label: 'School Calendar',
          },
        },
        children: [
          {
            path: '',
            component: SchoolCalendarViewComponent,
          },
          {
            path: 'view',
            component: SchoolCalendarViewComponent,
          },
        ],
      },
      {
        path: 'event-calendar',
        component: EventCalendarComponent,
        data: {
          breadcrumb: {
            label: 'Event Calendar',
          },
        },
        children: [
          {
            path: '',
            component: EventCalendarListComponent,
          },
          {
            path: 'list',
            component: EventCalendarListComponent,
          },
          {
            path: 'add',
            component: EventCalendarAddComponent,
            data: {
              breadcrumb: {
                label: 'main.add',
              },
            },
          },
          {
            path: ':event_calendar_id/edit',
            component: EventCalendarEditComponent,
            data: {
              breadcrumb: {
                label: 'main.edit',
              },
            },
          },
        ],
      },
      {
        path: 'period',
        component: PeriodComponent,
        children: [
          {
            path: '',
            component: PeriodListComponent,
          },
          {
            path: ':period_id/edit',
            component: PeriodEditComponent,
          },
          {
            path: 'add',
            component: PeriodAddComponent,
          },
        ],
      },
      {
        path: 'event-category',
        component: EventCategoryComponent,
        data: {
          breadcrumb: {
            label: 'Event Category',
            info: 'home',
          },
        },
        children: [
          {
            path: '',
            component: EventCategoryListComponent,
          },
          {
            path: 'list',
            component: EventCategoryListComponent,
          },
          {
            path: ':event_category_id/edit',
            component: EventCategoryEditComponent,
            data: {
              breadcrumb: {
                label: 'Edit Event Category',
                info: 'edit-outline',
              },
            },
          },
          {
            path: 'add',
            component: EventCategoryAddComponent,
            data: {
              breadcrumb: {
                label: 'Add Event Category',
                info: 'plus-outline',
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
export class CalendarRoutingModule { }
