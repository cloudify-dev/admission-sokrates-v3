import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {TranslateModule} from '@ngx-translate/core';
import {
  NbCheckboxModule,
  NbButtonModule,
  NbSpinnerModule,
  NbRadioModule,
  NbDatepickerModule,
  NbInputModule,
} from '@nebular/theme';
import {AdmissionService} from '../../api/admission.service';
import {AdmissionCandidateAllowGenerateNisComponent} from './admission-candidate-allow-generate-nis.component';
import {ThemeModule} from '../../../@theme/theme.module';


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
    NbCheckboxModule,
    NbRadioModule,
    NbDatepickerModule,
    NbInputModule,
    ThemeModule,
  ],
  providers: [
    AdmissionService,
  ],
})
export class AdmissionCandidateAllowGenerateNisModule {
}
