import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {FormsModule} from '@angular/forms';
import {NbCardModule, NbLayoutModule, NbSelectModule, NbSpinnerModule} from '@nebular/theme';
import {YearLevelFilteredComponent} from './year-level-filtered.component';
import {TranslateModule} from '@ngx-translate/core';
import {NgSelectModule} from '@ng-select/ng-select';

@NgModule({
  declarations: [YearLevelFilteredComponent],
  imports: [
    CommonModule,
    FormsModule,
    NbSelectModule,
    NbLayoutModule,
    NbCardModule,
    TranslateModule,
    NbSpinnerModule,
    NgSelectModule,
  ],
  exports: [YearLevelFilteredComponent],
})
export class YearLevelFilteredModule { }
