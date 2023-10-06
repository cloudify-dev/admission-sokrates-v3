import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {SelectRoleComponent} from './select-role.component';
import {NgSelectModule} from '@ng-select/ng-select';
import {TranslateModule} from '@ngx-translate/core';
import {FormsModule} from '@angular/forms';
import {AuthService} from '../../api/auth.service';


@NgModule({
  declarations: [
    SelectRoleComponent,
  ],
  exports: [
    SelectRoleComponent,
  ],
  providers: [
    AuthService,
  ],
  imports: [
    CommonModule,
    NgSelectModule,
    TranslateModule,
    FormsModule,
  ],
})
export class SelectRoleModule {
}
