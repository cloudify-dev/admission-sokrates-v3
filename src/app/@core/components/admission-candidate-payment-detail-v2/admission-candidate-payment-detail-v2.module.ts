import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {TranslateModule} from '@ngx-translate/core';
import {
  NbButtonModule,
  NbSpinnerModule,
} from '@nebular/theme';
import {AdmissionService} from '../../api/admission.service';
import {AdmissionCandidatePaymentDetailV2Component} from './admission-candidate-payment-detail-v2.component';


@NgModule({
  declarations: [
    AdmissionCandidatePaymentDetailV2Component,
  ],
  exports: [
    AdmissionCandidatePaymentDetailV2Component,
  ],
  imports: [
    CommonModule,
    TranslateModule,
    NbButtonModule,
    NbSpinnerModule,
  ],
  providers: [
    AdmissionService,
  ],
})
export class AdmissionCandidatePaymentDetailV2Module {
}
