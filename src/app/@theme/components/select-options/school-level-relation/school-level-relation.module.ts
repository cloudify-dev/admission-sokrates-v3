import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {NbCardModule, NbLayoutModule, NbSelectModule} from '@nebular/theme';
import {SchoolLevelRelationComponent} from './school-level-relation.component';
import {NgSelectModule} from '@ng-select/ng-select';
import {FormsModule} from '@angular/forms';

@NgModule({
  declarations: [SchoolLevelRelationComponent],
  imports: [
    CommonModule,
    NbSelectModule,
    NbLayoutModule,
    NbCardModule,
    NgSelectModule,
    FormsModule,
  ],
  exports: [SchoolLevelRelationComponent],
})
export class SchoolLevelRelationModule { }
