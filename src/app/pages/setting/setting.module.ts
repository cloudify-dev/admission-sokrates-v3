import { YearLevelModule } from '../../@theme/components/select-options/year-level/year-level.module';
import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {SweetAlert2Module} from '@sweetalert2/ngx-sweetalert2';
import {SettingRoutingModule} from './setting-routing.module';
import {SettingComponent} from './setting.component';
import {NgxDatatableModule} from '@swimlane/ngx-datatable';
import {
  NbAlertModule,
  NbButtonModule,
  NbCardModule,
  NbFormFieldModule,
  NbIconModule,
  NbInputModule,
  NbOptionModule,
  NbSelectModule,
  NbAutocompleteModule,
  NbSpinnerModule,
  NbContextMenuModule,
  NbStepperModule,
  NbCalendarModule,
  NbDatepickerModule,
  NbCheckboxModule,
  NbTabsetModule,
  NbAccordionModule,
  NbToggleModule,
  NbRouteTabsetModule,
  NbDialogModule,
  NbToastrModule, NbTooltipModule, NbDatepicker, NbTimepickerModule,
} from '@nebular/theme';

import {DirectiveModule} from '../../@core/directives/directive.module';
import {AlertIntroduceSokratesNextModule} from '../../@core/components/alert-introduce-sokrates-next/alert-introduce-sokrates-next.module';
import {TranslateModule} from '@ngx-translate/core';
import { AccountComponent } from './account/account.component';
import { ChangePasswordComponent } from './account/change-password/change-password.component';
import { PersonalInfoComponent } from './account/personal-info/personal-info.component';

import {MasterReportCardSelectOptionsModule} from '../../@theme/components/select-options/master-report-card/master-report-card.module';
import {FontAwesomeModule} from '@fortawesome/angular-fontawesome';
import {ImageCropperModule} from 'ngx-image-cropper';
import {FileService} from '../../@core/utils/file.service';
import { ReportCardService } from '../../@core/api/report-card.service';
import { PaymentCategoryService } from '../../@core/api/payment-category.service';

import { AcademicYearModule } from '../../@theme/components/select-options/academic-year/academic-year.module';
import { SchoolLevelAndLocationFilteredModule } from '../../@theme/components/select-options/school-level-and-location-filtered/school-level-and-location-filtered.module';
import { YearLevelFilteredModule } from '../../@theme/components/select-options/year-level-filtered/year-level-filtered.module';
import {SchoolLevelAndLocationModule} from '../../@theme/components/select-options/school-level-and-location/school-level-and-location.module';
import {NgSelectModule} from '@ng-select/ng-select';

import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {AcademicService} from '../../@core/api/academic.service';
import { PathwayModule } from '../../@theme/components/select-options/pathway/pathway.module';

import { PdfViewerModule } from 'ng2-pdf-viewer';
import {PeriodSetupModule} from '../../@theme/components/select-options/period-setup/period-setup.module';
import {
    YearLevelFilteredGroupBySchoolLevelModule,
} from '../../@theme/components/select-options/year-level-filtered-group-by-school-level/year-level-filtered-group-by-school-level.module';
import {SettingService} from '../../@core/api/setting.service';
import {NbDateFnsDateModule} from '@nebular/date-fns';
import {ThemeModule} from '../../@theme/theme.module';
import { PaymentGatewayService } from '../../@core/api/payment-gateway.service';

// import { PaymentGatewaySettingComponent } from './payment-gateway/payment-gateway-setting/payment-gateway-setting.component';
import {RoleModule} from '../../@theme/components/select-options/role/role.module';

// import { PaymentGatewaySettingComponent } from './payment-gateway/payment-gateway-setting/payment-gateway-setting.component';


@NgModule({
  declarations: [
    SettingComponent,
    AccountComponent,
    ChangePasswordComponent,
    PersonalInfoComponent,
  ],
  imports: [
    CommonModule,
    SettingRoutingModule,
    NgxDatatableModule,
    NbButtonModule,
    DirectiveModule,
    NbCardModule,
    NbFormFieldModule,
    NbInputModule,
    NbIconModule,
    NbToggleModule,
    NbSpinnerModule,
    NbAlertModule,
    NbSelectModule,
    NbCheckboxModule,
    AlertIntroduceSokratesNextModule,
    TranslateModule,
    NbTabsetModule,
    MasterReportCardSelectOptionsModule,
    FontAwesomeModule,
    NbTooltipModule,
    ImageCropperModule,
    SweetAlert2Module,
    AcademicYearModule,
    SchoolLevelAndLocationFilteredModule,
    YearLevelModule,
    YearLevelFilteredModule,
    SchoolLevelAndLocationModule,
    PathwayModule,
    NgSelectModule,
    NbDateFnsDateModule.forChild({
      parseOptions: {useAdditionalWeekYearTokens: true, useAdditionalDayOfYearTokens: true},
      formatOptions: {useAdditionalWeekYearTokens: true, useAdditionalDayOfYearTokens: true},
    }),
    FormsModule,
    PeriodSetupModule,
    PdfViewerModule,
    NbDatepickerModule,
    NbTimepickerModule,
    YearLevelFilteredGroupBySchoolLevelModule,
    ThemeModule,

    NbOptionModule,
    NbAutocompleteModule,
    NbContextMenuModule,
    NbStepperModule,
    NbCalendarModule,
    NbAccordionModule,
    NbRouteTabsetModule,
    NbDialogModule,
    NbToastrModule,
    RoleModule,
    ReactiveFormsModule,
  ],
  providers: [
    FileService,
    ReportCardService,
    PaymentCategoryService,
    AcademicService,
    SettingService,
    PaymentGatewayService,
  ],
})
export class SettingModule {
}
