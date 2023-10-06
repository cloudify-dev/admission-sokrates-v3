import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {FormsModule} from '@angular/forms';
import {NbCardModule, NbLayoutModule, NbSelectModule, NbSpinnerModule} from '@nebular/theme';
import {TranslateModule} from '@ngx-translate/core';
import {NgSelectModule} from '@ng-select/ng-select';
import { SelectReportAdditionalCategoryComponent } from './select-report-additional-category.component';

@NgModule({
  declarations: [SelectReportAdditionalCategoryComponent],
  imports: [
    CommonModule,
    FormsModule,
    NbSelectModule,
    NbLayoutModule,
    NbCardModule,
    TranslateModule,
    NbSpinnerModule,
    NgSelectModule,
  ],
  exports: [SelectReportAdditionalCategoryComponent],
})
export class SelectReportAdditionalCategoryModule { }
