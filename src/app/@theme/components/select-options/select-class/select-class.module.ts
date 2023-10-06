import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {SelectClassComponent} from './select-class.component';
import { NbSelectModule, NbLayoutModule, NbCardModule  } from '@nebular/theme';
import { NgSelectModule } from '@ng-select/ng-select';
import {FormsModule} from '@angular/forms';

@NgModule({
  imports: [
    CommonModule,
    NbSelectModule,
    NbLayoutModule,
    NbCardModule,
    NgSelectModule,
    FormsModule,
  ],
  declarations: [SelectClassComponent],
  exports: [SelectClassComponent],
})

export class SelectClassModule {
}
