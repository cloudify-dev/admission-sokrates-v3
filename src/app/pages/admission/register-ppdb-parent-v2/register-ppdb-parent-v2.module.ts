import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NbDateFnsDateModule } from '@nebular/date-fns';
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
  NbLayoutModule,
  NbRadioModule,
  NbRouteTabsetModule,
  NbSearchModule,
  NbSpinnerModule,
  NbStepperModule,
  NbTabsetModule,
  NbTimepickerModule,
  NbToggleModule,
  NbAccordionModule,
  NbBadgeModule,
} from '@nebular/theme';
import { TranslateModule } from '@ngx-translate/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SweetAlert2Module } from '@sweetalert2/ngx-sweetalert2';
import { NgSelectModule } from '@ng-select/ng-select';
import { DropzoneModule } from 'ngx-dropzone-wrapper';

import { NgxDropzoneModule } from 'ngx-dropzone';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { QrCodeModule } from 'ng-qrcode';
import { AlertIntroduceSokratesNextModule } from '../../../@core/components/alert-introduce-sokrates-next/alert-introduce-sokrates-next.module';
import { ThemeModule } from '../../../@theme/theme.module';
import { ReligionModule } from '../../../@theme/components/select-options/religion/religion.module';
import { YearLevelFilteredModule } from '../../../@theme/components/select-options/year-level-filtered/year-level-filtered.module';
import { NationalityModule } from '../../../@theme/components/select-options/nationality/nationality.module';
import { SchoolLevelModule } from '../../../@theme/components/select-options/school-level/school-level.module';
import { SelectBatchModule } from '../../../@core/components/select-batch/select-batch.module';
import { FileService } from '../../../@core/utils/file.service';
import { CkeditorService } from '../../../@core/utils/ckeditor.service';
import { AdmissionService } from '../../../@core/api/admission.service';
import { SelectAdmissionPaymentMethodsModule } from '../../../@core/components/select-admission-payment-methods/select-admission-payment-methods.module';
import { StoreNewService } from '../../../@core/api/store-new.service';
import { SelectProvinceModule } from '../../../@theme/components/select-options/select-province/select-province.module';
import { SelectRegencyModule } from '../../../@theme/components/select-options/select-regency/select-regency.module';
import { SelectSubdistrictModule } from '../../../@theme/components/select-options/select-subdistrict/select-subdistrict.module';
import { SelectVillageModule } from '../../../@theme/components/select-options/select-village/select-village.module';
import { SelectMasterDiscountModule } from '../../../@core/components/select-master-discount/select-master-discount.module';
import { AdmissionCandidateAgreementModule } from '../../../@core/components/admission-candidate-agreement/admission-candidate-agreement.module';
import { CKEditorModule } from '@ckeditor/ckeditor5-angular';
import { NgApexchartsModule } from 'ng-apexcharts';
import { DirectiveModule } from '../../../@core/directives/directive.module';
import { AcademicYearCurrentModule } from '../../../@theme/components/select-options/academic-year-current/academic-year-current.module';
import { AcademicYearModule } from '../../../@theme/components/select-options/academic-year/academic-year.module';
import { SchoolLevelAndLocationFilteredModule } from '../../../@theme/components/select-options/school-level-and-location-filtered/school-level-and-location-filtered.module';
import { SchoolLocationModule } from '../../../@theme/components/select-options/school-location/school-location.module';
import { ProgressBarModule } from 'angular-progress-bar';
import { NgxScannerQrcodeModule } from 'ngx-scanner-qrcode';
import { AdmissionCandidateAllowGenerateNisModule } from '../../../@core/components/admission-candidate-allow-generate-nis/admission-candidate-allow-generate-nis.module';
import { AdmissionCandidateExportExcelModule } from '../../../@core/components/admission-candidate-export-excel/admission-candidate-export-excel.module';
import { AdmissionCandidateGenerateNisModule } from '../../../@core/components/admission-candidate-generate-nis/admission-candidate-generate-nis.module';
import { AdmissionCandidatePaymentDetailModule } from '../../../@core/components/admission-candidate-payment-detail/admission-candidate-payment-detail.module';
import { SelectAssessmentModule } from '../../../@core/components/select-assessment/select-assessment.module';
import { SelectBatchAuthlessModule } from '../../../@core/components/select-batch-authless/select-batch-authless.module';
import { SelectCriteriaModule } from '../../../@core/components/select-criteria/select-criteria.module';
import { SelectSchoolLevelRelationAuthlessModule } from '../../../@core/components/select-school-level-relation-authless/select-school-level-relation-authless.module';
import { SelectYearLevelBatchQuotaAuthlessModule } from '../../../@core/components/select-year-level-batch-quota-authless/select-year-level-batch-quota-authless.module';
import { RoomModule } from '../../../@theme/components/select-options/room/room.module';
import { SchoolLevelRelationModule } from '../../../@theme/components/select-options/school-level-relation/school-level-relation.module';
import { StudentDataModule } from '../../../@theme/components/select-options/student/student.module';
import { YearLevelModule } from '../../../@theme/components/select-options/year-level/year-level.module';
import { ExternalRegistrationV2Component } from './external-registration-v2/external-registration-v2.component';
import { InformationV2FileComponent } from './information-v2-file/information-v2-file.component';
import { InformationV2FinalPaymentComponent } from './information-v2-final-payment/information-v2-final-payment.component';
import { InformationV2ProfileStudentComponent } from './information-v2-profile/information-v2-profile-student/information-v2-profile-student.component';
import { InformationV2ProfileComponent } from './information-v2-profile/information-v2-profile.component';
import { InformationV2RegistrationPaymentComponent } from './information-v2-registration-payment/information-v2-registration-payment.component';
import { InformationV2RegistrationComponent } from './information-v2-registration/information-v2-registration.component';
import { InformationV2StoreComponent } from './information-v2-store/information-v2-store.component';
import { InformationV2TestResultComponent } from './information-v2-test-result/information-v2-test-result.component';
import { InformationV2TestScheduleComponent } from './information-v2-test-schedule/information-v2-test-schedule.component';
import { InternalRegistrationV2Component } from './internal-registration-v2/internal-registration-v2.component';
import { RegisterPpdbParentRoutingModule } from './register-ppdb-parent-v2-routing.module';
import { RegisterPpdbParentV2Component } from './register-ppdb-parent-v2.component';
import { FatherParentFormV2Component } from './external-registration-v2/external-form-template-v2/parent-profile-form-v2/form-template/father-parent-form-v2/father-parent-form-v2.component';
import { GuardianParentFormV2Component } from './external-registration-v2/external-form-template-v2/parent-profile-form-v2/form-template/guardian-parent-form-v2/guardian-parent-form-v2.component';
import { MotherParentFormV2Component } from './external-registration-v2/external-form-template-v2/parent-profile-form-v2/form-template/mother-parent-form-v2/mother-parent-form-v2.component';
import { ParentProfileFormV2Component } from './external-registration-v2/external-form-template-v2/parent-profile-form-v2/parent-profile-form-v2.component';
import { InformationV2RegisterPpdbProfileAchievementEditComponent } from './information-v2-profile/information-v2-profile-achievement/information-v2-profile-achievement-edit/information-profile-achievement-edit.component';
import { InformationV2ProfileAchievementComponent } from './information-v2-profile/information-v2-profile-achievement/information-v2-profile-achievement.component';
import { InformationV2RegisterPpdbProfileParentEditComponent } from './information-v2-profile/information-v2-profile-parent/information-v2-profile-parent-edit/information-profile-parent-edit.component';
import { InformationV2ProfileParentComponent } from './information-v2-profile/information-v2-profile-parent/information-v2-profile-parent.component';
import { InformationV2RegisterPpdbProfileSiblingsEditComponent } from './information-v2-profile/information-v2-profile-siblings/information-v2-profile-siblings-edit/information-profile-siblings-edit.component';
import { InformationV2ProfileSiblingsComponent } from './information-v2-profile/information-v2-profile-siblings/information-v2-profile-siblings.component';
import { InformationV2RegisterPpdbProfileStudentEditComponent } from './information-v2-profile/information-v2-profile-student/information-v2-profile-student-edit/information-profile-student-edit.component';
import { SiblingProfileFormV2Component } from './external-registration-v2/external-form-template-v2/sibling-profile-form-v2/sibling-profile-form-v2.component';
import { StudentProfileFormV2Component } from './external-registration-v2/external-form-template-v2/student-profile-form-v2/student-profile-form-v2.component';

