import { ApproverSetupAddComponent } from './approver-setup/approver-setup-add/approver-setup-add.component';
import { YearLevelModule } from '../../@theme/components/select-options/year-level/year-level.module';
import { ApproverSetupEditComponent } from './approver-setup/approver-setup-edit/approver-setup-edit.component';
import { ApproverSetupListComponent } from './approver-setup/approver-setup-list/approver-setup-list.component';
import { ApproverSetupComponent } from './approver-setup/approver-setup.component';
import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {SweetAlert2Module} from '@sweetalert2/ngx-sweetalert2';
import {SettingRoutingModule} from './setting-routing.module';
import {SettingComponent} from './setting.component';
import {RoleListComponent} from './role/role-list/role-list.component';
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
import {ReportCardSettingComponent} from './report-card/report-card.component';
import {ReportCardSettingListComponent} from './report-card/report-card-list/report-card-list.component';
import {ReportCardSettingAddComponent} from './report-card/report-card-add/report-card-add.component';
import {ReportCardSettingEditComponent} from './report-card/report-card-edit/report-card-edit.component';
import {RoleAddComponent} from './role/role-add/role-add.component';
import {RoleComponent} from './role/role.component';
import {ReactiveFormsModule} from '@angular/forms';
import {RoleEditComponent} from './role/role-edit/role-edit.component';
import {UserComponent} from './user/user.component';
import {UserListComponent} from './user/user-list/user-list.component';
import {UserAddComponent} from './user/user-add/user-add.component';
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

import { FormsModule } from '@angular/forms';
import { RolePermissionComponent } from './role/role-permission/role-permission.component';
import { UserRoleComponent } from './user/user-role/user-role.component';
import {AcademicService} from '../../@core/api/academic.service';
import { PathwayModule } from '../../@theme/components/select-options/pathway/pathway.module';

import { PdfViewerModule } from 'ng2-pdf-viewer';
import { PeriodSetupComponent } from './period-setup/period-setup.component';
import { PeriodSetupAddComponent } from './period-setup/period-setup-add/period-setup-add.component';
import { PeriodSetupListComponent } from './period-setup/period-setup-list/period-setup-list.component';
import {PeriodSetupModule} from '../../@theme/components/select-options/period-setup/period-setup.module';
import {
    YearLevelFilteredGroupBySchoolLevelModule,
} from '../../@theme/components/select-options/year-level-filtered-group-by-school-level/year-level-filtered-group-by-school-level.module';
import { PeriodSetupEditComponent } from './period-setup/period-setup-edit/period-setup-edit.component';
import {SettingService} from '../../@core/api/setting.service';
import {NbDateFnsDateModule} from '@nebular/date-fns';
import {ThemeModule} from '../../@theme/theme.module';
import { PaymentGatewayComponent } from './payment-gateway/payment-gateway.component';
import { PaymentGatewayService } from '../../@core/api/payment-gateway.service';
import { PaymentGatewayListComponent } from './payment-gateway/payment-gateway-list/payment-gateway-list.component';
import { PaymentGatewayBankComponent } from './payment-gateway/payment-gateway-bank/payment-gateway-bank.component';
import { PaymentGatewayVaAddComponent } from './payment-gateway/payment-gateway-va-add/payment-gateway-va-add.component';
import { PaymentGatewayDebitAddComponent } from './payment-gateway/payment-gateway-debit-add/payment-gateway-debit-add.component';
import { PaymentGatewayVaEditComponent } from './payment-gateway/payment-gateway-va-edit/payment-gateway-va-edit.component';
import { PaymentGatewayDebitEditComponent } from './payment-gateway/payment-gateway-debit-edit/payment-gateway-debit-edit.component';
import { PaymentGatewayBankVaComponent } from './payment-gateway/payment-gateway-bank/payment-gateway-bank-va/payment-gateway-bank-va.component';
import { PaymentGatewayBankDebitComponent } from './payment-gateway/payment-gateway-bank/payment-gateway-bank-debit/payment-gateway-bank-debit.component';

// import { PaymentGatewaySettingComponent } from './payment-gateway/payment-gateway-setting/payment-gateway-setting.component';


import { PaymentCategoryComponent } from './payment-category/payment-category.component';
import { PaymentCategoryListComponent } from './payment-category/payment-category-list/payment-category-list.component';
import { PaymentCategoryAddComponent } from './payment-category/payment-category-add/payment-category-add.component';
import { PaymentCategorySettingEditComponent } from './payment-category/payment-category-edit/payment-category-edit.component';
import {RoleModule} from '../../@theme/components/select-options/role/role.module';

// import { PaymentGatewaySettingComponent } from './payment-gateway/payment-gateway-setting/payment-gateway-setting.component';


@NgModule({
  declarations: [
    SettingComponent,
    ReportCardSettingComponent,
    ReportCardSettingListComponent,
    ReportCardSettingAddComponent,
    ReportCardSettingEditComponent,
    RoleListComponent,
    RoleAddComponent,
    RoleComponent,
    RoleEditComponent,
    UserComponent,
    UserListComponent,
    UserAddComponent,
    AccountComponent,
    ChangePasswordComponent,
    PersonalInfoComponent,
    RolePermissionComponent,
    UserRoleComponent,
    ApproverSetupComponent,
    ApproverSetupListComponent,
    ApproverSetupEditComponent,
    ApproverSetupAddComponent,
    PeriodSetupComponent,
    PeriodSetupAddComponent,
    PeriodSetupListComponent,
    PeriodSetupEditComponent,

    PaymentCategoryComponent,
    PaymentCategoryListComponent,
    PaymentCategoryAddComponent,
    PaymentCategorySettingEditComponent,

    PaymentGatewayComponent,
    // PaymentGatewaySettingComponent,
    PaymentGatewayListComponent,

    PaymentGatewayComponent,
    PaymentGatewayListComponent,
    PaymentGatewayBankComponent,
    PaymentGatewayVaAddComponent,
    PaymentGatewayDebitAddComponent,
    PaymentGatewayVaEditComponent,
    PaymentGatewayDebitEditComponent,
    PaymentGatewayBankVaComponent,
    PaymentGatewayBankDebitComponent,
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
    ReactiveFormsModule,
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
