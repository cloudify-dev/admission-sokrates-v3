import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {StudentAdditionalDataComponent} from './student-additional-data.component';
import {MedicalRecordComponent} from './medical-record/medical-record.component';
import {AchievementComponent} from './achievement/achievement.component';
import {AchievementListComponent} from './achievement/achievement-list/achievement-list.component';
import {AchievementAddComponent} from './achievement/achievement-add/achievement-add.component';
import {AchievementEditComponent} from './achievement/achievement-edit/achievement-edit.component';
import {InternshipComponent} from './internship/internship.component';
import {InternshipListComponent} from './internship/internship-list/internship-list.component';
import {InternshipAddComponent} from './internship/internship-add/internship-add.component';
import {InternshipEditComponent} from './internship/internship-edit/internship-edit.component';
import {OrganizationHistoryListComponent} from './organization-history/organization-history-list/organization-history-list.component';
import {OrganizationHistoryAddComponent} from './organization-history/organization-history-add/organization-history-add.component';
import {OrganizationHistoryEditComponent} from './organization-history/organization-history-edit/organization-history-edit.component';
import {OthersDataComponent} from './others-data/others-data.component';
import {OrganizationHistoryComponent} from './organization-history/organization-history.component';

const routes: Routes = [
  {
    path: '',
    component: StudentAdditionalDataComponent,
    data: {
      breadcrumb: {
        label: 'Student Additional Data',
        info: 'folder-add-outline',
      },
    },
    children: [
      {
        path: '',
        redirectTo: 'medical-record',
      },
      {
        path: 'medical-record',
        component: MedicalRecordComponent,
        data: {
          breadcrumb: {
            label: 'Medical Record',
            info: 'activity-outline',
          },
        },
      },
      {
        path: 'achievement',
        component: AchievementComponent,
        data: {
          breadcrumb: {
            label: 'Achievement',
            info: 'award-outline',
          },
        },
        children: [
          {
            path: '',
            component: AchievementListComponent,
          },
          {
            path: 'add',
            component: AchievementAddComponent,
            data: {
              breadcrumb: {
                label: 'Achievement Add',
                info: 'plus-circle-outline',
              },
            },
          },
          {
            path: ':student_achievement_id/edit',
            component: AchievementEditComponent,
            data: {
              breadcrumb: {
                label: 'Achievement edit',
                info: 'edit-2-outline',
              },
            },
          },
        ],
      },
      {
        path: 'internship',
        component: InternshipComponent,
        data: {
          breadcrumb: {
            label: 'Internship',
            info: 'briefcase-outline',
          },
        },
        children: [
          {
            path: '',
            component: InternshipListComponent,
          },
          {
            path: 'add',
            component: InternshipAddComponent,
            data: {
              breadcrumb: {
                label: 'Internship Add',
                info: 'plus-circle-outline',
              },
            },
          },
          {
            path: ':student_internship_id/edit',
            component: InternshipEditComponent,
            data: {
              breadcrumb: {
                label: 'Internship edit',
                info: 'edit-2-outline',
              },
            },
          },
        ],
      },
      {
        path: 'organization-history',
        component: OrganizationHistoryComponent,
        data: {
          breadcrumb: {
            label: 'Organization History',
            info: 'people-outline',
          },
        },
        children: [
          {
            path: '',
            component: OrganizationHistoryListComponent,
          },
          {
            path: 'add',
            component: OrganizationHistoryAddComponent,
            data: {
              breadcrumb: {
                label: 'Organization History Add',
                info: 'plus-circle-outline',
              },
            },
          },
          {
            path: ':organization_history_id/edit',
            component: OrganizationHistoryEditComponent,
            data: {
              breadcrumb: {
                label: 'Organization History Edit',
                info: 'edit-2-outline',
              },
            },
          },
        ],
      },
      {
        path: 'others-data',
        component: OthersDataComponent,
        data: {
          breadcrumb: {
            label: 'Others Data',
            info: 'archive-outline',
          },
        },
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class StudentAdditionalDataRoutingModule {  }
