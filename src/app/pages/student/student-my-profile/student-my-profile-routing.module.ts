import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {StudentMyProfileComponent} from './student-my-profile.component';

const routes: Routes = [
  {
    path: '',
    data: {
      breadcrumb: {
        label: 'My Profile',
        info: 'person-outline',
      },
    },
    component: StudentMyProfileComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class StudentMyProfileRoutingModule { }
