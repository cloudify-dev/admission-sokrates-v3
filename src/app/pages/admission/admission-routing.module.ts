import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AgreementComponent } from './agreement/agreement.component';
import { AgreementListComponent } from './agreement/agreement-list/agreement-list.component';
import { BatchComponent } from './batch/batch.component';
import { BatchListComponent } from './batch/batch-list/batch-list.component';
import { BatchAddComponent } from './batch/batch-add/batch-add.component';
import { BatchEditComponent } from './batch/batch-edit/batch-edit.component';
import { TestCriteriaComponent } from './test-criteria/test-criteria.component';
import { TestCriteriaListComponent } from './test-criteria/test-criteria-list/test-criteria-list.component';
import { TestCriteriaAddComponent } from './test-criteria/test-criteria-add/test-criteria-add.component';
import { TestCriteriaEditComponent } from './test-criteria/test-criteria-edit/test-criteria-edit.component';
import { TestCriteriaAddFromExistingComponent } from './test-criteria/test-criteria-add-from-existing/test-criteria-add-from-existing.component';
import { TestScheduleMenuComponent } from './test-schedule-menu/test-schedule-menu.component';
import { TestScheduleMenuListComponent } from './test-schedule-menu/test-schedule-menu-list/test-schedule-menu-list.component';
import { TestScheduleMenuAddComponent } from './test-schedule-menu/test-schedule-menu-add/test-schedule-menu-add.component';
import { TestScheduleMenuAddV2Component } from './test-schedule-menu/test-schedule-menu-add -v2/test-schedule-menu-add-v2.component';
import { TestScheduleMenuEditComponent } from './test-schedule-menu/test-schedule-menu-edit/test-schedule-menu-edit.component';
import { TestAttendanceListComponent } from './test-attendance/test-attendance-list/test-attendance-list.component';
import { TestAttendanceComponent } from './test-attendance/test-attendance.component';
import { TestAttendanceQrcodeComponent } from './test-attendance/test-attendance-qrcode/test-attendance-qrcode.component';
import { TestScoreComponent } from './test-score/test-score.component';
import { TestScoreListComponent } from './test-score/test-score-list/test-score-list.component';
import { TestScoreInputComponent } from './test-score/test-score-input/test-score-input.component';
import { AdmissionReportComponent } from './admission-report/admission-report.component';
import { AdmissionReportListComponent } from './admission-report/admission-report-list/admission-report-list.component';
import { AdmissionFeeTransactionComponent } from './admission-fee-transaction/admission-fee-transaction.component';
import { AdmissionFeeTransactionListComponent } from './admission-fee-transaction/admission-fee-transaction-list/admission-fee-transaction-list.component';
import { CandidateReportComponent } from './candidate-report/candidate-report.component';
import { CandidateReportListComponent } from './candidate-report/candidate-report-list/candidate-report-list.component';
import { InformationProfileStudentEditComponent } from './information/information-profile/information-profile-student/information-profile-student-edit/information-profile-student-edit.component';
import { InformationProfileParentEditComponent } from './information/information-profile/information-profile-parent/information-profile-parent-edit/information-profile-parent-edit.component';
import { InformationProfileSiblingsEditComponent } from './information/information-profile/information-profile-siblings/information-profile-siblings-edit/information-profile-siblings-edit.component';
import { InformationProfileAchievementEditComponent } from './information/information-profile/information-profile-achievement/information-profile-achievement-edit/information-profile-achievement-edit.component';
import { InternalParentComponent } from './internal-parent/internal-parent.component';
import { MasterDiscountListComponent } from './discount/master-discount-list/master-discount-list.component';
import { DiscountComponent } from './discount/discount.component';
import { MappingDiscountComponent } from './discount/mapping-discount/mapping-discount.component';
import { DiscountApprovalComponent } from './discount/discount-approval/discount-approval.component';
import { CustomRegistrationFormComponent } from './custom-registration-form/custom-registration-form.component';
import { CustomRegistrationFormListComponent } from './custom-registration-form/custom-registration-form-list/custom-registration-form-list.component';
import { CustomRegistrationFormAddComponent } from './custom-registration-form/custom-registration-form-add/custom-registration-form-add.component';
import { CustomRegistrationFormEditComponent } from './custom-registration-form/custom-registration-form-edit/custom-registration-form-edit.component';
import { MappingDiscountV2Component } from './discount/mapping-discount-v2/mapping-discount-v2.component';
import { DiscountApprovalV2Component } from './discount/discount-approval-v2/discount-approval-v2.component';
import { CandidateV2ListComponent } from './candidate-v2/candidate-v2-list/candidate-v2-list.component';
import { CandidateV2Component } from './candidate-v2/candidate-v2.component';
import { CandidateV2AddInternalComponent } from './candidate-v2/candidate-v2-add/candidate-v2-add-internal/candidate-v2-add-internal.component';
import { AdmissionFeeTransactionV2Component } from './admission-fee-transaction-v2/admission-fee-transaction-v2.component';
import { AdmissionFeeTransactionV2ListComponent } from './admission-fee-transaction-v2/admission-fee-transaction-v2-list/admission-fee-transaction-v2-list.component';
import { CandidateV2AddExternalComponent } from './candidate-v2/candidate-v2-add/candidate-v2-add-external/candidate-v2-add-external.component';
import { InformationV2ProfileAchievementEditComponent } from './information-v2/information-v2-profile/information-v2-profile-achievement/information-v2-profile-achievement-edit/information-profile-achievement-edit.component';
import { InformationV2ProfileParentEditComponent } from './information-v2/information-v2-profile/information-v2-profile-parent/information-v2-profile-parent-edit/information-profile-parent-edit.component';
import { InformationV2ProfileSiblingsEditComponent } from './information-v2/information-v2-profile/information-v2-profile-siblings/information-v2-profile-siblings-edit/information-profile-siblings-edit.component';
import { InformationV2ProfileStudentEditComponent } from './information-v2/information-v2-profile/information-v2-profile-student/information-v2-profile-student-edit/information-profile-student-edit.component';
import { InformationV2RegisterPpdbProfileAchievementEditComponent } from './register-ppdb-parent-v2/information-v2-profile/information-v2-profile-achievement/information-v2-profile-achievement-edit/information-profile-achievement-edit.component';
import { InformationV2RegisterPpdbProfileParentEditComponent } from './register-ppdb-parent-v2/information-v2-profile/information-v2-profile-parent/information-v2-profile-parent-edit/information-profile-parent-edit.component';
import { InformationV2RegisterPpdbProfileSiblingsEditComponent } from './register-ppdb-parent-v2/information-v2-profile/information-v2-profile-siblings/information-v2-profile-siblings-edit/information-profile-siblings-edit.component';
import { InformationV2RegisterPpdbProfileStudentEditComponent } from './register-ppdb-parent-v2/information-v2-profile/information-v2-profile-student/information-v2-profile-student-edit/information-profile-student-edit.component';
import { CandidateV2AddExternalRegisterPpdbComponent } from './candidate-v2/candidate-v2-add/candidate-v2-add-external-register-ppdb/candidate-v2-add-external-register-ppdb.component';

