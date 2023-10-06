import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClassGetStudentComponent } from './class-get-student.component';
import { FormsModule } from '@angular/forms';
import { NbCardModule, NbLayoutModule, NbSelectModule } from '@nebular/theme';
import { NgSelectModule } from '@ng-select/ng-select';

@NgModule({
  imports: [
    CommonModule,
    NbSelectModule,
    NbLayoutModule,
    NbCardModule,
    NgSelectModule,
    FormsModule,
  ],
  declarations: [ClassGetStudentComponent],
  exports: [ClassGetStudentComponent],
})
export class ClassGetStudentModule { }
