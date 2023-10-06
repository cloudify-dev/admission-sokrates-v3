import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import {StudentComponent} from './student.component';
import {StudentDataComponent} from './student-data/student-data.component';
import {StudentListComponent} from './student-data/student-list/student-list.component';
import {StudentAddComponent} from './student-data/student-add/student-add.component';
import {StudentPhotoUploadComponent} from './student-data/student-photo-upload/student-photo-upload.component';
import {StudentProfileComponent} from './student-data/student-profile/student-profile.component';
import {StudentDataFormEditStudentComponent} from './student-data/student-profile/student-profile-edit-form-templates/student/student-edit.component';
import {StudentDataFormEditParentComponent} from './student-data/student-profile/student-profile-edit-form-templates/parent/parent-edit.component';
import {StudentDataFormEditGuardianComponent} from './student-data/student-profile/student-profile-edit-form-templates/guardian/guardian-edit.component';
import {StudentDataFormAddParentComponent} from './student-data/student-profile/student-profile-add-form-templates/parent/parent-add.component';
import {StudentDataFormAddSchoolHistoryComponent} from './student-data/student-profile/student-profile-add-form-templates/school-history/school-history-add.component';
import {StudentDataFormAddSiblingsComponent} from './student-data/student-profile/student-profile-add-form-templates/sibling/sibling-add.component';
import {MedicalRecordEditComponent} from './student-data/student-profile/student-profile-edit-form-templates/medical-record/medical-record-edit.component';
import {StudentDataFormEditSchoolHistoryComponent} from './student-data/student-profile/student-profile-edit-form-templates/school-history/school-history-edit.component';
import {StudentDataFormEditSiblingsComponent} from './student-data/student-profile/student-profile-edit-form-templates/sibling/sibling-edit.component';
import {MyStudentComponent} from './my-student/my-student.component';
import {MyStudentListComponent} from './my-student/my-student-list/my-student-list.component';
import {StudentPortfolioComponent} from './student-portfolio/student-portfolio.component';
import {StudentPortfolioListComponent} from './student-portfolio/student-portfolio-list/student-portfolio-list.component';
import {StudentPortfolioAddComponent} from './student-portfolio/student-portfolio-add/student-portfolio-add.component';
import {StudentPortfolioEditComponent} from './student-portfolio/student-portfolio-edit/student-portfolio-edit.component';


