import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {TranslateModule} from '@ngx-translate/core';
import {
  NbButtonModule,
  NbSpinnerModule,
} from '@nebular/theme';
import {AdmissionService} from '../../api/admission.service';
import {AdmissionCandidatePaymentDetailComponent} from './admission-candidate-payment-detail.component';


@NgModule({
  declarations: [
    AdmissionCandidatePaymentDetailComponent,
  ],
  exports: [
    AdmissionCandidatePaymentDetailComponent,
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
export class AdmissionCandidatePaymentDetailModule {
}
