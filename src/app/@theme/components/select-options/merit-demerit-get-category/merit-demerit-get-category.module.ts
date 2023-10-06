import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NbCardModule, NbLayoutModule, NbSelectModule } from '@nebular/theme';
import { NgSelectModule } from '@ng-select/ng-select';
import { MeritDemeritGetCategoryComponent } from './merit-demerit-get-category.component';

@NgModule({
  imports: [
    CommonModule,
    NbSelectModule,
    NbLayoutModule,
    NbCardModule,
    NgSelectModule,
    FormsModule,
  ],
  declarations: [MeritDemeritGetCategoryComponent],
  exports: [MeritDemeritGetCategoryComponent],
})
export class MeritDemeritGetCategoryModule { }
