import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {NgSelectModule} from '@ng-select/ng-select';
import {FormsModule} from '@angular/forms';
import {FinanceStatusComponent} from './finance-status.component';
import {FinanceService} from '../../../../@core/api/finance.service';


@NgModule({
  declarations: [
    FinanceStatusComponent,
  ],
  imports: [
    CommonModule,
    NgSelectModule,
    FormsModule,
  ],
  providers: [
    FinanceService,
  ],
  exports: [
    FinanceStatusComponent,
  ],
})
export class FinanceStatusModule {}
