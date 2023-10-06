import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CalendarRoutingModule } from './calendar-routing.module';
import { CalendarComponent } from './calendar.component';
import { PeriodComponent } from './period/period.component';
import { PeriodListComponent } from './period/period-list/period-list.component';
import { PeriodAddComponent } from './period/period-add/period-add.component';
import { PeriodEditComponent } from './period/period-edit/period-edit.component';
import {
  NbAlertModule,
  NbButtonModule,
  NbCardModule, NbCheckboxModule, NbDatepickerModule, NbFormFieldModule,
  NbIconModule,
  NbInputModule,
  NbSpinnerModule, NbToggleModule,
} from '@nebular/theme';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {NgxDatatableModule} from '@swimlane/ngx-datatable';
import {TranslateModule} from '@ngx-translate/core';
import {SweetAlert2Module} from '@sweetalert2/ngx-sweetalert2';
import {ColorPickerModule} from 'ngx-color-picker';
import {EventCategoryComponent} from './event-category/event-category.component';
import {EventCategoryAddComponent} from './event-category/event-category-add/event-category-add.component';
import {EventCategoryEditComponent} from './event-category/event-category-edit/event-category-edit.component';
import {EventCategoryListComponent} from './event-category/event-category-list/event-category-list.component';
import { EventCalendarComponent } from './event-calendar/event-calendar.component';
import { EventCalendarListComponent } from './event-calendar/event-calendar-list/event-calendar-list.component';
import { EventCalendarAddComponent } from './event-calendar/event-calendar-add/event-calendar-add.component';
import { EventCalendarEditComponent } from './event-calendar/event-calendar-edit/event-calendar-edit.component';
import {AcademicYearModule} from '../../@theme/components/select-options/academic-year/academic-year.module';
import {YearLevelFilteredModule} from '../../@theme/components/select-options/year-level-filtered/year-level-filtered.module';
import {SchoolLevelAndLocationFilteredModule} from '../../@theme/components/select-options/school-level-and-location-filtered/school-level-and-location-filtered.module';
import {SelectEventCategoryModule} from '../../@theme/components/select-options/select-event-category/select-event-category.module';
import {CalendarModule as AngularCalendarModule, CalendarMonthModule} from 'angular-calendar';
import { SchoolCalendarComponent } from './school-calendar/school-calendar.component';
import { SchoolCalendarViewComponent } from './school-calendar/school-calendar-view/school-calendar-view.component';
import {NbDateFnsDateModule} from '@nebular/date-fns';

@NgModule({
  declarations: [
    CalendarComponent,
    PeriodComponent,
    PeriodListComponent,
    PeriodAddComponent,
    PeriodEditComponent,
    EventCategoryComponent,
    EventCategoryAddComponent,
    EventCategoryEditComponent,
    EventCategoryListComponent,
    EventCalendarComponent,
    EventCalendarListComponent,
    EventCalendarAddComponent,
    EventCalendarEditComponent,
    SchoolCalendarComponent,
    SchoolCalendarViewComponent,
  ],
  imports: [
    CommonModule,
    CalendarRoutingModule,
    NbButtonModule,
    NbCardModule,
    NbInputModule,
    FormsModule,
    ReactiveFormsModule,
    NgxDatatableModule,
    TranslateModule,
    NbAlertModule,
    NbSpinnerModule,
    SweetAlert2Module,
    NbIconModule,
    NbFormFieldModule,
    ColorPickerModule,
    AcademicYearModule,
    YearLevelFilteredModule,
    SchoolLevelAndLocationFilteredModule,
    NbCheckboxModule,
    SelectEventCategoryModule,
    NbToggleModule,
    AngularCalendarModule,
    CalendarMonthModule,
    NbDateFnsDateModule.forChild({
      parseOptions: {useAdditionalWeekYearTokens: true, useAdditionalDayOfYearTokens: true},
      formatOptions: {useAdditionalWeekYearTokens: true, useAdditionalDayOfYearTokens: true},
    }),
    NbDatepickerModule,
  ],
})

export class CalendarModule { }
