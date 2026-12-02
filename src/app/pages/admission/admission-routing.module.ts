import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FinalPaymentReportComponent } from './final-payment-report/final-payment-report.component';
import { FinalPaymentListComponent } from './final-payment-report/final-payment-report-list/final-payment-report-list.component';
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
    // redirectTo: 'dashboard',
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
    path: 'registration/ppdb/parent-v2',
    loadChildren: () =>
      import('./register-ppdb-parent-v2/register-ppdb-parent-v2.module').then((m) => m.RegisterPpdbParentV2Module),
  },

  // ========================================
  // MAIN MENU ROUTES (Ordered as in sidebar)
  // ========================================

  // Dashboard
  {
    path: 'dashboard',
    loadChildren: () => import('./dashboard/dashboard.module').then((m) => m.DashboardModule),
    data: {
      breadcrumb: {
        label: 'menu.admission.dashboard',
        info: 'bar-chart-2-outline',
      },
    },
  },

  // Agreement (Lazy Loaded)
  {
    path: 'agreement',
    loadChildren: () => import('./agreement/agreement.module').then((m) => m.AgreementModule),
    data: {
      breadcrumb: {
        label: 'menu.admission.agreement',
        info: 'file-text-outline',
      },
    },
  },

  // Registration Form
  {
    path: 'registration-form',
    loadChildren: () =>
      import('./custom-registration-form/custom-registration-form.module').then((m) => m.CustomRegistrationFormModule),
    data: {
      breadcrumb: {
        label: 'menu.admission.registration_form',
        info: 'file-add-outline',
      },
    },
  },

  // Batch (Lazy Loaded)
  {
    path: 'batch',
    loadChildren: () => import('./batch/batch.module').then((m) => m.BatchModule),
    data: {
      breadcrumb: {
        label: 'menu.admission.batch',
        info: 'calendar-outline',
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

  // Test Attendance (Lazy Loaded)
  {
    path: 'test-attendance',
    loadChildren: () => import('./test-attendance/test-attendance.module').then((m) => m.TestAttendanceModule),
    data: {
      breadcrumb: {
        label: 'menu.admission.test_attendance',
        info: 'calendar-outline',
      },
    },
  },

  // Test Score (Lazy Loaded)
  {
    path: 'test-score',
    loadChildren: () => import('./test-score/test-score.module').then((m) => m.TestScoreModule),
    data: {
      breadcrumb: {
        label: 'menu.admission.test_score',
        info: 'award-outline',
      },
    },
  },

  // Candidate V2
  {
    path: 'candidate-v2',
    loadChildren: () => import('./candidate-v2/candidate-v2.module').then((m) => m.CandidateV2Module),
    data: {
      breadcrumb: {
        label: 'menu.admission.candidate',
        info: 'person-outline',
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

  // Admission Fee Transaction V2 (Lazy Loaded)
  {
    path: 'admission-fee-transaction-v2',
    loadChildren: () =>
      import('./admission-fee-transaction-v2/admission-fee-transaction-v2.module').then(
        (m) => m.AdmissionFeeTransactionV2Module,
      ),
    data: {
      breadcrumb: {
        label: 'menu.admission.admission_fee_transaction',
        info: 'credit-card-outline',
      },
    },
  },

  // Bank Account (manual transfer destination)
  {
    path: 'bank-account',
    loadChildren: () => import('./bank-account/bank-account.module').then((m) => m.BankAccountModule),
    data: {
      breadcrumb: {
        label: 'menu.admission.bank_account',
        info: 'briefcase-outline',
      },
    },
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

  // Error Lookup
  {
    path: 'error-lookup',
    loadChildren: () => import('./error-lookup/error-lookup.module').then((m) => m.ErrorLookupModule),
    data: {
      breadcrumb: {
        label: 'menu.admission.error_lookup',
        info: 'alert-triangle-outline',
      },
    },
  },

  // ========================================
  // LEGACY/DEPRECATED ROUTES (Keep for backward compatibility)
  // ========================================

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
    path: 'information-v2/achievement/edit',
    component: InformationV2RegisterPpdbProfileAchievementEditComponent,
    data: {
      breadcrumb: {
        label: 'other.menu_admission.information.edit_achievement_profile',
        info: 'edit-outline',
      },
    },
  },

  // ========================================
  // INFORMATION LAZY LOADED MODULES
  // ========================================
  {
    path: 'information-v2',
    loadChildren: () => import('./information-v2/information-v2.module').then((m) => m.InformationV2Module),
    data: {
      breadcrumb: {
        skip: true,
      },
    },
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AdmissionRoutingModule {}
