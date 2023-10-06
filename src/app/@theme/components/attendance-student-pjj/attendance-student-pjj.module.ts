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
import { AttendanceService } from '../../../@core/api/attendance.service';
import { AttendanceStudentPjjComponent } from './attendance-student-pjj.component';

@NgModule({
  declarations: [AttendanceStudentPjjComponent],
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

  ],
  exports: [AttendanceStudentPjjComponent],
  providers: [
    AttendanceService,
  ],
})
export class AttendanceStudentPjjModule {}
