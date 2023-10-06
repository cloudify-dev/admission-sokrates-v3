import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {NbCardModule, NbLayoutModule, NbSelectModule, NbSpinnerModule} from '@nebular/theme';
import {FormsModule} from '@angular/forms';
import {TranslateModule} from '@ngx-translate/core';
import {NgSelectModule} from '@ng-select/ng-select';
import { SchoolLevelAndLocationComponent } from './school-level-and-location.component';

@NgModule({
  declarations: [SchoolLevelAndLocationComponent],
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
  exports: [SchoolLevelAndLocationComponent],
})
export class SchoolLevelAndLocationModule { }
