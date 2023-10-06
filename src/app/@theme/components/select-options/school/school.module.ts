import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {NbCardModule, NbLayoutModule, NbSelectModule, NbSpinnerModule} from '@nebular/theme';
import {SelectSchoolComponent} from './school.component';
import {NgSelectModule} from '@ng-select/ng-select';
import {FormsModule} from '@angular/forms';


@NgModule({
  declarations: [SelectSchoolComponent],
  imports: [
    CommonModule,
    NbSelectModule,
    NbLayoutModule,
    NbCardModule,
    NbSpinnerModule,
    NgSelectModule,
    FormsModule,
  ],
  exports: [SelectSchoolComponent],
})
export class SelectSchoolModule { }
