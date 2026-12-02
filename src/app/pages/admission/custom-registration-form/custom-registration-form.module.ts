import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CustomRegistrationFormRoutingModule } from './custom-registration-form-routing.module';
import { AdmissionSharedModule } from '../admission-shared.module';

// CKEditor
import { CKEditorModule } from '@ckeditor/ckeditor5-angular';

// Date
import { NbDateFnsDateModule } from '@nebular/date-fns';
import { NbTooltipModule } from '@nebular/theme';

// Additional modules
import { SelectBatchAuthlessModule } from '../../../@core/components/select-batch-authless/select-batch-authless.module';
import { SelectSchoolLevelRelationAuthlessModule } from '../../../@core/components/select-school-level-relation-authless/select-school-level-relation-authless.module';
import { SelectYearLevelBatchQuotaAuthlessModule } from '../../../@core/components/select-year-level-batch-quota-authless/select-year-level-batch-quota-authless.module';
import { SelectMasterDiscountModule } from '../../../@core/components/select-master-discount/select-master-discount.module';
import { SelectCustomFormModule } from '../../../@core/components/select-custom-form/select-custom-form.module';
import { AdditionalCategoryModule } from '../../../@theme/components/select-options/additional-category/additional-category.module';

// Components
import { CustomRegistrationFormComponent } from './custom-registration-form.component';
import { CustomRegistrationFormListComponent } from './custom-registration-form-list/custom-registration-form-list.component';
import { CustomRegistrationFormAddComponent } from './custom-registration-form-add/custom-registration-form-add.component';
import { CustomRegistrationFormEditComponent } from './custom-registration-form-edit/custom-registration-form-edit.component';

// Form components
import { CustomParentProfileFormComponent } from './custom-registration-form-add/custom-parent-profile-form/custom-parent-profile-form.component';
import { CustomFatherParentFormComponent } from './custom-registration-form-add/custom-parent-profile-form/custom-form-template/custom-father-parent-form/custom-father-parent-form.component';
import { CustomMotherParentFormComponent } from './custom-registration-form-add/custom-parent-profile-form/custom-form-template/custom-mother-parent-form/custom-mother-parent-form.component';
import { CustomGuardianParentFormComponent } from './custom-registration-form-add/custom-parent-profile-form/custom-form-template/custom-guardian-parent-form/custom-guardian-parent-form.component';
import { CustomStudentProfileFormComponent } from './custom-registration-form-add/custom-student-profile-form/custom-student-profile-form.component';
import { CustomSiblingProfileFormComponent } from './custom-registration-form-add/custom-sibling-profile-form/custom-sibling-profile-form.component';
import { SchoolLocationMultiSelectComponent } from './school-location-multi-select/school-location-multi-select.component';
import { SelectMultipleSchoolLocationModule } from '../../../@core/components/select-multiple-school-location/select-multiple-school-location.module';

@NgModule({
  declarations: [
    CustomRegistrationFormComponent,
    CustomRegistrationFormListComponent,
    CustomRegistrationFormAddComponent,
    CustomRegistrationFormEditComponent,
    CustomParentProfileFormComponent,
    CustomFatherParentFormComponent,
    CustomMotherParentFormComponent,
    CustomGuardianParentFormComponent,
    CustomStudentProfileFormComponent,
    CustomSiblingProfileFormComponent,
    SchoolLocationMultiSelectComponent,
  ],
  imports: [
    CustomRegistrationFormRoutingModule,
    AdmissionSharedModule,
    CKEditorModule,
    NbTooltipModule,
    NbDateFnsDateModule.forChild({
      parseOptions: { useAdditionalWeekYearTokens: true, useAdditionalDayOfYearTokens: true },
      formatOptions: { useAdditionalWeekYearTokens: true, useAdditionalDayOfYearTokens: true },
    }),
    SelectBatchAuthlessModule,
    SelectSchoolLevelRelationAuthlessModule,
    SelectYearLevelBatchQuotaAuthlessModule,
    SelectMasterDiscountModule,
    SelectCustomFormModule,
    AdditionalCategoryModule,
    SelectMultipleSchoolLocationModule,
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class CustomRegistrationFormModule {}

