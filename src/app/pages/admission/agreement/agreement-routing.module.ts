import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AgreementComponent } from './agreement.component';
import { AgreementListComponent } from './agreement-list/agreement-list.component';

const routes: Routes = [
  {
    path: '',
    component: AgreementComponent,
    children: [
      {
        path: '',
        component: AgreementListComponent,
        data: {
          breadcrumb: {
            label: 'menu.admission.agreement',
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
export class AgreementRoutingModule {}

