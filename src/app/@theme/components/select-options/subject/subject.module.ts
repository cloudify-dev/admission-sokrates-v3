import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {SubjectSelectOptionComponent} from './subject.component';
import {NbCardModule, NbLayoutModule, NbSelectModule} from '@nebular/theme';
import {NgSelectModule} from '@ng-select/ng-select';
import {TranslateModule} from '@ngx-translate/core';
import {FormsModule} from '@angular/forms';

@NgModule({
  declarations: [SubjectSelectOptionComponent],
  imports: [
    CommonModule,
    NbSelectModule,
    NbLayoutModule,
    NbCardModule,
    NgSelectModule,
    TranslateModule,
    FormsModule,
  ],
  exports: [SubjectSelectOptionComponent],
})
export class SubjectModule { }
