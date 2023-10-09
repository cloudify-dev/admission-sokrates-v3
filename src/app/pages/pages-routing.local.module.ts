import { RouterModule, Routes } from '@angular/router';
import { NgModule } from '@angular/core';

import { PagesComponent } from './pages.component';
import { AuthGuard } from '../@core/guards/auth.guard';
import { PagesGuard } from '../@core/guards/pages.guard';

const routes: Routes = [
  {
    path: '',
    component: PagesComponent,
    canActivate: [PagesGuard],
    canActivateChild: [AuthGuard],
    children: [
      {
        path: '',
        redirectTo: 'admission',
        pathMatch: 'full',
      },
      {
        path: 'admission',
        loadChildren: () => import('./admission/admission.module')
          .then(m => m.AdmissionModule),
        data: {
          breadcrumb: {
            label: 'menu.admission.admission',
            info: 'person-add-outline',
            disable: true,
          },
        },
      },
      /**
       * INI BUAT ACTIVIN ROUTE KALIAN DI LOCAL, jangan di commit
       */
      // {
      //   path: 'school',
      //   loadChildren: () => import('./school/school.module')
      //     .then(m => m.SchoolModule),
      // },
      // {
      //   path: 'school-scheduling',
      //   loadChildren: () => import('./school-scheduling/school-scheduling.module')
      //     .then(m => m.SchoolSchedulingModule),
      // },
      // {
      //   path: 'attendance',
      //   loadChildren: () => import('./attendance/attendance.module')
      //     .then(m => m.AttendanceModule),
      // },
      // {
      //   path: 'progress-report',
      //   loadChildren: () => import('./progress-report/progress-report.module')
      //     .then(m => m.ProgressReportModule),
      // },
      // {
      //   path: 'student',
      //   loadChildren: () => import('./student/student.module')
      //     .then(m => m.StudentModule),
      // },
      // {
      //   path: 'personnel',
      //   loadChildren: () => import('./personnel/personnel.module')
      //     .then(m => m.PersonnelModule),
      // },
      // {
      //   path: 'calendar',
      //   loadChildren: () => import('./calendar/calendar.module')
      //     .then(m => m.CalendarModule),
      // },
      // {
      //   path: 'management-reports',
      //   loadChildren: () => import('./management-report/management-report.module')
      //     .then(m => m.ManagementReportModule),
      // },
      // {
      //   path: 'library',
      //   loadChildren: () => import('./library/library.module')
      //     .then(m => m.LibraryModule),
      // },
      // {
      //   path: 'scoring',
      //   loadChildren: () => import('./scoring/scoring.module')
      //     .then(m => m.ScoringModule),
      // },
      // {
      //   path: 'setting',
      //   loadChildren: () => import('./setting/setting.module')
      //     .then(m => m.SettingModule),
      // },
      // {
      //   path: 'extracurricular',
      //   loadChildren: () => import('./extracurricular/extracurricular.module')
      //     .then(m => m.ExtracurricularModule),
      // },
      // {
      //   path: 'school-mapping',
      //   loadChildren: () => import('./school-mapping/school-mapping.module')
      //     .then(m => m.SchoolMappingModule),
      // },
      // {
      //   path: 'school-setting',
      //   loadChildren: () => import('./school-setting/school-setting.module')
      //     .then(m => m.SchoolSettingModule),
      // },
      // {
      //   path: 'school-info',
      //   loadChildren: () => import('./school-info/school-info.module')
      //     .then(m => m.SchoolInfoModule),
      // },
      // {
      //   path: 'asset-management',
      //   loadChildren: () => import('./asset-management/asset.module')
      //     .then(m => m.AssetModule),
      // },
      // {
      //   path: 'admission',
      //   loadChildren: () => import('./admission/admission.module')
      //     .then(m => m.AdmissionModule),
      // },
      // {
      //   path: 'finance',
      //   loadChildren: () => import('./finance/finance.module')
      //     .then(m => m.FinanceModule),
      // },
      // {
      //   path: 'school-gallery',
      //   loadChildren: () => import('./school-gallery/school-gallery.module')
      //     .then(m => m.SchoolGalleryModule),
      // },
      // {
      //   path: 'store',
      //   loadChildren: () => import('./store/store.module')
      //     .then(m => m.StoreModule),
      // },
      // {
      //   path: 'survey',
      //   loadChildren: () => import('./survey/survey.module')
      //     .then(m => m.SurveyModule),
      // },
      // {
      //   path: 'private-message',
      //   loadChildren: () => import('./private-message/private-message.module')
      //     .then(m => m.PrivateMessageModule),
      // },

    ],
    data: {
      breadcrumb: {
        label: 'Admission',
        info: 'home-outline',
      },
    },
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PagesRoutingModule {}
