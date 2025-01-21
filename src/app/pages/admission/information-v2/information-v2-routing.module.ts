import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { InformationV2Component } from './information-v2.component';
import { InformationV2ProfileComponent } from './information-v2-profile/information-v2-profile.component';
import { InformationV2RegistrationComponent } from './information-v2-registration/information-v2-registration.component';
import {
  InformationV2RegistrationPaymentComponent,
} from './information-v2-registration-payment/information-v2-registration-payment.component';
import { InformationV2TestScheduleComponent } from './information-v2-test-schedule/information-v2-test-schedule.component';
import { InformationV2TestResultComponent } from './information-v2-test-result/information-v2-test-result.component';
import { InformationV2FinalPaymentComponent } from './information-v2-final-payment/information-v2-final-payment.component';
import { InformationV2FileComponent } from './information-v2-file/information-v2-file.component';
import { InformationV2StoreComponent } from './information-v2-store/information-v2-store.component';

const routes: Routes = [
  {
    path: '',
    component: InformationV2Component,
    children: [
      {
        path: '',
        component: InformationV2ProfileComponent,
        redirectTo: 'profile',
      },
      {
        path: 'profile',
        component: InformationV2ProfileComponent,
        data: {
          breadcrumb: {
            skip: true,
          },
        },
      },
      {
        path: 'registration',
        component: InformationV2RegistrationComponent,
        data: {
          breadcrumb: {
            skip: true,
          },
        },
      },
      {
        path: 'registration-payment',
        component: InformationV2RegistrationPaymentComponent,
        data: {
          breadcrumb: {
            skip: true,
          },
        },
      },
      {
        path: 'test-schedule',
        component: InformationV2TestScheduleComponent,
        data: {
          breadcrumb: {
            skip: true,
          },
        },
      },
      {
        path: 'test-result',
        component: InformationV2TestResultComponent,
        data: {
          breadcrumb: {
            skip: true,
          },
        },
      },
      {
        path: 'store',
        component: InformationV2StoreComponent,
        data: {
          breadcrumb: {
            skip: true,
          },
        },
      },
      {
        path: 'final-payment',
        component: InformationV2FinalPaymentComponent,
        data: {
          breadcrumb: {
            skip: true,
          },
        },
      },
      {
        path: 'file',
        component: InformationV2FileComponent,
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
export class InformationRoutingModule {
}
