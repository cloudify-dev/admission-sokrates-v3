import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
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
// import { HotTableModule } from 'ng2-handsontable';
// import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { AttendanceService } from '../../../@core/api/attendance.service';
import { UploadDailyByAdminAttendanceDataComponent } from './upload-daily-by-admin-attendance-data.component';


@NgModule({
  declarations: [UploadDailyByAdminAttendanceDataComponent],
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
    // HotTableModule,
    NbTabsetModule,
    // NgbModule,


  ],
  exports: [UploadDailyByAdminAttendanceDataComponent],
  providers: [
    AttendanceService,
  ],
})
export class UploadDailyByAdminAttendanceDataModule {}
