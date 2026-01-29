import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { NbButtonModule, NbSpinnerModule, NbIconModule } from '@nebular/theme';
import { AdmissionService } from '../../api/admission.service';
import { AdmissionCandidateAgreementComponent } from './admission-candidate-agreement.component';

@NgModule({
  declarations: [AdmissionCandidateAgreementComponent],
  exports: [AdmissionCandidateAgreementComponent],
  imports: [CommonModule, TranslateModule, NbButtonModule, NbSpinnerModule, NbIconModule],
  providers: [AdmissionService],
})
export class AdmissionCandidateAgreementModule {}
