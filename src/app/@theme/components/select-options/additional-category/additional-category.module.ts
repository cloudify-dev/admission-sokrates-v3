import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {FormsModule} from '@angular/forms';
import {TranslateModule} from '@ngx-translate/core';
import {NbCardModule, NbLayoutModule, NbSelectModule, NbSpinnerModule} from '@nebular/theme';
import {NgSelectModule} from '@ng-select/ng-select';
import {AdditionalCategoryComponent} from './additional-category.component';


@NgModule({
  declarations: [AdditionalCategoryComponent],
  imports: [
    CommonModule,
    NbSelectModule,
    NbLayoutModule,
    NbCardModule,
    NbSpinnerModule,
    NgSelectModule,
    TranslateModule,
    FormsModule,
  ],
  exports: [AdditionalCategoryComponent],
})
export class AdditionalCategoryModule { }
