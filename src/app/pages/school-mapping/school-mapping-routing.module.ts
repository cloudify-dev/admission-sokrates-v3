import {NgModule} from '@angular/core';
import {Routes, RouterModule} from '@angular/router';
import {SchoolMappingComponent} from './school-mapping.component';
import {SchoolMappingAddComponent} from './school-mapping-add/school-mapping-add.component';
import {SchoolMappingEditComponent} from './school-mapping-edit/school-mapping-edit.component';
import {SchoolMappingListComponent} from './school-mapping-list/school-mapping-list.component';

const routes: Routes = [
  {
    path: '',
    component: SchoolMappingComponent,
    data: {
      breadcrumb: {
        label: 'School Mapping',
        info: 'people-outline',
      },
    },
    children: [
      {
        path: '',
        redirectTo: 'list',
      },
      {
        path: 'list',
        component: SchoolMappingListComponent,
        data: {breadcrumb: {skip: true}},
      },
      {
        path: 'add',
        component: SchoolMappingAddComponent,
        data: {
          breadcrumb: {
            label: 'Add School Mapping',
            info: 'plus-outline',
          },
        },
      },
      {
        path: ':school_id/edit',
        component: SchoolMappingEditComponent,
        data: {
          breadcrumb: {
            label: 'Edit School Mapping',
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
export class SchoolMappingRoutingModule {
}
