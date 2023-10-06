import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {SelectExculCategoryComponent} from './select-excul-category.component';
import {NgSelectModule} from '@ng-select/ng-select';
import {FormsModule} from '@angular/forms';
import {ExtracurricularService} from '../../api/extracurricular.service';

@NgModule({
  declarations: [
    SelectExculCategoryComponent,
  ],
  imports: [
    CommonModule,
    NgSelectModule,
    FormsModule,
  ],
  providers: [
    ExtracurricularService,
  ],
  exports: [
    SelectExculCategoryComponent,
  ],
})
export class SelectExculCategoryModule { }
