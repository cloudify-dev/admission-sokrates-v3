import { NgModule } from '@angular/core';
import {ProgressBarModule} from 'angular-progress-bar';
import {NgxDropzoneModule} from 'ngx-dropzone';
import { CommonModule } from '@angular/common';
import { AdmissionRoutingModule } from './admission-routing.module';
import { AdmissionComponent } from './admission.component';
import { BatchComponent } from './batch/batch.component';
import { AgreementComponent } from './agreement/agreement.component';
import { WaitingListListComponent } from './waiting_list/waiting-list/waiting-list-list.component';
import { ReRegisterCandidateListComponent } from './re-register-candidate/re-register-candidate-list.component';
import { AgreementListComponent } from './agreement/agreement-list/agreement-list.component';
import { BatchListComponent } from './batch/batch-list/batch-list.component';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {
  NbAlertModule,
  NbButtonModule,
  NbCardModule, NbCheckboxModule, NbContextMenuModule, NbDatepickerModule,
  NbFormFieldModule,
  NbIconModule,
  NbInputModule, NbRadioModule,
  NbSearchModule, NbSpinnerModule, NbStepperModule, NbTabsetModule, NbTimepickerModule, NbToggleModule,
} from '@nebular/theme';
import {NgxDatatableModule} from '@swimlane/ngx-datatable';
import {TranslateModule} from '@ngx-translate/core';
import {SweetAlert2Module} from '@sweetalert2/ngx-sweetalert2';
import { BatchAddComponent } from './batch/batch-add/batch-add.component';
import {AcademicYearModule} from '../../@theme/components/select-options/academic-year/academic-year.module';
import {AcademicYearCurrentModule} from '../../@theme/components/select-options/academic-year-current/academic-year-current.module';
import {SchoolLevelAndLocationFilteredModule} from '../../@theme/components/select-options/school-level-and-location-filtered/school-level-and-location-filtered.module';
import {NgSelectModule} from '@ng-select/ng-select';
import {
  CKEditorModule,
} from '@ckeditor/ckeditor5-angular';
import { BatchEditComponent } from './batch/batch-edit/batch-edit.component';
import { CandidateComponent } from './candidate/candidate.component';
import { CandidateListComponent } from './candidate/candidate-list/candidate-list.component';
import { AllCandidateComponent } from './candidate/candidate-list/all-candidate/all-candidate.component';
import { RegistrationComponent } from './candidate/candidate-list/registration/registration.component';
import {
  RegistrationPaymentComponent,
} from './candidate/candidate-list/registration-payment/registration-payment.component';
import { TestScheduleComponent } from './candidate/candidate-list/test-schedule/test-schedule.component';
import { TestResultComponent } from './candidate/candidate-list/test-result/test-result.component';
import { FinalPaymentComponent } from './candidate/candidate-list/final-payment/final-payment.component';
import { CompletedComponent } from './candidate/candidate-list/completed/completed.component';
import { CanceledComponent } from './candidate/candidate-list/canceled/canceled.component';
import {DirectiveModule} from '../../@core/directives/directive.module';
import { CandidateAddInternalComponent} from './candidate/candidate-add/candidate-add-internal/candidate-add-internal.component';
import {SchoolLocationModule} from '../../@theme/components/select-options/school-location/school-location.module';
import { CandidateAddExternalComponent} from './candidate/candidate-add/candidate-add-external/candidate-add-external.component';
import {AlertIntroduceSokratesNextModule,
} from '../../@core/components/alert-introduce-sokrates-next/alert-introduce-sokrates-next.module';
import {
  ParentProfileFormComponent,
} from './candidate/candidate-add/candidate-add-external/candidate-add-external-form-template/parent-profile-form/parent-profile-form.component';
import {
  StudentProfileFormComponent,
} from './candidate/candidate-add/candidate-add-external/candidate-add-external-form-template/student-profile-form/student-profile-form.component';
import {
  SiblingProfileFormComponent,
} from './candidate/candidate-add/candidate-add-external/candidate-add-external-form-template/sibling-profile-form/sibling-profile-form.component';
import {
  FatherParentFormComponent,
} from './candidate/candidate-add/candidate-add-external/candidate-add-external-form-template/parent-profile-form/form-template/father-parent-form/father-parent-form.component';
import {
  MotherParentFormComponent,
} from './candidate/candidate-add/candidate-add-external/candidate-add-external-form-template/parent-profile-form/form-template/mother-parent-form/mother-parent-form.component';
import {
  GuardianParentFormComponent,
} from './candidate/candidate-add/candidate-add-external/candidate-add-external-form-template/parent-profile-form/form-template/guardian-parent-form/guardian-parent-form.component';
import { TestCriteriaComponent } from './test-criteria/test-criteria.component';
import { TestCriteriaListComponent } from './test-criteria/test-criteria-list/test-criteria-list.component';
import { TestCriteriaAddComponent } from './test-criteria/test-criteria-add/test-criteria-add.component';
import { TestCriteriaEditComponent } from './test-criteria/test-criteria-edit/test-criteria-edit.component';
import {
  TestCriteriaAddFromExistingComponent,
} from './test-criteria/test-criteria-add-from-existing/test-criteria-add-from-existing.component';
import { TestScheduleMenuComponent } from './test-schedule-menu/test-schedule-menu.component';
import {
  TestScheduleMenuListComponent,
} from './test-schedule-menu/test-schedule-menu-list/test-schedule-menu-list.component';
import {
  TestScheduleMenuAddComponent,
} from './test-schedule-menu/test-schedule-menu-add/test-schedule-menu-add.component';
import {
  TestScheduleMenuEditComponent,
} from './test-schedule-menu/test-schedule-menu-edit/test-schedule-menu-edit.component';
import { TestAttendanceComponent } from './test-attendance/test-attendance.component';
import { TestAttendanceListComponent } from './test-attendance/test-attendance-list/test-attendance-list.component';
import {
  TestAttendanceQrcodeComponent,
} from './test-attendance/test-attendance-qrcode/test-attendance-qrcode.component';
import { TestScoreComponent } from './test-score/test-score.component';
import { TestScoreListComponent } from './test-score/test-score-list/test-score-list.component';
import { TestScoreInputComponent } from './test-score/test-score-input/test-score-input.component';
import { AdmissionReportComponent } from './admission-report/admission-report.component';
import { AdmissionReportListComponent } from './admission-report/admission-report-list/admission-report-list.component';
import { NgApexchartsModule } from 'ng-apexcharts';
import { DropzoneModule } from 'ngx-dropzone-wrapper';
import { NbDateFnsDateModule } from '@nebular/date-fns';
import {
  SchoolLevelRelationModule,
} from '../../@theme/components/select-options/school-level-relation/school-level-relation.module';
import {
  YearLevelFilteredModule,
} from '../../@theme/components/select-options/year-level-filtered/year-level-filtered.module';
import { YearLevelModule } from '../../@theme/components/select-options/year-level/year-level.module';
import { SelectBatchModule } from '../../@core/components/select-batch/select-batch.module';
import { SelectCriteriaModule } from '../../@core/components/select-criteria/select-criteria.module';
import { StudentDataModule } from '../../@theme/components/select-options/student/student.module';
import { NationalityModule } from '../../@theme/components/select-options/nationality/nationality.module';
import { ReligionModule } from '../../@theme/components/select-options/religion/religion.module';
import { RoomModule } from '../../@theme/components/select-options/room/room.module';
import { SelectAssessmentModule } from '../../@core/components/select-assessment/select-assessment.module';
// import { FileService } from '../../@core/api/file.service';
import { CkeditorService } from '../../@core/utils/ckeditor.service';
import { AdmissionService } from '../../@core/api/admission.service';
import { AttendanceService } from '../../@core/api/attendance.service';
import { AdmissionFeeTransactionComponent } from './admission-fee-transaction/admission-fee-transaction.component';
import {
  AdmissionFeeTransactionListComponent} from './admission-fee-transaction/admission-fee-transaction-list/admission-fee-transaction-list.component';
