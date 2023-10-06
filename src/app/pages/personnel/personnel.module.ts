import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PersonnelComponent } from './personnel.component';
import { PersonnelDataComponent } from './personnel-data/personnel-data.component';
import { PersonnelListComponent } from './personnel-data/personnel-list/personnel-list.component';
import { AddNewPersonnelComponent } from './personnel-data/add-new-personnel/add-new-personnel.component';
import { PersonnelProfileComponent } from './personnel-data/personnel-profile/personnel-profile.component';
import { PersonnelRoutingModule } from './personnel-routing.module';
import { DirectiveModule } from '../../@core/directives/directive.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AlertIntroduceSokratesNextModule } from '../../@core/components/alert-introduce-sokrates-next/alert-introduce-sokrates-next.module';
import { TranslateModule } from '@ngx-translate/core';
import {
  NbAccordionModule,
  NbAlertModule,
  NbButtonModule,
  NbCalendarModule,
  NbCardModule,
  NbCheckboxModule,
  NbDatepickerModule,
  NbFormFieldModule,
  NbIconModule,
  NbInputModule,
  NbSelectModule,
  NbRouteTabsetModule,
  NbSpinnerModule,
  NbStepperModule,
  NbTabsetModule,
  NbToggleModule,
  NbDialogModule,
  NbToastrModule,
  NbContextMenuModule,
  NbTooltipModule,
} from '@nebular/theme';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { PersonnelService } from '../../@core/api/personnel.service';
import { EducationBackgroundComponent } from './personnel-data/add-new-personnel/education-background/education-background.component';
import { WorkingExperienceFormComponent } from './personnel-data/add-new-personnel/working-experience/working-experience.component';
import { SkillComponent } from './personnel-data/add-new-personnel/skill/skill.component';
import { AchievementComponent } from './personnel-data/add-new-personnel/achievement/achievement.component';

import { TableEntriesControlModule } from '../../@theme/components/table-entries-control/table-entries-control.module';
import { PersonnelEducationTemplatesComponent } from './personnel-data/personnel-profile/personnel-form-templates/personnel-education-templates/personnel-education-templates.component';
import { PersonnelSkillTemplatesComponent } from './personnel-data/personnel-profile/personnel-form-templates/personnel-skill-templates/personnel-skill-templates.component';
import { PersonnelEmploymentTemplatesComponent } from './personnel-data/personnel-profile/personnel-form-templates/personnel-employment-templates/personnel-employment-templates.component';
import { PersonnelWorkingExperienceComponent } from './personnel-data/personnel-profile/personnel-form-templates/personnel-working-experience/personnel-working-experience.component';
import { PersonnelAchievementTemplatesComponent } from './personnel-data/personnel-profile/personnel-form-templates/personnel-achievement-templates/personnel-achievement-templates.component';
import { AddEmploymentTemplatesComponent } from './personnel-data/personnel-profile/personnel-add-form-templates/add-employment-templates/add-employment-templates.component';
import { PersonnelFormComponent } from './personnel-data/add-new-personnel/personnel-form/personnel-form.component';
import { SelectSchoolModule } from '../../@theme/components/select-options/school/school.module';
import { GeneralService } from '../../@core/api/general.service';
import { FileService } from '../../@core/utils/file.service';
import { PersonnelDigitalSignatureTemplatesComponent } from './personnel-data/personnel-profile/personnel-form-templates/personnel-digital-signature-templates/personnel-digital-signature-templates.component';
import { AddAchievementTemplatesComponent } from './personnel-data/personnel-profile/personnel-add-form-templates/add-achievement-templates/add-achievement-templates.component';
import { AddEducationTemplatesComponent } from './personnel-data/personnel-profile/personnel-add-form-templates/add-education-templates/add-education-templates.component';
import { AddSkillTemplatesComponent } from './personnel-data/personnel-profile/personnel-add-form-templates/add-skill-templates/add-skill-templates.component';
import { AddWorkingExperienceTemplatesComponent } from './personnel-data/personnel-profile/personnel-add-form-templates/add-working-experience-templates/add-working-experience-templates.component';
import { EditAchievementTemplatesComponent } from './personnel-data/personnel-profile/personnel-edit-form-templates/edit-achievement-templates/edit-achievement-templates.component';
import { EditEducationTemplatesComponent } from './personnel-data/personnel-profile/personnel-edit-form-templates/edit-education-templates/edit-education-templates.component';
import { EditEmploymentTemplatesComponent } from './personnel-data/personnel-profile/personnel-edit-form-templates/edit-employment-templates/edit-employment-templates.component';
import { EditPersonnelProfileTemplatesComponent } from './personnel-data/personnel-profile/personnel-edit-form-templates/edit-personnel-profile-templates/edit-personnel-profile-templates.component';
import { EditSkillsTemplatesComponent } from './personnel-data/personnel-profile/personnel-edit-form-templates/edit-skills-templates/edit-skills-templates.component';
import { EditWorkingExperienceTemplatesComponent } from './personnel-data/personnel-profile/personnel-edit-form-templates/edit-working-experience-templates/edit-working-experience-templates.component';
import { PersonnelAdditionalDataTemplatesComponent } from './personnel-data/personnel-profile/personnel-form-templates/personnel-additional-data-templates/personnel-additional-data-templates.component';
import { AddAdditionalDataTemplatesComponent } from './personnel-data/personnel-profile/personnel-add-form-templates/add-additional-data-templates/add-additional-data-templates.component';
import { EditAdditionalDataTemplatesComponent } from './personnel-data/personnel-profile/personnel-edit-form-templates/edit-additional-data-templates/edit-additional-data-templates-component';
import { AcademicService } from '../../@core/api/academic.service';
import { ExportPersonnelDataModule } from '../../@theme/components/export-personnel-data/export-personnel-data.module';
import { UploadPersonnelPhotoComponent } from './personnel-data/upload-personnel-photo/upload-personnel-photo.component';
import { SweetAlert2Module } from '@sweetalert2/ngx-sweetalert2';
import { SchoolLevelAndLocationModule } from '../../@theme/components/select-options/school-level-and-location/school-level-and-location.module';
import { SchoolLevelAndLocationFilteredModule } from '../../@theme/components/select-options/school-level-and-location-filtered/school-level-and-location-filtered.module';
import { DropzoneModule } from 'ngx-dropzone-wrapper';
import { NgSelectModule } from '@ng-select/ng-select';
import { ImageCropperModule } from 'ngx-image-cropper';
import { NationalityModule } from '../../@theme/components/select-options/nationality/nationality.module';
import { CountryModule } from '../../@theme/components/select-options/country/country.module';
import { ProvinceModule } from '../../@theme/components/select-options/province/province.module';
import { ReligionModule } from '../../@theme/components/select-options/religion/religion.module';
import { NgxDropzoneModule } from 'ngx-dropzone';
import {NbDateFnsDateModule} from '@nebular/date-fns';
import {GenerateDataDialogModule} from '../../@core/components/generate-data-dialog/generate-data-dialog.module';

