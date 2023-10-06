import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {FormsModule} from '@angular/forms';
import {NbCardModule, NbLayoutModule, NbSelectModule, NbSpinnerModule} from '@nebular/theme';
import {YearLevelRelationsFilteredComponent} from './year-level-relations-filtered.component';
import {TranslateModule} from '@ngx-translate/core';
import {NgSelectModule} from '@ng-select/ng-select';
// Trigger Eko

@NgModule({
  declarations: [YearLevelRelationsFilteredComponent],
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
  exports: [YearLevelRelationsFilteredComponent],
})
export class YearLevelRelationsFilteredModule { }
