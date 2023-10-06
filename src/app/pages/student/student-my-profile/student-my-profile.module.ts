import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';

import {StudentMyProfileRoutingModule} from './student-my-profile-routing.module';
import {StudentMyProfileComponent} from './student-my-profile.component';
import {NbAlertModule, NbCardModule, NbSpinnerModule, NbTabsetModule} from '@nebular/theme';
import {TranslateModule} from '@ngx-translate/core';
import {StudentModule} from '../student.module';


@NgModule({
  declarations: [
    StudentMyProfileComponent,
  ],
  imports: [
    CommonModule,
    StudentMyProfileRoutingModule,
    NbCardModule,
    NbTabsetModule,
    NbSpinnerModule,
    TranslateModule,
    StudentModule,
    NbAlertModule,
  ],
})
export class StudentMyProfileModule {
}
