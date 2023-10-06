import { MasterPredicateAddExistingComponent } from './master-predicate/master-predicate-add-existing/master-predicate-add-existing.component';
import {MeritDemeritCategoryAddExistingComponent} from './merit-demerit-category/merit-demerit-category-add-existing/merit-demerit-category-add-existing.component';
import {MeritDemeritCategoryAddComponent} from './merit-demerit-category/merit-demerit-category-add/merit-demerit-category-add.component';
import {MeritDemeritCategoryListComponent} from './merit-demerit-category/merit-demerit-category-list/merit-demerit-category-list.component';
import {MeritDemeritCategoryComponent} from './merit-demerit-category/merit-demerit-category.component';
import {CompetencyMappingComponent} from './competency/competency-mapping/competency-mapping.component';
import {CompetencyAddFromExistingComponent} from './competency/competency-add-from-existing/competency-add-from-existing.component';
import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {ScoringComponent} from './scoring.component';
import {CompetencyComponent} from './competency/competency.component';
import {CompetencyListComponent} from './competency/competency-list/competency-list.component';
import {CompetencyAddComponent} from './competency/competency-add/competency-add.component';
import {AcademicScoreComponent} from './academic-score/academic-score.component';
import {AcademicScoreInputComponent} from './academic-score/academic-score-input/academic-score-input.component';
import {AcademicScoreUploadComponent} from './academic-score/academic-score-upload/academic-score-upload.component';
import {AcademicScoreSettingComponent} from './academic-score/academic-score-setting/academic-score-setting.component';
import {AcademicScoreMainComponent} from './academic-score/academic-score-main/academic-score-main.component';

import {MeritDemeritScoreComponent} from './merit-demerit-score/merit-demerit-score.component';
import {MeritDemeritScoreListComponent} from './merit-demerit-score/merit-demerit-score-list/merit-demerit-score-list.component';
import {MeritDemeritScoreAddComponent} from './merit-demerit-score/merit-demerit-score-add/merit-demerit-score-add.component';
import {MeritDemeritScoreEditComponent} from './merit-demerit-score/merit-demerit-score-edit/merit-demerit-score-edit.component';
import {MeritDemeritCategoryEditComponent} from './merit-demerit-category/merit-demerit-category-edit/merit-demerit-category-edit.component';
import {MasterPredicateAddComponent} from './master-predicate/master-predicate-add/master-predicate-add.component';
import {MasterPredicateListComponent} from './master-predicate/master-predicate-list/master-predicate-list.component';
import {MasterPredicateComponent} from './master-predicate/master-predicate.component';
import {MasterPredicateEditComponent} from './master-predicate/master-predicate-edit/master-predicate-edit.component';
import {TeacherCommentComponent} from './teacher-comment/teacher-comment.component';

import {ExtracurricularScoreComponent} from './extracurricular-score/extracurricular-score.component';
import {ExtracurricularScoreListComponent} from './extracurricular-score/extracurricular-score-list/extracurricular-score-list.component';

