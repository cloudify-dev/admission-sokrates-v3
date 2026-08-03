import { NgModule } from '@angular/core';
import { ProgressBarModule } from 'angular-progress-bar';
import { NgxDropzoneModule } from 'ngx-dropzone';
import { DropzoneModule } from 'ngx-dropzone-wrapper';
import { NgApexchartsModule } from 'ng-apexcharts';
import { QrCodeModule } from 'ng-qrcode';
import { NgxScannerQrcodeModule } from 'ngx-scanner-qrcode';
import { NbDateFnsDateModule } from '@nebular/date-fns';
import { CKEditorModule } from '@ckeditor/ckeditor5-angular';
import { NgIconsModule } from '@ng-icons/core';
import { HeroUsers, HeroExclamationCircle } from '@ng-icons/heroicons';
import { FeatherAirplay, FeatherPlus, FeatherUserPlus, FeatherDownload } from '@ng-icons/feather-icons';

// Routing & Shared
import { AdmissionRoutingModule } from './admission-routing.module';
import { AdmissionSharedModule } from './admission-shared.module';
import { CandidateModule } from './candidate/candidate.module';

// Services
import { CkeditorService } from '../../@core/utils/ckeditor.service';
import { AdmissionService } from '../../@core/api/admission.service';
import { AttendanceService } from '../../@core/api/attendance.service';
import { PaymentCategoryService } from '../../@core/api/payment-category.service';

// Components (only components used in AdmissionModule routes)
import { AdmissionComponent } from './admission.component';

// Public Registration Components (used in non-lazy routes)
import { CandidateV2AddExternalComponent } from './candidate-v2/candidate-v2-add/candidate-v2-add-external/candidate-v2-add-external.component';
import { CandidateV2AddExternalRegisterPpdbComponent } from './candidate-v2/candidate-v2-add/candidate-v2-add-external-register-ppdb/candidate-v2-add-external-register-ppdb.component';

// PPDB Form Components (used by CandidateV2AddExternalRegisterPpdbComponent)
import { ParentProfileRegisterPpdbFormComponent } from './candidate-v2/candidate-v2-add/candidate-v2-add-external-register-ppdb/candidate-v2-add-external-register-ppdb-form-template/parent-profile-register-ppdb-form/parent-profile-register-ppdb-form.component';
import { StudentProfileRegisterPpdbFormComponent } from './candidate-v2/candidate-v2-add/candidate-v2-add-external-register-ppdb/candidate-v2-add-external-register-ppdb-form-template/student-profile-register-ppdb-form/student-profile-register-ppdb-form.component';
import { SiblingProfileRegisterPpdbFormComponent } from './candidate-v2/candidate-v2-add/candidate-v2-add-external-register-ppdb/candidate-v2-add-external-register-ppdb-form-template/sibling-profile-register-ppdb-form/sibling-profile-register-ppdb-form.component';
import { FatherParentRegisterPpdbFormComponent } from './candidate-v2/candidate-v2-add/candidate-v2-add-external-register-ppdb/candidate-v2-add-external-register-ppdb-form-template/parent-profile-register-ppdb-form/form-template/father-parent-register-ppdb-form/father-parent-register-ppdb-form.component';
import { GuardianParentRegisterPpdbFormComponent } from './candidate-v2/candidate-v2-add/candidate-v2-add-external-register-ppdb/candidate-v2-add-external-register-ppdb-form-template/parent-profile-register-ppdb-form/form-template/guardian-parent-register-ppdb-form/guardian-parent-register-ppdb-form.component';
import { MotherParentRegisterPpdbFormComponent } from './candidate-v2/candidate-v2-add/candidate-v2-add-external-register-ppdb/candidate-v2-add-external-register-ppdb-form-template/parent-profile-register-ppdb-form/form-template/mother-parent-register-ppdb-form/mother-parent-register-ppdb-form.component';

