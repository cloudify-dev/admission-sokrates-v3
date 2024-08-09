import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {NgSelectModule} from '@ng-select/ng-select';
import {TranslateModule} from '@ngx-translate/core';
import {FormsModule} from '@angular/forms';
import {SelectBatchTargetComponent} from './select-batch-target.component';
import {AdmissionService} from '../../api/admission.service';


@NgModule({
  declarations: [
    SelectBatchTargetComponent,
  ],
  exports: [
    SelectBatchTargetComponent,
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
export class SelectBatchTargetModule {
}
