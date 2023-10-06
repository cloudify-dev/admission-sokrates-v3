import { SweetAlert2Module } from '@sweetalert2/ngx-sweetalert2';
import { SurveyRoutingModule } from './survey-routing.module';
import {
  NbAlertModule,
  NbAutocompleteModule,
  NbButtonModule,
  NbCardModule, NbDatepickerModule,
  NbFormFieldModule,
  NbIconModule,
  NbInputModule,
  NbOptionModule,
  NbSelectModule,
  NbSpinnerModule, NbStepperModule, NbTimepickerModule,
} from '@nebular/theme';
import { NgModule } from '@angular/core';
import { SurveyComponent } from './survey.component';
import { RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { DirectiveModule } from '../../@core/directives/directive.module';
import { NgSelectModule } from '@ng-select/ng-select';
import {SurveyService} from '../../@core/api/survey.service';
import { SurveyAddComponent } from './survey-add/survey-add.component';
import { SurveyListComponent } from './survey-list/survey-list.component';
import { SurveyEditComponent } from './survey-edit/survey-edit.component';
import {AcademicYearModule} from '../../@theme/components/select-options/academic-year/academic-year.module';
import {
  SchoolLevelAndLocationFilteredModule,
} from '../../@theme/components/select-options/school-level-and-location-filtered/school-level-and-location-filtered.module';
import {SelectRoleModule} from '../../@core/components/select-role/select-role.module';
import {CKEditorModule} from '@ckeditor/ckeditor5-angular';
import {SurveyUsersFormComponent} from './survey-add/survey-add-form/survey-users-form/survey-users-form.component';
import { SurveyTitleFormComponent } from './survey-add/survey-add-form/survey-title-form/survey-title-form.component';
import { SurveyContentFormComponent } from './survey-add/survey-add-form/survey-content-form/survey-content-form.component';
import {NbDateFnsDateModule} from '@nebular/date-fns';
import {SelectClassModule} from '../../@theme/components/select-options/select-class/select-class.module';
import {CkeditorService} from '../../@core/utils/ckeditor.service';
import { SurveyAddFromExistingComponent } from './survey-add-from-existing/survey-add-from-existing.component';
import { SurveyEditContentFormComponent } from './survey-edit/survey-edit-form/survey-edit-content-form/survey-edit-content-form.component';
import { SurveyEditTitleFormComponent } from './survey-edit/survey-edit-form/survey-edit-title-form/survey-edit-title-form.component';
import { SurveyEditUsersFormComponent } from './survey-edit/survey-edit-form/survey-edit-users-form/survey-edit-users-form.component';
import {NgbRatingModule} from '@ng-bootstrap/ng-bootstrap';
import {SurveyPreviewModule} from '../../@core/components/survey-preview/survey-preview.module';
import {SurveyPreviewAnswerModule} from '../../@core/components/survey-preview-answer/survey-preview-answer.module';

@NgModule({
  declarations: [
    SurveyComponent,
    SurveyAddComponent,
    SurveyListComponent,
    SurveyEditComponent,
    SurveyUsersFormComponent,
    SurveyTitleFormComponent,
    SurveyContentFormComponent,
    SurveyAddFromExistingComponent,
    SurveyEditContentFormComponent,
    SurveyEditTitleFormComponent,
    SurveyEditUsersFormComponent,
  ],
    imports: [
        SurveyRoutingModule,
        RouterModule,
        NbCardModule,
        NbButtonModule,
        NbInputModule,
        NbSelectModule,
        ReactiveFormsModule,
        NgxDatatableModule,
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
        NbStepperModule,
        AcademicYearModule,
        SchoolLevelAndLocationFilteredModule,
        SelectRoleModule,
        NbDatepickerModule,
        NbTimepickerModule,
        CKEditorModule,
        NbDateFnsDateModule.forChild({
            parseOptions: {useAdditionalWeekYearTokens: true, useAdditionalDayOfYearTokens: true},
            formatOptions: {useAdditionalWeekYearTokens: true, useAdditionalDayOfYearTokens: true},
        }),
        SelectClassModule,
        NgbRatingModule,
        SurveyPreviewModule,
        SurveyPreviewAnswerModule,
    ],
  providers: [SurveyService, CkeditorService],
})
export class SurveyModule {}
