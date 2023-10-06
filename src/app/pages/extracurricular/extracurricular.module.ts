import {MasterCoachEditHistoryComponent} from './master-coach/master-coach-edit-history/master-coach-edit-history';
import {MasterCoachAddHistoryComponent} from './master-coach/master-coach-add-history/master-coach-add-history.component';
import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';

import {ExtracurricularRoutingModule} from './extracurricular-routing.module';
import {ExtracurricularComponent} from './extracurricular.component';
import {MasterCategoryAddComponent} from './master-category/master-category-add/master-category-add.component';
import {MasterCategoryEditComponent} from './master-category/master-category-edit/master-category-edit.component';
import {MasterCategoryComponent} from './master-category/master-category.component';
import {MasterCategoryListComponent} from './master-category/master-category-list/master-category-list.component';
import {MasterCoachComponent} from './master-coach/master-coach.component';


import {
  NbAccordionModule,
  NbAlertModule,
  NbButtonModule,
  NbCardModule,
  NbCheckboxModule,
  NbContextMenuModule,
  NbDatepickerModule,
  NbFormFieldModule,
  NbIconModule,
  NbInputModule,
  NbOptionModule,
  NbSelectModule,
  NbSpinnerModule,
  NbStepperModule,
  NbTabsetModule,
  NbTimepickerModule,
  NbToastrModule,
  NbToggleModule,
  NbTooltipModule,
} from '@nebular/theme';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {NgxDatatableModule} from '@swimlane/ngx-datatable';
import {TranslateModule} from '@ngx-translate/core';
import {SelectSchoolModule} from '../../@theme/components/select-options/school/school.module';
import {MasterCoachProfileComponent} from './master-coach/master-coach-profile/master-coach-profile.component';
import {MasterCoachEditComponent} from './master-coach/master-coach-edit/master-coach-edit.component';
import {MasterCoachAddComponent} from './master-coach/master-coach-add/master-coach-add.component';
import {MasterCoachListComponent} from './master-coach/master-coach-list/master-coach-list.component';
import {MasterExtracurricularComponent} from './master-extracurricular/master-extracurricular.component';
import {MasterExtracurricularListComponent} from './master-extracurricular/master-extracurricular-list/master-extracurricular-list.component';
import {MasterExtracurricularEditComponent} from './master-extracurricular/master-extracurricular-edit/master-extracurricular-edit.component';
import {MasterExtracurricularAddComponent} from './master-extracurricular/master-extracurricular-add/master-extracurricular-add.component';
import {ExtracurricularService} from '../../@core/api/extracurricular.service';
import {SweetAlert2Module} from '@sweetalert2/ngx-sweetalert2';
import {SchoolLevelModule} from '../../@theme/components/select-options/school-level/school-level.module';
import {ExtracurricularRuleAddComponent} from './extracurricular-rule/extracurricular-rule-add/extracurricular-rule-add.component';
import {ExtracurricularRuleEditComponent} from './extracurricular-rule/extracurricular-rule-edit/extracurricular-rule-edit.component';
import {ExtracurricularRuleListComponent} from './extracurricular-rule/extracurricular-rule-list/extracurricular-rule-list.component';
import {ExtracurricularRuleComponent} from './extracurricular-rule/extracurricular-rule.component';
import {SchoolLocationModule} from '../../@theme/components/select-options/school-location/school-location.module';
import {SchoolLevelAndLocationFilteredModule} from '../../@theme/components/select-options/school-level-and-location-filtered/school-level-and-location-filtered.module';
import {YearLevelFilteredModule} from '../../@theme/components/select-options/year-level-filtered/year-level-filtered.module';
import {NgSelectModule} from '@ng-select/ng-select';
import {AttendanceComponent} from './attendance/attendance.component';
import {AttendanceListComponent} from './attendance/attendance-list/attendance-list.component';
import {AttendanceEntryComponent} from './attendance/attendance-entry/attendance-entry.component';
import {AttendanceEditComponent} from './attendance/attendance-edit/attendance-edit.component';
import {DropzoneModule} from 'ngx-dropzone-wrapper';
import {ThemeModule} from '../../@theme/theme.module';

