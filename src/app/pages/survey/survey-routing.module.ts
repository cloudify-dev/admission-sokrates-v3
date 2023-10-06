import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SurveyComponent } from './survey.component';
import {SurveyListComponent} from './survey-list/survey-list.component';
import {SurveyAddComponent} from './survey-add/survey-add.component';
import {SurveyEditComponent} from './survey-edit/survey-edit.component';
import {SurveyAddFromExistingComponent} from './survey-add-from-existing/survey-add-from-existing.component';

const routes: Routes = [
  {
    path: '',
    component: SurveyComponent,
    data: {
      breadcrumb: {
        label: 'menu.survey',
        info: 'file-text-outline',
      },
    },
    children: [
      {
        path: '',
        component: SurveyListComponent,
        data: {
          breadcrumb: {
            label: 'Survey',
          },
        },
      },
      {
        path: 'survey-add',
        component: SurveyAddComponent,
        data: {
          breadcrumb: {
            label: 'Add Survey',
          },
        },
      },
      {
        path: 'survey-edit/:survey_id',
        component: SurveyEditComponent,
        data: {
          breadcrumb: {
            label: 'Edit Survey',
          },
        },
      },
      {
        path: 'survey-add-from-existing',
        component: SurveyAddFromExistingComponent,
        data: {
          breadcrumb: {
            label: 'Add From Existing',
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
export class SurveyRoutingModule {}
