import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CustomRegistrationFormComponent } from './custom-registration-form.component';
import { CustomRegistrationFormListComponent } from './custom-registration-form-list/custom-registration-form-list.component';
import { CustomRegistrationFormAddComponent } from './custom-registration-form-add/custom-registration-form-add.component';
import { CustomRegistrationFormEditComponent } from './custom-registration-form-edit/custom-registration-form-edit.component';

const routes: Routes = [
  {
    path: '',
    component: CustomRegistrationFormComponent,
    children: [
      {
        path: '',
        component: CustomRegistrationFormListComponent,
        data: {
          breadcrumb: {
            label: 'menu.admission.registration_form',
            info: 'file-text-outline',
          },
        },
      },
      {
        path: 'add',
        component: CustomRegistrationFormAddComponent,
        data: {
          breadcrumb: {
            label: 'menu.admission.registration_form_add',
            info: 'file-text-outline',
          },
        },
      },
      {
        path: 'edit/:form_id',
        component: CustomRegistrationFormEditComponent,
        data: {
          breadcrumb: {
            label: 'menu.admission.registration_form_add',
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
export class CustomRegistrationFormRoutingModule {}

