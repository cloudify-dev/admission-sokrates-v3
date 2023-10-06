import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {StaffComponent} from './staff.component';
import {FormsModule} from '@angular/forms';
import {NgSelectModule} from '@ng-select/ng-select';
import {PersonnelService} from '../../../../@core/api/personnel.service';

@NgModule({
  declarations: [StaffComponent],
  imports: [
    CommonModule,
    FormsModule,
    NgSelectModule,
  ],
  providers: [PersonnelService],
  exports: [StaffComponent],
})
export class StaffModule { }