import {
    AdmissionCandidateExportExcelModule,
} from '../../@core/components/admission-candidate-export-excel/admission-candidate-export-excel.module';
import {
    AdmissionCandidateGenerateNisModule,
} from '../../@core/components/admission-candidate-generate-nis/admission-candidate-generate-nis.module';
import {QrCodeModule} from 'ng-qrcode';
import {LOAD_WASM, NgxScannerQrcodeModule} from 'ngx-scanner-qrcode';
import { CandidateReportComponent } from './candidate-report/candidate-report.component';
import { CandidateReportListComponent } from './candidate-report/candidate-report-list/candidate-report-list.component';
import { InternalParentComponent } from './internal-parent/internal-parent.component';
import {
  AdmissionCandidatePaymentDetailModule,
} from '../../@core/components/admission-candidate-payment-detail/admission-candidate-payment-detail.module';
import {
  AdmissionCandidateAllowGenerateNisModule,
} from '../../@core/components/admission-candidate-allow-generate-nis/admission-candidate-allow-generate-nis.module';
import {
  SelectSchoolLevelRelationAuthlessModule,
} from '../../@core/components/select-school-level-relation-authless/select-school-level-relation-authless.module';
import { ThemeModule } from '../../@theme/theme.module';
import { PaymentCategoryService } from '../../@core/api/payment-category.service';
import { StoreComponent } from './candidate/candidate-list/store/store.component';
import {
  CandidateAddExternalRegisterPpdbComponent,
} from './candidate/candidate-add/candidate-add-external-register-ppdb/candidate-add-external-register-ppdb.component';
import {
  ParentProfileRegisterPpdbFormComponent,
} from './candidate/candidate-add/candidate-add-external-register-ppdb/candidate-add-external-register-ppdb-form-template/parent-profile-register-ppdb-form/parent-profile-register-ppdb-form.component';
import {
  StudentProfileRegisterPpdbFormComponent,
} from './candidate/candidate-add/candidate-add-external-register-ppdb/candidate-add-external-register-ppdb-form-template/student-profile-register-ppdb-form/student-profile-register-ppdb-form.component';
import {
  SiblingProfileRegisterPpdbFormComponent,
} from './candidate/candidate-add/candidate-add-external-register-ppdb/candidate-add-external-register-ppdb-form-template/sibling-profile-register-ppdb-form/sibling-profile-register-ppdb-form.component';
import {
  FatherParentRegisterPpdbFormComponent,
} from './candidate/candidate-add/candidate-add-external-register-ppdb/candidate-add-external-register-ppdb-form-template/parent-profile-register-ppdb-form/form-template/father-parent-register-ppdb-form/father-parent-register-ppdb-form.component';
import { GuardianParentRegisterPpdbFormComponent } from './candidate/candidate-add/candidate-add-external-register-ppdb/candidate-add-external-register-ppdb-form-template/parent-profile-register-ppdb-form/form-template/guardian-parent-register-ppdb-form/guardian-parent-register-ppdb-form.component';
import { MotherParentRegisterPpdbFormComponent } from './candidate/candidate-add/candidate-add-external-register-ppdb/candidate-add-external-register-ppdb-form-template/parent-profile-register-ppdb-form/form-template/mother-parent-register-ppdb-form/mother-parent-register-ppdb-form.component';
import { SelectBatchAuthlessModule } from '../../@core/components/select-batch-authless/select-batch-authless.module';
import { SelectProvinceModule } from '../../@theme/components/select-options/select-province/select-province.module';
import { SelectRegencyModule } from '../../@theme/components/select-options/select-regency/select-regency.module';
import {
  SelectSubdistrictModule,
} from '../../@theme/components/select-options/select-subdistrict/select-subdistrict.module';
import { SelectVillageModule } from '../../@theme/components/select-options/select-village/select-village.module';
import { AllCandidateWaitingListComponent } from './waiting_list/waiting-list/all-list/waiting-list-all.component';
import { AllReRegisterCandidateListComponent } from './re-register-candidate/re-register-candidate-list/all-list/re-register-candidate-list-all.component';
import { ReRegisterCandidateListListComponent } from './re-register-candidate/re-register-candidate-list/re-register-candidate-list-list.component';
import { NgIconsModule } from '@ng-icons/core';
import { HeroUsers,
  HeroExclamationCircle,
 } from '@ng-icons/heroicons';
