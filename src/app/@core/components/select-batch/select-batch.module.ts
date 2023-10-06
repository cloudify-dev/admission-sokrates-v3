import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {NgSelectModule} from '@ng-select/ng-select';
import {TranslateModule} from '@ngx-translate/core';
import {FormsModule} from '@angular/forms';
import {SelectBatchComponent} from './select-batch.component';
import {AdmissionService} from '../../api/admission.service';


@NgModule({
  declarations: [
    SelectBatchComponent,
  ],
  exports: [
    SelectBatchComponent,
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
export class SelectBatchModule {
}
