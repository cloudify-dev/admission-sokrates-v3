import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {DirectiveModule} from '../../@core/directives/directive.module';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {AlertIntroduceSokratesNextModule} from '../../@core/components/alert-introduce-sokrates-next/alert-introduce-sokrates-next.module';
import {TranslateModule} from '@ngx-translate/core';
import {NgxDatatableModule} from '@swimlane/ngx-datatable';

import {AttendanceRoutingModule} from './attendance-routing.module';
import {AttendanceComponent} from './attendance.component';

import {AttendanceDailyByAdminComponent} from './daily-by-admin/daily-by-admin.component';
import {AttendanceDailyByAdminViewComponent} from './daily-by-admin/daily-by-admin-view/daily-by-admin-view.component';
import {AttendanceDailyByAdminAddComponent} from './daily-by-admin/daily-by-admin-add/daily-by-admin-add.component';
import {AttendanceDailyByAdminUploadComponent} from './daily-by-admin/daily-by-admin-upload/daily-by-admin-upload.component';

import {AttendanceStudentSessionComponent} from './student-session/student-session.component';
import {AttendanceStudentSessionViewComponent} from './student-session/student-session-view/student-session-view.component';
import {AttendanceStudentSessionAddComponent} from './student-session/student-session-add/student-session-add.component';

import {TeacherAttendanceComponent} from './teacher-attendance/teacher-attendance.component';
import {TeacherAttendanceViewComponent} from './teacher-attendance/teacher-attendance-view/teacher-attendance-view.component';
import {TeacherAttendanceAddComponent} from './teacher-attendance/teacher-attendance-add/teacher-attendance-add.component';
import {TeacherAttendanceEditComponent} from './teacher-attendance/teacher-attendance-edit/teacher-attendance-edit.component';
import {TeacherAttendanceUploadComponent} from './teacher-attendance/teacher-attendance-upload/teacher-attendance-upload.component';

import { NgApexchartsModule } from 'ng-apexcharts';
import { DropzoneModule } from 'ngx-dropzone-wrapper';


import {AttendanceService} from '../../@core/api/attendance.service';
import {UploadTeacherAttendanceDataModule} from '../../@theme/components/upload-teacher-attendance-data/upload-teacher-attendance-data.module';


import {
    NbTabsetModule,
    NbButtonModule,
    NbSelectModule,
    NbInputModule,
    NbIconModule,
    NbCheckboxModule,
    NbDatepickerModule,
    NbContextMenuModule,
    NbCardModule,
    NbSpinnerModule, NbAlertModule,
} from '@nebular/theme';

import {ClassSelectOptionsModule} from '../../@theme/components/select-options/class/class.module';
import {MonthSelectOptionsModule} from '../../@theme/components/select-options/month/month.module';
import {MasterAttendanceSelectOptionsModule} from '../../@theme/components/select-options/master-attendance/master-attendance.module';
import {SelectClassModule} from '../../@core/components/select-class/select-class.module';
import {DailyAttendanceAddComponent} from './daily-attendance/daily-attendance-add/daily-attendance-add.component';
import {DailyAttendanceViewComponent} from './daily-attendance/daily-attendance-view/daily-attendance-view.component';
import {DailyAttendanceComponent} from './daily-attendance/daily-attendance.component';

// SELECT OPTIONS
import {SchoolLevelAndLocationFilteredModule} from '../../@theme/components/select-options/school-level-and-location-filtered/school-level-and-location-filtered.module';
import {AcademicYearModule} from '../../@theme/components/select-options/academic-year/academic-year.module';
import {SchoolLevelModule} from '../../@theme/components/select-options/school-level/school-level.module';
import {YearLevelModule} from '../../@theme/components/select-options/year-level/year-level.module';
import {YearLevelFilteredModule} from '../../@theme/components/select-options/year-level-filtered/year-level-filtered.module';
import {UploadDailyByAdminAttendanceDataModule} from '../../@theme/components/upload-daily-by-admin-attendance-data/upload-daily-by-admin-attendance-data.module';
import {NgSelectModule} from '@ng-select/ng-select';

// SELECT OPTIONS

@NgModule({
  declarations: [
    AttendanceComponent,

    DailyAttendanceComponent,
    DailyAttendanceAddComponent,
    DailyAttendanceViewComponent,

    AttendanceStudentSessionComponent,
    AttendanceStudentSessionViewComponent,
    AttendanceStudentSessionAddComponent,

    AttendanceDailyByAdminComponent,
    AttendanceDailyByAdminViewComponent,
    AttendanceDailyByAdminAddComponent,
    AttendanceDailyByAdminUploadComponent,

    TeacherAttendanceComponent,
    TeacherAttendanceViewComponent,
    TeacherAttendanceAddComponent,
    TeacherAttendanceEditComponent,
    TeacherAttendanceUploadComponent,
  ],
    imports: [
        CommonModule,
        AttendanceRoutingModule,
        DirectiveModule,
        ReactiveFormsModule,
        AlertIntroduceSokratesNextModule,
        TranslateModule,
        NgxDatatableModule,


        NbCardModule,
        NbTabsetModule,
        NbButtonModule,
        NbSelectModule,
        NbInputModule,
        NbIconModule,
        NbCheckboxModule,
        NbDatepickerModule,
        NbContextMenuModule,
        NbSpinnerModule,

        NgApexchartsModule,
        DropzoneModule,

        ClassSelectOptionsModule,
        MonthSelectOptionsModule,
        MasterAttendanceSelectOptionsModule,
        MonthSelectOptionsModule,
        MasterAttendanceSelectOptionsModule,

        AcademicYearModule,
        SchoolLevelAndLocationFilteredModule,

        UploadTeacherAttendanceDataModule,
        NgSelectModule,
        NbSpinnerModule,
        UploadDailyByAdminAttendanceDataModule,
        UploadTeacherAttendanceDataModule,
        SelectClassModule,
        YearLevelFilteredModule,
        NbAlertModule,
    ],
  providers: [
      AttendanceService,
  ],
})
export class AttendanceModule {
}
