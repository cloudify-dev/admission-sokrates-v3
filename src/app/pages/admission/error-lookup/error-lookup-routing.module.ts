import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ErrorLookupComponent } from './error-lookup.component';

const routes: Routes = [
  {
    path: '',
    component: ErrorLookupComponent,
    data: {
      breadcrumb: {
        label: 'menu.admission.error_lookup',
        info: 'alert-triangle-outline',
      },
    },
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ErrorLookupRoutingModule {}
