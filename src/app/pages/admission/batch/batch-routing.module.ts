import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { BatchComponent } from './batch.component';
import { BatchListComponent } from './batch-list/batch-list.component';
import { BatchAddComponent } from './batch-add/batch-add.component';
import { BatchAddBulkComponent } from './batch-add-bulk/batch-add-bulk.component';
import { BatchEditComponent } from './batch-edit/batch-edit.component';

const routes: Routes = [
  {
    path: '',
    component: BatchComponent,
    children: [
      {
        path: '',
        component: BatchListComponent,
        data: {
          breadcrumb: {
            label: 'menu.admission.batch',
            info: 'settings-outline',
          },
        },
      },
      {
        path: 'add',
        component: BatchAddComponent,
        data: {
          breadcrumb: {
            label: 'other.menu_admission.batch.list.add_batch',
            info: 'plus-outline',
          },
        },
      },
      {
        path: 'add-bulk',
        component: BatchAddBulkComponent,
        data: {
          breadcrumb: {
            label: 'other.menu_admission.batch.bulk_add.title',
            info: 'plus-outline',
          },
        },
      },
      {
        path: ':batch_id/edit',
        component: BatchEditComponent,
        data: {
          breadcrumb: {
            label: 'other.menu_admission.batch.edit.edit_batch',
            info: 'edit-outline',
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
export class BatchRoutingModule {}

