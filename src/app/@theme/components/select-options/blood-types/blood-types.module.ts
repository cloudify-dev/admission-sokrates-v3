import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {FormsModule} from '@angular/forms';
import {BloodTypesComponent} from './blood-types.component';
import {TranslateModule} from '@ngx-translate/core';
import {NbCardModule, NbLayoutModule, NbSelectModule, NbSpinnerModule} from '@nebular/theme';
import {NgSelectModule} from '@ng-select/ng-select';


@NgModule({
  declarations: [BloodTypesComponent],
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
  exports: [BloodTypesComponent],
})
export class BloodTypesModule { }
