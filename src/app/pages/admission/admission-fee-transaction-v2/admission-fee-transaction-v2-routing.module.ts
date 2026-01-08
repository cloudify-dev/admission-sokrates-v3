import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdmissionFeeTransactionV2Component } from './admission-fee-transaction-v2.component';
import { AdmissionFeeTransactionV2ListComponent } from './admission-fee-transaction-v2-list/admission-fee-transaction-v2-list.component';

const routes: Routes = [
  {
    path: '',
    component: AdmissionFeeTransactionV2Component,
    children: [
      {
        path: '',
        component: AdmissionFeeTransactionV2ListComponent,
        data: {
          breadcrumb: {
            label: 'menu.admission.admission_fee_transaction',
            info: 'percent-outline',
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
export class AdmissionFeeTransactionV2RoutingModule {}

