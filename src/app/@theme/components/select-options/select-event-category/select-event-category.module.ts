import { NgModule } from '@angular/core';
import {NgSelectModule} from '@ng-select/ng-select';
import { CommonModule } from '@angular/common';
import {SelectEventCategoryComponent} from './select-event-category.component';
import {FormsModule} from '@angular/forms';



@NgModule({
  declarations: [SelectEventCategoryComponent],
  imports: [
    CommonModule,
    NgSelectModule,
    FormsModule,
  ],
  exports: [
    SelectEventCategoryComponent,
  ],
})
export class SelectEventCategoryModule { }
