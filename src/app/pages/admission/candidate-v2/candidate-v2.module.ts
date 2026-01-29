import { NgModule } from '@angular/core';
import { CandidateV2RoutingModule } from './candidate-v2-routing.module';
import { AdmissionSharedModule } from '../admission-shared.module';

// CKEditor
import { CKEditorModule } from '@ckeditor/ckeditor5-angular';

// Date
import { NbDateFnsDateModule } from '@nebular/date-fns';

// Additional modules needed for Candidate V2
import { SelectBatchModule } from '../../../@core/components/select-batch/select-batch.module';
import { SelectBatchAuthlessModule } from '../../../@core/components/select-batch-authless/select-batch-authless.module';
import { SelectSchoolLevelRelationAuthlessModule } from '../../../@core/components/select-school-level-relation-authless/select-school-level-relation-authless.module';
import { SelectYearLevelBatchQuotaAuthlessModule } from '../../../@core/components/select-year-level-batch-quota-authless/select-year-level-batch-quota-authless.module';
import { SelectMasterDiscountModule } from '../../../@core/components/select-master-discount/select-master-discount.module';
import { AdmissionCandidateExportExcelModule } from '../../../@core/components/admission-candidate-export-excel/admission-candidate-export-excel.module';
import { AdmissionCandidateGenerateNisModule } from '../../../@core/components/admission-candidate-generate-nis/admission-candidate-generate-nis.module';
import { AdmissionCandidateAllowGenerateNisModule } from '../../../@core/components/admission-candidate-allow-generate-nis/admission-candidate-allow-generate-nis.module';
import { AdmissionCandidatePaymentDetailModule } from '../../../@core/components/admission-candidate-payment-detail/admission-candidate-payment-detail.module';
import { AdmissionCandidatePaymentDetailV2Module } from '../../../@core/components/admission-candidate-payment-detail-v2/admission-candidate-payment-detail-v2.module';
import { AdmissionCandidateDiscountApprovalModule } from '../../../@core/components/admission-candidate-discount-approval/admission-candidate-discount-approval.module';
import { AdmissionCandidateUploadExternalModule } from '../../../@core/components/admission-candidate-upload-external/admission-candidate-upload-external.module';
import { SelectCustomFormModule } from '../../../@core/components/select-custom-form/select-custom-form.module';
import { AdditionalCategoryModule } from '../../../@theme/components/select-options/additional-category/additional-category.module';
import { DestinationSchoolModule } from '../../../@theme/components/select-options/destination-school/destination-school.module';
import { ThemeModule } from '../../../@theme/theme.module';

// Icons
import { NgIconsModule } from '@ng-icons/core';
import { HeroUsers, HeroExclamationCircle } from '@ng-icons/heroicons';
import { FeatherAirplay, FeatherPlus, FeatherUserPlus, FeatherDownload } from '@ng-icons/feather-icons';

// Components
import { CandidateV2Component } from './candidate-v2.component';
import { CandidateV2ListComponent } from './candidate-v2-list/candidate-v2-list.component';
import { CandidateV2AddInternalComponent } from './candidate-v2-add/candidate-v2-add-internal/candidate-v2-add-internal.component';
// Note: CandidateV2AddExternalComponent and CandidateV2AddExternalRegisterPpdbComponent
// are declared in AdmissionModule because they're used in public routes

// List components
import { AllCandidateV2Component } from './candidate-v2-list/all-candidate-v2/all-candidate-v2.component';
import { CanceledV2Component } from './candidate-v2-list/canceled-v2/canceled-v2.component';
import { CompletedV2Component } from './candidate-v2-list/completed-v2/completed-v2.component';
import { FinalPaymentV2Component } from './candidate-v2-list/final-payment-v2/final-payment-v2.component';
import { RegistrationPaymentV2Component } from './candidate-v2-list/registration-payment-v2/registration-payment-v2.component';
import { RegistrationV2Component } from './candidate-v2-list/registration-v2/registration-v2.component';
import { StoreV2Component } from './candidate-v2-list/store-v2/store-v2.component';
import { TestResultV2Component } from './candidate-v2-list/test-result-v2/test-result-v2.component';
import { TestScheduleV2Component } from './candidate-v2-list/test-schedule-v2/test-schedule-v2.component';
import { NbTooltipModule } from '@nebular/theme';

// Note: External form components (ParentProfileFormV2, StudentProfileFormV2, etc.)
// are declared in AdmissionModule because they're used by CandidateV2AddExternalComponent
// which is in public routes (not lazy-loaded)

// Note: PPDB Form components are also declared in AdmissionModule
// because they're used in public routes (registration/ppdb)

@NgModule({
  declarations: [
    // Main components
    CandidateV2Component,
    CandidateV2ListComponent,
    CandidateV2AddInternalComponent,
    // Note: CandidateV2AddExternalComponent and PPDB components are in AdmissionModule
    // because they are used in public routes (not lazy-loaded)

    // List components
    AllCandidateV2Component,
    CanceledV2Component,
    CompletedV2Component,
    FinalPaymentV2Component,
    RegistrationPaymentV2Component,
    RegistrationV2Component,
    StoreV2Component,
    TestResultV2Component,
    TestScheduleV2Component,

    // Note: External form components are in AdmissionModule
    // because they're used by CandidateV2AddExternalComponent (public route)
  ],
  imports: [
    CandidateV2RoutingModule,
    AdmissionSharedModule,
    CKEditorModule,
    ThemeModule,
    NbDateFnsDateModule.forChild({
      parseOptions: { useAdditionalWeekYearTokens: true, useAdditionalDayOfYearTokens: true },
      formatOptions: { useAdditionalWeekYearTokens: true, useAdditionalDayOfYearTokens: true },
    }),
    NbTooltipModule,

    // Sokrates modules
    SelectBatchModule,
    SelectBatchAuthlessModule,
    SelectSchoolLevelRelationAuthlessModule,
    SelectYearLevelBatchQuotaAuthlessModule,
    SelectMasterDiscountModule,
    SelectCustomFormModule,
    AdditionalCategoryModule,
    DestinationSchoolModule,

    // Admission components
    AdmissionCandidateExportExcelModule,
    AdmissionCandidateGenerateNisModule,
    AdmissionCandidateAllowGenerateNisModule,
    AdmissionCandidatePaymentDetailModule,
    AdmissionCandidatePaymentDetailV2Module,
    AdmissionCandidateDiscountApprovalModule,
    AdmissionCandidateUploadExternalModule,

    // Icons
    NgIconsModule.withIcons({
      FeatherAirplay,
      HeroUsers,
      FeatherPlus,
      FeatherUserPlus,
      FeatherDownload,
      HeroExclamationCircle,
    }),
  ],
})
export class CandidateV2Module {}
