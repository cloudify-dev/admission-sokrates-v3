import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {TranslateModule} from '@ngx-translate/core';
import {AdmissionCandidateExportExcelComponent} from './admission-candidate-export-excel.component';
import {NbCheckboxModule, NbButtonModule, NbSpinnerModule} from '@nebular/theme';
import {AdmissionService} from '../../api/admission.service';


@NgModule({
  declarations: [
    AdmissionCandidateExportExcelComponent,
  ],
  exports: [
    AdmissionCandidateExportExcelComponent,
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
export class AdmissionCandidateExportExcelModule {
}
