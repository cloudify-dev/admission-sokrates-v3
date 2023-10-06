import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClassSelectOptionsComponent } from './class.component';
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
  declarations: [ClassSelectOptionsComponent],
  exports: [ClassSelectOptionsComponent],
})

export class ClassSelectOptionsModule {
}
