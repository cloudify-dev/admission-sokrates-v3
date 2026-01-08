import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TestScoreComponent } from './test-score.component';
import { TestScoreListComponent } from './test-score-list/test-score-list.component';
import { TestScoreInputComponent } from './test-score-input/test-score-input.component';

const routes: Routes = [
  {
    path: '',
    component: TestScoreComponent,
    children: [
      {
        path: '',
        component: TestScoreListComponent,
        data: {
          breadcrumb: {
            label: 'menu.admission.test_score',
            info: 'award-outline',
          },
        },
      },
      {
        path: 'input',
        component: TestScoreInputComponent,
        data: {
          breadcrumb: {
            label: 'menu.admission.test_score_input',
            info: 'award-outline',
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
export class TestScoreRoutingModule {}

