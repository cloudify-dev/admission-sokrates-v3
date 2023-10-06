import {MasterCoachEditHistoryComponent} from './master-coach/master-coach-edit-history/master-coach-edit-history';
import {MasterCoachAddHistoryComponent} from './master-coach/master-coach-add-history/master-coach-add-history.component';
import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {ExtracurricularComponent} from './extracurricular.component';
import {MasterCategoryComponent} from './master-category/master-category.component';
import {MasterCategoryEditComponent} from './master-category/master-category-edit/master-category-edit.component';
import {MasterCategoryAddComponent} from './master-category/master-category-add/master-category-add.component';
import {MasterCategoryListComponent} from './master-category/master-category-list/master-category-list.component';
import {MasterCoachComponent} from './master-coach/master-coach.component';
import {MasterCoachListComponent} from './master-coach/master-coach-list/master-coach-list.component';
import {MasterCoachAddComponent} from './master-coach/master-coach-add/master-coach-add.component';
import {MasterCoachProfileComponent} from './master-coach/master-coach-profile/master-coach-profile.component';
import {AttendanceComponent} from './attendance/attendance.component';
import {AttendanceListComponent} from './attendance/attendance-list/attendance-list.component';
import {AttendanceEditComponent} from './attendance/attendance-edit/attendance-edit.component';
import {AttendanceEntryComponent} from './attendance/attendance-entry/attendance-entry.component';
import {MasterExtracurricularComponent} from './master-extracurricular/master-extracurricular.component';
import {MasterExtracurricularListComponent} from './master-extracurricular/master-extracurricular-list/master-extracurricular-list.component';
import {MasterExtracurricularEditComponent} from './master-extracurricular/master-extracurricular-edit/master-extracurricular-edit.component';
import {MasterExtracurricularAddComponent} from './master-extracurricular/master-extracurricular-add/master-extracurricular-add.component';
import {MasterExtracurricularCopyFromExistingComponent} from './master-extracurricular/master-extracurricular-copy-from-existing/master-extracurricular-copy-from-existing.component';
import {OnlineRegistrationComponent} from './online-registration/online-registration.component';
import {OnlineRegistrationListComponent} from './online-registration/online-registration-list/online-registration-list.component';
import {ExtracurricularRuleAddComponent} from './extracurricular-rule/extracurricular-rule-add/extracurricular-rule-add.component';
import {ExtracurricularRuleEditComponent} from './extracurricular-rule/extracurricular-rule-edit/extracurricular-rule-edit.component';
import {ExtracurricularRuleListComponent} from './extracurricular-rule/extracurricular-rule-list/extracurricular-rule-list.component';
import {ExtracurricularRuleComponent} from './extracurricular-rule/extracurricular-rule.component';
import {MasterCoachEditComponent} from './master-coach/master-coach-edit/master-coach-edit.component';
import {RegistrationOnlineComponent} from './registration-online/registration-online.component';
import {
  RegistrationOnlineListComponent,
} from './registration-online/registration-online-list/registration-online-list.component';

