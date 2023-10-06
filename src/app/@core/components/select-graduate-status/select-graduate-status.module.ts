import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {NgSelectModule} from '@ng-select/ng-select';
import {TranslateModule} from '@ngx-translate/core';
import {FormsModule} from '@angular/forms';
import {SelectGraduateStatusComponent} from './select-graduate-status.component';


@NgModule({
  declarations: [
    SelectGraduateStatusComponent,
  ],
  imports: [
    CommonModule,
    NgSelectModule,
    TranslateModule,
    FormsModule,
  ],
  exports: [
    SelectGraduateStatusComponent,
  ],
})
export class SelectGraduateStatusModule {
}
