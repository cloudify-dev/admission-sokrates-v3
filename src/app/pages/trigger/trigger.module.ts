import { SweetAlert2Module } from '@sweetalert2/ngx-sweetalert2';
import { TriggerRoutingModule } from './trigger-routing.module';
import {
  NbAlertModule,
  NbButtonModule,
  NbCardModule,
  NbIconModule,
  NbInputModule,
  NbOptionModule,
  NbSelectModule,
  NbSpinnerModule,
} from '@nebular/theme';
import { NgModule } from '@angular/core';
import { TriggerComponent } from './trigger.component';
import { RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { DirectiveModule } from '../../@core/directives/directive.module';
import { NgSelectModule } from '@ng-select/ng-select';
import {AcademicYearModule} from '../../@theme/components/select-options/academic-year/academic-year.module';
import {
  SchoolLevelAndLocationFilteredModule,
} from '../../@theme/components/select-options/school-level-and-location-filtered/school-level-and-location-filtered.module';
import {YearLevelModule} from '../../@theme/components/select-options/year-level/year-level.module';
import {SelectClassModule} from '../../@core/components/select-class/select-class.module';
import {TriggerListComponent} from './trigger-list/trigger-list.component';
import {YearLevelFilteredModule} from '../../@theme/components/select-options/year-level-filtered/year-level-filtered.module';
import {ScoringService} from '../../@core/api/scoring.service';

@NgModule({
  declarations: [
    TriggerComponent,
    TriggerListComponent,
  ],
  imports: [
    TriggerRoutingModule,
    RouterModule,
    NbCardModule,
    NbButtonModule,
    NbInputModule,
    NbSelectModule,
    ReactiveFormsModule,
    NbIconModule,
    CommonModule,
    NbOptionModule,
    NbAlertModule,
    TranslateModule,
    DirectiveModule,
    NgSelectModule,
    FormsModule,
    NbSpinnerModule,
    SweetAlert2Module,
    AcademicYearModule,
    SchoolLevelAndLocationFilteredModule,
    YearLevelModule,
    SelectClassModule,
    YearLevelFilteredModule,
  ],
  providers: [
    ScoringService,
  ],
})
export class TriggerModule {}
