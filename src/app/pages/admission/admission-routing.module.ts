import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdmissionComponent } from './admission.component';
import { AgreementComponent } from './agreement/agreement.component';
import { AgreementListComponent } from './agreement/agreement-list/agreement-list.component';
import { BatchComponent } from './batch/batch.component';
import { BatchListComponent } from './batch/batch-list/batch-list.component';
import { BatchAddComponent } from './batch/batch-add/batch-add.component';
import { BatchEditComponent } from './batch/batch-edit/batch-edit.component';
import { TestAttendanceListComponent } from './test-attendance/test-attendance-list/test-attendance-list.component';
import { TestAttendanceComponent } from './test-attendance/test-attendance.component';
import { TestAttendanceQrcodeComponent } from './test-attendance/test-attendance-qrcode/test-attendance-qrcode.component';
import { TestScoreComponent } from './test-score/test-score.component';
import { TestScoreListComponent } from './test-score/test-score-list/test-score-list.component';
import { TestScoreInputComponent } from './test-score/test-score-input/test-score-input.component';
import { AdmissionFeeTransactionComponent } from './admission-fee-transaction/admission-fee-transaction.component';
import { AdmissionFeeTransactionListComponent } from './admission-fee-transaction/admission-fee-transaction-list/admission-fee-transaction-list.component';
import { InformationProfileStudentEditComponent } from './information/information-profile/information-profile-student/information-profile-student-edit/information-profile-student-edit.component';
import { InformationProfileParentEditComponent } from './information/information-profile/information-profile-parent/information-profile-parent-edit/information-profile-parent-edit.component';
import { InformationProfileSiblingsEditComponent } from './information/information-profile/information-profile-siblings/information-profile-siblings-edit/information-profile-siblings-edit.component';
import { InformationProfileAchievementEditComponent } from './information/information-profile/information-profile-achievement/information-profile-achievement-edit/information-profile-achievement-edit.component';
import { InternalParentComponent } from './internal-parent/internal-parent.component';
import { FinalPaymentReportComponent } from './final-payment-report/final-payment-report.component';
import { FinalPaymentListComponent } from './final-payment-report/final-payment-report-list/final-payment-report-list.component';
import { AdmissionFeeTransactionV2Component } from './admission-fee-transaction-v2/admission-fee-transaction-v2.component';
import { AdmissionFeeTransactionV2ListComponent } from './admission-fee-transaction-v2/admission-fee-transaction-v2-list/admission-fee-transaction-v2-list.component';
import { CandidateV2AddExternalComponent } from './candidate-v2/candidate-v2-add/candidate-v2-add-external/candidate-v2-add-external.component';
import { InformationV2RegisterPpdbProfileAchievementEditComponent } from './register-ppdb-parent-v2/information-v2-profile/information-v2-profile-achievement/information-v2-profile-achievement-edit/information-profile-achievement-edit.component';
import { InformationV2RegisterPpdbProfileParentEditComponent } from './register-ppdb-parent-v2/information-v2-profile/information-v2-profile-parent/information-v2-profile-parent-edit/information-profile-parent-edit.component';
import { InformationV2RegisterPpdbProfileSiblingsEditComponent } from './register-ppdb-parent-v2/information-v2-profile/information-v2-profile-siblings/information-v2-profile-siblings-edit/information-profile-siblings-edit.component';
import { InformationV2RegisterPpdbProfileStudentEditComponent } from './register-ppdb-parent-v2/information-v2-profile/information-v2-profile-student/information-v2-profile-student-edit/information-profile-student-edit.component';
import { CandidateV2AddExternalRegisterPpdbComponent } from './candidate-v2/candidate-v2-add/candidate-v2-add-external-register-ppdb/candidate-v2-add-external-register-ppdb.component';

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
    loadChildren: () =>
      import('./custom-registration-form/custom-registration-form.module').then((m) => m.CustomRegistrationFormModule),
    data: {
      breadcrumb: {
        label: 'menu.admission.registration_form',
        info: 'file-text-outline',
      },
    },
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
    loadChildren: () => import('./test-criteria/test-criteria.module').then((m) => m.TestCriteriaModule),
    data: {
      breadcrumb: {
        label: 'menu.admission.test_criteria',
        info: 'checkmark-square-outline',
      },
    },
  },

  // Test Schedule
  {
    path: 'test-schedule',
    loadChildren: () => import('./test-schedule-menu/test-schedule-menu.module').then((m) => m.TestScheduleMenuModule),
    data: {
      breadcrumb: {
        label: 'menu.admission.test_schedule',
        info: 'clipboard-outline',
      },
    },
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
    loadChildren: () => import('./candidate-v2/candidate-v2.module').then((m) => m.CandidateV2Module),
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
    loadChildren: () => import('./discount/discount.module').then((m) => m.DiscountModule),
    data: {
      breadcrumb: {
        label: 'menu.discount.discount',
        info: 'percent-outline',
      },
    },
  },

  // Report
  {
    path: 'report',
    loadChildren: () => import('./report/report.module').then((m) => m.ReportsModule),
    data: {
      breadcrumb: {
        label: 'menu.admission.report',
        info: 'file-text-outline',
      },
    },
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
    path: 'final-payment-report',
    component: FinalPaymentReportComponent,
    data: {
      breadcrumb: {
        label: 'Final Payment Report',
        info: 'file-text-outline',
      },
    },
    children: [
      {
        path: '',
        component: FinalPaymentListComponent,
        data: {
          breadcrumb: {
            label: 'Final Payment Report',
            info: 'file-text-outline',
          },
        },
      },
    ],
  },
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
