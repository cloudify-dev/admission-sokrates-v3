import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TeacherComponent } from './filtered-teacher.component';
import { NbSelectModule, NbLayoutModule, NbCardModule  } from '@nebular/theme';
import {NgSelectModule} from '@ng-select/ng-select';
import {FormsModule} from '@angular/forms';

@NgModule({
  imports: [
    CommonModule,
    NbSelectModule,
    NbLayoutModule,
    NbCardModule,
    NgSelectModule,
    FormsModule,
  ],
  declarations: [TeacherComponent],
  exports: [TeacherComponent],
})
export class FilteredTeacherSelectOptionsModule {
}
