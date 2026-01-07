import { NgModule } from '@angular/core';
import {ProgressBarModule} from 'angular-progress-bar';
import {NgxDropzoneModule} from 'ngx-dropzone';
import { CommonModule } from '@angular/common';
import { AdmissionRoutingModule } from './admission-routing.module';
import { AdmissionComponent } from './admission.component';
import { BatchComponent } from './batch/batch.component';
import { AgreementComponent } from './agreement/agreement.component';
import { AgreementListComponent } from './agreement/agreement-list/agreement-list.component';
import { BatchListComponent } from './batch/batch-list/batch-list.component';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {
  NbAlertModule,
  NbButtonModule,
  NbCardModule,
  NbCheckboxModule,
  NbContextMenuModule,
  NbDatepickerModule,
  NbFormFieldModule,
  NbIconModule,
  NbInputModule,
  NbRadioModule,
  NbSearchModule,
  NbSpinnerModule,
  NbStepperModule,
  NbTabsetModule,
  NbTimepickerModule,
  NbToggleModule,
} from '@nebular/theme';
import {NgxDatatableModule} from '@swimlane/ngx-datatable';
import {TranslateModule} from '@ngx-translate/core';
import {SweetAlert2Module} from '@sweetalert2/ngx-sweetalert2';
import { BatchAddComponent } from './batch/batch-add/batch-add.component';
import { AcademicYearModule } from '../../@theme/components/select-options/academic-year/academic-year.module';
import { AcademicYearCurrentModule } from '../../@theme/components/select-options/academic-year-current/academic-year-current.module';
import { SchoolLevelAndLocationFilteredModule } from '../../@theme/components/select-options/school-level-and-location-filtered/school-level-and-location-filtered.module';
import { NgSelectModule } from '@ng-select/ng-select';
import { CKEditorModule } from '@ckeditor/ckeditor5-angular';
import { BatchEditComponent } from './batch/batch-edit/batch-edit.component';
import { DirectiveModule } from '../../@core/directives/directive.module';
import { SchoolLocationModule } from '../../@theme/components/select-options/school-location/school-location.module';
import { AlertIntroduceSokratesNextModule } from '../../@core/components/alert-introduce-sokrates-next/alert-introduce-sokrates-next.module';
import { TestAttendanceComponent } from './test-attendance/test-attendance.component';
import { TestAttendanceListComponent } from './test-attendance/test-attendance-list/test-attendance-list.component';
import { TestAttendanceQrcodeComponent } from './test-attendance/test-attendance-qrcode/test-attendance-qrcode.component';
import { TestScoreComponent } from './test-score/test-score.component';
import { TestScoreListComponent } from './test-score/test-score-list/test-score-list.component';
import { TestScoreInputComponent } from './test-score/test-score-input/test-score-input.component';
import { NgApexchartsModule } from 'ng-apexcharts';
import { DropzoneModule } from 'ngx-dropzone-wrapper';
import { NbDateFnsDateModule } from '@nebular/date-fns';
import { SchoolLevelRelationModule } from '../../@theme/components/select-options/school-level-relation/school-level-relation.module';
import { YearLevelFilteredModule } from '../../@theme/components/select-options/year-level-filtered/year-level-filtered.module';
import { YearLevelModule } from '../../@theme/components/select-options/year-level/year-level.module';
import { SelectBatchModule } from '../../@core/components/select-batch/select-batch.module';
import { SelectCriteriaModule } from '../../@core/components/select-criteria/select-criteria.module';
import { StudentDataModule } from '../../@theme/components/select-options/student/student.module';
import { NationalityModule } from '../../@theme/components/select-options/nationality/nationality.module';
import { ReligionModule } from '../../@theme/components/select-options/religion/religion.module';
import { RoomModule } from '../../@theme/components/select-options/room/room.module';
import { SelectAssessmentModule } from '../../@core/components/select-assessment/select-assessment.module';
import { CkeditorService } from '../../@core/utils/ckeditor.service';
import { AdmissionService } from '../../@core/api/admission.service';
import { AttendanceService } from '../../@core/api/attendance.service';
import { AdmissionFeeTransactionComponent } from './admission-fee-transaction/admission-fee-transaction.component';
import { AdmissionFeeTransactionListComponent } from './admission-fee-transaction/admission-fee-transaction-list/admission-fee-transaction-list.component';
import { QrCodeModule } from 'ng-qrcode';
import { NgxScannerQrcodeModule } from 'ngx-scanner-qrcode';
import { InternalParentComponent } from './internal-parent/internal-parent.component';
import { AdmissionCandidatePaymentDetailModule } from '../../@core/components/admission-candidate-payment-detail/admission-candidate-payment-detail.module';
import { SelectSchoolLevelRelationAuthlessModule } from '../../@core/components/select-school-level-relation-authless/select-school-level-relation-authless.module';
import { ThemeModule } from '../../@theme/theme.module';
import { PaymentCategoryService } from '../../@core/api/payment-category.service';
import { StoreComponent } from './candidate/candidate-list/store/store.component';
import { SelectBatchAuthlessModule } from '../../@core/components/select-batch-authless/select-batch-authless.module';
import { SelectProvinceModule } from '../../@theme/components/select-options/select-province/select-province.module';
import { SelectRegencyModule } from '../../@theme/components/select-options/select-regency/select-regency.module';
import { SelectSubdistrictModule } from '../../@theme/components/select-options/select-subdistrict/select-subdistrict.module';
import { SelectVillageModule } from '../../@theme/components/select-options/select-village/select-village.module';
import { NgIconsModule } from '@ng-icons/core';
import { HeroUsers, HeroExclamationCircle } from '@ng-icons/heroicons';
import { FeatherAirplay, FeatherPlus, FeatherUserPlus, FeatherDownload } from '@ng-icons/feather-icons';
import { SelectYearLevelBatchQuotaAuthlessModule } from '../../@core/components/select-year-level-batch-quota-authless/select-year-level-batch-quota-authless.module';
import { SelectMasterDiscountModule } from '../../@core/components/select-master-discount/select-master-discount.module';
import { AdmissionCandidateDiscountApprovalModule } from '../../@core/components/admission-candidate-discount-approval/admission-candidate-discount-approval.module';
import { AdmissionCandidateExportExcelModule } from '../../@core/components/admission-candidate-export-excel/admission-candidate-export-excel.module';
import { FinalPaymentListComponent } from './final-payment-report/final-payment-report-list/final-payment-report-list.component';
import { FinalPaymentReportComponent } from './final-payment-report/final-payment-report.component';
import { AdmissionFinalPaymentExportExcelModule } from '../../@core/components/admission-final-payment-export-excel/admission-final-payment-export-excel.module';
import { AdmissionFeeTransactionExportExcelModule } from '../../@core/components/admission-fee-transaction-export-excel/admission-fee-transaction-export-excel.module';
import { AdmissionFeeTransactionV2ListComponent } from './admission-fee-transaction-v2/admission-fee-transaction-v2-list/admission-fee-transaction-v2-list.component';
import { AdmissionFeeTransactionV2Component } from './admission-fee-transaction-v2/admission-fee-transaction-v2.component';
import { CandidateV2AddExternalComponent } from './candidate-v2/candidate-v2-add/candidate-v2-add-external/candidate-v2-add-external.component';
import { CandidateV2AddExternalRegisterPpdbComponent } from './candidate-v2/candidate-v2-add/candidate-v2-add-external-register-ppdb/candidate-v2-add-external-register-ppdb.component';
import { ParentProfileRegisterPpdbFormComponent } from './candidate-v2/candidate-v2-add/candidate-v2-add-external-register-ppdb/candidate-v2-add-external-register-ppdb-form-template/parent-profile-register-ppdb-form/parent-profile-register-ppdb-form.component';
import { StudentProfileRegisterPpdbFormComponent } from './candidate-v2/candidate-v2-add/candidate-v2-add-external-register-ppdb/candidate-v2-add-external-register-ppdb-form-template/student-profile-register-ppdb-form/student-profile-register-ppdb-form.component';
import { SiblingProfileRegisterPpdbFormComponent } from './candidate-v2/candidate-v2-add/candidate-v2-add-external-register-ppdb/candidate-v2-add-external-register-ppdb-form-template/sibling-profile-register-ppdb-form/sibling-profile-register-ppdb-form.component';
import { FatherParentRegisterPpdbFormComponent } from './candidate-v2/candidate-v2-add/candidate-v2-add-external-register-ppdb/candidate-v2-add-external-register-ppdb-form-template/parent-profile-register-ppdb-form/form-template/father-parent-register-ppdb-form/father-parent-register-ppdb-form.component';
import { GuardianParentRegisterPpdbFormComponent } from './candidate-v2/candidate-v2-add/candidate-v2-add-external-register-ppdb/candidate-v2-add-external-register-ppdb-form-template/parent-profile-register-ppdb-form/form-template/guardian-parent-register-ppdb-form/guardian-parent-register-ppdb-form.component';
import { MotherParentRegisterPpdbFormComponent } from './candidate-v2/candidate-v2-add/candidate-v2-add-external-register-ppdb/candidate-v2-add-external-register-ppdb-form-template/parent-profile-register-ppdb-form/form-template/mother-parent-register-ppdb-form/mother-parent-register-ppdb-form.component';

