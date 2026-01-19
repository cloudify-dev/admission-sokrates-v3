import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TestAttendanceComponent } from './test-attendance.component';
import { TestAttendanceListComponent } from './test-attendance-list/test-attendance-list.component';
import { TestAttendanceQrcodeComponent } from './test-attendance-qrcode/test-attendance-qrcode.component';

const routes: Routes = [
  {
    path: '',
    component: TestAttendanceComponent,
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
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TestAttendanceRoutingModule {}

