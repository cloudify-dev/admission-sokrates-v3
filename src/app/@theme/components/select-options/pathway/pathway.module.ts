import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {PathwayComponent} from './pathway.component';
import {NbCardModule, NbLayoutModule, NbSelectModule} from '@nebular/theme';
import {NgSelectModule} from '@ng-select/ng-select';
import {TranslateModule} from '@ngx-translate/core';
import {FormsModule} from '@angular/forms';

@NgModule({
  declarations: [PathwayComponent],
  imports: [
    CommonModule,
    NbSelectModule,
    NbLayoutModule,
    NbCardModule,
    NgSelectModule,
    TranslateModule,
    FormsModule,
  ],
  exports: [PathwayComponent],
})
export class PathwayModule { }
