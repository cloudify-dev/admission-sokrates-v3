import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MasterAttendanceSelectOptionsComponent } from './master-attendance.component';
import { NbSelectModule, NbLayoutModule, NbCardModule  } from '@nebular/theme';
import {NgSelectModule} from '@ng-select/ng-select';
import {FormsModule} from '@angular/forms';

@NgModule({
  imports: [
    CommonModule,
    NbLayoutModule,
    NbCardModule,
    NgSelectModule,
    FormsModule,
  ],
  declarations: [MasterAttendanceSelectOptionsComponent],
  exports: [MasterAttendanceSelectOptionsComponent],
})
export class MasterAttendanceSelectOptionsModule {
}
