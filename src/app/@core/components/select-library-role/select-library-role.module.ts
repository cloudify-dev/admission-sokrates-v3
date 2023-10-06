import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {SelectLibraryRoleComponent} from './select-library-role.component';
import {NgSelectModule} from '@ng-select/ng-select';
import {TranslateModule} from '@ngx-translate/core';
import {FormsModule} from '@angular/forms';
import {AuthService} from '../../api/auth.service';


@NgModule({
  declarations: [
    SelectLibraryRoleComponent,
  ],
  exports: [
    SelectLibraryRoleComponent,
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
export class SelectLibraryRoleModule {
}
