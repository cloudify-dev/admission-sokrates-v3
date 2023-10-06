import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {NgSelectModule} from '@ng-select/ng-select';
import {TranslateModule} from '@ngx-translate/core';
import {FormsModule} from '@angular/forms';
import {AdmissionService} from '../../api/admission.service';
import {SelectAdmissionPaymentMethodsComponent} from './select-admission-payment-methods.component';


@NgModule({
  declarations: [
    SelectAdmissionPaymentMethodsComponent,
  ],
  exports: [
    SelectAdmissionPaymentMethodsComponent,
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
export class SelectAdmissionPaymentMethodsModule {
}