// kalo nambah icon, declare disini
import { FeatherAirplay,
  FeatherPlus,
  FeatherUserPlus,
  FeatherDownload,
} from '@ng-icons/feather-icons';
import { WaitingListAddComponent } from './waiting_list/waiting-list-add/waiting-list-add.component';
import { ReRegisterCandidateListAddComponent } from './re-register-candidate/re-register-candidate-list-add/re-register-candidate-list-add.component';
import { WaitingListComponent } from './waiting_list/waiting-list.component';
import {
  SelectYearLevelBatchQuotaAuthlessModule,
} from '../../@core/components/select-year-level-batch-quota-authless/select-year-level-batch-quota-authless.module';
import { SelectMasterDiscountModule } from '../../@core/components/select-master-discount/select-master-discount.module';
import { AdmissionCandidateDiscountApprovalModule } from '../../@core/components/admission-candidate-discount-approval/admission-candidate-discount-approval.module';
import { MasterDiscountListComponent } from './discount/master-discount-list/master-discount-list.component';
import { DiscountComponent } from './discount/discount.component';
import { MappingDiscountComponent } from './discount/mapping-discount/mapping-discount.component';
import { SelectBatchTargetModule } from '../../@core/components/select-batch-target/select-batch-target.module';
import { DiscountApprovalComponent } from './discount/discount-approval/discount-approval.component';
import { CustomRegistrationFormAddComponent } from './custom-registration-form/custom-registration-form-add/custom-registration-form-add.component';
import { CustomRegistrationFormComponent } from './custom-registration-form/custom-registration-form.component';
import { CustomRegistrationFormListComponent } from './custom-registration-form/custom-registration-form-list/custom-registration-form-list.component';
import { CustomParentProfileFormComponent } from './custom-registration-form/custom-registration-form-add/custom-parent-profile-form/custom-parent-profile-form.component';
import { CustomFatherParentFormComponent } from './custom-registration-form/custom-registration-form-add/custom-parent-profile-form/custom-form-template/custom-father-parent-form/custom-father-parent-form.component';
import { CustomMotherParentFormComponent } from './custom-registration-form/custom-registration-form-add/custom-parent-profile-form/custom-form-template/custom-mother-parent-form/custom-mother-parent-form.component';
import { CustomGuardianParentFormComponent } from './custom-registration-form/custom-registration-form-add/custom-parent-profile-form/custom-form-template/custom-guardian-parent-form/custom-guardian-parent-form.component';
import { CustomStudentProfileFormComponent } from './custom-registration-form/custom-registration-form-add/custom-student-profile-form/custom-student-profile-form.component';
import { CustomSiblingProfileFormComponent } from './custom-registration-form/custom-registration-form-add/custom-sibling-profile-form/custom-sibling-profile-form.component';
import {CustomRegistrationFormEditComponent} from './custom-registration-form/custom-registration-form-edit/custom-registration-form-edit.component';
import {SelectCustomFormModule} from '../../@core/components/select-custom-form/select-custom-form.module';
import { FinalPaymentListComponent } from './final-payment-report/final-payment-report-list/final-payment-report-list.component';
import { FinalPaymentReportComponent } from './final-payment-report/final-payment-report.component';
import { AdmissionFinalPaymentExportExcelModule } from '../../@core/components/admission-final-payment-export-excel/admission-final-payment-export-excel.module';
import { AdmissionFeeTransactionExportExcelModule } from '../../@core/components/admission-fee-transaction-export-excel/admission-fee-transaction-export-excel.module';
import { MappingDiscountV2Component } from './discount/mapping-discount-v2/mapping-discount-v2.component';
import { DiscountApprovalV2Component } from './discount/discount-approval-v2/discount-approval-v2.component';
import { CandidateV2AddExternalRegisterPpdbComponent } from './candidate-v2/candidate-v2-add/candidate-v2-add-external-register-ppdb/candidate-v2-add-external-register-ppdb.component';
import { CandidateV2AddExternalComponent } from './candidate-v2/candidate-v2-add/candidate-v2-add-external/candidate-v2-add-external.component';
import { CandidateV2AddInternalComponent } from './candidate-v2/candidate-v2-add/candidate-v2-add-internal/candidate-v2-add-internal.component';
import { CandidateV2ListComponent } from './candidate-v2/candidate-v2-list/candidate-v2-list.component';
import { CandidateV2Component } from './candidate-v2/candidate-v2.component';
import { AllCandidateV2Component } from './candidate-v2/candidate-v2-list/all-candidate-v2/all-candidate-v2.component';
import { CanceledV2Component } from './candidate-v2/candidate-v2-list/canceled-v2/canceled-v2.component';
import { CompletedV2Component } from './candidate-v2/candidate-v2-list/completed-v2/completed-v2.component';
import { FinalPaymentV2Component } from './candidate-v2/candidate-v2-list/final-payment-v2/final-payment-v2.component';
import { RegistrationPaymentV2Component } from './candidate-v2/candidate-v2-list/registration-payment-v2/registration-payment-v2.component';
import { RegistrationV2Component } from './candidate-v2/candidate-v2-list/registration-v2/registration-v2.component';
import { StoreV2Component } from './candidate-v2/candidate-v2-list/store-v2/store-v2.component';
import { TestResultV2Component } from './candidate-v2/candidate-v2-list/test-result-v2/test-result-v2.component';
import { TestScheduleV2Component } from './candidate-v2/candidate-v2-list/test-schedule-v2/test-schedule-v2.component';
import { AdmissionCandidatePaymentDetailV2Module } from '../../@core/components/admission-candidate-payment-detail-v2/admission-candidate-payment-detail-v2.module';
import { AdmissionFeeTransactionV2ListComponent } from './admission-fee-transaction-v2/admission-fee-transaction-v2-list/admission-fee-transaction-v2-list.component';
import { AdmissionFeeTransactionV2Component } from './admission-fee-transaction-v2/admission-fee-transaction-v2.component';
import { ParentProfileFormV2Component } from './candidate-v2/candidate-v2-add/candidate-v2-add-external/candidate-v2-add-external-form-template/parent-profile-form-v2/parent-profile-form.component';
import { GuardianParentFormV2Component } from './candidate-v2/candidate-v2-add/candidate-v2-add-external/candidate-v2-add-external-form-template/parent-profile-form-v2/form-template/guardian-parent-form/guardian-parent-form.component';
import { FatherParentFormV2Component } from './candidate-v2/candidate-v2-add/candidate-v2-add-external/candidate-v2-add-external-form-template/parent-profile-form-v2/form-template/father-parent-form/father-parent-form.component';
import { MotherParentFormV2Component } from './candidate-v2/candidate-v2-add/candidate-v2-add-external/candidate-v2-add-external-form-template/parent-profile-form-v2/form-template/mother-parent-form/mother-parent-form.component';
import { SiblingProfileFormV2Component } from './candidate-v2/candidate-v2-add/candidate-v2-add-external/candidate-v2-add-external-form-template/sibling-profile-form-v2/sibling-profile-form.component';
import { StudentProfileFormV2Component } from './candidate-v2/candidate-v2-add/candidate-v2-add-external/candidate-v2-add-external-form-template/student-profile-form-v2/student-profile-form.component';
import { AdditionalCategoryModule } from '../../@theme/components/select-options/additional-category/additional-category.module';