const configDialog = {
  closeOnEsc: false,
  closeOnBackdropClick: false,
};

@NgModule({
  declarations: [
    PersonnelComponent,
    PersonnelDataComponent,
    PersonnelListComponent,
    AddNewPersonnelComponent,
    PersonnelProfileComponent,
    EducationBackgroundComponent,
    WorkingExperienceFormComponent,
    SkillComponent,
    AchievementComponent,
    PersonnelEducationTemplatesComponent,
    PersonnelSkillTemplatesComponent,
    PersonnelEmploymentTemplatesComponent,
    PersonnelWorkingExperienceComponent,
    PersonnelAchievementTemplatesComponent,
    PersonnelDigitalSignatureTemplatesComponent,
    AddEmploymentTemplatesComponent,
    PersonnelFormComponent,
    AddAchievementTemplatesComponent,
    AddEducationTemplatesComponent,
    AddSkillTemplatesComponent,
    AddWorkingExperienceTemplatesComponent,
    EditAchievementTemplatesComponent,
    EditEducationTemplatesComponent,
    EditEmploymentTemplatesComponent,
    EditPersonnelProfileTemplatesComponent,
    EditSkillsTemplatesComponent,
    EditWorkingExperienceTemplatesComponent,
    UploadPersonnelPhotoComponent,
    PersonnelAdditionalDataTemplatesComponent,
    AddAdditionalDataTemplatesComponent,
    EditAdditionalDataTemplatesComponent,
  ],
  imports: [
    CommonModule,
    PersonnelRoutingModule,
    DirectiveModule,
    DropzoneModule,
    ReactiveFormsModule,
    AlertIntroduceSokratesNextModule,
    TranslateModule,
    NbCardModule,
    NbButtonModule,
    DirectiveModule,
    NbFormFieldModule,
    NbInputModule,
    NbIconModule,
    NbSpinnerModule,
    NbAlertModule,
    ReactiveFormsModule,
    TranslateModule,
    NbSelectModule,
    NgSelectModule,
    NbContextMenuModule,
    FormsModule,
    NgxDatatableModule,
    NbStepperModule,
    NbCalendarModule,
    NbDatepickerModule,
    NbCheckboxModule,
    SweetAlert2Module,
    NbTabsetModule,
    NbAccordionModule,
    NbToggleModule,
    NbRouteTabsetModule,
    NbDialogModule.forChild(configDialog),
    NbToastrModule,
    NbIconModule,
    NbTooltipModule,
    TableEntriesControlModule,
    SelectSchoolModule,
    SchoolLevelAndLocationModule,
    SchoolLevelAndLocationFilteredModule,
    ExportPersonnelDataModule,
    ImageCropperModule,
    NationalityModule,
    CountryModule,
    ProvinceModule,
    ReligionModule,
    NgxDropzoneModule,
    NbDateFnsDateModule.forChild({
      parseOptions: { useAdditionalWeekYearTokens: true, useAdditionalDayOfYearTokens: true },
      formatOptions: { useAdditionalWeekYearTokens: true, useAdditionalDayOfYearTokens: true },
    }),
    GenerateDataDialogModule,
  ],
  providers: [PersonnelService, GeneralService, FileService, AcademicService],
})
export class PersonnelModule {}
