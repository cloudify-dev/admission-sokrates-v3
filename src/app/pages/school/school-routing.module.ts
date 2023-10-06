import { ReportAdditionalDetailEditComponent } from './report-additional-detail/report-additional-detail-edit/report-additional-detail-edit.component';
import { ReportAdditionalDetailAddComponent } from './report-additional-detail/report-additional-detail-add/report-additional-detail-add.component';
import { ReportAdditionalDetailListComponent } from './report-additional-detail/report-additional-detail-list/report-additional-detail-list.component';
import { ReportAdditionalDetailComponent } from './report-additional-detail/report-additional-detail.component';
import { ReportAdditionalCategoryEditComponent } from './report-additional-category/report-additional-category-edit/report-additional-category-edit.component';
import { ReportAdditionalCategoryAddExistingComponent } from './report-additional-category/report-additional-category-add-existing/report-additional-category-add-existing.component';
import { ReportAdditionalCategoryAddComponent } from './report-additional-category/report-additional-category-add/report-additional-category-add.component';
import { ReportAdditionalCategoryListComponent } from './report-additional-category/report-additional-category-list/report-additional-category-list.component';
import { ReportAdditionalCategoryComponent } from './report-additional-category/report-additional-category.component';
import {NgModule} from '@angular/core';
import {Routes, RouterModule} from '@angular/router';
import {SchoolComponent} from './school.component';
import {AcademicDataComponent} from './academic-data/academic-data.component';

import {MasterComponent} from './master/master.component';
import {MasterListComponent} from './master/master-list/master-list.component';
import {MasterAddComponent} from './master/master-add/master-add.component';
import {MasterEditSchoolLevelComponent} from './master/master-edit/master-edit-school-level/master-edit-school-level.component';
import {MasterEditYearLevelComponent} from './master/master-edit/master-edit-year-level/master-edit-year-level.component';
import {MasterEditPathwayComponent} from './master/master-edit/master-edit-pathway/master-edit-pathway.component';
import {MasterEditPeriodComponent} from './master/master-edit/master-edit-period/master-edit-period.component';
import { ReportAdditionalDataComponent } from './report-additional-data/report-additional-data.component';
import { ReportAdditionalDataListComponent } from './report-additional-data/report-additional-data-list/report-additional-data-list.component';
import {MasterEditSubjectComponent} from './master/master-edit/master-edit-subject/master-edit-subject.component';

const routes: Routes = [
  {
    path: '',
    component: SchoolComponent,
    children: [
      {
        path: 'academic-data',
        component: AcademicDataComponent,
        data: {
          breadcrumb: {
            label: 'menu.school.academic_data',
            info: 'hard-drive-outline',
          },
        },
      },
      {
        path: 'master',
        component: MasterComponent,
        data: {
          breadcrumb: {
            label: 'Master',
            info: 'hard-drive-outline',
          },
        },
        children: [
          {
            path: '',
            component: MasterListComponent,
          },
          {
            path: 'add',
            component: MasterAddComponent,
            data: {
              breadcrumb: {
                label: 'Add',
                info: 'plus-outline',
              },
            },
          },
          {
            path: ':id/edit-school-level',
            component: MasterEditSchoolLevelComponent,
            data: {
              breadcrumb: {
                label: 'Edit School Level',
                info: 'edit-outline',
              },
            },
          },
          {
            path: ':id/edit-year-level',
            component: MasterEditYearLevelComponent,
            data: {
              breadcrumb: {
                label: 'Edit Year Level',
                info: 'edit-outline',
              },
            },
          },
          {
            path: ':id/edit-pathway',
            component: MasterEditPathwayComponent,
            data: {
                breadcrumb: {
                  label: 'Edit Pathway',
                  info: 'edit-outline',
                },
            },
          },
          {
            path: ':id/edit-period',
            component: MasterEditPeriodComponent,
            data: {
              breadcrumb: {
                label: 'Edit Period',
                info: 'edit-outline',
              },
            },
          },
          {
            path: ':id/edit-subject',
            component: MasterEditSubjectComponent,
            data: {
              breadcrumb: {
                label: 'Edit Subject',
                info: 'edit-outline',
              },
            },
          },
        ],
      },
      {
        path: 'report-additional-category',
        component: ReportAdditionalCategoryComponent,
        children: [
          {
            path: '',
            component: ReportAdditionalCategoryListComponent,
            data: {
              breadcrumb: {
                label: 'other.report_additional_category.report_additional_category',
                info: 'folder-outline',
              },
            },
          },
          {
            path: 'add',
            component: ReportAdditionalCategoryAddComponent,
            data: {
              breadcrumb: {
                label: 'other.report_additional_category.add.add_report_additional_category',
                info: 'plus-outline',
              },
            },
          },
          {
            path: 'add-existing',
            component: ReportAdditionalCategoryAddExistingComponent,
            data: {
              breadcrumb: {
                label: 'main.add_from_existing',
                info: 'plus-outline',
              },
            },
          },
          {
            path: ':id/edit',
            component: ReportAdditionalCategoryEditComponent,
            data: {
              breadcrumb: {
                label: 'other.report_additional_category.edit.edit_report_additional_category',
                info: 'edit-outline',
              },
            },
          },
        ],
      },
      {
        path: 'report-additional-detail',
        component: ReportAdditionalDetailComponent,
        children: [
          {
            path: '',
            component: ReportAdditionalDetailListComponent,
            data: {
              breadcrumb: {
                label: 'other.report_additional_detail.report_additional_detail',
                info: 'folder-outline',
              },
            },
          },
          {
            path: 'add',
            component: ReportAdditionalDetailAddComponent,
            data: {
              breadcrumb: {
                label: 'other.report_additional_detail.add.add_report_additional_detail',
                info: 'plus-outline',
              },
            },
          },
          {
            path: ':id/edit',
            component: ReportAdditionalDetailEditComponent,
            data: {
              breadcrumb: {
                label: 'other.report_additional_detail.edit.edit_report_additional_detail',
                info: 'edit-outline',
              },
            },
          },
        ],
      },
      {
        path: 'report-additional-data',
        component: ReportAdditionalDataComponent,
        children: [
          {
            path: '',
            component: ReportAdditionalDataListComponent,
            data: {
              breadcrumb: {
                label: 'other.report_additional_data.report_additional_data',
                info: 'folder-outline',
              },
            },
          },
        ],
      },
    ],
    data: {
      breadcrumb: {
        label: 'menu.school.school',
        info: 'hard-drive-outline',
        disable: true,
      },
    },
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class SchoolRoutingModule {
}
