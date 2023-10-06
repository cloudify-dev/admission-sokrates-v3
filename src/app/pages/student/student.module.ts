import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { StudentRoutingModule } from './student-routing.module';
import {StudentComponent} from './student.component';
import {DirectiveModule} from '../../@core/directives/directive.module';
import {AlertIntroduceSokratesNextModule} from '../../@core/components/alert-introduce-sokrates-next/alert-introduce-sokrates-next.module';
import {TranslateModule} from '@ngx-translate/core';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {
    NbAccordionModule,
    NbAlertModule,
    NbButtonModule, NbCalendarModule,
    NbCardModule, NbCheckboxModule, NbDatepickerModule,
    NbFormFieldModule,
    NbIconModule,
    NbInputModule, NbSelectModule, NbRouteTabsetModule,
    NbSpinnerModule, NbStepperModule, NbTabsetModule, NbToggleModule,
    NbDialogModule, NbToastrModule, NbContextMenuModule,
    NbTooltipModule,
} from '@nebular/theme';

import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { AchievementFormComponent } from './student-data/student-add/student-add-form-template/achievement-form/achievement-form.component';
import { MedicalRecordFormComponent } from './student-data/student-add/student-add-form-template/medical-record-form/medical-record-form.component';
import { ParentFormComponent } from './student-data/student-add/student-add-form-template/parent-form/parent-form.component';
import { SchoolHistoryFormComponent } from './student-data/student-add/student-add-form-template/school-history-form/school-history-form.component';
import { SiblingFormComponent } from './student-data/student-add/student-add-form-template/sibling-form/sibling-form.component';
import { StudentFormComponent } from './student-data/student-add/student-add-form-template/student-form/student-form.component';
import {StudentDataService} from '../../@core/api/student-data.service';
import {StudentParticularsFormComponent} from './student-data/student-profile/student-profile-form-templates/student-particulars/student-particulars.component';
import { StudentDataFormEditStudentComponent } from './student-data/student-profile/student-profile-edit-form-templates/student/student-edit.component';
import {StudentDataFormEditParentComponent} from './student-data/student-profile/student-profile-edit-form-templates/parent/parent-edit.component';
import {StudentDataFormEditGuardianComponent} from './student-data/student-profile/student-profile-edit-form-templates/guardian/guardian-edit.component';
import { StudentDataFormAddParentComponent } from './student-data/student-profile/student-profile-add-form-templates/parent/parent-add.component';
import {StudentDataFormAddSiblingsComponent} from './student-data/student-profile/student-profile-add-form-templates/sibling/sibling-add.component';
import {StudentDataFormAddSchoolHistoryComponent} from './student-data/student-profile/student-profile-add-form-templates/school-history/school-history-add.component';
import {StudentDataFormEditSiblingsComponent} from './student-data/student-profile/student-profile-edit-form-templates/sibling/sibling-edit.component';
import {StudentDataFormEditSchoolHistoryComponent} from './student-data/student-profile/student-profile-edit-form-templates/school-history/school-history-edit.component';
import {MedicalRecordEditComponent} from './student-data/student-profile/student-profile-edit-form-templates/medical-record/medical-record-edit.component';
import {StudentProfileFormComponent} from './student-data/student-profile/student-profile-form-templates/student-profile/student-profile.component';
import {StudentMedicalRecordFormDataComponent} from './student-data/student-profile/student-profile-form-templates/student-medical-record/student-medical-record.component';
import {StudentAdditionalDataFormDataComponent} from './student-data/student-profile/student-profile-form-templates/student-additional-data/student-additional-data.component';
import {StudentAchievementFormDataComponent} from './student-data/student-profile/student-profile-form-templates/student-achievement/student-achievement.component';
import {StudentAcademicHistoryFormDataComponent} from './student-data/student-profile/student-profile-form-templates/student-academic-history/student-academic-history.component';
import {SchoolLevelAndLocationFilteredModule} from '../../@theme/components/select-options/school-level-and-location-filtered/school-level-and-location-filtered.module';
import {YearLevelFilteredModule} from '../../@theme/components/select-options/year-level-filtered/year-level-filtered.module';
import {YearLevelRelationsFilteredModule} from '../../@theme/components/select-options/year-level-relations-filtered/year-level-relations-filtered.module';
import {ReligionService} from '../../@core/api/religion.service';
import {FileService} from '../../@core/utils/file.service';
import { StudentAddComponent } from './student-data/student-add/student-add.component';
import { StudentDataComponent } from './student-data/student-data.component';
import { StudentListComponent } from './student-data/student-list/student-list.component';
import { StudentPhotoUploadComponent } from './student-data/student-photo-upload/student-photo-upload.component';
import { StudentProfileComponent } from './student-data/student-profile/student-profile.component';
import {LocationService} from '../../@core/utils/location.service';
import {GenerateNisDialogModule} from '../../@core/components/generate-nis-dialog/generate-nis-dialog.module';
import { YearLevelModule } from '../../@theme/components/select-options/year-level/year-level.module';
import {SchoolLocationModule} from '../../@theme/components/select-options/school-location/school-location.module';
import {AcademicYearModule} from '../../@theme/components/select-options/academic-year/academic-year.module';
import {SchoolLevelRelationModule} from '../../@theme/components/select-options/school-level-relation/school-level-relation.module';
import { MyStudentComponent } from './my-student/my-student.component';
import { MyStudentListComponent } from './my-student/my-student-list/my-student-list.component';
import {SweetAlert2Module} from '@sweetalert2/ngx-sweetalert2';
import {NgSelectModule} from '@ng-select/ng-select';
import {AdditionalCategoryModule} from '../../@theme/components/select-options/additional-category/additional-category.module';
import {ReligionModule} from '../../@theme/components/select-options/religion/religion.module';
import {NationalityModule} from '../../@theme/components/select-options/nationality/nationality.module';
import {CountryModule} from '../../@theme/components/select-options/country/country.module';
import {ProvinceModule} from '../../@theme/components/select-options/province/province.module';
import {StudentDataModule} from '../../@theme/components/select-options/student/student.module';
import {ImageCropperModule} from 'ngx-image-cropper';
import {SelectClassModule} from '../../@core/components/select-class/select-class.module';
import {NgxDropzoneModule} from 'ngx-dropzone';
import {NbDateFnsDateModule} from '@nebular/date-fns';
import {StudentPortfolioComponent} from './student-portfolio/student-portfolio.component';
import {StudentPortfolioListComponent} from './student-portfolio/student-portfolio-list/student-portfolio-list.component';
import {SubjectModule} from '../../@theme/components/select-options/subject/subject.module';
import {StudentPortfolioAddComponent} from './student-portfolio/student-portfolio-add/student-portfolio-add.component';
import {StudentPortfolioEditComponent} from './student-portfolio/student-portfolio-edit/student-portfolio-edit.component';
import { BloodTypesModule } from '../../@theme/components/select-options/blood-types/blood-types.module';
// Trigger Eko
const configDialog = {
  closeOnEsc: false,
  closeOnBackdropClick: false,
};

