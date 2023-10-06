import { CkeditorService } from './../../@core/utils/ckeditor.service';
import { NbDateFnsDateModule } from '@nebular/date-fns';
import { PoliciesComponent } from './policies/policies.component';
import { LettersComponent } from './letters/letters.component';
import { InformationTypeModule } from './../../@theme/components/select-options/information-type/information-type.module';
import { AnnouncementEditComponent } from './announcement/announcement-edit/announcement-edit.component';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {RouterModule} from '@angular/router';
import { SchoolInfoRoutingModule } from './school-info-routing.module';
import { SchoolInfoComponent } from './school-info.component';
import { AnnouncementComponent } from './announcement/announcement.component';
import { AnnouncementAddComponent } from './announcement/announcement-add/announcement-add.component';
import { AnnouncementListComponent } from './announcement/announcement-list/announcement-list.component';
import {
  NbAlertModule, NbAutocompleteModule,
  NbButtonModule,
  NbCardModule, NbCheckboxModule,
  NbDatepickerModule,
  NbFormFieldModule,
  NbIconModule,
  NbInputModule, NbOptionModule,
  NbSelectModule, NbSpinnerModule, NbTagModule,
} from '@nebular/theme';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {NgxDatatableModule} from '@swimlane/ngx-datatable';
import {TranslateModule} from '@ngx-translate/core';
import {NgSelectModule} from '@ng-select/ng-select';
import {SweetAlert2Module} from '@sweetalert2/ngx-sweetalert2';
import {DirectiveModule} from '../../@core/directives/directive.module';
import {SchoolLevelAndLocationFilteredModule} from '../../@theme/components/select-options/school-level-and-location-filtered/school-level-and-location-filtered.module';
import {SchoolLocationModule} from '../../@theme/components/select-options/school-location/school-location.module';
import {YearLevelFilteredModule} from '../../@theme/components/select-options/year-level-filtered/year-level-filtered.module';
import {CKEditorModule} from '@ckeditor/ckeditor5-angular';
import { FileService } from '../../@core/utils/file.service';
import { RoleModule } from '../../@theme/components/select-options/role/role.module';
import { InformationService } from '../../@core/api/information.service';
import { TagModule } from '../../@theme/components/select-options/tag/tag.module';
import { ImportantInformationComponent } from './important-information/important-information.component';


@NgModule({
  declarations: [
    SchoolInfoComponent,
    AnnouncementComponent,
    AnnouncementAddComponent,
    AnnouncementListComponent,
    AnnouncementEditComponent,
    ImportantInformationComponent,
    LettersComponent,
    PoliciesComponent,
  ],
  imports: [
    CommonModule,
    SchoolInfoRoutingModule,
    RouterModule,
    NbCardModule,
    NbButtonModule,
    NbInputModule,
    NbSelectModule,
    ReactiveFormsModule,
    NgxDatatableModule,
    NbDateFnsDateModule.forChild({
      parseOptions: { useAdditionalWeekYearTokens: true, useAdditionalDayOfYearTokens: true },
      formatOptions: { useAdditionalWeekYearTokens: true, useAdditionalDayOfYearTokens: true },
    }),
    NbFormFieldModule,
    NbIconModule,
    CommonModule,
    NbOptionModule,
    NbAlertModule,
    TranslateModule,
    DirectiveModule,
    NgSelectModule,
    NbAutocompleteModule,
    FormsModule,
    NbSpinnerModule,
    SweetAlert2Module,
    SchoolLevelAndLocationFilteredModule,
    SchoolLocationModule,
    YearLevelFilteredModule,
    NbSelectModule,
    NbCheckboxModule,
    NbInputModule,
    NbOptionModule,
    NbTagModule,
    CKEditorModule,
    NbDatepickerModule,
    RoleModule,
    InformationTypeModule,
    TagModule,
  ],
  providers: [
    FileService,
    CkeditorService,
    InformationService,
  ],
})
export class SchoolInfoModule { }
