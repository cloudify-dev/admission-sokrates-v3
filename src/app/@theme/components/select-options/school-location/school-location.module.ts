import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {SchoolLocationComponent} from './school-location.component';
import {NbCardModule, NbLayoutModule, NbSelectModule} from '@nebular/theme';
import {NgSelectModule} from '@ng-select/ng-select';
import {FormsModule} from '@angular/forms';



@NgModule({
  declarations: [SchoolLocationComponent],
    imports: [
        CommonModule,
        NbSelectModule,
        NbLayoutModule,
        NbCardModule,
        NgSelectModule,
        FormsModule,
    ],
  exports: [SchoolLocationComponent],
})
export class SchoolLocationModule { }
