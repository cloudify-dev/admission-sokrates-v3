import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdmissionFeeTransactionComponent } from './admission-fee-transaction.component';
import { AdmissionFeeTransactionListComponent } from './admission-fee-transaction-list/admission-fee-transaction-list.component';

const routes: Routes = [
  {
    path: '',
    component: AdmissionFeeTransactionComponent,
    children: [
      {
        path: '',
        component: AdmissionFeeTransactionListComponent,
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
export class AdmissionFeeTransactionRoutingModule {}

