import { SweetAlert2Module } from '@sweetalert2/ngx-sweetalert2';
import {FinanceRoutingModule} from './finance-routing.module';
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
import {NgModule} from '@angular/core';
import {FinanceComponent} from './finance.component';
import {RouterModule} from '@angular/router';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {NgxDatatableModule} from '@swimlane/ngx-datatable';
import {CommonModule} from '@angular/common';
import {TranslateModule} from '@ngx-translate/core';
import { NgSelectModule } from '@ng-select/ng-select';
import {SettingSchoolFeeComponent} from './setting-school-fee/setting-school-fee.component';
import {SchoolLocationModule} from '../../@theme/components/select-options/school-location/school-location.module';
import {SelectSchoolModule} from '../../@theme/components/select-options/school/school.module';
import {
  SchoolLevelAndLocationFilteredModule,
} from '../../@theme/components/select-options/school-level-and-location-filtered/school-level-and-location-filtered.module';
import {DirectiveModule} from '../../@core/directives/directive.module';
import {
  AlertIntroduceSokratesNextModule,
} from '../../@core/components/alert-introduce-sokrates-next/alert-introduce-sokrates-next.module';
import {SchoolLevelModule} from '../../@theme/components/select-options/school-level/school-level.module';
import {
  SettingSchoolFeeAddComponent,
} from './setting-school-fee/setting-school-fee-add/setting-school-fee-add.component';
import {AcademicYearModule} from '../../@theme/components/select-options/academic-year/academic-year.module';
import {YearLevelModule} from '../../@theme/components/select-options/year-level/year-level.module';
import {SelectClassModule} from '../../@core/components/select-class/select-class.module';
import {
    YearLevelFilteredModule,
} from '../../@theme/components/select-options/year-level-filtered/year-level-filtered.module';
import {NgbDatepickerModule} from '@ng-bootstrap/ng-bootstrap';
import {FinanceService} from '../../@core/api/finance.service';
import { PaymentCategoryService } from '../../@core/api/payment-category.service';
import {StudentDataModule} from '../../@theme/components/select-options/student/student.module';
import {
  SettingSchoolFeeListComponent,
} from './setting-school-fee/setting-school-fee-list/setting-school-fee-list.component';
import {
  YearLevelFilteredGroupBySchoolLevelModule,
} from '../../@theme/components/select-options/year-level-filtered-group-by-school-level/year-level-filtered-group-by-school-level.module';
import {FinanceCategoryModule} from '../../@theme/components/select-options/finance-category/finance-category.module';
import {FinanceStatusModule} from '../../@theme/components/select-options/finance-status/finance-status.module';
import { SettingSchoolFeeEditComponent } from './setting-school-fee/setting-school-fee-edit/setting-school-fee-edit.component';
import {SchoolFeeApprovalComponent} from './school-fee-approval/school-fee-approval.component';
import { SchoolFeeApprovalListComponent } from './school-fee-approval/school-fee-approval-list/school-fee-approval-list.component';
import { SchoolFeeTransactionComponent } from './school-fee-transaction/school-fee-transaction.component';
import { SchoolFeeTransactionListComponent } from './school-fee-transaction/school-fee-transaction-list/school-fee-transaction-list.component';


@NgModule({
  declarations: [
    FinanceComponent,
    SettingSchoolFeeComponent,
    SettingSchoolFeeAddComponent,
    SettingSchoolFeeListComponent,
    SettingSchoolFeeEditComponent,
    SchoolFeeApprovalComponent,
    SchoolFeeApprovalListComponent,
    SchoolFeeTransactionComponent,
    SchoolFeeTransactionListComponent,
  ],
  imports: [
    NbDatepickerModule,
    RouterModule,
    FinanceRoutingModule,
    CommonModule,
    SchoolLocationModule,
    SelectSchoolModule,
    SchoolLevelAndLocationFilteredModule,
    DirectiveModule,
    ReactiveFormsModule,
    AlertIntroduceSokratesNextModule,
    TranslateModule,
    NbCardModule,
    NbButtonModule,
    DirectiveModule,
    NbFormFieldModule,
    NbInputModule,
    NbIconModule,
    NbSpinnerModule,
    NbAlertModule,
    ReactiveFormsModule,
    TranslateModule,
    NbSelectModule,
    NgSelectModule,
    NbContextMenuModule,
    FormsModule,
    NgxDatatableModule,
    NbStepperModule,
    NbCalendarModule,
    NbDatepickerModule,
    NbCheckboxModule,
    NbTabsetModule,
    NbAccordionModule,
    NbToggleModule,
    NbRouteTabsetModule,
    NbToastrModule,
    NbIconModule,
    NbTooltipModule,
    SweetAlert2Module,
    SchoolLevelModule,
    AcademicYearModule,
    YearLevelModule,
    SelectClassModule,
    YearLevelFilteredModule,
    NgbDatepickerModule,
    StudentDataModule,
    NbTimepickerModule,
    YearLevelFilteredGroupBySchoolLevelModule,
    FinanceCategoryModule,
    FinanceStatusModule,
  ],
  providers: [
    FinanceService,
    PaymentCategoryService,
  ],
})
export class FinanceModule {
}
