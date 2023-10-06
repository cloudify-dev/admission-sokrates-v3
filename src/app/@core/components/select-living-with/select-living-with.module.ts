import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {NgSelectModule} from '@ng-select/ng-select';
import {TranslateModule} from '@ngx-translate/core';
import {FormsModule} from '@angular/forms';
import {SelectLivingWithComponent} from './select-living-with.component';


@NgModule({
  declarations: [
    SelectLivingWithComponent,
  ],
  imports: [
    CommonModule,
    NgSelectModule,
    TranslateModule,
    FormsModule,
  ],
  exports: [
    SelectLivingWithComponent,
  ],
})
export class SelectLivingWithModule {
}
