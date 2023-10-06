import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {FormsModule} from '@angular/forms';
import {TranslateModule} from '@ngx-translate/core';
import {NbCardModule, NbLayoutModule, NbSelectModule, NbSpinnerModule} from '@nebular/theme';
import {NgSelectModule} from '@ng-select/ng-select';
import {StudentComponent} from './student.component';

@NgModule({
  declarations: [StudentComponent],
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
  exports: [StudentComponent],
})
export class StudentDataModule { }
