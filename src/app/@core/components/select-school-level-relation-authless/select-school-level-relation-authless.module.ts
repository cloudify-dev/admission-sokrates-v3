import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {NgSelectModule} from '@ng-select/ng-select';
import {TranslateModule} from '@ngx-translate/core';
import {FormsModule} from '@angular/forms';
import {SelectSchoolLevelRelationAuthlessComponent} from './select-school-level-relation-authless.component';
import {AcademicService} from '../../api/academic.service';


@NgModule({
  declarations: [
    SelectSchoolLevelRelationAuthlessComponent,
  ],
  exports: [
    SelectSchoolLevelRelationAuthlessComponent,
  ],
  providers: [
    AcademicService,
  ],
  imports: [
    CommonModule,
    NgSelectModule,
    TranslateModule,
    FormsModule,
  ],
})
export class SelectSchoolLevelRelationAuthlessModule {
}
