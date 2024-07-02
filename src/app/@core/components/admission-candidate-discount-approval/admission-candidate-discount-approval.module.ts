import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {TranslateModule} from '@ngx-translate/core';
import {
  NbButtonModule,
  NbSpinnerModule,
} from '@nebular/theme';
import {AdmissionService} from '../../api/admission.service';
import { AdmissionCandidateDiscountApprovalComponent } from './admission-candidate-discount-approval.component';


@NgModule({
  declarations: [
    AdmissionCandidateDiscountApprovalComponent,
  ],
  exports: [
    AdmissionCandidateDiscountApprovalComponent,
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
export class AdmissionCandidateDiscountApprovalModule {
}