const routes: Routes = [
  {
    path: '',
    component: ScoringComponent,
    children: [
      {
        path: 'competencies',
        component: CompetencyComponent,
        data: {
          breadcrumb: {
            label: 'menu.scoring.competencies',
            info: 'file-text-outline',
          },
        },
        children: [
          {
            path: '',
            redirectTo: 'list',
          },
          {
            path: 'list',
            component: CompetencyListComponent,
            data: {breadcrumb: {skip: true}},
          },
          {
            path: 'add',
            component: CompetencyAddComponent,
            data: {breadcrumb: {label: 'main.add'}},
          },
          {
            path: 'add-existing',
            component: CompetencyAddFromExistingComponent,
            data: {
              breadcrumb: {
                label: 'main.add_from_existing',
                info: 'plus-square-outline',
              },
            },
          },
          {
            path: 'mapping',
            component: CompetencyMappingComponent,
            data: {breadcrumb: {label: 'Mapping'}},
          },
        ],
      },
      {
        path: 'merit-demerit-category',
        component: MeritDemeritCategoryComponent,
        data: {
          breadcrumb: {
            label: 'menu.scoring.merit_demerit_category',
            info: 'award-outline',
          },
        },
        children: [
          {
            path: '',
            redirectTo: 'list',
          },
          {
            path: 'list',
            component: MeritDemeritCategoryListComponent,
            data: {breadcrumb: {skip: true}},
          },
          {
            path: 'add',
            component: MeritDemeritCategoryAddComponent,
            data: {
              breadcrumb: {
                label: 'main.add',
                info: 'plus-square-outline',
              },
            },
          },
          {
            path: ':pk/:sk/edit',
            component: MeritDemeritCategoryEditComponent,
            data: {
              breadcrumb: {
                label: 'main.edit',
                info: 'edit-2-outline',
              },
            },
          },
          {
            path: 'add-existing',
            component: MeritDemeritCategoryAddExistingComponent,
            data: {
              breadcrumb: {
                label: 'other.menu_scoring_merit_demerit_category.list.add_from_existing',
                info: 'plus-square-outline',
              },
            },
          },
        ],
      },
      {
        path: 'master-predicate',
        component: MasterPredicateComponent,
        data: {
          breadcrumb: {
            label: 'menu.scoring.master_predicate',
            info: 'file-text-outline',
          },
        },
        children: [
          {
            path: '',
            redirectTo: 'list',
          },
          {
            path: 'list',
            component: MasterPredicateListComponent,
            data: {breadcrumb: {skip: true}},
          },
          {
            path: ':subject_id/:competency_name/edit',
            component: MasterPredicateEditComponent,
            data: {
              breadcrumb: {
                label: 'main.edit',
                info: 'edit-2-outline',
              },
            },
          },
          {
            path: 'add',
            component: MasterPredicateAddComponent,
            data: {
              breadcrumb: {
                label: 'main.add',
                info: 'plus-square-outline',
              },
            },
          },
          {
            path: 'add-existing',
            component: MasterPredicateAddExistingComponent,
            data: {
              breadcrumb: {
                label: 'main.add_from_existing',
                info: 'plus-square-outline',
              },
            },
          },
        ],
      },
      {
        path: 'extracurricular-score',
        component: ExtracurricularScoreComponent,
        children: [
          {
            path: '',
            component: ExtracurricularScoreListComponent,
          },
        ],
        data: {
          breadcrumb: {
            label: 'Extracurricular Score',
          },
        },
      },
      {
        path: 'academic-score',
        component: AcademicScoreComponent,
        data: {
          breadcrumb: {
            label: 'menu.scoring.academic_score',
            info: 'award-outline',
          },
        },
        children: [
          {
            path: 'setting',
            component: AcademicScoreSettingComponent,
            data: {breadcrumb: {label: 'main.setting'}},
          },
          {
            path: '',
            redirectTo: 'main',
          },
          {
            path: 'main',
            component: AcademicScoreMainComponent,
            data: {breadcrumb: {skip: true}},
            children: [
              {
                path: '',
                redirectTo: 'input',
              },
              {
                path: 'input',
                component: AcademicScoreInputComponent,
                data: {breadcrumb: {skip: true}},
              },
              {
                path: 'upload',
                component: AcademicScoreUploadComponent,
                data: {breadcrumb: {skip: true}},
              },
            ],
          },
        ],
      },
      {
        path: 'merit-demerit-score',
        component: MeritDemeritScoreComponent,
        data: {
          breadcrumb: {
            label: 'menu.scoring.merit_demerit_score',
            info: 'award-outline',
          },
        },
        children: [
          {
            path: '',
            redirectTo: 'list',
          },
          {
            path: 'list',
            component: MeritDemeritScoreListComponent,
            data: {breadcrumb: {skip: true}},
          },
          {
            path: 'add',
            component: MeritDemeritScoreAddComponent,
            data: {
              breadcrumb: {
                label: 'main.add',
                info: 'plus-square-outline',
              },
            },
          },
          {
            path: ':pk/:sk/edit',
            component: MeritDemeritScoreEditComponent,
            data: {
              breadcrumb: {
                label: 'main.edit',
                info: 'edit-2-outline',
              },
            },
          },
        ],
      },
      {
        path: 'teacher-comment',
        component: TeacherCommentComponent,
        data: {
          breadcrumb: {
            label: 'menu.scoring.teacher_comment',
            info: 'award-outline',
          },
        },
      },
    ],
    data: {
      breadcrumb: {
        label: 'menu.scoring.scoring',
        info: 'edit-outline',
        disable: true,
      },
    },
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ScoringRoutingModule {
}