@NgModule({
    declarations: [
        StudentComponent,
        StudentListComponent,
        StudentDataComponent,
        StudentAddComponent,
        StudentPhotoUploadComponent,
        StudentProfileComponent,
        AchievementFormComponent,
        MedicalRecordFormComponent,
        ParentFormComponent,
        SchoolHistoryFormComponent,
        SiblingFormComponent,
        StudentFormComponent,
        StudentParticularsFormComponent,
        StudentDataFormEditStudentComponent,
        StudentDataFormEditParentComponent,
        StudentDataFormEditGuardianComponent,
        StudentDataFormAddParentComponent,
        StudentDataFormAddSiblingsComponent,
        StudentDataFormAddSchoolHistoryComponent,
        StudentDataFormEditSiblingsComponent,
        StudentDataFormEditSchoolHistoryComponent,
        MedicalRecordEditComponent,
        StudentProfileFormComponent,
        StudentMedicalRecordFormDataComponent,
        StudentAdditionalDataFormDataComponent,
        StudentAchievementFormDataComponent,
        StudentAcademicHistoryFormDataComponent,
        MyStudentComponent,
        MyStudentListComponent,
        StudentPortfolioComponent,
        StudentPortfolioListComponent,
        StudentPortfolioAddComponent,
        StudentPortfolioEditComponent,
    ],
    providers: [
        StudentDataService,
        ReligionService,
        FileService,
        LocationService,
    ],
    exports: [
        StudentParticularsFormComponent,
        StudentAdditionalDataFormDataComponent,
        StudentAchievementFormDataComponent,
        StudentMedicalRecordFormDataComponent,
        StudentProfileComponent,
        StudentProfileFormComponent,
    ],
    imports: [
        CommonModule,
        StudentRoutingModule,
        DirectiveModule,
        ReactiveFormsModule,
        AlertIntroduceSokratesNextModule,
        TranslateModule,
        NbCardModule,
        NbButtonModule,
        NbFormFieldModule,
        NbInputModule,
        NbIconModule,
        NbSpinnerModule,
        NbAlertModule,
        NbSelectModule,
        FormsModule,
        NgxDatatableModule,
        NbStepperModule,
        NbCalendarModule,
        NbDatepickerModule,
        NbCheckboxModule,
        NbTabsetModule,
        NbAccordionModule,
        NbToggleModule,
        SchoolLevelAndLocationFilteredModule,
        YearLevelFilteredModule,
        YearLevelRelationsFilteredModule,
        NbDialogModule.forChild(configDialog),
        NbToastrModule,
        NbContextMenuModule,
        NbTooltipModule,
        NbRouteTabsetModule,
        YearLevelModule,
        SchoolLocationModule,
        AcademicYearModule,
        SchoolLevelRelationModule,
        NbDateFnsDateModule.forChild({
            parseOptions: { useAdditionalWeekYearTokens: true, useAdditionalDayOfYearTokens: true },
            formatOptions: { useAdditionalWeekYearTokens: true, useAdditionalDayOfYearTokens: true },
        }),
        GenerateNisDialogModule,
        SweetAlert2Module,
        NgSelectModule,
        AdditionalCategoryModule,
        ReligionModule,
        NationalityModule,
        CountryModule,
        ProvinceModule,
        StudentDataModule,
        ImageCropperModule,
        SelectClassModule,
        NgSelectModule,
        SweetAlert2Module,
        NgxDropzoneModule,
        SubjectModule,
        BloodTypesModule,
        YearLevelRelationsFilteredModule, // Tambahan dari Eko, jangan dihapus
    ],
})
export class StudentModule { }
