import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {AlertIntroduceSokratesNextComponent} from './alert-introduce-sokrates-next.component';
import {NbAlertModule} from '@nebular/theme';
import {TranslateModule} from '@ngx-translate/core';


@NgModule({
  declarations: [
    AlertIntroduceSokratesNextComponent,
  ],
  exports: [
    AlertIntroduceSokratesNextComponent,
  ],
  imports: [
    NbAlertModule,
    CommonModule,
    TranslateModule,
  ],
})
export class AlertIntroduceSokratesNextModule {
}
