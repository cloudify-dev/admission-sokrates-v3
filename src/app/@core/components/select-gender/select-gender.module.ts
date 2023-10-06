import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {NgSelectModule} from '@ng-select/ng-select';
import {TranslateModule} from '@ngx-translate/core';
import {FormsModule} from '@angular/forms';
import {SelectGenderComponent} from './select-gender.component';


@NgModule({
  declarations: [
    SelectGenderComponent,
  ],
  imports: [
    CommonModule,
    NgSelectModule,
    TranslateModule,
    FormsModule,
  ],
  exports: [
    SelectGenderComponent,
  ],
})
export class SelectGenderModule {
}
