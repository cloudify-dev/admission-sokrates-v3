import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {YearLevelComponent} from './year-level.component';
import {NbCardModule, NbLayoutModule, NbSelectModule} from '@nebular/theme';
import {NgSelectModule} from '@ng-select/ng-select';
import {TranslateModule} from '@ngx-translate/core';
import {FormsModule} from '@angular/forms';

@NgModule({
  declarations: [YearLevelComponent],
  imports: [
    CommonModule,
    NbSelectModule,
    NbLayoutModule,
    NbCardModule,
    NgSelectModule,
    TranslateModule,
    FormsModule,
  ],
  exports: [YearLevelComponent],
})
export class YearLevelModule { }
