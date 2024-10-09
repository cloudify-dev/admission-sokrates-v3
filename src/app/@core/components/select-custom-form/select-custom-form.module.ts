import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {NgSelectModule} from '@ng-select/ng-select';
import {TranslateModule} from '@ngx-translate/core';
import {FormsModule} from '@angular/forms';
import {SelectCustomFormComponent} from './select-custom-form.component';
import {FinanceService} from '../../api/finance.service';

@NgModule({
  declarations: [
    SelectCustomFormComponent,
  ],
  exports: [
    SelectCustomFormComponent,
  ],
  providers: [
    FinanceService,
  ],
  imports: [
    CommonModule,
    NgSelectModule,
    TranslateModule,
    FormsModule,
  ],
})
export class SelectCustomFormModule {
}
