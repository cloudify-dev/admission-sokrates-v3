import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CandidateV2Component } from './candidate-v2.component';
import { CandidateV2ListComponent } from './candidate-v2-list/candidate-v2-list.component';
import { CandidateV2AddInternalComponent } from './candidate-v2-add/candidate-v2-add-internal/candidate-v2-add-internal.component';

// Import profile edit components (they are in information-v2 module)
import { InformationV2ProfileStudentEditComponent } from '../information-v2/information-v2-profile/information-v2-profile-student/information-v2-profile-student-edit/information-profile-student-edit.component';
import { InformationV2ProfileParentEditComponent } from '../information-v2/information-v2-profile/information-v2-profile-parent/information-v2-profile-parent-edit/information-profile-parent-edit.component';
import { InformationV2ProfileSiblingsEditComponent } from '../information-v2/information-v2-profile/information-v2-profile-siblings/information-v2-profile-siblings-edit/information-profile-siblings-edit.component';
import { InformationV2ProfileAchievementEditComponent } from '../information-v2/information-v2-profile/information-v2-profile-achievement/information-v2-profile-achievement-edit/information-profile-achievement-edit.component';

const routes: Routes = [
  {
    path: '',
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
            label: 'other.menu_admission.information.edit_achievement_profile',
            info: 'edit-outline',
          },
        },
      },
      {
        path: 'information-v2/:candidate_id',
        loadChildren: () => import('../information-v2/information-v2.module')
          .then((m) => m.InformationV2Module),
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
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CandidateV2RoutingModule {}

