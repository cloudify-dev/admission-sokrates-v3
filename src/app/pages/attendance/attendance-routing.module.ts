import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { AttendanceComponent } from './attendance.component';
import { DailyAttendanceComponent } from './daily-attendance/daily-attendance.component';
import { DailyAttendanceAddComponent } from './daily-attendance/daily-attendance-add/daily-attendance-add.component';
import { DailyAttendanceViewComponent } from './daily-attendance/daily-attendance-view/daily-attendance-view.component';

import { AttendanceDailyByAdminComponent } from './daily-by-admin/daily-by-admin.component';
import { AttendanceDailyByAdminViewComponent } from './daily-by-admin/daily-by-admin-view/daily-by-admin-view.component';
import { AttendanceDailyByAdminAddComponent } from './daily-by-admin/daily-by-admin-add/daily-by-admin-add.component';
import { AttendanceDailyByAdminUploadComponent } from './daily-by-admin/daily-by-admin-upload/daily-by-admin-upload.component';

import { AttendanceStudentSessionComponent } from './student-session/student-session.component';
import { AttendanceStudentSessionViewComponent } from './student-session/student-session-view/student-session-view.component';
import { AttendanceStudentSessionAddComponent } from './student-session/student-session-add/student-session-add.component';

import { TeacherAttendanceComponent } from './teacher-attendance/teacher-attendance.component';
import { TeacherAttendanceViewComponent } from './teacher-attendance/teacher-attendance-view/teacher-attendance-view.component';
import { TeacherAttendanceAddComponent } from './teacher-attendance/teacher-attendance-add/teacher-attendance-add.component';
import { TeacherAttendanceEditComponent } from './teacher-attendance/teacher-attendance-edit/teacher-attendance-edit.component';
import { TeacherAttendanceUploadComponent } from './teacher-attendance/teacher-attendance-upload/teacher-attendance-upload.component';

const routes: Routes = [
  {
    path: '',
    component: AttendanceComponent,
    children: [
      {
        path: 'daily-attendance',
        component: DailyAttendanceComponent,
        data: {
          breadcrumb: {
            label: 'Daily Attendance',
            info: 'done-all-outline',
          },
        },
        children: [
          {
            path: '',
            redirectTo: 'view',
          },
          {
            path: 'view',
            component: DailyAttendanceViewComponent,
            data: { breadcrumb: { skip: true } },
          },
          {
            path: ':select-class/:date/add',
            component: DailyAttendanceAddComponent,
            data: {
              breadcrumb: {
                label: 'Add',
              },
            },
          },
        ],
      },
      {
        path: 'daily-by-admin',
        component: AttendanceDailyByAdminComponent,
        data: {
          breadcrumb: {
            label: 'Daily by Admin',
            info: 'done-all-outline',
          },
        },
        children: [
          {
            path: '',
            redirectTo: 'view',
          },
          {
            path: 'view',
            component: AttendanceDailyByAdminViewComponent,
            data: { breadcrumb: { skip: true } },
          },
          {
            path: 'upload',
            component: AttendanceDailyByAdminUploadComponent,
            data: {
              breadcrumb: {
                label: 'Upload',
              },
            },
          },
          {
            path: ':select-class/:date/add',
            component: AttendanceDailyByAdminAddComponent,
            data: {
              breadcrumb: {
                label: 'Add',
              },
            },
          },
        ],
      },
      {
        path: 'attendance-session',
        component: AttendanceStudentSessionComponent,
        data: {
          breadcrumb: {
            label: 'Attendance Student Sessions',
            info: 'done-all-outline',
          },
        },
        children: [
          {
            path: '',
            redirectTo: 'view',
          },
          {
            path: 'view',
            component: AttendanceStudentSessionViewComponent,
            data: { breadcrumb: { skip: true } },
          },
          {
            path: ':schedule_uuid/add',
            component: AttendanceStudentSessionAddComponent,
            data: {
              breadcrumb: {
                label: 'Add',
              },
            },
          },
        ],
      },
      {
        path: 'teacher-attendance',
        component: TeacherAttendanceComponent,
        data: {
          breadcrumb: {
            label: 'Teacher Attendance',
            info: 'done-all-outline',
          },
        },
        children: [
          {
            path: '',
            redirectTo: 'view',
          },
          {
            path: 'view',
            component: TeacherAttendanceViewComponent,
            data: { breadcrumb: { skip: true } },
          },
          {
            path: ':academic_year/:period_id/:school_location_id/:school_level_id/:date/add',
            component: TeacherAttendanceAddComponent,
            data: {
              breadcrumb: {
                label: 'Add',
              },
            },
          },
          {
            path: ':academic_year/:period_id/:school_location_id/:school_level_id/:date/edit',
            component: TeacherAttendanceEditComponent,
            data: {
              breadcrumb: {
                label: 'Edit',
              },
            },
          },
          {
            path: 'upload',
            component: TeacherAttendanceUploadComponent,
            data: {
              breadcrumb: {
                label: 'Upload',
              },
            },
          },
        ],
      },
    ],
    data: {
      breadcrumb: {
        label: 'Attendance',
        info: 'person-done-outline',
        disable: true,
      },
    },
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AttendanceRoutingModule {}
