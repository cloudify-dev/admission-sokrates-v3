import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {TranslateModule} from '@ngx-translate/core';
import {NbCheckboxModule, NbButtonModule, NbSpinnerModule} from '@nebular/theme';
import {AdmissionService} from '../../api/admission.service';
import { AdmissionFeeTransactionExportExcelComponent } from './admission-fee-transaction-export-excel.component';


@NgModule({
  declarations: [
    AdmissionFeeTransactionExportExcelComponent,
  ],
  exports: [
    AdmissionFeeTransactionExportExcelComponent,
  ],
  imports: [
    CommonModule,
    TranslateModule,
    NbCheckboxModule,
    NbButtonModule,
    NbSpinnerModule,
  ],
  providers: [
    AdmissionService,
  ],
})
export class AdmissionFeeTransactionExportExcelModule {
}