// External form components (for CandidateV2AddExternalComponent)
import { ParentProfileFormV2Component } from './candidate-v2/candidate-v2-add/candidate-v2-add-external/candidate-v2-add-external-form-template/parent-profile-form-v2/parent-profile-form.component';
import { FatherParentFormV2Component } from './candidate-v2/candidate-v2-add/candidate-v2-add-external/candidate-v2-add-external-form-template/parent-profile-form-v2/form-template/father-parent-form/father-parent-form.component';
import { MotherParentFormV2Component } from './candidate-v2/candidate-v2-add/candidate-v2-add-external/candidate-v2-add-external-form-template/parent-profile-form-v2/form-template/mother-parent-form/mother-parent-form.component';
import { GuardianParentFormV2Component } from './candidate-v2/candidate-v2-add/candidate-v2-add-external/candidate-v2-add-external-form-template/parent-profile-form-v2/form-template/guardian-parent-form/guardian-parent-form.component';
import { StudentProfileFormV2Component } from './candidate-v2/candidate-v2-add/candidate-v2-add-external/candidate-v2-add-external-form-template/student-profile-form-v2/student-profile-form.component';
import { SiblingProfileFormV2Component } from './candidate-v2/candidate-v2-add/candidate-v2-add-external/candidate-v2-add-external-form-template/sibling-profile-form-v2/sibling-profile-form.component';

