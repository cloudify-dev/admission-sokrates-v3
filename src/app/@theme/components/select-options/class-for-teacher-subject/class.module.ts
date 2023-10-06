import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {ClassComponent} from './class.component';
import {NgSelectModule} from '@ng-select/ng-select';
import {FormsModule} from '@angular/forms';



@NgModule({
  declarations: [ClassComponent],
  imports: [
    CommonModule,
    NgSelectModule,
    FormsModule,
  ],
  exports: [ClassComponent],
})
export class ClassForSpecialSubjectAllocationModule { }
