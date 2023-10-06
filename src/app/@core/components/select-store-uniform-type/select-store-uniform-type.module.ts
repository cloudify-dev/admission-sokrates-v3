import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {FormsModule} from '@angular/forms';
import {NbCardModule, NbLayoutModule, NbSelectModule, NbSpinnerModule} from '@nebular/theme';
import {TranslateModule} from '@ngx-translate/core';
import {NgSelectModule} from '@ng-select/ng-select';
import {SelectStoreUniformTypeComponent} from './select-store-uniform-type.component';

@NgModule({
  declarations: [SelectStoreUniformTypeComponent],
  imports: [
    CommonModule,
    FormsModule,
    NbSelectModule,
    NbLayoutModule,
    NbCardModule,
    TranslateModule,
    NbSpinnerModule,
    NgSelectModule,
  ],
  exports: [SelectStoreUniformTypeComponent],
})
export class SelectStoreUniformTypeModule { }
