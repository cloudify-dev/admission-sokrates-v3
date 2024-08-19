import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { RegisterPpdbParentComponent } from './register-ppdb-parent.component';
import { InformationProfileComponent } from './information-profile/information-profile.component';
import { InformationRegistrationComponent } from './information-registration/information-registration.component';
import {
  InformationRegistrationPaymentComponent,
} from './information-registration-payment/information-registration-payment.component';
import { InformationTestScheduleComponent } from './information-test-schedule/information-test-schedule.component';
import { InformationTestResultComponent } from './information-test-result/information-test-result.component';
import { InformationFinalPaymentComponent } from './information-final-payment/information-final-payment.component';
import { InformationFileComponent } from './information-file/information-file.component';
import { InformationStoreComponent } from './information-store/information-store.component';
import { InternalRegistrationComponent } from './registration/internal/internal-registration.component';
import { ExternalRegistrationComponent } from './registration/external/external-registration.component';

const routes: Routes = [
  {
    path: '',
    component: RegisterPpdbParentComponent,
    children: [
      {
        path: '',
        component: InformationProfileComponent,
        redirectTo: 'profile',
      },
      {
        path: 'add/internal',
        component: InternalRegistrationComponent,
        data: {
          breadcrumb: {
            label: 'other.menu_admission.candidate.add.internal.internal_registration',
            info: 'person-add-outline',
          },
        },
      },
      {
        path: 'add/external',
        component: ExternalRegistrationComponent,
        data: {
          breadcrumb: {
            label: 'other.menu_admission.candidate.add.external.external_registration',
            info: 'person-add-outline',
          },
        },
      },
      {
        path: 'profile',
        component: InformationProfileComponent,
        data: {
          breadcrumb: {
            skip: true,
          },
        },
      },
      {
        path: 'registration',
        component: InformationRegistrationComponent,
        data: {
          breadcrumb: {
            skip: true,
          },
        },
      },
      {
        path: 'registration-payment',
        component: InformationRegistrationPaymentComponent,
        data: {
          breadcrumb: {
            skip: true,
          },
        },
      },
      {
        path: 'test-schedule',
        component: InformationTestScheduleComponent,
        data: {
          breadcrumb: {
            skip: true,
          },
        },
      },
      {
        path: 'test-result',
        component: InformationTestResultComponent,
        data: {
          breadcrumb: {
            skip: true,
          },
        },
      },
      {
        path: 'store',
        component: InformationStoreComponent,
        data: {
          breadcrumb: {
            skip: true,
          },
        },
      },
      {
        path: 'final-payment',
        component: InformationFinalPaymentComponent,
        data: {
          breadcrumb: {
            skip: true,
          },
        },
      },
      {
        path: 'file',
        component: InformationFileComponent,
        data: {
          breadcrumb: {
            skip: true,
          },
        },
      },
    ],
    data: {
      breadcrumb: {
        label: 'Registration Information',
        info: 'person-outline',
      },
    },
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class RegisterPpdbParentRoutingModule {
}
