import {NgModule} from '@angular/core';
import {Routes, RouterModule} from '@angular/router';
import {SchoolSettingComponent} from './school-setting.component';
import {SchoolSettingListComponent} from './school-setting-list/school-setting-list.component';
import {
  SchoolSettingListAcademicComponent,
} from './school-setting-list/school-setting-list-academic/school-setting-list-academic.component';
import {SchoolSettingFormComponent} from './school-setting-form/school-setting-form.component';
import {SchoolSettingAcademicEditComponent} from './school-setting-academic-edit/school-setting-academic-edit.component';
import {SchoolSettingListSubjectComponent} from './school-setting-list/school-setting-list-subject/school-setting-list-subject.component';
import {SchoolSettingSubjectEditComponent} from './school-setting-subject-edit/school-setting-subject-edit.component';
import {SchoolSettingSubjectAddComponent} from './school-setting-subject-add/school-setting-subject-add.component';
import {SchoolSettingSubjectAddFromExistingComponent} from './school-setting-subject-add-from-existing/school-setting-subject-add-from-existing.component';

const routes: Routes = [
  {
    path: '',
    component: SchoolSettingComponent,
    data: {
      breadcrumb: {
        label: 'School Setting',
        info: 'settings-2-outline',
      },
    },
    children: [
      {
        path: '',
        redirectTo: 'list',
      },
      {
        path: 'list',
        component: SchoolSettingListComponent,
        data: {breadcrumb: {skip: true}},
        children: [
          {
              path: '',
              redirectTo: 'academic',
          },
          {
            path: 'academic',
            component: SchoolSettingListAcademicComponent,
            data: {
              breadcrumb: {
                label: 'Academic Calendar List',
                info: 'calendar-outline',
              },
            },
          },
          {
            path: 'subject',
            component: SchoolSettingListSubjectComponent,
            data: {
              breadcrumb: {
                label: 'Subject List',
                info: 'book-outline',
              },
            },
          },
        ],
      },
      {
        path: 'academic-edit/:id',
        component: SchoolSettingAcademicEditComponent,
        data: {
          breadcrumb: {
            label: 'menu.school.academic_calendar_edit',
            info: 'edit-outline',
          },
        },
      },
      {
        path: 'subject-edit/:subject_id',
        component: SchoolSettingSubjectEditComponent,
        data: {
          breadcrumb: {
            label: 'Subject Edit',
            info: 'edit-outline',
          },
        },
      },
      {
        path: 'subject-add',
        component: SchoolSettingSubjectAddComponent,
        data: {
          breadcrumb: {
            label: 'Subject Add',
            info: 'plus-outline',
          },
        },
      },
      {
        path: 'subject-add-from-existing',
        component: SchoolSettingSubjectAddFromExistingComponent,
        data: {
          breadcrumb: {
            label: 'Subject Add From Existing',
            info: 'copy-outline',
          },
        },
      },
    ],
  },
  {
    path: 'form',
    component: SchoolSettingFormComponent,
    data: {
      breadcrumb: {
        label: 'menu.school.school_setting_form',
        info: 'file-outline',
      },
    },
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class SchoolSettingRoutingModule {
}
