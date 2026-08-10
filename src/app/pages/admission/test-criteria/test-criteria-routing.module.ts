import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TestCriteriaComponent } from './test-criteria.component';
import { TestCriteriaListComponent } from './test-criteria-list/test-criteria-list.component';
import { TestCriteriaAddComponent } from './test-criteria-add/test-criteria-add.component';
import { TestCriteriaEditComponent } from './test-criteria-edit/test-criteria-edit.component';
import { TestCriteriaAddFromExistingComponent } from './test-criteria-add-from-existing/test-criteria-add-from-existing.component';

const routes: Routes = [
  {
    path: '',
    component: TestCriteriaComponent,
    data: {
      breadcrumb: {
        label: 'menu.admission.test_criteria',
        info: 'checkmark-square-outline',
      },
    },
    children: [
      {
        path: '',
        component: TestCriteriaListComponent,
        data: {
          breadcrumb: {
            label: 'menu.admission.test_criteria',
            info: 'checkmark-square-outline',
          },
        },
      },
      {
        path: 'add',
        component: TestCriteriaAddComponent,
        data: {
          breadcrumb: {
            label: 'other.menu_admission.test_criteria.list.add_criteria',
            info: 'plus-outline',
          },
        },
      },
      {
        path: 'add-from-existing',
        component: TestCriteriaAddFromExistingComponent,
        data: {
          breadcrumb: {
            label: 'other.menu_admission.test_criteria.list.add_from_existing',
            info: 'copy-outline',
          },
        },
      },
      {
        path: ':academic_year/:school_level_id/:school_location_id/edit',
        component: TestCriteriaEditComponent,
        data: {
          breadcrumb: {
            label: 'other.menu_admission.test_criteria.list.edit_test_criteria',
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
export class TestCriteriaRoutingModule {}

