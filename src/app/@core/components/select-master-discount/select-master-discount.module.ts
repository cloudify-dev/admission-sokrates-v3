import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {NgSelectModule} from '@ng-select/ng-select';
import {TranslateModule} from '@ngx-translate/core';
import {FormsModule} from '@angular/forms';
import {SelectMasterDiscountComponent} from './select-master-discount.component';
import {FinanceService} from '../../api/finance.service';


@NgModule({
  declarations: [
    SelectMasterDiscountComponent,
  ],
  exports: [
    SelectMasterDiscountComponent,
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
export class SelectMasterDiscountModule {
}
