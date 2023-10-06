import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {NgSelectModule} from '@ng-select/ng-select';
import {FormsModule} from '@angular/forms';
import {FinanceCategoryComponent} from './finance-category.component';
import {FinanceService} from '../../../../@core/api/finance.service';

@NgModule({
  declarations: [
    FinanceCategoryComponent,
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
    FinanceCategoryComponent,
  ],
  })
export class FinanceCategoryModule {}
