import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MasterReportCardSelectOptionsComponent } from './master-report-card.component';
import { NbSelectModule, NbLayoutModule, NbCardModule  } from '@nebular/theme';

@NgModule({
  imports: [
    CommonModule,
    NbSelectModule,
    NbLayoutModule,
    NbCardModule,
  ],
  declarations: [MasterReportCardSelectOptionsComponent],
  exports: [MasterReportCardSelectOptionsComponent],
})
export class MasterReportCardSelectOptionsModule {
}
