import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {NgSelectModule} from '@ng-select/ng-select';
import {TranslateModule} from '@ngx-translate/core';
import {FormsModule} from '@angular/forms';
import {AdmissionService} from '../../api/admission.service';
import {SelectAssessmentComponent} from './select-assessment.component';


@NgModule({
  declarations: [
    SelectAssessmentComponent,
  ],
  exports: [
    SelectAssessmentComponent,
  ],
  providers: [
    AdmissionService,
  ],
  imports: [
    CommonModule,
    NgSelectModule,
    TranslateModule,
    FormsModule,
  ],
})
export class SelectAssessmentModule {
}