@NgModule({
  declarations: [
    RegisterPpdbParentV2Component,
    InformationV2ProfileComponent,
    InformationV2RegistrationComponent,
    InformationV2StoreComponent,
    InformationV2FinalPaymentComponent,
    InformationV2FileComponent,
    InformationV2ProfileStudentComponent,
    InformationV2ProfileParentComponent,
    InformationV2ProfileSiblingsComponent,
    InformationV2ProfileAchievementComponent,
    InformationV2RegisterPpdbProfileStudentEditComponent,
    InformationV2RegisterPpdbProfileParentEditComponent,
    InformationV2RegisterPpdbProfileSiblingsEditComponent,
    InformationV2RegisterPpdbProfileAchievementEditComponent,
    InformationV2TestResultComponent,
    InformationV2TestScheduleComponent,
    InformationV2RegistrationPaymentComponent,
    FatherParentFormV2Component,
    GuardianParentFormV2Component,
    MotherParentFormV2Component,
    ParentProfileFormV2Component,
    InternalRegistrationV2Component,
    ExternalRegistrationV2Component,
    SiblingProfileFormV2Component,
    StudentProfileFormV2Component,
  ],
  imports: [
    CommonModule,
    RegisterPpdbParentRoutingModule,
    NbDateFnsDateModule.forChild({
      formatOptions: { useAdditionalWeekYearTokens: true, useAdditionalDayOfYearTokens: true },
      parseOptions: { useAdditionalWeekYearTokens: true, useAdditionalDayOfYearTokens: true },
    }),
    AlertIntroduceSokratesNextModule,
    NbTabsetModule,
    NbContextMenuModule,
    NbCardModule,
    TranslateModule,
    NbIconModule,
    ReactiveFormsModule,
    NbAlertModule,
    NbSpinnerModule,
    SweetAlert2Module,
    NbDatepickerModule,
    NgSelectModule,
    ThemeModule,
    DropzoneModule,
    NbInputModule,
    NbButtonModule,
    NbRouteTabsetModule,
    NbCheckboxModule,
    ReligionModule,
    YearLevelFilteredModule,
    NationalityModule,
    NbFormFieldModule,
    SchoolLevelModule,
    SelectBatchModule,
    NgxDropzoneModule,
    NgxDatatableModule,
    QrCodeModule,
    NbLayoutModule,
    SelectAdmissionPaymentMethodsModule,
    SelectMasterDiscountModule,
    SelectProvinceModule,
    SelectRegencyModule,
    SelectSubdistrictModule,
    SelectVillageModule,
    NbSearchModule,
    AcademicYearModule,
    AcademicYearCurrentModule,
    SchoolLevelAndLocationFilteredModule,
    NbTimepickerModule,
    CKEditorModule,
    DirectiveModule,
    SchoolLocationModule,
    NbStepperModule,
    NbRadioModule,
    FormsModule,
    NgApexchartsModule,
    SchoolLevelRelationModule,
    YearLevelModule,
    SelectCriteriaModule,
    StudentDataModule,
    RoomModule,
    SelectAssessmentModule,
    ProgressBarModule,
    AdmissionCandidateExportExcelModule,
    NbToggleModule,
    AdmissionCandidateGenerateNisModule,
    NgxScannerQrcodeModule,
    AdmissionCandidatePaymentDetailModule,
    AdmissionCandidateAllowGenerateNisModule,
    SelectSchoolLevelRelationAuthlessModule,
    SelectBatchAuthlessModule,
    SelectYearLevelBatchQuotaAuthlessModule,
    AdmissionCandidateAgreementModule,
    NbAccordionModule,
    NbBadgeModule,
  ],
  providers: [FileService, CkeditorService, AdmissionService, StoreNewService],
})
export class RegisterPpdbParentV2Module {}
