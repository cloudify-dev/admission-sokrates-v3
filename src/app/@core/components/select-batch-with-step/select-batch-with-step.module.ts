import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {NgSelectModule} from '@ng-select/ng-select';
import {TranslateModule} from '@ngx-translate/core';
import {FormsModule} from '@angular/forms';
import {SelectBatchWithStepComponent} from './select-batch-with-step.component';
import {AdmissionService} from '../../api/admission.service';


@NgModule({
  declarations: [
    SelectBatchWithStepComponent,
  ],
  exports: [
    SelectBatchWithStepComponent,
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
export class SelectBatchWithStepModule {
}
