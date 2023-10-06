import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {FormsModule} from '@angular/forms';
import {NbCardModule, NbLayoutModule, NbSelectModule, NbSpinnerModule} from '@nebular/theme';
import {TranslateModule} from '@ngx-translate/core';
import {NgSelectModule} from '@ng-select/ng-select';
import {SelectUserLibraryComponent} from './select-user-library.component';
import {AuthService} from '../../api/auth.service';

@NgModule({
  declarations: [
    SelectUserLibraryComponent,
  ],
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
  providers: [
    AuthService,
  ],
  exports: [
    SelectUserLibraryComponent,
  ],
})
export class SelectUserLibraryModule { }
