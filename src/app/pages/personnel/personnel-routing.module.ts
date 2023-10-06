import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PersonnelComponent } from './personnel.component';
import { PersonnelDataComponent } from './personnel-data/personnel-data.component';
import { PersonnelListComponent } from './personnel-data/personnel-list/personnel-list.component';
import { AddNewPersonnelComponent } from './personnel-data/add-new-personnel/add-new-personnel.component';
import { UploadPersonnelPhotoComponent } from './personnel-data/upload-personnel-photo/upload-personnel-photo.component';
import { PersonnelProfileComponent } from './personnel-data/personnel-profile/personnel-profile.component';
import { AddAchievementTemplatesComponent } from './personnel-data/personnel-profile/personnel-add-form-templates/add-achievement-templates/add-achievement-templates.component';
import { AddSkillTemplatesComponent } from './personnel-data/personnel-profile/personnel-add-form-templates/add-skill-templates/add-skill-templates.component';
import { AddEducationTemplatesComponent } from './personnel-data/personnel-profile/personnel-add-form-templates/add-education-templates/add-education-templates.component';
import { AddEmploymentTemplatesComponent } from './personnel-data/personnel-profile/personnel-add-form-templates/add-employment-templates/add-employment-templates.component';
import { AddWorkingExperienceTemplatesComponent } from './personnel-data/personnel-profile/personnel-add-form-templates/add-working-experience-templates/add-working-experience-templates.component';
import { EditWorkingExperienceTemplatesComponent } from './personnel-data/personnel-profile/personnel-edit-form-templates/edit-working-experience-templates/edit-working-experience-templates.component';
import { EditEmploymentTemplatesComponent } from './personnel-data/personnel-profile/personnel-edit-form-templates/edit-employment-templates/edit-employment-templates.component';
import { EditEducationTemplatesComponent } from './personnel-data/personnel-profile/personnel-edit-form-templates/edit-education-templates/edit-education-templates.component';
import { EditSkillsTemplatesComponent } from './personnel-data/personnel-profile/personnel-edit-form-templates/edit-skills-templates/edit-skills-templates.component';
import { EditAchievementTemplatesComponent } from './personnel-data/personnel-profile/personnel-edit-form-templates/edit-achievement-templates/edit-achievement-templates.component';
import { EditPersonnelProfileTemplatesComponent } from './personnel-data/personnel-profile/personnel-edit-form-templates/edit-personnel-profile-templates/edit-personnel-profile-templates.component';
import { PersonnelDigitalSignatureTemplatesComponent } from './personnel-data/personnel-profile/personnel-form-templates/personnel-digital-signature-templates/personnel-digital-signature-templates.component';
import { EditAdditionalDataTemplatesComponent } from './personnel-data/personnel-profile/personnel-edit-form-templates/edit-additional-data-templates/edit-additional-data-templates-component';
import { AddAdditionalDataTemplatesComponent } from './personnel-data/personnel-profile/personnel-add-form-templates/add-additional-data-templates/add-additional-data-templates.component';

const routes: Routes = [
  {
    path: '',
    component: PersonnelComponent,
    children: [
      {
        path: 'personnel-data',
        component: PersonnelDataComponent,
        data: {
          breadcrumb: {
            label: 'Personnel Data',
            info: 'globe-outline',
          },
        },
        children: [
          {
            path: '',
            component: PersonnelListComponent,
          },
          {
            path: 'list',
            component: PersonnelListComponent,
            data: { breadcrumb: { skip: true } },
          },
          {
            path: 'new',
            component: AddNewPersonnelComponent,
            data: {
              breadcrumb: {
                label: 'Add New Personnel',
                info: 'plus-square-outline',
              },
            },
          },
          {
            path: 'upload-photo',
            component: UploadPersonnelPhotoComponent,
            data: {
              breadcrumb: {
                label: 'Upload Photo',
                info: 'plus-square-outline',
              },
            },
          },
          {
            path: ':id/profile',
            component: PersonnelProfileComponent,
            data: {
              breadcrumb: {
                label: 'menu.personnel.profile',
              },
            },
          },
          {
            path: ':id/add-achievement',
            component: AddAchievementTemplatesComponent,
            data: {
              breadcrumb: {
                label: 'Add Achievements',
                info: 'plus-square-outline',
              },
            },
          },
          {
            path: ':id/add-skill',
            component: AddSkillTemplatesComponent,
            data: {
              breadcrumb: {
                label: 'Add Personnel Skills',
                info: 'plus-square-outline',
              },
            },
          },
          {
            path: ':id/add-education',
            component: AddEducationTemplatesComponent,
            data: {
              breadcrumb: {
                label: 'Add Educations',
                info: 'plus-square-outline',
              },
            },
          },
          {
            path: ':id/add-employment',
            component: AddEmploymentTemplatesComponent,
            data: {
              breadcrumb: {
                label: 'Add Employments',
                info: 'plus-square-outline',
              },
            },
          },
          {
            path: ':id/add-working-experience',
            component: AddWorkingExperienceTemplatesComponent,
            data: {
              breadcrumb: {
                label: 'Add Working Experience',
                info: 'plus-square-outline',
              },
            },
          },
          {
            path: ':id/edit-personnel',
            component: EditPersonnelProfileTemplatesComponent,
            data: {
              breadcrumb: {
                label: 'Edit Profile',
                info: 'plus-square-outline',
              },
            },
          },
          {
            path: ':id/edit-achievement',
            component: EditAchievementTemplatesComponent,
            data: {
              breadcrumb: {
                label: 'Edit Achievements',
                info: 'plus-square-outline',
              },
            },
          },
          {
            path: ':id/edit-skill',
            component: EditSkillsTemplatesComponent,
            data: {
              breadcrumb: {
                label: 'Edit Skills',
                info: 'plus-square-outline',
              },
            },
          },
          {
            path: ':id/edit-education',
            component: EditEducationTemplatesComponent,
            data: {
              breadcrumb: {
                label: 'Edit Educations',
                info: 'plus-square-outline',
              },
            },
          },
          {
            path: ':id/edit-employment',
            component: EditEmploymentTemplatesComponent,
            data: {
              breadcrumb: {
                label: 'Edit Employments',
                info: 'plus-square-outline',
              },
            },
          },
          {
            path: ':id/edit-working-experience',
            component: EditWorkingExperienceTemplatesComponent,
            data: {
              breadcrumb: {
                label: 'Edit Working Experience',
                info: 'plus-square-outline',
              },
            },
          },
          {
            path: ':id/edit-digital-signature',
            component: PersonnelDigitalSignatureTemplatesComponent,
            data: {
              breadcrumb: {
                label: 'Edit digital Signature',
                info: 'plus-square-outline',
              },
            },
          },
          {
            path: ':id/edit-additional-data',
            component: EditAdditionalDataTemplatesComponent,
            data: {
              breadcrumb: {
                label: 'Edit Additional Data',
                info: 'plus-square-outline',
              },
            },
          },
          {
            path: ':id/add-additional-data',
            component: AddAdditionalDataTemplatesComponent,
            data: {
              breadcrumb: {
                label: 'Add Additional Data',
                info: 'plus-square-outline',
              },
            },
          },
        ],
      },
    ],
    data: {
      breadcrumb: {
        label: 'Personnel',
        info: 'color-palette-outline',
        disable: true,
      },
    },
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PersonnelRoutingModule {}
