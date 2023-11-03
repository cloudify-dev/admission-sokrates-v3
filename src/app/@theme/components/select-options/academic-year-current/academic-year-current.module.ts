import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {NbCardModule, NbLayoutModule, NbSelectModule, NbSpinnerModule} from '@nebular/theme';
import {AcademicYearCurrentComponent} from './academic-year-current.component';
import {FormsModule} from '@angular/forms';
import {TranslateModule} from '@ngx-translate/core';
import {NgSelectModule} from '@ng-select/ng-select';

@NgModule({
  declarations: [AcademicYearCurrentComponent],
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
  exports: [AcademicYearCurrentComponent],
})
export class AcademicYearCurrentModule { }
