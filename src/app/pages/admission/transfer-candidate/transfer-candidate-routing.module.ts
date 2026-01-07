import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// Waiting List Components
import { WaitingListComponent } from './waiting-list/waiting-list.component';
import { WaitingListListComponent } from './waiting-list/waiting-list/waiting-list-list.component';
import { WaitingListAddComponent } from './waiting-list/waiting-list-add/waiting-list-add.component';

// Re-Register Candidate Components
import { ReRegisterCandidateListComponent } from './re-register-candidate/re-register-candidate-list.component';
import { ReRegisterCandidateListListComponent } from './re-register-candidate/re-register-candidate-list/re-register-candidate-list-list.component';
import { ReRegisterCandidateListAddComponent } from './re-register-candidate/re-register-candidate-list-add/re-register-candidate-list-add.component';

const routes: Routes = [
  {
    path: 'waiting-list',
    component: WaitingListComponent,
    children: [
      {
        path: '',
        component: WaitingListListComponent,
        data: {
          breadcrumb: {
            label: 'menu.admission.waiting_list',
            info: 'people-outline',
          },
        },
      },
      {
        path: 'add-waiting-list',
        component: WaitingListAddComponent,
        data: {
          breadcrumb: {
            label: 'other.menu_admission.waiting_list.add_waiting_list',
            info: 'plus-outline',
          },
        },
      },
    ],
  },
  {
    path: 're-register-candidate',
    component: ReRegisterCandidateListComponent,
    children: [
      {
        path: '',
        component: ReRegisterCandidateListListComponent,
        data: {
          breadcrumb: {
            label: 'menu.admission.re_register_candidate',
            info: 'people-outline',
          },
        },
      },
      {
        path: 'add-re-register-candidate',
        component: ReRegisterCandidateListAddComponent,
        data: {
          breadcrumb: {
            label: 'other.menu_admission.re_register_candidate.add_re_register_candidate',
            info: 'plus-outline',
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
export class TransferCandidateRoutingModule {}