// External Form Components (used by CandidateV2AddExternalComponent)
import { ParentProfileFormV2Component } from './candidate-v2/candidate-v2-add/candidate-v2-add-external/candidate-v2-add-external-form-template/parent-profile-form-v2/parent-profile-form.component';
import { FatherParentFormV2Component } from './candidate-v2/candidate-v2-add/candidate-v2-add-external/candidate-v2-add-external-form-template/parent-profile-form-v2/form-template/father-parent-form/father-parent-form.component';
import { MotherParentFormV2Component } from './candidate-v2/candidate-v2-add/candidate-v2-add-external/candidate-v2-add-external-form-template/parent-profile-form-v2/form-template/mother-parent-form/mother-parent-form.component';
import { GuardianParentFormV2Component } from './candidate-v2/candidate-v2-add/candidate-v2-add-external/candidate-v2-add-external-form-template/parent-profile-form-v2/form-template/guardian-parent-form/guardian-parent-form.component';
import { StudentProfileFormV2Component } from './candidate-v2/candidate-v2-add/candidate-v2-add-external/candidate-v2-add-external-form-template/student-profile-form-v2/student-profile-form.component';
import { SiblingProfileFormV2Component } from './candidate-v2/candidate-v2-add/candidate-v2-add-external/candidate-v2-add-external-form-template/sibling-profile-form-v2/sibling-profile-form.component';
import { FinalPaymentListComponent } from './final-payment-report/final-payment-report-list/final-payment-report-list.component';
import { FinalPaymentReportComponent } from './final-payment-report/final-payment-report.component';
import { AdmissionFinalPaymentExportExcelModule } from '../../@core/components/admission-final-payment-export-excel/admission-final-payment-export-excel.module';

import { AdditionalCategoryModule } from '../../@theme/components/select-options/additional-category/additional-category.module';
import { SelectBatchStepModule } from '../../@core/components/select-batch-step/select-batch-step.module';

@NgModule({
  declarations: [
    AdmissionComponent,
    // External registration components (used in public routes)
    CandidateV2AddExternalComponent,
    CandidateV2AddExternalRegisterPpdbComponent,
    // External form components
    ParentProfileFormV2Component,
    FatherParentFormV2Component,
    MotherParentFormV2Component,
    GuardianParentFormV2Component,
    StudentProfileFormV2Component,
    SiblingProfileFormV2Component,
    // PPDB form components
    ParentProfileRegisterPpdbFormComponent,
    StudentProfileRegisterPpdbFormComponent,
    SiblingProfileRegisterPpdbFormComponent,
    FatherParentRegisterPpdbFormComponent,
    GuardianParentRegisterPpdbFormComponent,
    MotherParentRegisterPpdbFormComponent,
    FinalPaymentReportComponent,
    FinalPaymentListComponent,
  ],
  providers: [CkeditorService, AdmissionService, AttendanceService, PaymentCategoryService],
  imports: [
    // Routing
    AdmissionRoutingModule,

    // Shared Module (contains all common Angular, Nebular, and Sokrates modules)
    AdmissionSharedModule,

    // Additional modules needed for public registration forms
    CKEditorModule,
    ProgressBarModule,
    NgxDropzoneModule,
    DropzoneModule,
    QrCodeModule,
    NgxScannerQrcodeModule,
    NgApexchartsModule,
    NbDateFnsDateModule.forChild({
      parseOptions: { useAdditionalWeekYearTokens: true, useAdditionalDayOfYearTokens: true },
      formatOptions: { useAdditionalWeekYearTokens: true, useAdditionalDayOfYearTokens: true },
    }),
    NgIconsModule.withIcons({
      HeroUsers,
      HeroExclamationCircle,
      FeatherAirplay,
      FeatherPlus,
      FeatherUserPlus,
      FeatherDownload,
    }),

    // Legacy Candidate Module (for StoreComponent)
    CandidateModule,
    SelectBatchStepModule,
    AdditionalCategoryModule,
    AdmissionFinalPaymentExportExcelModule,
  ],
})
export class AdmissionModule {}

// trigger admission module: Ariel 28 April 2025
// Restructured with lazy loading modules - Phase 2 Implementation