LOAD_WASM().subscribe();

@NgModule({
  declarations: [
    AdmissionComponent,
    AdmissionFeeTransactionComponent,
    AdmissionFeeTransactionV2Component,
    AdmissionFeeTransactionListComponent,
    AdmissionFeeTransactionV2ListComponent,
    AdmissionReportComponent,
    AdmissionReportListComponent,
    AgreementComponent,
    AgreementListComponent,
    AllCandidateComponent,
    AllCandidateV2Component,
    AllCandidateWaitingListComponent,
    BatchAddComponent,
    BatchComponent,
    BatchEditComponent,
    BatchListComponent,
    CanceledComponent,
    CanceledV2Component,
    CandidateAddExternalComponent,
    CandidateV2AddExternalComponent,
    CandidateAddExternalRegisterPpdbComponent,
    CandidateV2AddExternalRegisterPpdbComponent,
    CandidateAddInternalComponent,
    CandidateV2AddInternalComponent,
    CandidateComponent,
    CandidateV2Component,
    CandidateListComponent,
    CandidateV2ListComponent,
    CandidateReportComponent,
    CandidateReportListComponent,
    CompletedComponent,
    CompletedV2Component,
    CustomFatherParentFormComponent,
    CustomGuardianParentFormComponent,
    CustomMotherParentFormComponent,
    CustomParentProfileFormComponent,
    CustomRegistrationFormAddComponent,
    CustomRegistrationFormEditComponent,
    CustomRegistrationFormComponent,
    CustomRegistrationFormListComponent,
    CustomStudentProfileFormComponent,
    CustomSiblingProfileFormComponent,
    DiscountComponent,
    FatherParentFormComponent,
    FatherParentFormV2Component,
    FatherParentRegisterPpdbFormComponent,
    FinalPaymentComponent,
    FinalPaymentV2Component,
    GuardianParentFormComponent,
    GuardianParentFormV2Component,
    GuardianParentRegisterPpdbFormComponent,
    InternalParentComponent,
    MappingDiscountComponent,
    MappingDiscountV2Component,
    MasterDiscountListComponent,
    MotherParentFormComponent,
    MotherParentFormV2Component,
    MotherParentRegisterPpdbFormComponent,
    ParentProfileFormComponent,
    ParentProfileFormV2Component,
    ParentProfileRegisterPpdbFormComponent,
    RegistrationComponent,
    RegistrationV2Component,
    RegistrationPaymentComponent,
    RegistrationPaymentV2Component,
    SiblingProfileFormComponent,
    SiblingProfileFormV2Component,
    SiblingProfileRegisterPpdbFormComponent,
    StoreComponent,
    StoreV2Component,
    StudentProfileFormComponent,
    StudentProfileFormV2Component,
    StudentProfileRegisterPpdbFormComponent,
    TestAttendanceComponent,
    TestAttendanceListComponent,
    TestAttendanceQrcodeComponent,
    TestCriteriaAddComponent,
    TestCriteriaAddFromExistingComponent,
    TestCriteriaComponent,
    TestCriteriaEditComponent,
    TestCriteriaListComponent,
    TestResultComponent,
    TestResultV2Component,
    TestScheduleComponent,
    TestScheduleV2Component,
    TestScheduleMenuAddComponent,
    TestScheduleMenuComponent,
    TestScheduleMenuEditComponent,
    TestScheduleMenuListComponent,
    TestScoreComponent,
    TestScoreInputComponent,
    TestScoreListComponent,
    WaitingListAddComponent,
    WaitingListComponent,
    WaitingListListComponent,
    DiscountApprovalComponent,
    DiscountApprovalV2Component,
    ReRegisterCandidateListComponent,
    ReRegisterCandidateListAddComponent,
    AllReRegisterCandidateListComponent,
    ReRegisterCandidateListListComponent,
    FinalPaymentReportComponent,
    FinalPaymentListComponent,
  ],
  providers: [
    // FileService,
    CkeditorService,
    AdmissionService,
    AttendanceService,
    PaymentCategoryService,
  ], imports: [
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
      parseOptions: {useAdditionalWeekYearTokens: true, useAdditionalDayOfYearTokens: true},
      formatOptions: {useAdditionalWeekYearTokens: true, useAdditionalDayOfYearTokens: true},
    }),
    SchoolLevelRelationModule,
    YearLevelFilteredModule,
    YearLevelModule,
    SelectBatchModule,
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
    AdmissionCandidateGenerateNisModule,
    QrCodeModule,
    NgxScannerQrcodeModule,
    AdmissionCandidatePaymentDetailModule,
    AdmissionCandidatePaymentDetailV2Module,
    AdmissionCandidateAllowGenerateNisModule,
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
    SelectBatchTargetModule,
    SelectCustomFormModule,
    AdmissionFeeTransactionExportExcelModule,
    AdditionalCategoryModule,
  ],
})
export class AdmissionModule {
}

// trigger admission module: Ariel 28 April 2025
