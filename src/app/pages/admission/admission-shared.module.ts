import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { NgSelectModule } from '@ng-select/ng-select';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { SweetAlert2Module } from '@sweetalert2/ngx-sweetalert2';

// Nebular Modules
import {
  NbAccordionModule,
  NbAlertModule,
  NbButtonModule,
  NbCardModule,
  NbCheckboxModule,
  NbContextMenuModule,
  NbDatepickerModule,
  NbFormFieldModule,
  NbIconModule,
  NbInputModule,
  NbProgressBarModule,
  NbRadioModule,
  NbSearchModule,
  NbSpinnerModule,
  NbStepperModule,
  NbTabsetModule,
  NbTimepickerModule,
  NbToggleModule,
} from '@nebular/theme';

// Sokrates Shared Modules
import { AcademicYearModule } from '../../@theme/components/select-options/academic-year/academic-year.module';
import { AcademicYearCurrentModule } from '../../@theme/components/select-options/academic-year-current/academic-year-current.module';
import { SchoolLevelAndLocationFilteredModule } from '../../@theme/components/select-options/school-level-and-location-filtered/school-level-and-location-filtered.module';
import { SchoolLocationModule } from '../../@theme/components/select-options/school-location/school-location.module';
import { SchoolLevelRelationModule } from '../../@theme/components/select-options/school-level-relation/school-level-relation.module';
import { YearLevelFilteredModule } from '../../@theme/components/select-options/year-level-filtered/year-level-filtered.module';
import { YearLevelModule } from '../../@theme/components/select-options/year-level/year-level.module';
import { StudentDataModule } from '../../@theme/components/select-options/student/student.module';
import { NationalityModule } from '../../@theme/components/select-options/nationality/nationality.module';
import { ReligionModule } from '../../@theme/components/select-options/religion/religion.module';
import { RoomModule } from '../../@theme/components/select-options/room/room.module';
import { SelectProvinceModule } from '../../@theme/components/select-options/select-province/select-province.module';
import { SelectRegencyModule } from '../../@theme/components/select-options/select-regency/select-regency.module';
import { SelectSubdistrictModule } from '../../@theme/components/select-options/select-subdistrict/select-subdistrict.module';
import { SelectVillageModule } from '../../@theme/components/select-options/select-village/select-village.module';
import { AdditionalCategoryModule } from '../../@theme/components/select-options/additional-category/additional-category.module';

// Directive Module
import { DirectiveModule } from '../../@core/directives/directive.module';

// Sokrates Core Components
import { SelectBatchModule } from '../../@core/components/select-batch/select-batch.module';
import { SelectBatchAuthlessModule } from '../../@core/components/select-batch-authless/select-batch-authless.module';
import { SelectCriteriaModule } from '../../@core/components/select-criteria/select-criteria.module';
import { SelectAssessmentModule } from '../../@core/components/select-assessment/select-assessment.module';
import { SelectSchoolLevelRelationAuthlessModule } from '../../@core/components/select-school-level-relation-authless/select-school-level-relation-authless.module';
import { SelectYearLevelBatchQuotaAuthlessModule } from '../../@core/components/select-year-level-batch-quota-authless/select-year-level-batch-quota-authless.module';
import { SelectMasterDiscountModule } from '../../@core/components/select-master-discount/select-master-discount.module';
import { AdmissionCandidatePaymentDetailModule } from '../../@core/components/admission-candidate-payment-detail/admission-candidate-payment-detail.module';
import { AdmissionCandidateDiscountApprovalModule } from '../../@core/components/admission-candidate-discount-approval/admission-candidate-discount-approval.module';
import { AdmissionCandidateExportExcelModule } from '../../@core/components/admission-candidate-export-excel/admission-candidate-export-excel.module';
import { SplitButtonModule } from '../../@core/components/split-button/split-button.module';

// Theme & Directive
import { ThemeModule } from '../../@theme/theme.module';
import { AlertIntroduceSokratesNextModule } from '../../@core/components/alert-introduce-sokrates-next/alert-introduce-sokrates-next.module';

const SHARED_MODULES = [
  CommonModule,
  ReactiveFormsModule,
  FormsModule,
  TranslateModule,
  NgSelectModule,
  NgxDatatableModule,
  SweetAlert2Module,

  // Nebular
  NbAccordionModule,
  NbAlertModule,
  NbButtonModule,
  NbCardModule,
  NbCheckboxModule,
  NbContextMenuModule,
  NbDatepickerModule,
  NbFormFieldModule,
  NbIconModule,
  NbInputModule,
  NbProgressBarModule,
  NbRadioModule,
  NbSearchModule,
  NbSpinnerModule,
  NbStepperModule,
  NbTabsetModule,
  NbTimepickerModule,
  NbToggleModule,

  // Sokrates Select Options
  AcademicYearModule,
  AcademicYearCurrentModule,
  SchoolLevelAndLocationFilteredModule,
  SchoolLocationModule,
  SchoolLevelRelationModule,
  YearLevelFilteredModule,
  YearLevelModule,
  StudentDataModule,
  NationalityModule,
  ReligionModule,
  RoomModule,
  SelectProvinceModule,
  SelectRegencyModule,
  SelectSubdistrictModule,
  SelectVillageModule,
  AdditionalCategoryModule,

  // Sokrates Core Components
  SelectBatchModule,
  SelectBatchAuthlessModule,
  SelectCriteriaModule,
  SelectAssessmentModule,
  SelectSchoolLevelRelationAuthlessModule,
  SelectYearLevelBatchQuotaAuthlessModule,
  SelectMasterDiscountModule,
  AdmissionCandidatePaymentDetailModule,
  AdmissionCandidateDiscountApprovalModule,
  AdmissionCandidateExportExcelModule,
  SplitButtonModule,

  // Theme & Directive
  ThemeModule,
  DirectiveModule,
  AlertIntroduceSokratesNextModule,
];

@NgModule({
  imports: [...SHARED_MODULES],
  exports: [...SHARED_MODULES],
})
export class AdmissionSharedModule {}
