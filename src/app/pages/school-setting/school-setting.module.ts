import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SweetAlert2Module } from '@sweetalert2/ngx-sweetalert2';
import { SchoolSettingRoutingModule } from './school-setting-routing.module';
import { SchoolSettingComponent } from './school-setting.component';
import { SchoolSettingListComponent } from './school-setting-list/school-setting-list.component';
import { SchoolSettingListAcademicComponent } from './school-setting-list/school-setting-list-academic/school-setting-list-academic.component';
import {AlertIntroduceSokratesNextModule} from '../../@core/components/alert-introduce-sokrates-next/alert-introduce-sokrates-next.module';
import {
  NbAlertModule,
  NbButtonModule,
  NbCardModule,
  NbFormFieldModule,
  NbIconModule,
  NbInputModule,
  NbListModule,
  NbSelectModule,
  NbSpinnerModule,
  NbStepperModule,
  NbRouteTabsetModule,
  NbCheckboxModule,
  NbRadioModule,
  NbToggleModule,
  NbTabsetModule, NbDatepickerModule,
} from '@nebular/theme';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {TranslateModule} from '@ngx-translate/core';
import {NgxDatatableModule} from '@swimlane/ngx-datatable';
import {AcademicService} from '../../@core/api/academic.service';
import {DirectiveModule} from '../../@core/directives/directive.module';
import {PathwayModule} from '../../@theme/components/select-options/pathway/pathway.module';
import {SchoolLevelModule} from '../../@theme/components/select-options/school-level/school-level.module';
import {YearLevelModule} from '../../@theme/components/select-options/year-level/year-level.module';
import {SchoolLocationModule} from '../../@theme/components/select-options/school-location/school-location.module';
import {SelectSchoolModule} from '../../@theme/components/select-options/school/school.module';
import {AcademicYearModule} from '../../@theme/components/select-options/academic-year/academic-year.module';
import {SchoolLevelAndLocationFilteredModule} from '../../@theme/components/select-options/school-level-and-location-filtered/school-level-and-location-filtered.module';

import {SchoolSettingFormComponent} from './school-setting-form/school-setting-form.component';
import {AcademicDataPeriodComponent} from './school-setting-form/academic-data-period/academic-data-period.component';
import {AcademicDataSettingComponent} from './school-setting-form/academic-data-setting/academic-data-setting.component';
import {AcademicDataAcademicCalendarComponent} from './school-setting-form/academic-data-academic-calendar/academic-data-academic-calendar.component';
import {AcademicDataPeriodSetupComponent} from './school-setting-form/academic-data-period-setup/academic-data-period-setup.component';
import {AcademicDataSubjectComponent} from './school-setting-form/academic-data-subject/academic-data-subject.component';
import {AcademicDataClassComponent} from './school-setting-form/academic-data-class/academic-data-class.component';
import {AcademicDataSummaryComponent} from './school-setting-form/academic-data-summary/academic-data-summary.component';
import {SchoolSettingAcademicEditComponent} from './school-setting-academic-edit/school-setting-academic-edit.component';
import { SchoolSettingListSubjectComponent } from './school-setting-list/school-setting-list-subject/school-setting-list-subject.component';
import {YearLevelFilteredModule} from '../../@theme/components/select-options/year-level-filtered/year-level-filtered.module';
import { SchoolSettingSubjectEditComponent } from './school-setting-subject-edit/school-setting-subject-edit.component';
import { SchoolSettingSubjectAddComponent } from './school-setting-subject-add/school-setting-subject-add.component';
import { SchoolSettingSubjectAddFromExistingComponent } from './school-setting-subject-add-from-existing/school-setting-subject-add-from-existing.component';
import {NgSelectModule} from '@ng-select/ng-select';
import {ThemeModule} from '../../@theme/theme.module';
import {YearLevelFilteredGroupBySchoolLevelModule} from '../../@theme/components/select-options/year-level-filtered-group-by-school-level/year-level-filtered-group-by-school-level.module';
import {NbDateFnsDateModule} from '@nebular/date-fns';

@NgModule({
  declarations: [
    SchoolSettingComponent,
    SchoolSettingListComponent,
    SchoolSettingListAcademicComponent,
    SchoolSettingFormComponent,
    AcademicDataPeriodComponent,
    AcademicDataSettingComponent,
    AcademicDataAcademicCalendarComponent,
    AcademicDataPeriodSetupComponent,
    AcademicDataSubjectComponent,
    AcademicDataClassComponent,
    AcademicDataSummaryComponent,
    SchoolSettingAcademicEditComponent,
    SchoolSettingListSubjectComponent,
    SchoolSettingSubjectEditComponent,
    SchoolSettingSubjectAddComponent,
    SchoolSettingSubjectAddFromExistingComponent,
  ],
  imports: [
    CommonModule,
    SchoolSettingRoutingModule,
    NgxDatatableModule,
    AlertIntroduceSokratesNextModule,
    NbAlertModule,
    NbCardModule,
    NbButtonModule,
    NbFormFieldModule,
    NbInputModule,
    NbIconModule,
    ReactiveFormsModule,
    TranslateModule,
    DirectiveModule,
    NbSpinnerModule,
    NbListModule,
    NbSelectModule,
    NbCheckboxModule,
    NbRadioModule,
    NbToggleModule,
    NbTabsetModule,
    FormsModule,
    NbStepperModule,
    PathwayModule,
    SchoolLevelModule,
    YearLevelModule,
    SchoolLocationModule,
    SelectSchoolModule,
    SweetAlert2Module,
    NbRouteTabsetModule,
    AcademicYearModule,
    SchoolLevelAndLocationFilteredModule,
    YearLevelFilteredModule,
    NgSelectModule,
    ThemeModule,
    YearLevelFilteredGroupBySchoolLevelModule,
    NbDateFnsDateModule.forChild({
      parseOptions: {useAdditionalWeekYearTokens: true, useAdditionalDayOfYearTokens: true},
      formatOptions: {useAdditionalWeekYearTokens: true, useAdditionalDayOfYearTokens: true},
    }),
    NbDatepickerModule,
  ],
  providers: [
    AcademicService,
  ],
})
export class SchoolSettingModule { }
