import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';

import {ScoringRoutingModule} from './scoring-routing.module';
import {CompetencyComponent} from './competency/competency.component';
import {CompetencyListComponent} from './competency/competency-list/competency-list.component';
import {CompetencyAddComponent} from './competency/competency-add/competency-add.component';
import {AcademicScoreComponent} from './academic-score/academic-score.component';
import {AcademicScoreInputComponent} from './academic-score/academic-score-input/academic-score-input.component';
import {AcademicScoreUploadComponent} from './academic-score/academic-score-upload/academic-score-upload.component';
import {MeritDemeritCategoryAddExistingComponent} from './merit-demerit-category/merit-demerit-category-add-existing/merit-demerit-category-add-existing.component';
import {MeritDemeritCategoryEditComponent} from './merit-demerit-category/merit-demerit-category-edit/merit-demerit-category-edit.component';
import {MeritDemeritCategoryAddComponent} from './merit-demerit-category/merit-demerit-category-add/merit-demerit-category-add.component';
import {MeritDemeritCategoryListComponent} from './merit-demerit-category/merit-demerit-category-list/merit-demerit-category-list.component';
import {MeritDemeritCategoryComponent} from './merit-demerit-category/merit-demerit-category.component';
import {MeritDemeritScoreEditComponent} from './merit-demerit-score/merit-demerit-score-edit/merit-demerit-score-edit.component';
import {MeritDemeritScoreAddComponent} from './merit-demerit-score/merit-demerit-score-add/merit-demerit-score-add.component';
import {MeritDemeritScoreListComponent} from './merit-demerit-score/merit-demerit-score-list/merit-demerit-score-list.component';
import {SchoolLevelAndLocationFilteredModule} from '../../@theme/components/select-options/school-level-and-location-filtered/school-level-and-location-filtered.module';
import {AcademicYearModule} from '../../@theme/components/select-options/academic-year/academic-year.module';
import {YearLevelModule} from '../../@theme/components/select-options/year-level/year-level.module';
import {SchoolLevelModule} from '../../@theme/components/select-options/school-level/school-level.module';
import {MasterPredicateAddComponent} from './master-predicate/master-predicate-add/master-predicate-add.component';
import {MasterPredicateEditComponent} from './master-predicate/master-predicate-edit/master-predicate-edit.component';

import {
  NbAlertModule,
  NbButtonGroupModule,
  NbButtonModule,
  NbCardModule,
  NbCheckboxModule,
  NbDatepickerModule,
  NbDialogModule,
  NbFormFieldModule,
  NbIconModule,
  NbInputModule,
  NbPopoverModule,
  NbRadioModule,
  NbSpinnerModule,
  NbStepperModule,
  NbToggleModule,
  NbTooltipModule,
} from '@nebular/theme';
import {NgSelectModule} from '@ng-select/ng-select';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {ScrollBoxService} from '../../@core/utils/scroll-box.service';
import {AcademicScoreSettingComponent} from './academic-score/academic-score-setting/academic-score-setting.component';
import {AcademicScoreHeaderComponent} from './academic-score/academic-score-header/academic-score-header.component';
import {AcademicService} from '../../@core/api/academic.service';
import {DirectiveModule} from '../../@core/directives/directive.module';
import {TranslateModule} from '@ngx-translate/core';
import {AcademicScoreInputDialogScoreComponent} from './academic-score/academic-score-input/academic-score-input-dialog-score/academic-score-input-dialog-score.component';
import {SweetAlert2Module} from '@sweetalert2/ngx-sweetalert2';
import {CompetencyAddFromExistingComponent} from './competency/competency-add-from-existing/competency-add-from-existing.component';
import {CompetencyMappingComponent} from './competency/competency-mapping/competency-mapping.component';
import {AcademicScoreMainComponent} from './academic-score/academic-score-main/academic-score-main.component';
import {DropzoneModule} from 'ngx-dropzone-wrapper';
import {SubjectModule} from '../../@theme/components/select-options/subject/subject.module';
import {YearLevelFilteredModule} from '../../@theme/components/select-options/year-level-filtered/year-level-filtered.module';
import {CompetencyTableComponent} from './competency/competency-table/competency-table.component';
import {NgxDatatableModule} from '@swimlane/ngx-datatable';
import {MeritDemeritScoreComponent} from './merit-demerit-score/merit-demerit-score.component';
import {TeacherSelectOptionsModule} from '../../@theme/components/select-options/teacher/teacher.module';
import {ThemeModule} from '../../@theme/theme.module';
import {ClassGetStudentModule} from '../../@theme/components/select-options/class-get-student/class-get-student.module';
import {SelectClassModule} from '../../@core/components/select-class/select-class.module';
import {MasterPredicateComponent} from './master-predicate/master-predicate.component';
import {MasterPredicateListComponent} from './master-predicate/master-predicate-list/master-predicate-list.component';
import {SelectCompetencyModule} from '../../@core/components/select-competency/select-competency.module';
import {TeacherCommentComponent} from './teacher-comment/teacher-comment.component';
import {ExtracurricularScoreListComponent} from './extracurricular-score/extracurricular-score-list/extracurricular-score-list.component';
import {NgxDropzoneModule} from 'ngx-dropzone';
import {ScoringComponent} from './scoring.component';
import {ExtracurricularScoreComponent} from './extracurricular-score/extracurricular-score.component';
import { MasterPredicateAddExistingComponent } from './master-predicate/master-predicate-add-existing/master-predicate-add-existing.component';
import { NbDateFnsDateModule } from '@nebular/date-fns';

