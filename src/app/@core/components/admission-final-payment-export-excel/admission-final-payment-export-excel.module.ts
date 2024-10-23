import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {TranslateModule} from '@ngx-translate/core';
import {NbCheckboxModule, NbButtonModule, NbSpinnerModule} from '@nebular/theme';
import {AdmissionService} from '../../api/admission.service';
import { AdmissionFinalPaymentExportExcelComponent } from './admission-final-payment-export-excel.component';


@NgModule({
  declarations: [
    AdmissionFinalPaymentExportExcelComponent,
  ],
  exports: [
    AdmissionFinalPaymentExportExcelComponent,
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
export class AdmissionFinalPaymentExportExcelModule {
}
