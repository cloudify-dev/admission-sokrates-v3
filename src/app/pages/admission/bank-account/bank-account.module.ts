import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { NbRadioModule, NbToggleModule } from '@nebular/theme';
import { SelectMultipleSchoolLocationModule } from '../../../@core/components/select-multiple-school-location/select-multiple-school-location.module';
import { ThemeModule } from '../../../@theme/theme.module';
import { AdmissionSharedModule } from '../admission-shared.module';
import { BankAccountComponent } from './bank-account.component';
import { BankAccountListComponent } from './bank-account-list/bank-account-list.component';
import { BankAccountRoutingModule } from './bank-account-routing.module';

@NgModule({
  declarations: [BankAccountComponent, BankAccountListComponent],
  imports: [
    BankAccountRoutingModule,
    AdmissionSharedModule,
    ThemeModule,
    SelectMultipleSchoolLocationModule,
    NbRadioModule,
    NbToggleModule,
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class BankAccountModule {}