// ICON LIHAT EVA ICONS
const routes: Routes = [
  // ========================================
  // DEFAULT REDIRECT
  // ========================================
  {
    path: '',
    redirectTo: 'candidate-v2',
    pathMatch: 'full',
  },

  // ========================================
  // PUBLIC REGISTRATION ROUTES (No Auth)
  // ========================================
  {
    path: 'registration-v2',
    component: CandidateV2AddExternalComponent,
    data: {
      breadcrumb: { skip: true },
    },
  },
  {
    path: 'registration/ppdb',
    component: CandidateV2AddExternalRegisterPpdbComponent,
    data: {
      breadcrumb: { skip: true },
    },
  },
  {
    path: 'registration/ppdb/parent',
    loadChildren: () =>
      import('./register-ppdb-parent/register-ppdb-parent.module').then((m) => m.RegisterPpdbParentModule),
  },
  {
    path: 'registration/ppdb/parent-v2',
    loadChildren: () =>
      import('./register-ppdb-parent-v2/register-ppdb-parent-v2.module').then((m) => m.RegisterPpdbParentV2Module),
  },

  // ========================================
  // MAIN MENU ROUTES (Ordered as in sidebar)
  // ========================================

  // Agreement
  {
    path: 'agreement',
    component: AgreementComponent,
    children: [
      {
        path: '',
        component: AgreementListComponent,
        data: {
          breadcrumb: {
            label: 'menu.admission.agreement',
            info: 'file-text-outline',
          },
        },
      },
    ],
  },

  // Registration Form
  {
    path: 'registration-form',
    component: CustomRegistrationFormComponent,
    children: [
      {
        path: '',
        component: CustomRegistrationFormListComponent,
        data: {
          breadcrumb: {
            label: 'menu.admission.registration_form',
            info: 'file-text-outline',
          },
        },
      },
      {
        path: 'add',
        component: CustomRegistrationFormAddComponent,
        data: {
          breadcrumb: {
            label: 'menu.admission.registration_form_add',
            info: 'file-text-outline',
          },
        },
      },
      {
        path: 'edit/:form_id',
        component: CustomRegistrationFormEditComponent,
        data: {
          breadcrumb: {
            label: 'menu.admission.registration_form_add',
            info: 'file-text-outline',
          },
        },
      },
    ],
  },

  // Batch
  {
    path: 'batch',
    component: BatchComponent,
    children: [
      {
        path: '',
        component: BatchListComponent,
        data: {
          breadcrumb: {
            label: 'menu.admission.batch',
            info: 'settings-outline',
          },
        },
      },
      {
        path: 'add',
        component: BatchAddComponent,
        data: {
          breadcrumb: {
            label: 'other.menu_admission.batch.list.add_batch',
            info: 'plus-outline',
          },
        },
      },
      {
        path: ':batch_id/edit',
        component: BatchEditComponent,
        data: {
          breadcrumb: {
            label: 'other.menu_admission.batch.edit.edit_batch',
            info: 'edit-outline',
          },
        },
      },
    ],
    data: {
      breadcrumb: {
        label: 'menu.admission.batch',
        info: 'settings-outline',
      },
    },
  },

  // Test Criteria
  {
    path: 'test-criteria',
    component: TestCriteriaComponent,
    data: {
      breadcrumb: {
        label: 'menu.admission.test_criteria',
        info: 'checkmark-square-outline',
      },
    },
    children: [
      {
        path: '',
        component: TestCriteriaListComponent,
        data: {
          breadcrumb: {
            label: 'menu.admission.test_criteria',
            info: 'checkmark-square-outline',
          },
        },
      },
      {
        path: 'add',
        component: TestCriteriaAddComponent,
        data: {
          breadcrumb: {
            label: 'other.menu_admission.test_criteria.list.add_criteria',
            info: 'plus-outline',
          },
        },
      },
      {
        path: 'add-from-existing',
        component: TestCriteriaAddFromExistingComponent,
        data: {
          breadcrumb: {
            label: 'other.menu_admission.test_criteria.list.add_from_existing',
            info: 'copy-outline',
          },
        },
      },
      {
        path: ':academic_year/:school_level_id/:school_location_id/edit',
        component: TestCriteriaEditComponent,
        data: {
          breadcrumb: {
            label: 'other.menu_admission.test_criteria.list.edit_test_criteria',
            info: 'edit-outline',
          },
        },
      },
    ],
  },

  // Test Schedule
  {
    path: 'test-schedule',
    component: TestScheduleMenuComponent,
    data: {
      breadcrumb: {
        label: 'menu.admission.test_schedule',
        info: 'clipboard-outline',
      },
    },
    children: [
      {
        path: '',
        component: TestScheduleMenuListComponent,
        data: {
          breadcrumb: {
            label: 'menu.admission.test_schedule',
            info: 'clipboard-outline',
          },
        },
      },
      {
        path: 'add',
        component: TestScheduleMenuAddComponent,
        data: {
          breadcrumb: {
            label: 'other.menu_admission.test_schedule.add.title',
            info: 'plus-outline',
          },
        },
      },
      {
        path: 'add-v2',
        component: TestScheduleMenuAddV2Component,
        data: {
          breadcrumb: {
            label: 'other.menu_admission.test_schedule.add.title-v2',
            info: 'plus-outline',
          },
        },
      },
      {
        path: ':schedule_id/edit',
        component: TestScheduleMenuEditComponent,
        data: {
          breadcrumb: {
            label: 'other.menu_admission.test_schedule.list.edit_test_schedule',
            info: 'edit-outline',
          },
        },
      },
    ],
  },

  // Test Attendance
  {
    path: 'test-attendance',
    component: TestAttendanceComponent,
    data: {
      breadcrumb: {
        label: 'menu.admission.test_attendance',
        info: 'calendar-outline',
      },
    },
    children: [
      {
        path: '',
        component: TestAttendanceListComponent,
        data: {
          breadcrumb: {
            label: 'menu.admission.test_attendance',
            info: 'calendar-outline',
          },
        },
      },
      {
        path: 'qr-code',
        component: TestAttendanceQrcodeComponent,
        data: {
          breadcrumb: {
            label: 'other.menu_admission.test_attendance.scan_qr_code',
            info: 'calendar-outline',
          },
        },
      },
    ],
  },

  // Test Score
  {
    path: 'test-score',
    component: TestScoreComponent,
    data: {
      breadcrumb: {
        label: 'menu.admission.test_score',
        info: 'award-outline',
      },
    },
    children: [
      {
        path: '',
        component: TestScoreListComponent,
        data: {
          breadcrumb: {
            label: 'menu.admission.test_score',
            info: 'award-outline',
          },
        },
      },
      {
        path: 'input',
        component: TestScoreInputComponent,
        data: {
          breadcrumb: {
            label: 'other.menu_admission.test_score.input_score',
            info: 'edit-outline',
          },
        },
      },
    ],
  },

  // Candidate V2
  {
    path: 'candidate-v2',
    component: CandidateV2Component,
    children: [
      {
        path: '',
        component: CandidateV2ListComponent,
        data: {
          breadcrumb: {
            label: 'menu.admission.candidate',
            info: 'people-outline',
          },
        },
      },
      {
        path: 'information-v2/:candidate_id/student/edit',
        component: InformationV2ProfileStudentEditComponent,
        data: {
          breadcrumb: {
            label: 'other.menu_admission.information.edit_student_profile',
            info: 'edit-outline',
          },
        },
      },
      {
        path: 'information-v2/:candidate_id/parent/edit',
        component: InformationV2ProfileParentEditComponent,
        data: {
          breadcrumb: {
            label: 'other.menu_admission.information.edit_parent_profile',
            info: 'edit-outline',
          },
        },
      },
      {
        path: 'information-v2/:candidate_id/sibling/edit',
        component: InformationV2ProfileSiblingsEditComponent,
        data: {
          breadcrumb: {
            label: 'other.menu_admission.information.edit_sibling_profile',
            info: 'edit-outline',
          },
        },
      },
      {
        path: 'information-v2/:candidate_id/achievement/edit',
        component: InformationV2ProfileAchievementEditComponent,
        data: {
          breadcrumb: {
            label: 'other.menu_admission.information.edit_sibling_profile',
            info: 'edit-outline',
          },
        },
      },
      {
        path: 'information-v2/:candidate_id',
        loadChildren: () => import('./information-v2/information-v2.module').then((m) => m.InformationV2Module),
      },
      {
        path: 'add-internal-v2',
        component: CandidateV2AddInternalComponent,
        data: {
          breadcrumb: {
            label: 'other.menu_admission.candidate.add.internal.add_internal',
            info: 'plus-square-outline',
          },
        },
      },
    ],
    data: {
      breadcrumb: {
        label: 'menu.admission.candidate',
        info: 'people-outline',
      },
    },
  },

  // Transfer Candidate (Waiting List + Re-Register)
  {
    path: 'transfer-candidate',
    loadChildren: () => import('./transfer-candidate/transfer-candidate.module').then((m) => m.TransferCandidateModule),
    data: {
      breadcrumb: {
        label: 'menu.admission.transfer_candidate',
        info: 'people-outline',
      },
    },
  },

  // Admission Fee Transaction V2
  {
    path: 'admission-fee-transaction-v2',
    component: AdmissionFeeTransactionV2Component,
    data: {
      breadcrumb: {
        label: 'menu.admission.admission_fee_transaction',
        info: 'percent-outline',
      },
    },
    children: [
      {
        path: '',
        component: AdmissionFeeTransactionV2ListComponent,
        data: {
          breadcrumb: {
            label: 'menu.admission.admission_fee_transaction',
            info: 'percent-outline',
          },
        },
      },
    ],
  },

  // Discount
  {
    path: 'discount',
    component: DiscountComponent,
    data: {
      breadcrumb: {
        label: 'menu.discount.discount',
        info: 'percent-outline',
      },
    },
    children: [
      {
        path: 'master',
        component: MasterDiscountListComponent,
        data: {
          breadcrumb: {
            label: 'menu.discount.master_discount',
            info: 'settings-outline',
          },
        },
      },
      {
        path: 'mapping',
        component: MappingDiscountComponent,
        data: {
          breadcrumb: {
            label: 'menu.discount.mapping_discount',
            info: 'settings-outline',
          },
        },
      },
      {
        path: 'mapping-v2',
        component: MappingDiscountV2Component,
        data: {
          breadcrumb: {
            label: 'menu.discount.mapping_discount',
            info: 'settings-outline',
          },
        },
      },
      {
        path: 'approval',
        component: DiscountApprovalComponent,
        data: {
          breadcrumb: {
            label: 'menu.discount.discount_approval',
            info: 'checkmark-square-outline',
          },
        },
      },
      {
        path: 'approval-v2',
        component: DiscountApprovalV2Component,
        data: {
          breadcrumb: {
            label: 'menu.discount.discount_approval',
            info: 'checkmark-square-outline',
          },
        },
      },
    ],
  },

  // Report
  {
    path: 'report',
    component: AdmissionReportComponent,
    data: {
      breadcrumb: {
        label: 'menu.admission.report',
        info: 'file-text-outline',
      },
    },
    children: [
      {
        path: '',
        component: AdmissionReportListComponent,
        data: {
          breadcrumb: {
            label: 'menu.admission.report',
            info: 'file-text-outline',
          },
        },
      },
    ],
  },

  // Candidate Report
  {
    path: 'candidate-report',
    component: CandidateReportComponent,
    data: {
      breadcrumb: {
        label: 'menu.admission.candidate_report',
        info: 'file-text-outline',
      },
    },
    children: [
      {
        path: '',
        component: CandidateReportListComponent,
        data: {
          breadcrumb: {
            label: 'menu.admission.candidate_report',
            info: 'file-text-outline',
          },
        },
      },
    ],
  },

  // ========================================
  // LEGACY/DEPRECATED ROUTES (Keep for backward compatibility)
  // ========================================
  {
    path: 'admission-fee-transaction',
    component: AdmissionFeeTransactionComponent,
    data: {
      breadcrumb: {
        label: 'menu.admission.admission_fee_transaction',
        info: 'percent-outline',
      },
    },
    children: [
      {
        path: '',
        component: AdmissionFeeTransactionListComponent,
        data: {
          breadcrumb: {
            label: 'menu.admission.admission_fee_transaction',
            info: 'percent-outline',
          },
        },
      },
    ],
  },

  // ========================================
  // INFORMATION EDIT ROUTES (Shared by multiple modules)
  // ========================================
  {
    path: 'information/student/edit',
    component: InformationProfileStudentEditComponent,
    data: {
      breadcrumb: {
        label: 'other.menu_admission.information.edit_student_profile',
        info: 'edit-outline',
      },
    },
  },
  {
    path: 'information-v2/student/edit',
    component: InformationV2RegisterPpdbProfileStudentEditComponent,
    data: {
      breadcrumb: {
        label: 'other.menu_admission.information.edit_student_profile',
        info: 'edit-outline',
      },
    },
  },
  {
    path: 'information/parent/edit',
    component: InformationProfileParentEditComponent,
    data: {
      breadcrumb: {
        label: 'other.menu_admission.information.edit_parent_profile',
        info: 'edit-outline',
      },
    },
  },
  {
    path: 'information-v2/parent/edit',
    component: InformationV2RegisterPpdbProfileParentEditComponent,
    data: {
      breadcrumb: {
        label: 'other.menu_admission.information.edit_parent_profile',
        info: 'edit-outline',
      },
    },
  },
  {
    path: 'information/sibling/edit',
    component: InformationProfileSiblingsEditComponent,
    data: {
      breadcrumb: {
        label: 'other.menu_admission.information.edit_sibling_profile',
        info: 'edit-outline',
      },
    },
  },
  {
    path: 'information-v2/sibling/edit',
    component: InformationV2RegisterPpdbProfileSiblingsEditComponent,
    data: {
      breadcrumb: {
        label: 'other.menu_admission.information.edit_sibling_profile',
        info: 'edit-outline',
      },
    },
  },
  {
    path: 'information/achievement/edit',
    component: InformationProfileAchievementEditComponent,
    data: {
      breadcrumb: {
        label: 'other.menu_admission.information.edit_sibling_profile',
        info: 'edit-outline',
      },
    },
  },
  {
    path: 'information-v2/achievement/edit',
    component: InformationV2RegisterPpdbProfileAchievementEditComponent,
    data: {
      breadcrumb: {
        label: 'other.menu_admission.information.edit_sibling_profile',
        info: 'edit-outline',
      },
    },
  },

  // ========================================
  // INFORMATION LAZY LOADED MODULES
  // ========================================
  {
    path: 'information',
    loadChildren: () => import('./information/information.module').then((m) => m.InformationModule),
    data: {
      breadcrumb: {
        skip: true,
      },
    },
  },
  {
    path: 'information-v2',
    loadChildren: () => import('./information-v2/information-v2.module').then((m) => m.InformationV2Module),
    data: {
      breadcrumb: {
        skip: true,
      },
    },
  },

  // ========================================
  // INTERNAL ROUTES
  // ========================================
  {
    path: 'internal-parent',
    component: InternalParentComponent,
    data: {
      breadcrumb: {
        label: 'Internal Registration',
        info: 'plus-outline',
      },
    },
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AdmissionRoutingModule {}
