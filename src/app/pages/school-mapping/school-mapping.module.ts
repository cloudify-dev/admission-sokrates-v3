import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {SweetAlert2Module} from '@sweetalert2/ngx-sweetalert2';
import {SchoolMappingRoutingModule} from './school-mapping-routing.module';
import {SchoolMappingAddComponent} from './school-mapping-add/school-mapping-add.component';
import {SchoolMappingEditComponent} from './school-mapping-edit/school-mapping-edit.component';
import {SchoolMappingListComponent} from './school-mapping-list/school-mapping-list.component';
import {AlertIntroduceSokratesNextModule} from '../../@core/components/alert-introduce-sokrates-next/alert-introduce-sokrates-next.module';
import {
  NbAlertModule,
  NbButtonModule,
  NbCardModule,
  NbFormFieldModule,
  NbIconModule,
  NbInputModule,
  NbListModule,
  NbSelectModule,
  NbSpinnerModule,
  NbStepperModule,
} from '@nebular/theme';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {TranslateModule} from '@ngx-translate/core';
import {NgxDatatableModule} from '@swimlane/ngx-datatable';
import {NgSelectModule} from '@ng-select/ng-select';
import {AcademicService} from '../../@core/api/academic.service';
import {DirectiveModule} from '../../@core/directives/directive.module';
import {PathwayModule} from '../../@theme/components/select-options/pathway/pathway.module';
import {SchoolLevelModule} from '../../@theme/components/select-options/school-level/school-level.module';
import {YearLevelModule} from '../../@theme/components/select-options/year-level/year-level.module';
import {SchoolLocationModule} from '../../@theme/components/select-options/school-location/school-location.module';
import {SelectSchoolModule} from '../../@theme/components/select-options/school/school.module';
import {SchoolMappingComponent} from './school-mapping.component';


@NgModule({
  declarations: [
    SchoolMappingComponent,
    SchoolMappingAddComponent,
    SchoolMappingEditComponent,
    SchoolMappingListComponent,
  ],
  imports: [
    CommonModule,
    SchoolMappingRoutingModule,
    NgxDatatableModule,
    AlertIntroduceSokratesNextModule,
    NbAlertModule,
    NbCardModule,
    NbButtonModule,
    NbFormFieldModule,
    NbInputModule,
    NbIconModule,
    ReactiveFormsModule,
    TranslateModule,
    DirectiveModule,
    NbSpinnerModule,
    NbListModule,
    NbSelectModule,
    FormsModule,
    NbStepperModule,
    PathwayModule,
    SchoolLevelModule,
    YearLevelModule,
    SchoolLocationModule,
    SelectSchoolModule,
    SweetAlert2Module,
    NgSelectModule,
  ],
  providers: [
    AcademicService,
  ],
})
export class SchoolMappingModule {
}
