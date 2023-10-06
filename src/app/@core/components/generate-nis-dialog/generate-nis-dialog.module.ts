import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {GenerateNisDialogComponent} from './generate-nis-dialog.component';
import {
  NbCardModule,
  NbAlertModule,
  NbButtonModule,
  NbInputModule, NbSpinnerModule,
} from '@nebular/theme';
import {TranslateModule} from '@ngx-translate/core';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {StudentDataService} from '../../api/student-data.service';
import {TenantService} from '../../api/tenant.service';

@NgModule({
  declarations: [
    GenerateNisDialogComponent,
  ],
  exports: [
    GenerateNisDialogComponent,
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
    StudentDataService,
    TenantService,
  ],
})
export class GenerateNisDialogModule {
}
