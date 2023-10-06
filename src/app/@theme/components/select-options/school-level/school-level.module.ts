import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {FormsModule} from '@angular/forms';
import {SchoolLevelComponent} from './school-level.component';
import {TranslateModule} from '@ngx-translate/core';
import {NbCardModule, NbLayoutModule, NbSelectModule, NbSpinnerModule} from '@nebular/theme';
import {NgSelectModule} from '@ng-select/ng-select';


@NgModule({
  declarations: [SchoolLevelComponent],
    imports: [
        CommonModule,
        NbSelectModule,
        NbLayoutModule,
        NbCardModule,
        NbSpinnerModule,
        NgSelectModule,
        TranslateModule,
        FormsModule,
    ],
  exports: [SchoolLevelComponent],
})
export class SchoolLevelModule { }
