import {NgModule} from '@angular/core';
import {ProgressBarModule} from 'angular-progress-bar';
import {NgxDropzoneModule} from 'ngx-dropzone';
import {CommonModule} from '@angular/common';
import {AdmissionRoutingModule} from './admission-routing.module';
import {AdmissionComponent} from './admission.component';
import {BatchComponent} from './batch/batch.component';
import {BatchListComponent} from './batch/batch-list/batch-list.component';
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
import {BatchAddComponent} from './batch/batch-add/batch-add.component';
import {AcademicYearModule} from '../../@theme/components/select-options/academic-year/academic-year.module';
import {AcademicYearCurrentModule} from '../../@theme/components/select-options/academic-year-current/academic-year-current.module';
import {SchoolLevelAndLocationFilteredModule} from '../../@theme/components/select-options/school-level-and-location-filtered/school-level-and-location-filtered.module';
import {NgSelectModule} from '@ng-select/ng-select';
import {CKEditorModule} from '@ckeditor/ckeditor5-angular';
import {BatchEditComponent} from './batch/batch-edit/batch-edit.component';
import {CandidateComponent} from './candidate/candidate.component';
import {CandidateListComponent} from './candidate/candidate-list/candidate-list.component';
import {AllCandidateComponent} from './candidate/candidate-list/all-candidate/all-candidate.component';
import {RegistrationComponent} from './candidate/candidate-list/registration/registration.component';
import {RegistrationPaymentComponent} from './candidate/candidate-list/registration-payment/registration-payment.component';
import {TestScheduleComponent} from './candidate/candidate-list/test-schedule/test-schedule.component';
import {TestResultComponent} from './candidate/candidate-list/test-result/test-result.component';
import {FinalPaymentComponent} from './candidate/candidate-list/final-payment/final-payment.component';
import {CompletedComponent} from './candidate/candidate-list/completed/completed.component';
import {CanceledComponent} from './candidate/candidate-list/canceled/canceled.component';
import {DirectiveModule} from '../../@core/directives/directive.module';
import {CandidateAddInternalComponent} from './candidate/candidate-add/candidate-add-internal/candidate-add-internal.component';
import {SchoolLocationModule} from '../../@theme/components/select-options/school-location/school-location.module';
import {CandidateAddExternalComponent} from './candidate/candidate-add/candidate-add-external/candidate-add-external.component';
import {AlertIntroduceSokratesNextModule} from '../../@core/components/alert-introduce-sokrates-next/alert-introduce-sokrates-next.module';
import {ParentProfileFormComponent} from './candidate/candidate-add/candidate-add-external/candidate-add-external-form-template/parent-profile-form/parent-profile-form.component';
import {StudentProfileFormComponent} from './candidate/candidate-add/candidate-add-external/candidate-add-external-form-template/student-profile-form/student-profile-form.component';
import {SiblingProfileFormComponent} from './candidate/candidate-add/candidate-add-external/candidate-add-external-form-template/sibling-profile-form/sibling-profile-form.component';
import {FatherParentFormComponent} from './candidate/candidate-add/candidate-add-external/candidate-add-external-form-template/parent-profile-form/form-template/father-parent-form/father-parent-form.component';
import {MotherParentFormComponent} from './candidate/candidate-add/candidate-add-external/candidate-add-external-form-template/parent-profile-form/form-template/mother-parent-form/mother-parent-form.component';
import {GuardianParentFormComponent} from './candidate/candidate-add/candidate-add-external/candidate-add-external-form-template/parent-profile-form/form-template/guardian-parent-form/guardian-parent-form.component';
import {TestCriteriaComponent} from './test-criteria/test-criteria.component';
import {TestCriteriaListComponent} from './test-criteria/test-criteria-list/test-criteria-list.component';
import {TestCriteriaAddComponent} from './test-criteria/test-criteria-add/test-criteria-add.component';
import {TestCriteriaEditComponent} from './test-criteria/test-criteria-edit/test-criteria-edit.component';
import {TestCriteriaAddFromExistingComponent} from './test-criteria/test-criteria-add-from-existing/test-criteria-add-from-existing.component';
import {TestScheduleMenuComponent} from './test-schedule-menu/test-schedule-menu.component';
import {TestScheduleMenuListComponent} from './test-schedule-menu/test-schedule-menu-list/test-schedule-menu-list.component';
import {TestScheduleMenuAddComponent} from './test-schedule-menu/test-schedule-menu-add/test-schedule-menu-add.component';
import {TestScheduleMenuEditComponent} from './test-schedule-menu/test-schedule-menu-edit/test-schedule-menu-edit.component';
import {TestAttendanceComponent} from './test-attendance/test-attendance.component';
import {TestAttendanceListComponent} from './test-attendance/test-attendance-list/test-attendance-list.component';
import {TestAttendanceQrcodeComponent} from './test-attendance/test-attendance-qrcode/test-attendance-qrcode.component';
import {TestScoreComponent} from './test-score/test-score.component';
import {TestScoreListComponent} from './test-score/test-score-list/test-score-list.component';
import {TestScoreInputComponent} from './test-score/test-score-input/test-score-input.component';
import {AdmissionReportComponent} from './admission-report/admission-report.component';
import {AdmissionReportListComponent} from './admission-report/admission-report-list/admission-report-list.component';
import {NgApexchartsModule} from 'ng-apexcharts';
import {DropzoneModule} from 'ngx-dropzone-wrapper';
import {NbDateFnsDateModule} from '@nebular/date-fns';
import {SchoolLevelRelationModule} from '../../@theme/components/select-options/school-level-relation/school-level-relation.module';
import {YearLevelFilteredModule} from '../../@theme/components/select-options/year-level-filtered/year-level-filtered.module';
import {YearLevelModule} from '../../@theme/components/select-options/year-level/year-level.module';
import {SelectBatchModule} from '../../@core/components/select-batch/select-batch.module';
import {SelectCriteriaModule} from '../../@core/components/select-criteria/select-criteria.module';
import {StudentDataModule} from '../../@theme/components/select-options/student/student.module';
import {NationalityModule} from '../../@theme/components/select-options/nationality/nationality.module';
import {ReligionModule} from '../../@theme/components/select-options/religion/religion.module';
import {RoomModule} from '../../@theme/components/select-options/room/room.module';
import {SelectAssessmentModule} from '../../@core/components/select-assessment/select-assessment.module';
import {FileService} from '../../@core/api/file.service';
import {CkeditorService} from '../../@core/utils/ckeditor.service';
import {AdmissionService} from '../../@core/api/admission.service';
import {AttendanceService} from '../../@core/api/attendance.service';
import {AdmissionFeeTransactionComponent} from './admission-fee-transaction/admission-fee-transaction.component';
import {AdmissionFeeTransactionListComponent} from './admission-fee-transaction/admission-fee-transaction-list/admission-fee-transaction-list.component';
import {AdmissionCandidateExportExcelModule} from '../../@core/components/admission-candidate-export-excel/admission-candidate-export-excel.module';
import {AdmissionCandidateGenerateNisModule} from '../../@core/components/admission-candidate-generate-nis/admission-candidate-generate-nis.module';
import {QrCodeModule} from 'ng-qrcode';
import {LOAD_WASM, NgxScannerQrcodeModule} from 'ngx-scanner-qrcode';
import {CandidateReportComponent} from './candidate-report/candidate-report.component';
import {CandidateReportListComponent} from './candidate-report/candidate-report-list/candidate-report-list.component';
import {InternalParentComponent} from './internal-parent/internal-parent.component';
import {AdmissionCandidatePaymentDetailModule} from '../../@core/components/admission-candidate-payment-detail/admission-candidate-payment-detail.module';
import {SelectSchoolLevelRelationAuthlessModule} from '../../@core/components/select-school-level-relation-authless/select-school-level-relation-authless.module';
import {ThemeModule} from '../../@theme/theme.module';
import { PaymentCategoryService } from '../../@core/api/payment-category.service';
import { StoreComponent } from './candidate/candidate-list/store/store.component';
import {MasterDiscountComponent} from './master-discount/master-discount.component';
import {MasterDiscountListComponent} from './master-discount/master-discount-list/master-discount-list.component';
import {MasterDiscountAddComponent} from './master-discount/master-discount-add/master-discount-add.component';
import {MasterDiscountEditComponent} from './master-discount/master-discount-edit/master-discount-edit.component';
import {FinanceService} from '../../@core/api/finance.service';
import {SelectMasterDiscountModule} from '../../@core/components/select-master-discount/select-master-discount.module';
import { AdmissionCandidateDiscountApprovalModule } from '../../@core/components/admission-candidate-discount-approval/admission-candidate-discount-approval.module';
import { MasterRegistrationComponent } from './master-registration/master-registration.component';
import { MasterRegistrationListComponent } from './master-registration/master-registration-list/master-registration-list.component';
import { MasterRegistrationAddComponent } from './master-registration/master-registration-add/master-registration-add.component';