const routes: Routes = [
  {
    path: '',
    component: StudentComponent,
    children: [
      {
        path: 'student-data',
        component: StudentDataComponent,
        children: [
          {
            path: '',
            redirectTo: 'student-list',
          },
          {
            path: 'student-list',
            component: StudentListComponent,
            data: {breadcrumb: {skip: true}},
          },
          {
            path: 'new',
            component: StudentAddComponent,
            data: {
              breadcrumb: {
                label: 'Add Student',
                info: 'plus-square-outline',
              },
            },
          },
          {
            path: 'upload-student-photo',
            component: StudentPhotoUploadComponent,
            data: {
              breadcrumb: {
                label: 'Upload Student Photo',
                info: 'cloud-upload-outline',
              },
            },
          },
          {
            path: ':id/profile',
            component: StudentProfileComponent,
            data: {
              breadcrumb: {
                label: 'student_data.menu.student_profile',
                info: 'person-outline',
              },
            },
          },
          {
            path: ':id/student-edit',
            component: StudentDataFormEditStudentComponent,
            data: {
              breadcrumb: {
                label: 'student_data.menu.edit_student_data',
                info: 'edit-outline',
              },
            },
          },
          {
            path: ':id/parent-edit',
            component: StudentDataFormEditParentComponent,
            data: {
              breadcrumb: {
                label: 'student_data.menu.edit_parent_data',
                info: 'edit-outline',
              },
            },
          },
          {
            path: ':id/guardian-edit',
            component: StudentDataFormEditGuardianComponent,
            data: {
              breadcrumb: {
                label: 'student_data.menu.edit_guardian_data',
                info: 'edit-outline',
              },
            },
          },
          {
            path: ':id/medical-record-edit',
            component: MedicalRecordEditComponent,
            data: {
              breadcrumb: {
                label: 'student_data.menu.edit_medical_record',
                info: 'edit-outline',
              },
            },
          },
          {
            path: ':id/school-history-edit',
            component: StudentDataFormEditSchoolHistoryComponent,
            data: {
              breadcrumb: {
                label: 'student_data.menu.edit_school_history',
                info: 'edit-outline',
              },
            },
          },
          {
            path: ':id/sibling-edit',
            component: StudentDataFormEditSiblingsComponent,
            data: {
              breadcrumb: {
                label: 'student_data.menu.edit_sibling_data',
                info: 'edit-outline',
              },
            },
          },
          {
            path: ':id/parent-add',
            component: StudentDataFormAddParentComponent,
            data: {
              breadcrumb: {
                label: 'student_data.menu.add_parent_data',
                info: 'plus-square-outline',
              },
            },
          },
          {
            path: ':id/school-history-add',
            component: StudentDataFormAddSchoolHistoryComponent,
            data: {
              breadcrumb: {
                label: 'student_data.menu.add_school_history',
                info: 'plus-square-outline',
              },
            },
          },
          {
            path: ':id/sibling-add',
            component: StudentDataFormAddSiblingsComponent,
            data: {
              breadcrumb: {
                label: 'student_data.menu.add_sibling_data',
                info: 'plus-square-outline',
              },
            },
          },
        ],
        data: {
          breadcrumb: {
            label: 'student_data.menu.student_data',
            info: 'people-outline',
          },
        },
      },
    ],
    data: {
      breadcrumb: {
        label: 'menu.student.student',
        info: 'smiling-face-outline',
        disable: true,
      },
    },
  },
  {
    path: '',
    component: StudentComponent,
    children: [
      {
        path: 'my-student',
        component: MyStudentComponent,
        children: [
          {
            path: '',
            redirectTo: 'my-student-list',
          },
          {
            path: 'my-student-list',
            component: MyStudentListComponent,
            data: {breadcrumb: {skip: true}},
          },
          // {
          //   path: ':id/profile',
          //   component: StudentProfileComponent,
          //   data: {
          //     breadcrumb: {
          //       label: 'student_data.menu.student_profile',
          //     },
          //   },
          // },
        ],
        data: {
          breadcrumb: {
            label: 'student_data.menu.student_data',
            info: 'people-outline',
          },
        },
      },
    ],
    data: {
      breadcrumb: {
        label: 'menu.student.student',
        info: 'people-outline',
      },
    },
  },
  {
    path: '',
    component: StudentComponent,
    children: [
      {
        path: 'student-portfolio',
        component: StudentPortfolioComponent,
        children: [
          {
            path: '',
            redirectTo: 'student-portfolio/list',
          },
          {
            path: 'student-portfolio/list',
            component: StudentPortfolioListComponent,
            data: {breadcrumb: {skip: true}},
          },
          {
            path: 'student-portfolio/add',
            component: StudentPortfolioAddComponent,
            data: {breadcrumb: {
              label: 'student_data.menu.add_student_portfolio',
                info: 'plus-outline',
              },
            },
          },
          {
            path: 'student-portfolio/edit/:album_id',
            component: StudentPortfolioEditComponent,
            data: {breadcrumb: {
                label: 'student_data.menu.edit_student_portfolio',
                info: 'edit-2-outline',
              },
            },
          },
        ],
        data: {
          breadcrumb: {
            label: 'student_data.menu.portfolio',
            info: 'archive-outline',
          },
        },
      },
    ],
  },
  {
    path: 'my-profile',
    loadChildren: () => import('./student-my-profile/student-my-profile.module').then(m => m.StudentMyProfileModule),
  },
  {
    path: 'student-additional-data',
    loadChildren: () => import('./student-additional-data/student-additional-data.module').then(m => m.StudentAdditionalDataModule),
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class StudentRoutingModule { }
