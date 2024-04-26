import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {TranslateModule} from '@ngx-translate/core';
import {
  NbButtonModule,
  NbSpinnerModule,
} from '@nebular/theme';
import {AdmissionService} from '../../api/admission.service';
import {AdmissionCandidateAllowGenerateNisComponent} from './admission-candidate-allow-generate-nis.component';


@NgModule({
  declarations: [
    AdmissionCandidateAllowGenerateNisComponent,
  ],
  exports: [
    AdmissionCandidateAllowGenerateNisComponent,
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
export class AdmissionCandidateAllowGenerateNisModule {
}
