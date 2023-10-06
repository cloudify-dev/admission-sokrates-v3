import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {SelectClassComponent} from './select-class.component';
import {NgSelectModule} from '@ng-select/ng-select';
import {TranslateModule} from '@ngx-translate/core';
import {FormsModule} from '@angular/forms';


@NgModule({
  declarations: [
    SelectClassComponent,
  ],
  imports: [
    CommonModule,
    NgSelectModule,
    TranslateModule,
    FormsModule,
  ],
  exports: [
    SelectClassComponent,
  ],
})
export class SelectClassModule {
}
