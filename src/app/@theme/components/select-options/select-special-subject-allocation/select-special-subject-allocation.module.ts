import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SelectSpecialSubjectAllocationComponent } from './select-special-subject-allocation.component';
import {NgSelectModule} from '@ng-select/ng-select';
import {FormsModule} from '@angular/forms';



@NgModule({
  declarations: [
    SelectSpecialSubjectAllocationComponent,
  ],
  imports: [
    CommonModule,
    NgSelectModule,
    FormsModule,
  ],
  exports: [
    SelectSpecialSubjectAllocationComponent,
  ],
})
export class SelectSpecialSubjectAllocationModule { }
