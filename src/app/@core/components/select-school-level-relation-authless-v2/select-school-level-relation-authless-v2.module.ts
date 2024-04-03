import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {NgSelectModule} from '@ng-select/ng-select';
import {TranslateModule} from '@ngx-translate/core';
import {FormsModule} from '@angular/forms';
import {SelectSchoolLevelRelationAuthlessV2Component} from './select-school-level-relation-authless-v2.component';
import {AcademicService} from '../../api/academic.service';


@NgModule({
  declarations: [
    SelectSchoolLevelRelationAuthlessV2Component,
  ],
  exports: [
    SelectSchoolLevelRelationAuthlessV2Component,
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
export class SelectSchoolLevelRelationAuthlessV2Module {
}