@NgModule({
  declarations: [
    ScoringComponent,
    CompetencyComponent,
    CompetencyListComponent,
    CompetencyAddComponent,
    CompetencyAddFromExistingComponent,
    CompetencyMappingComponent,
    AcademicScoreComponent,
    AcademicScoreInputComponent,
    AcademicScoreUploadComponent,
    AcademicScoreSettingComponent,
    AcademicScoreHeaderComponent,
    AcademicScoreInputDialogScoreComponent,
    AcademicScoreMainComponent,
    CompetencyTableComponent,
    MeritDemeritCategoryComponent,
    MeritDemeritCategoryListComponent,
    MeritDemeritCategoryAddComponent,
    MeritDemeritCategoryEditComponent,
    MeritDemeritCategoryAddExistingComponent,
    MeritDemeritScoreComponent,
    MeritDemeritScoreListComponent,
    MeritDemeritScoreAddComponent,
    MeritDemeritScoreEditComponent,
    MasterPredicateComponent,
    MasterPredicateListComponent,
    MasterPredicateAddComponent,
    MasterPredicateEditComponent,
    MasterPredicateAddExistingComponent,
    TeacherCommentComponent,
    ExtracurricularScoreComponent,
    ExtracurricularScoreListComponent,
  ],
  entryComponents: [
    AcademicScoreInputDialogScoreComponent,
  ],
  imports: [
    CommonModule,
    ScoringRoutingModule,
    NbCardModule,
    NgSelectModule,
    ReactiveFormsModule,
    NbButtonModule,
    NbButtonGroupModule,
    FormsModule,
    DirectiveModule,
    NbSpinnerModule,
    NbInputModule,
    NbPopoverModule,
    TranslateModule,
    NbDialogModule,
    NbToggleModule,
    SweetAlert2Module,
    SchoolLevelModule,
    SubjectModule,
    YearLevelModule,
    AcademicYearModule,
    NbCheckboxModule,
    NbTooltipModule,
    SchoolLevelAndLocationFilteredModule,
    YearLevelFilteredModule,
    SubjectModule,
    DropzoneModule,
    NbDateFnsDateModule.forChild({
            parseOptions: {useAdditionalWeekYearTokens: true, useAdditionalDayOfYearTokens: true},
            formatOptions: {useAdditionalWeekYearTokens: true, useAdditionalDayOfYearTokens: true},
    }),
    YearLevelFilteredModule,
    NbStepperModule,
    NbAlertModule,
    NgxDatatableModule,
    NbRadioModule,
    NbFormFieldModule,
    NbIconModule,
    SelectClassModule,
    NgxDatatableModule,
    NbDatepickerModule,
    TeacherSelectOptionsModule,
    NbRadioModule,
    ThemeModule,
    ClassGetStudentModule,
    SelectCompetencyModule,
    NgxDatatableModule,
    NgxDropzoneModule,
    FormsModule,
    SchoolLevelModule,
    AcademicYearModule,
    NbInputModule,
    TranslateModule,
    NbSpinnerModule,
    SweetAlert2Module,
  ],
  providers: [
    AcademicService,
    ScrollBoxService,
  ],
})
export class ScoringModule {
}
