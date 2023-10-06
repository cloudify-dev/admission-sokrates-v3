import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {SelectCompetencyComponent} from './select-competency.component';
import {ScoringService} from '../../api/scoring.service';
import {NgSelectModule} from '@ng-select/ng-select';
import {FormsModule} from '@angular/forms';


@NgModule({
  declarations: [
    SelectCompetencyComponent,
  ],
  imports: [
    CommonModule,
    NgSelectModule,
    FormsModule,
  ],
  providers: [
    ScoringService,
  ],
  exports: [
    SelectCompetencyComponent,
  ],
})
export class SelectCompetencyModule {
}
