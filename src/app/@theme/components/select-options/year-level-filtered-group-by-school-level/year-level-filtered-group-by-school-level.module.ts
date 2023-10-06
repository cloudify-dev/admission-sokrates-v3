import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {FormsModule} from '@angular/forms';
import {NbCardModule, NbLayoutModule, NbSelectModule, NbSpinnerModule} from '@nebular/theme';
import {TranslateModule} from '@ngx-translate/core';
import {NgSelectModule} from '@ng-select/ng-select';
import {YearLevelFilteredGroupBySchoolLevelComponent} from './year-level-filtered-group-by-school-level.component';

@NgModule({
  declarations: [YearLevelFilteredGroupBySchoolLevelComponent],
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
  exports: [YearLevelFilteredGroupBySchoolLevelComponent],
})
export class YearLevelFilteredGroupBySchoolLevelModule {
}