const routes: Routes = [
  {
    path: '',
    component: ExtracurricularComponent,
    children: [
      {
        path: 'master-category',
        component: MasterCategoryComponent,
        data: {
          breadcrumb: {
            label: 'Master Category',
            info: 'globe-outline',
          },
        },
        children: [
          {
            path: '',
            component: MasterCategoryListComponent,
          },
          {
            path: 'list',
            component: MasterCategoryListComponent,
          },
          {
            path: ':category_id/edit',
            component: MasterCategoryEditComponent,
            data: {
              breadcrumb: {
                label: 'Edit',
                info: 'edit-2-outline',
              },
            },
          },
          {
            path: 'add',
            component: MasterCategoryAddComponent,
            data: {
              breadcrumb: {
                label: 'Add Extracurricular Category',
                info: 'plus-square-outline',
              },
            },
          },
        ],
      },
      {
        path: 'master-coach',
        component: MasterCoachComponent,
        children: [
          {
            path: '',
            component: MasterCoachListComponent,
          },
          {
            path: 'list',
            component: MasterCoachListComponent,
          },
          {
            path: 'add',
            component: MasterCoachAddComponent,
            data: {
              breadcrumb: {
                label: 'Add',
                info: 'file-add-outline',
              },
            },
          },
          {
            path: ':id/profile',
            component: MasterCoachProfileComponent,
            data: {
              breadcrumb: {
                label: 'Profile',
                info: 'person-outline',
              },
            },
          },
          {
            path: ':id/add-history',
            component: MasterCoachAddHistoryComponent,
            data: {
              breadcrumb: {
                label: 'Add Coach History',
                info: 'person-outline',
              },
            },
          },
          {
            path: ':id/edit-history',
            component: MasterCoachEditHistoryComponent,
            data: {
              breadcrumb: {
                label: 'Edit Coach History',
                info: 'person-outline',
              },
            },
          },
          {
            path: ':id/edit-profile',
            component: MasterCoachEditComponent,
            data: {
              breadcrumb: {
                label: 'Edit Profile',
                info: 'person-outline',
              },
            },
          },
        ],
        data: {
          breadcrumb: {
            label: 'Master Coach',
            info: 'people-outline',
          },
        },
      },
      {
        path: 'master-extracurricular',
        component: MasterExtracurricularComponent,
        children: [
          {
            path: '',
            component: MasterExtracurricularListComponent,
          },
          {
            path: 'copy-from-existing',
            component: MasterExtracurricularCopyFromExistingComponent,
            data: {
              breadcrumb: {
                label: 'Copy From Existing',
                info: 'copy-outline',
              },
            },
          },
          {
            path: 'add',
            component: MasterExtracurricularAddComponent,
            data: {
              breadcrumb: {
                label: 'Add',
                info: 'file-add-outline',
              },
            },
          },
          {
            path: ':id/edit',
            component: MasterExtracurricularEditComponent,
            data: {
              breadcrumb: {
                label: 'Edit',
                info: 'edit-2-outline',
              },
            },
          },
        ],
        data: {
          breadcrumb: {
            label: 'Master Extracurricular',
            info: 'color-palette-outline',
          },
        },
      },
      {
        path: 'online-registration',
        component: OnlineRegistrationComponent,
        data: {
          breadcrumb: {
            label: 'Online Registration',
            info: 'file-add-outline',
          },
        },
        children: [
          {
            path: '',
            component: OnlineRegistrationListComponent,
          },
        ],
      },
      {
        path: 'registration-online',
        component: RegistrationOnlineComponent,
        data: {
          breadcrumb: {
            label: 'Registration Online',
            info: 'file-add-outline',
          },
        },
        children: [
          {
            path: '',
            component: RegistrationOnlineListComponent,
          },
        ],
      },
      {
        path: 'excul-attendance',
        component: AttendanceComponent,
        data: {
          breadcrumb: {
            label: '',
          },
        },
        children: [
          {
            path: '',
            component: AttendanceListComponent,
            data: {
              breadcrumb: {
                label: 'Extracurricular Attendance',
                info: 'calendar-outline',
              },
            },
          },
          {
            path: 'list',
            component: AttendanceListComponent,
            data: {
              breadcrumb: {
                label: 'Extracurricular Attendance',
                info: 'clipboard-outline',
              },
            },
          },
          {
            path: ':id/edit/:date',
            component: AttendanceEditComponent,
            data: {
              breadcrumb: {
                label: 'Edit Attendance',
                info: 'edit-outline',
              },
            },
          },
          {
            path: ':id/entry/:date',
            component: AttendanceEntryComponent,
            data: {
              breadcrumb: {
                label: 'Entry Attendance',
                info: 'file-add-outline',
              },
            },
          },
        ],
      },
      {
        path: 'extracurricular-rule',
        component: ExtracurricularRuleComponent,
        data: {
          breadcrumb: {
            label: 'Extracurricular Rule',
            info: 'file-text-outline',
          },
        },
        children: [
          {
            path: '',
            component: ExtracurricularRuleListComponent,
          },
          {
            path: ':rule_id/edit',
            component: ExtracurricularRuleEditComponent,
            data: {
              breadcrumb: {
                label: 'Edit',
                info: 'edit-2-outline',
              },
            },
          },
          {
            path: 'add',
            component: ExtracurricularRuleAddComponent,
            data: {
              breadcrumb: {
                label: 'Add Extracurricular Rule',
                info: 'plus-square-outline',
              },
            },
          },
        ],
      },
    ],
    data: {
      breadcrumb: {
        label: 'Extracurricular',
        info: 'pantone-outline',
        disable: true,
      },
    },
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ExtracurricularRoutingModule {
}
