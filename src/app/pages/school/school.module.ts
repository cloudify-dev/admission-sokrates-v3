import {NbDateFnsDateModule, NbDateFnsDateService} from '@nebular/date-fns';
import { ReportAdditionalDataListComponent } from './report-additional-data/report-additional-data-list/report-additional-data-list.component';
import { ReportAdditionalDataComponent } from './report-additional-data/report-additional-data.component';
import { ReportAdditionalDetailEditComponent } from './report-additional-detail/report-additional-detail-edit/report-additional-detail-edit.component';
import { ReportAdditionalDetailAddComponent } from './report-additional-detail/report-additional-detail-add/report-additional-detail-add.component';
import { ReportAdditionalDetailListComponent } from './report-additional-detail/report-additional-detail-list/report-additional-detail-list.component';
import { ReportAdditionalDetailComponent } from './report-additional-detail/report-additional-detail.component';
import { SelectReportAdditionalCategoryModule } from '../../@core/components/select-report-additional-category/select-report-additional-category.module';
import { ReportCardService } from '../../@core/api/report-card.service';
import { ReportAdditionalCategoryEditComponent } from './report-additional-category/report-additional-category-edit/report-additional-category-edit.component';
import { ReportAdditionalCategoryAddComponent } from './report-additional-category/report-additional-category-add/report-additional-category-add.component';
import { ReportAdditionalCategoryListComponent } from './report-additional-category/report-additional-category-list/report-additional-category-list.component';
import { ReportAdditionalCategoryComponent } from './report-additional-category/report-additional-category.component';
import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {DirectiveModule} from '../../@core/directives/directive.module';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {AlertIntroduceSokratesNextModule} from '../../@core/components/alert-introduce-sokrates-next/alert-introduce-sokrates-next.module';
import {TranslateModule} from '@ngx-translate/core';
import {NgxDatatableModule} from '@swimlane/ngx-datatable';

import {
  NbCardModule,
  NbTabsetModule,
  NbButtonModule,
  NbSelectModule,
  NbInputModule,
  NbIconModule,
  NbCheckboxModule,
  NbStepperModule,
  NbAlertModule,
  NbRadioModule,
  NbSpinnerModule,
  NbLayoutModule,
  NbFormFieldModule,
  NbToggleModule,
  NbDatepickerModule,
} from '@nebular/theme';

import {MonthSelectOptionsModule} from '../../@theme/components/select-options/month/month.module';
import {MasterAttendanceSelectOptionsModule} from '../../@theme/components/select-options/master-attendance/master-attendance.module';

// @ts-ignore
import {SchoolRoutingModule} from './school-routing.module';
import {AcademicDataComponent} from './academic-data/academic-data.component';
import {SchoolComponent} from './school.component';
import {AcademicDataPeriodComponent} from './academic-data/academic-data-period/academic-data-period.component';
import {AcademicDataSettingComponent} from './academic-data/academic-data-setting/academic-data-setting.component';
import {AcademicDataAcademicCalendarComponent} from './academic-data/academic-data-academic-calendar/academic-data-academic-calendar.component';
import {AcademicDataPeriodSetupComponent} from './academic-data/academic-data-period-setup/academic-data-period-setup.component';
import {AcademicDataSubjectComponent} from './academic-data/academic-data-subject/academic-data-subject.component';
import {AcademicDataClassComponent} from './academic-data/academic-data-class/academic-data-class.component';
import {AcademicDataSummaryComponent} from './academic-data/academic-data-summary/academic-data-summary.component';
import {SchoolLevelModule} from '../../@theme/components/select-options/school-level/school-level.module';
import {SelectSchoolModule} from '../../@theme/components/select-options/school/school.module';


