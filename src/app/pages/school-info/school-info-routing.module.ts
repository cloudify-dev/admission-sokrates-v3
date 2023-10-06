import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {SchoolInfoComponent} from './school-info.component';
import {AnnouncementComponent} from './announcement/announcement.component';
import {AnnouncementAddComponent} from './announcement/announcement-add/announcement-add.component';
import {AnnouncementListComponent} from './announcement/announcement-list/announcement-list.component';
import { AnnouncementEditComponent } from './announcement/announcement-edit/announcement-edit.component';
import { ImportantInformationComponent } from './important-information/important-information.component';
import { LettersComponent } from './letters/letters.component';
import { PoliciesComponent } from './policies/policies.component';

const routes: Routes = [{
  path: '',
  component: SchoolInfoComponent,
  data: {
    breadcrumb: {
      label: 'menu.school_info.school_info',
      info: 'file-text-outline',
      disable: true,
    },
  },
  children: [
    {
      path: 'announcement',
      component: AnnouncementComponent,
      children: [
        {
          path: '',
          component: AnnouncementListComponent,
          data: {
            breadcrumb: {
              label: 'other.announcement.announcement',
              info: 'cast-outline',
            },
          },
        },
        {
          path: 'add',
          component: AnnouncementAddComponent,
          data: {
            breadcrumb: {
              label: 'other.announcement.add.add_announcement',
              info: 'plus-outline',
            },
          },
        },
        {
          path: ':id/edit',
          component: AnnouncementEditComponent,
          data: {
            breadcrumb: {
              label: 'other.announcement.edit.edit_announcement',
              info: 'edit-outline',
            },
          },
        },
      ],
    },
    {
      path: 'important-information',
      component: ImportantInformationComponent,
      data: {
        breadcrumb: {
          label: 'other.important_information.important_information',
          info: 'info-outline',
        },
      },
    },
    {
      path: 'letters',
      component: LettersComponent,
      data: {
        breadcrumb: {
          label: 'other.letters.letters',
          info: 'email-outline',
        },
      },
    },
    {
      path: 'policies',
      component: PoliciesComponent,
      data: {
        breadcrumb: {
          label: 'other.policies.policies',
          info: 'file-text-outline',
        },
      },
    },
  ],
},
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class SchoolInfoRoutingModule { }
