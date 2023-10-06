import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UploadTeacherAttendanceDataComponent } from './upload-teacher-attendance-data.component';
import {
  NbLayoutModule,
  NbAccordionModule,
  NbAlertModule,
  NbButtonModule,
  NbCardModule,
  NbCheckboxModule,
  NbDatepickerModule,
  NbIconModule,
  NbInputModule,
  NbSelectModule,
  NbSpinnerModule,
  NbDialogModule,
  NbToastrModule,
  NbTooltipModule,
  NbTabsetModule,
} from '@nebular/theme';
import { AttendanceService } from '../../../@core/api/attendance.service';

// SELECT OPTIONS
import { AcademicYearModule } from '../select-options/academic-year/academic-year.module';
import { SchoolLevelAndLocationFilteredModule } from '../select-options/school-level-and-location-filtered/school-level-and-location-filtered.module';

@NgModule({
  declarations: [UploadTeacherAttendanceDataComponent],
  imports: [
    CommonModule,
    NbLayoutModule,
    NbAccordionModule,
    NbAlertModule,
    NbButtonModule,
    NbCardModule,
    NbCheckboxModule,
    NbDatepickerModule,
    NbIconModule,
    NbInputModule,
    NbSelectModule,
    NbSpinnerModule,
    NbDialogModule,
    NbToastrModule,
    NbTooltipModule,
    NbTabsetModule,

    AcademicYearModule,
    SchoolLevelAndLocationFilteredModule,
  ],
  exports: [UploadTeacherAttendanceDataComponent],
  providers: [
    AttendanceService,
  ],
})
export class UploadTeacherAttendanceDataModule {}
