import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {FormsModule} from '@angular/forms';
import {TranslateModule} from '@ngx-translate/core';
import {NbCardModule, NbLayoutModule, NbSelectModule, NbSpinnerModule} from '@nebular/theme';
import {NgSelectModule} from '@ng-select/ng-select';
import { RoleComponent } from './role.component';

@NgModule({
  declarations: [RoleComponent],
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
  exports: [RoleComponent],
})
export class RoleModule { }
