import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {NbCardModule, NbLayoutModule, NbSelectModule, NbSpinnerModule} from '@nebular/theme';
import {FormsModule} from '@angular/forms';
import {TranslateModule} from '@ngx-translate/core';
import {SchoolLevelAndLocationFilteredComponent} from './school-level-and-location-filtered.component';
import {NgSelectModule} from '@ng-select/ng-select';

@NgModule({
  declarations: [SchoolLevelAndLocationFilteredComponent],
  imports: [
    CommonModule,
    NbSelectModule,
    NbLayoutModule,
    NbCardModule,
    NbSpinnerModule,
    FormsModule,
    TranslateModule,
    NgSelectModule,
  ],
  exports: [SchoolLevelAndLocationFilteredComponent],
})
export class SchoolLevelAndLocationFilteredModule { }
