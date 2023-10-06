import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {GenerateDataDialogComponent} from './generate-data-dialog.component';
import {
  NbCardModule,
  NbAlertModule,
  NbButtonModule,
  NbInputModule, NbSpinnerModule,
} from '@nebular/theme';
import {TranslateModule} from '@ngx-translate/core';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {TenantService} from '../../api/tenant.service';
import {PersonnelService} from '../../api/personnel.service';

@NgModule({
  declarations: [
    GenerateDataDialogComponent,
  ],
  exports: [
    GenerateDataDialogComponent,
  ],
  imports: [
    NbCardModule,
    NbAlertModule,
    NbButtonModule,
    CommonModule,
    TranslateModule,
    FormsModule,
    ReactiveFormsModule,
    NbInputModule,
    NbSpinnerModule,
  ],
  providers: [
    PersonnelService,
    TenantService,
  ],
})
export class GenerateDataDialogModule {
}