import { AdditionalCategoryModule } from '../../@theme/components/select-options/additional-category/additional-category.module';
import { SelectBatchStepModule } from '../../@core/components/select-batch-step/select-batch-step.module';

@NgModule({
  declarations: [
    AdmissionComponent,
    AdmissionFeeTransactionComponent,
    AdmissionFeeTransactionV2Component,
    AdmissionFeeTransactionListComponent,
    AdmissionFeeTransactionV2ListComponent,
    AgreementComponent,
    AgreementListComponent,
    BatchAddComponent,
    BatchComponent,
    BatchEditComponent,
    BatchListComponent,
    InternalParentComponent,
    StoreComponent,
    TestAttendanceComponent,
    TestAttendanceListComponent,
    TestAttendanceQrcodeComponent,
    TestScoreComponent,
    TestScoreInputComponent,
    TestScoreListComponent,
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
  providers: [
    CkeditorService,
    AdmissionService,
    AttendanceService,
    PaymentCategoryService,
  ],
  imports: [
    CommonModule,
    AdmissionRoutingModule,
    ReactiveFormsModule,
    NbCardModule,
    NbSearchModule,
    NbFormFieldModule,
    NbIconModule,
    NbButtonModule,
    NbInputModule,
    NgxDatatableModule,
    NbSpinnerModule,
    TranslateModule,
    SweetAlert2Module,
    AcademicYearModule,
    AcademicYearCurrentModule,
    SchoolLevelAndLocationFilteredModule,
    NbDatepickerModule,
    NbTimepickerModule,
    NgSelectModule,
    CKEditorModule,
    NbCheckboxModule,
    NbAlertModule,
    NbTabsetModule,
    DirectiveModule,
    NbContextMenuModule,
    SchoolLocationModule,
    AlertIntroduceSokratesNextModule,
    NbStepperModule,
    NbRadioModule,
    FormsModule,
    NgApexchartsModule,
    DropzoneModule,
    NbDateFnsDateModule.forChild({
      parseOptions: { useAdditionalWeekYearTokens: true, useAdditionalDayOfYearTokens: true },
      formatOptions: { useAdditionalWeekYearTokens: true, useAdditionalDayOfYearTokens: true },
    }),
    SchoolLevelRelationModule,
    YearLevelFilteredModule,
    YearLevelModule,
    SelectBatchModule,
    SelectBatchStepModule,
    SelectCriteriaModule,
    StudentDataModule,
    NationalityModule,
    ReligionModule,
    RoomModule,
    SelectAssessmentModule,
    CKEditorModule,
    NgxDropzoneModule,
    ProgressBarModule,
    AdmissionCandidateExportExcelModule,
    AdmissionFinalPaymentExportExcelModule,
    NbToggleModule,
    QrCodeModule,
    NgxScannerQrcodeModule,
    AdmissionCandidatePaymentDetailModule,
    SelectSchoolLevelRelationAuthlessModule,
    SelectBatchAuthlessModule,
    ThemeModule,
    SelectProvinceModule,
    SelectRegencyModule,
    SelectSubdistrictModule,
    SelectVillageModule,
    SelectYearLevelBatchQuotaAuthlessModule,
    SelectMasterDiscountModule,
    AdmissionCandidateDiscountApprovalModule,
    AdmissionCandidateExportExcelModule,
    NgIconsModule.withIcons({
      FeatherAirplay,
      HeroUsers,
      FeatherPlus,
      FeatherUserPlus,
      FeatherDownload,
      HeroExclamationCircle,
    }),
    SelectMasterDiscountModule,
    AdmissionCandidateDiscountApprovalModule,
    AdmissionFeeTransactionExportExcelModule,
    AdditionalCategoryModule,
  ],
})
export class AdmissionModule {}

// trigger admission module: Ariel 28 April 2025
// Restructured with lazy loading modules - Phase 2 Implementation