import {ScheduleFormComponent} from './master-extracurricular/master-extracurricular-add/master-extracurricular-form-template/schedule-form/schedule-form.component';
import {AlertIntroduceSokratesNextModule} from '../../@core/components/alert-introduce-sokrates-next/alert-introduce-sokrates-next.module';
import {AttendanceAndScoreFormComponent} from './master-extracurricular/master-extracurricular-add/master-extracurricular-form-template/attendance-and-score-form/attendance-and-score-form.component';
import {ActivityAndFeeFormComponent} from './master-extracurricular/master-extracurricular-add/master-extracurricular-form-template/activity-and-fee-form/activity-and-fee-form.component';
import {ParticipantFormComponent} from './master-extracurricular/master-extracurricular-add/master-extracurricular-form-template/participant-form/participant-form.component';
import {ScheduleFormEditComponent} from './master-extracurricular/master-extracurricular-edit/master-extracurricular-form-template/schedule-form-edit/schedule-form-edit.component';
import {AttendanceAndScoreFormEditComponent} from './master-extracurricular/master-extracurricular-edit/master-extracurricular-form-template/attendance-and-score-form-edit/attendance-and-score-form-edit.component';
import {ActivityAndFeeFormEditComponent} from './master-extracurricular/master-extracurricular-edit/master-extracurricular-form-template/activity-and-fee-form-edit/activity-and-fee-form-edit.component';
import {ParticipantFormEditComponent} from './master-extracurricular/master-extracurricular-edit/master-extracurricular-form-template/participant-form-edit/participant-form-edit.component';
import {PersonnelService} from '../../@core/api/personnel.service';
import {MasterExtracurricularCopyFromExistingComponent} from './master-extracurricular/master-extracurricular-copy-from-existing/master-extracurricular-copy-from-existing.component';
import {ClassSelectOptionsModule} from '../../@theme/components/select-options/class/class.module';
import {OnlineRegistrationListComponent} from './online-registration/online-registration-list/online-registration-list.component';
import {OnlineRegistrationComponent} from './online-registration/online-registration.component';
import {ImageCropperModule} from 'ngx-image-cropper';
import {ReligionModule} from '../../@theme/components/select-options/religion/religion.module';
import {NationalityModule} from '../../@theme/components/select-options/nationality/nationality.module';
import {CountryModule} from '../../@theme/components/select-options/country/country.module';
import {ProvinceModule} from '../../@theme/components/select-options/province/province.module';
import {FileService} from '../../@core/utils/file.service';
import {AcademicYearModule} from '../../@theme/components/select-options/academic-year/academic-year.module';
import {SelectExtracurricularComponent} from '../../@theme/components/select-options/select-extracurricular/select-extracurricular.component';
import {SelectExculCategoryModule} from '../../@core/components/select-excul-category/select-excul-category.module';
import {SelectClassModule} from '../../@core/components/select-class/select-class.module';
import {NbDateFnsDateModule} from '@nebular/date-fns';
import { RegistrationOnlineComponent } from './registration-online/registration-online.component';
import { RegistrationOnlineListComponent } from './registration-online/registration-online-list/registration-online-list.component';

@NgModule({
  declarations: [
    ExtracurricularComponent,
    MasterCategoryAddComponent,
    MasterCategoryEditComponent,
    MasterCategoryComponent,
    MasterCategoryListComponent,
    MasterCoachComponent,
    MasterCoachListComponent,
    MasterCoachProfileComponent,
    MasterCoachAddComponent,
    MasterExtracurricularComponent,
    MasterExtracurricularListComponent,
    MasterExtracurricularAddComponent,
    MasterExtracurricularEditComponent,
    MasterExtracurricularCopyFromExistingComponent,
    MasterCoachAddHistoryComponent,
    MasterCoachEditComponent,
    MasterCoachEditHistoryComponent,
    AttendanceComponent,
    AttendanceListComponent,
    AttendanceEntryComponent,
    AttendanceEditComponent,
    ExtracurricularRuleComponent,
    ExtracurricularRuleAddComponent,
    ExtracurricularRuleEditComponent,
    ExtracurricularRuleListComponent,
    ScheduleFormComponent,
    AttendanceAndScoreFormComponent,
    ActivityAndFeeFormComponent,
    ParticipantFormComponent,
    ScheduleFormEditComponent,
    AttendanceAndScoreFormEditComponent,
    ActivityAndFeeFormEditComponent,
    ParticipantFormEditComponent,
    OnlineRegistrationComponent,
    OnlineRegistrationListComponent,
    SelectExtracurricularComponent,
    RegistrationOnlineComponent,
    RegistrationOnlineListComponent,
  ],
  imports: [
    CommonModule,
    ExtracurricularRoutingModule,
    NbButtonModule,
    NbCardModule,
    NbInputModule,
    FormsModule,
    ReactiveFormsModule,
    NgxDatatableModule,
    TranslateModule,
    NbAlertModule,
    NbFormFieldModule,
    NbIconModule,
    SelectSchoolModule,
    NbSelectModule,
    NbToggleModule,
    NbOptionModule,
    NbTabsetModule,
    NbToastrModule,
    NbDatepickerModule,
    NbSpinnerModule,
    SweetAlert2Module,
    SchoolLocationModule,
    NbCheckboxModule,
    SchoolLevelAndLocationFilteredModule,
    YearLevelFilteredModule,
    NgSelectModule,
    NbStepperModule,
    ImageCropperModule,
    NbTooltipModule,
    ReligionModule,
    NationalityModule,
    CountryModule,
    ProvinceModule,
    NbAccordionModule,
    SchoolLevelModule,
    NbTimepickerModule,
    AcademicYearModule,
    AlertIntroduceSokratesNextModule,
    NbContextMenuModule,
    ClassSelectOptionsModule,
    NbSpinnerModule,
    NbCardModule,
    NgSelectModule,
    DropzoneModule,
    ThemeModule,
    NbStepperModule,
    SchoolLevelAndLocationFilteredModule,
    SelectExculCategoryModule,
    SelectClassModule,
    SelectClassModule,
    NbDateFnsDateModule.forRoot({
      parseOptions: { useAdditionalWeekYearTokens: true, useAdditionalDayOfYearTokens: true },
      formatOptions: { useAdditionalWeekYearTokens: true, useAdditionalDayOfYearTokens: true },
    }),
  ],
  providers: [
    FileService,
    ExtracurricularService,
    PersonnelService,
  ],
})
export class ExtracurricularModule {
}