LOAD_WASM().subscribe();

@NgModule({
    declarations: [
        AdmissionComponent,
        BatchComponent,
        BatchListComponent,
        BatchAddComponent,
        BatchEditComponent,
        CandidateComponent,
        CandidateListComponent,
        AllCandidateComponent,
        RegistrationComponent,
        RegistrationPaymentComponent,
        TestScheduleComponent,
        TestResultComponent,
        FinalPaymentComponent,
        CompletedComponent,
        CanceledComponent,
        CandidateAddInternalComponent,
        CandidateAddExternalComponent,
        ParentProfileFormComponent,
        StudentProfileFormComponent,
        SiblingProfileFormComponent,
        FatherParentFormComponent,
        MotherParentFormComponent,
        GuardianParentFormComponent,
        TestCriteriaComponent,
        TestCriteriaListComponent,
        TestCriteriaAddComponent,
        TestCriteriaEditComponent,
        TestCriteriaAddFromExistingComponent,
        TestScheduleMenuComponent,
        TestScheduleMenuListComponent,
        TestScheduleMenuAddComponent,
        TestScheduleMenuEditComponent,
        TestAttendanceComponent,
        TestAttendanceListComponent,
        TestAttendanceQrcodeComponent,
        TestScoreComponent,
        TestScoreListComponent,
        TestScoreInputComponent,
        AdmissionReportComponent,
        AdmissionReportListComponent,
        AdmissionFeeTransactionComponent,
        AdmissionFeeTransactionListComponent,
        CandidateReportComponent,
        CandidateReportListComponent,
        InternalParentComponent,
    ],
    providers: [
        FileService,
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
        NbToggleModule,
        AdmissionCandidateGenerateNisModule,
        QrCodeModule,
        NgxScannerQrcodeModule,
        AdmissionCandidatePaymentDetailModule,
        SelectSchoolLevelRelationAuthlessModule,
        ThemeModule,
        SelectMasterDiscountModule,
        AdmissionCandidateDiscountApprovalModule,
    ],
  declarations: [
    AdmissionComponent,
    AdmissionFeeTransactionComponent,
    AdmissionFeeTransactionListComponent,
    AdmissionReportComponent,
    AdmissionReportListComponent,
    AllCandidateComponent,
    BatchAddComponent,
    BatchComponent,
    BatchEditComponent,
    BatchListComponent,
    CanceledComponent,
    CandidateAddExternalComponent,
    CandidateAddInternalComponent,
    CandidateComponent,
    CandidateListComponent,
    CandidateReportComponent,
    CandidateReportListComponent,
    CompletedComponent,
    FatherParentFormComponent,
    FinalPaymentComponent,
    GuardianParentFormComponent,
    InternalParentComponent,
    MasterDiscountAddComponent,
    MasterDiscountComponent,
    MasterDiscountEditComponent,
    MasterDiscountListComponent,
    MotherParentFormComponent,
    ParentProfileFormComponent,
    RegistrationComponent,
    RegistrationPaymentComponent,
    SiblingProfileFormComponent,
    StudentProfileFormComponent,
    TestAttendanceComponent,
    TestAttendanceListComponent,
    TestAttendanceQrcodeComponent,
    TestCriteriaAddComponent,
    TestCriteriaAddFromExistingComponent,
    TestCriteriaComponent,
    TestCriteriaEditComponent,
    TestCriteriaListComponent,
    TestResultComponent,
    TestScheduleComponent,
    TestScheduleMenuAddComponent,
    TestScheduleMenuComponent,
    TestScheduleMenuEditComponent,
    TestScheduleMenuListComponent,
    TestScoreComponent,
    TestScoreInputComponent,
    TestScoreListComponent,
    StoreComponent,
    MasterRegistrationComponent,
    MasterRegistrationListComponent,
    MasterRegistrationAddComponent,
  ],
  imports: [
    AcademicYearCurrentModule,
    AcademicYearModule,
    AdmissionCandidateExportExcelModule,
    AdmissionCandidateGenerateNisModule,
    AdmissionCandidatePaymentDetailModule,
    AdmissionRoutingModule,
    AlertIntroduceSokratesNextModule,
    CKEditorModule,
    CKEditorModule,
    CommonModule,
    DirectiveModule,
    DropzoneModule,
    FormsModule,
    NationalityModule,
    NbAlertModule,
    NbButtonModule,
    NbCardModule,
    NbCheckboxModule,
    NbContextMenuModule,
    NbDateFnsDateModule.forChild({
      parseOptions: {useAdditionalWeekYearTokens: true, useAdditionalDayOfYearTokens: true},
      formatOptions: {useAdditionalWeekYearTokens: true, useAdditionalDayOfYearTokens: true},
    }),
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
    NgApexchartsModule,
    NgSelectModule,
    NgxDatatableModule,
    NgxDropzoneModule,
    NgxScannerQrcodeModule,
    ProgressBarModule,
    QrCodeModule,
    ReactiveFormsModule,
    ReligionModule,
    RoomModule,
    SchoolLevelAndLocationFilteredModule,
    SchoolLevelRelationModule,
    SchoolLocationModule,
    SelectAssessmentModule,
    SelectBatchModule,
    SelectCriteriaModule,
    SelectSchoolLevelRelationAuthlessModule,
    StudentDataModule,
    SweetAlert2Module,
    ThemeModule,
    TranslateModule,
    YearLevelFilteredModule,
    YearLevelModule,
    SelectMasterDiscountModule,
  ],
  providers: [
    AdmissionService,
    AttendanceService,
    CkeditorService,
    FileService,
    FinanceService,
    PaymentCategoryService,
  ],
})
export class AdmissionModule {
}
