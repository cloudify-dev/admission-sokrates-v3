import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {NgSelectModule} from '@ng-select/ng-select';
import {FormsModule} from '@angular/forms';
import {PeriodSetupComponent} from './period-setup.component';
import {SettingService} from '../../../../@core/api/setting.service';

@NgModule({
  declarations: [
    PeriodSetupComponent,
  ],
  imports: [
    CommonModule,
    NgSelectModule,
    FormsModule,
  ],
  providers: [
    SettingService,
  ],
  exports: [
    PeriodSetupComponent,
  ],
})
export class PeriodSetupModule {}
