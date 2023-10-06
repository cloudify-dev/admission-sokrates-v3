import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {
  NbLayoutModule,
  NbAccordionModule,
  NbAlertModule,
  NbButtonModule,
  NbCardModule,
  NbCheckboxModule,
  NbDatepickerModule,
  NbIconModule,
  NbInputModule,
  NbSelectModule,
  NbSpinnerModule,
  NbDialogModule,
  NbToastrModule,
  NbTooltipModule,
  NbTabsetModule,
} from '@nebular/theme';
import { ExportPersonnelDataComponent } from './export-personnel-data.component';
import { PersonnelService } from '../../../@core/api/personnel.service';
import { TranslateModule } from '@ngx-translate/core';

@NgModule({
  declarations: [ExportPersonnelDataComponent],
  imports: [
    CommonModule,
    NbLayoutModule,
    NbAccordionModule,
    NbAlertModule,
    NbButtonModule,
    NbCardModule,
    NbCheckboxModule,
    NbDatepickerModule,
    NbIconModule,
    NbInputModule,
    NbSelectModule,
    NbSpinnerModule,
    NbDialogModule,
    NbToastrModule,
    NbTooltipModule,
    NbTabsetModule,
    TranslateModule,
  ],
  exports: [ExportPersonnelDataComponent],
  providers: [
    PersonnelService,
  ],
})
export class ExportPersonnelDataModule {}
