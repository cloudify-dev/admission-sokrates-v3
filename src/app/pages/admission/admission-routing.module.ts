import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {AdmissionComponent} from './admission.component';
import {BatchComponent} from './batch/batch.component';
import {BatchListComponent} from './batch/batch-list/batch-list.component';
import {BatchAddComponent} from './batch/batch-add/batch-add.component';
import {BatchEditComponent} from './batch/batch-edit/batch-edit.component';
import {CandidateComponent} from './candidate/candidate.component';
import {CandidateListComponent} from './candidate/candidate-list/candidate-list.component';
import {CandidateAddInternalComponent} from './candidate/candidate-add/candidate-add-internal/candidate-add-internal.component';
import {CandidateAddExternalComponent} from './candidate/candidate-add/candidate-add-external/candidate-add-external.component';
import {TestCriteriaComponent} from './test-criteria/test-criteria.component';
import {TestCriteriaListComponent} from './test-criteria/test-criteria-list/test-criteria-list.component';
import {TestCriteriaAddComponent} from './test-criteria/test-criteria-add/test-criteria-add.component';
import {TestCriteriaEditComponent} from './test-criteria/test-criteria-edit/test-criteria-edit.component';
import {TestCriteriaAddFromExistingComponent} from './test-criteria/test-criteria-add-from-existing/test-criteria-add-from-existing.component';
import {TestScheduleMenuComponent} from './test-schedule-menu/test-schedule-menu.component';
import {TestScheduleMenuListComponent} from './test-schedule-menu/test-schedule-menu-list/test-schedule-menu-list.component';
import {TestScheduleMenuAddComponent} from './test-schedule-menu/test-schedule-menu-add/test-schedule-menu-add.component';
import {TestScheduleMenuEditComponent} from './test-schedule-menu/test-schedule-menu-edit/test-schedule-menu-edit.component';
import {TestAttendanceListComponent} from './test-attendance/test-attendance-list/test-attendance-list.component';
import {TestAttendanceComponent} from './test-attendance/test-attendance.component';
import {TestAttendanceQrcodeComponent} from './test-attendance/test-attendance-qrcode/test-attendance-qrcode.component';
import {TestScoreComponent} from './test-score/test-score.component';
import {TestScoreListComponent} from './test-score/test-score-list/test-score-list.component';
import {TestScoreInputComponent} from './test-score/test-score-input/test-score-input.component';
import {AdmissionReportComponent} from './admission-report/admission-report.component';
import {AdmissionReportListComponent} from './admission-report/admission-report-list/admission-report-list.component';
import {AdmissionFeeTransactionComponent} from './admission-fee-transaction/admission-fee-transaction.component';
import {
  AdmissionFeeTransactionListComponent,
} from './admission-fee-transaction/admission-fee-transaction-list/admission-fee-transaction-list.component';
import {CandidateReportComponent} from './candidate-report/candidate-report.component';
import {CandidateReportListComponent} from './candidate-report/candidate-report-list/candidate-report-list.component';
import {
  InformationProfileStudentEditComponent,
} from './information/information-profile/information-profile-student/information-profile-student-edit/information-profile-student-edit.component';
import {
  InformationProfileParentEditComponent,
} from './information/information-profile/information-profile-parent/information-profile-parent-edit/information-profile-parent-edit.component';
import {
  InformationProfileSiblingsEditComponent,
} from './information/information-profile/information-profile-siblings/information-profile-siblings-edit/information-profile-siblings-edit.component';
import {
  InformationProfileAchievementEditComponent,
} from './information/information-profile/information-profile-achievement/information-profile-achievement-edit/information-profile-achievement-edit.component';
import {InternalParentComponent} from './internal-parent/internal-parent.component';
import {MasterDiscountComponent} from './master-discount/master-discount.component';
import {MasterDiscountListComponent} from './master-discount/master-discount-list/master-discount-list.component';
import {MasterDiscountAddComponent} from './master-discount/master-discount-add/master-discount-add.component';
import {MasterDiscountEditComponent} from './master-discount/master-discount-edit/master-discount-edit.component';
import { MasterRegistrationComponent } from './master-registration/master-registration.component';
import { MasterRegistrationListComponent } from './master-registration/master-registration-list/master-registration-list.component';
import { MasterRegistrationAddComponent } from './master-registration/master-registration-add/master-registration-add.component';
import { CandidateAddExternalRegisterPpdbComponent } from './candidate/candidate-add/candidate-add-external-register-ppdb/candidate-add-external-register-ppdb.component';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'candidate',
    pathMatch: 'full',
  },
  {
    path : 'batch',
    component : BatchComponent,
    children : [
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
  {
    path: 'candidate',
    component: CandidateComponent,
    children: [
      {
        path: '',
        component: CandidateListComponent,
        data: {
          breadcrumb: {
            label: 'menu.admission.candidate',
            info: 'people-outline',
          },
        },
      },
      {
        path: 'information/:candidate_id/student/edit',
        component: InformationProfileStudentEditComponent,
        data: {
          breadcrumb: {
            label: 'other.menu_admission.information.edit_student_profile',
            info: 'edit-outline',
          },
        },
      },
      {
        path: 'information/:candidate_id/parent/edit',
        component: InformationProfileParentEditComponent,
        data: {
          breadcrumb: {
            label: 'other.menu_admission.information.edit_parent_profile',
            info: 'edit-outline',
          },
        },
      },
      {
        path: 'information/:candidate_id/sibling/edit',
        component: InformationProfileSiblingsEditComponent,
        data: {
          breadcrumb: {
            label: 'other.menu_admission.information.edit_sibling_profile',
            info: 'edit-outline',
          },
        },
      },
      {
        path: 'information/:candidate_id/achievement/edit',
        component: InformationProfileAchievementEditComponent,
        data: {
          breadcrumb: {
            label: 'other.menu_admission.information.edit_sibling_profile',
            info: 'edit-outline',
          },
        },
      },
      {
        path: 'information/:candidate_id',
        loadChildren: () => import('./information/information.module')
          .then(m => m.InformationModule),
        // loadChildren: () => import('./candidate/candidate-detail/candidate-detail.module')
        //   .then(m => m.CandidateDetailModule),
      },
      {
        path: 'add-internal',
        component: CandidateAddInternalComponent,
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
    path: 'information',
    loadChildren: () => import('./information/information.module')
      .then(m => m.InformationModule),
    data: {
      breadcrumb: {
        skip: true,
      },
    },
  },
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
  {
    path: 'registration',
    component: CandidateAddExternalComponent,
    data: {
      breadcrumb: {skip: true},
    },
  },
  {
    path: 'master-discount',
    component: MasterDiscountComponent,
    data: {
      breadcrumb: {
        label: 'menu.master_discount.master_discount',
        info: 'checkmark-square-outline',
      },
    },
    children: [
      {
        path: '',
        component: MasterDiscountListComponent,
        data: {
          breadcrumb: {
            label: 'menu.admission.test_criteria',
            info: 'checkmark-square-outline',
          },
        },
      },
      {
        path: 'add',
        component: MasterDiscountAddComponent,
        data: {
          breadcrumb: {
            label: 'other.menu_admission.test_criteria.list.add_criteria',
            info: 'plus-outline',
          },
        },
      },
      {
        path: 'edit/:master_discount_id',
        component: MasterDiscountEditComponent,
        data: {
          breadcrumb: {
            label: 'other.menu_admission.test_criteria.list.edit_test_criteria',
            info: 'edit-outline',
          },
        },
      },
    ],
  },
  {
    path: 'master-registration',
    component: MasterRegistrationComponent,
    data: {
      breadcrumb: {
        label: 'Master Registration',
        info: 'checkmark-square-outline',
      },
    },
    children: [
      {
        path: '',
        component: MasterRegistrationListComponent,
        data: {
          breadcrumb: {
            label: 'Master Registration list',
            info: 'checkmark-square-outline',
          },
        },
      },
      {
        path: 'create',
        component: MasterRegistrationAddComponent,
        data: {
          breadcrumb: {
            label: 'Master Registration Add',
            info: 'checkmark-square-outline',
          },
        },
      },
    ],
  },
  {
    path: 'registration/ppdb',
    component: CandidateAddExternalRegisterPpdbComponent,
    data: {
      breadcrumb: {skip: true},
    },
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AdmissionRoutingModule { }