// import {SubjectsViewComponent} from './subjects/subjects-view/subjects-view.component';
import {YearLevelFilteredModule} from '../../@theme/components/select-options/year-level-filtered/year-level-filtered.module';
import {AcademicYearModule} from '../../@theme/components/select-options/academic-year/academic-year.module';
import {SchoolLevelRelationModule} from '../../@theme/components/select-options/school-level-relation/school-level-relation.module';
import {SchoolLevelAndLocationFilteredModule} from '../../@theme/components/select-options/school-level-and-location-filtered/school-level-and-location-filtered.module';
import { MasterComponent } from './master/master.component';
import { MasterListComponent } from './master/master-list/master-list.component';
import {NgSelectModule} from '@ng-select/ng-select';
import { MasterAddComponent } from './master/master-add/master-add.component';
import {SweetAlert2Module} from '@sweetalert2/ngx-sweetalert2';
import { MasterSchoolLevelComponent } from './master/master-list/master-school-level/master-school-level.component';
import { MasterYearLevelComponent } from './master/master-list/master-year-level/master-year-level.component';
import { MasterPathwayComponent } from './master/master-list/master-pathway/master-pathway.component';
import { MasterPeriodComponent } from './master/master-list/master-period/master-period.component';
import { MasterAddPathwayComponent } from './master/master-add/master-add-pathway/master-add-pathway.component';
import { MasterAddPeriodComponent } from './master/master-add/master-add-period/master-add-period.component';
import { MasterAddSchoolLevelComponent } from './master/master-add/master-add-school-level/master-add-school-level.component';
import { MasterAddYearLevelComponent } from './master/master-add/master-add-year-level/master-add-year-level.component';
import { MasterEditComponent } from './master/master-edit/master-edit.component';
import { MasterEditSchoolLevelComponent } from './master/master-edit/master-edit-school-level/master-edit-school-level.component';
import { MasterEditYearLevelComponent } from './master/master-edit/master-edit-year-level/master-edit-year-level.component';
import { MasterEditPathwayComponent } from './master/master-edit/master-edit-pathway/master-edit-pathway.component';
import { MasterEditPeriodComponent } from './master/master-edit/master-edit-period/master-edit-period.component';
import {AcademicService} from '../../@core/api/academic.service';
import { ReportAdditionalCategoryAddExistingComponent } from './report-additional-category/report-additional-category-add-existing/report-additional-category-add-existing.component';
import { ScoringService } from '../../@core/api/scoring.service';
import { MasterSubjectComponent } from './master/master-list/master-subject/master-subject.component';
import { MasterAddSubjectComponent } from './master/master-add/master-add-subject/master-add-subject.component';
import { MasterEditSubjectComponent } from './master/master-edit/master-edit-subject/master-edit-subject.component';
import {SelectClassModule} from '../../@core/components/select-class/select-class.module';
import {ThemeModule} from '../../@theme/theme.module';
import {
  SelectReportAdditionalDetailModule,
} from '../../@core/components/select-report-additional-detail/select-report-additional-detail.module';

@NgModule({
  declarations: [
    SchoolComponent,
    AcademicDataComponent,
    AcademicDataSettingComponent,
    AcademicDataPeriodComponent,
    AcademicDataAcademicCalendarComponent,
    AcademicDataSubjectComponent,
    AcademicDataPeriodSetupComponent,
    AcademicDataClassComponent,
    AcademicDataSummaryComponent,
    SchoolComponent,
    MasterComponent,
    MasterListComponent,
    MasterAddComponent,
    MasterSchoolLevelComponent,
    MasterYearLevelComponent,
    MasterPathwayComponent,
    MasterPeriodComponent,
    MasterAddPathwayComponent,
    MasterAddPeriodComponent,
    MasterAddSchoolLevelComponent,
    MasterAddYearLevelComponent,
    MasterEditComponent,
    MasterEditSchoolLevelComponent,
    MasterEditYearLevelComponent,
    MasterEditPathwayComponent,
    MasterEditPeriodComponent,
    ReportAdditionalDetailComponent,
    ReportAdditionalDetailListComponent,
    ReportAdditionalDetailAddComponent,
    ReportAdditionalDetailEditComponent,
    ReportAdditionalDataComponent,
    ReportAdditionalDataListComponent,
    ReportAdditionalCategoryComponent,
    ReportAdditionalCategoryListComponent,
    ReportAdditionalCategoryAddComponent,
    ReportAdditionalCategoryAddExistingComponent,
    ReportAdditionalCategoryEditComponent,
    MasterSubjectComponent,
    MasterAddSubjectComponent,
    MasterEditSubjectComponent,
  ],
  imports: [
    CommonModule,
    SchoolRoutingModule,
    DirectiveModule,
    ReactiveFormsModule,
    AlertIntroduceSokratesNextModule,
    TranslateModule,
    NgxDatatableModule,
    NbDateFnsDateModule.forChild({
      parseOptions: {useAdditionalWeekYearTokens: true, useAdditionalDayOfYearTokens: true},
      formatOptions: {useAdditionalWeekYearTokens: true, useAdditionalDayOfYearTokens: true},
    }),
    NbCardModule,
    NbTabsetModule,
    NbButtonModule,
    NbSelectModule,
    NbInputModule,
    NbIconModule,
    NbCheckboxModule,
    NbDatepickerModule,
    NbStepperModule,

    MonthSelectOptionsModule,
    MasterAttendanceSelectOptionsModule,
    SelectReportAdditionalCategoryModule,

    NbAlertModule,
    NbRadioModule,
    NbSpinnerModule,
    NbLayoutModule,
    NbFormFieldModule,
    FormsModule,
    NbToggleModule,
    SchoolLevelModule,
    SelectSchoolModule,
    YearLevelFilteredModule,
    AcademicYearModule,
    SchoolLevelRelationModule,
    SchoolLevelAndLocationFilteredModule,
    NgSelectModule,
    SweetAlert2Module,
    SelectClassModule,
    ThemeModule,
    SelectReportAdditionalDetailModule,
  ],
  providers: [
    AcademicService,
    ScoringService,
    ReportCardService,
  ],
})
export class SchoolModule {
}
