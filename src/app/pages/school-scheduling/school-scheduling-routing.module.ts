import {NgModule} from '@angular/core';
import {Routes, RouterModule} from '@angular/router';
import {SchoolSchedulingComponent} from './school-scheduling.component';
import {ClassAllocationComponent} from './class-allocation/class-allocation.component';
import {ClassAllocationListComponent} from './class-allocation/class-allocation-list/class-allocation-list.component';
import {ClassAllocationAddComponent} from './class-allocation/class-allocation-add/class-allocation-add.component';
import {ClassAllocationEditComponent} from './class-allocation/class-allocation-edit/class-allocation-edit.component';
import {TeacherSubjectComponent} from './teacher-subject/teacher-subject.component';
import {TeacherSubjectListComponent} from './teacher-subject/teacher-subject-list/teacher-subject-list.component';
import {TeacherSubjectAddComponent} from './teacher-subject/teacher-subject-add/teacher-subject-add.component';
import {TeacherSubjectEditComponent} from './teacher-subject/teacher-subject-edit/teacher-subject-edit.component';
import {TeacherSubjectAddFromExistingComponent} from './teacher-subject/teacher-subject-add-from-existing/teacher-subject-add-from-existing.component';
import {ClassAllocationMigrateComponent} from './class-allocation/class-allocation-migrate/class-allocation-migrate.component';
import {SpecialSubjectAllocationComponent} from './special-subject-allocation/special-subject-allocation.component';
import {SpecialSubjectAllocationListComponent} from './special-subject-allocation/special-subject-allocation-list/special-subject-allocation-list.component';
import {SpecialSubjectAllocationAddComponent} from './special-subject-allocation/special-subject-allocation-add/special-subject-allocation-add.component';
import {SpecialSubjectAllocationAddFromExistingComponent} from './special-subject-allocation/special-subject-allocation-add-from-existing/special-subject-allocation-add-from-existing.component';
import {SpecialSubjectAllocationEditComponent} from './special-subject-allocation/special-subject-allocation-edit/special-subject-allocation-edit.component';
import {ViewScheduleComponent} from './view-schedule/view-schedule.component';
import {ViewScheduleAddComponent} from './view-schedule/view-schedule-add/view-schedule-add.component';
import {ViewScheduleEditComponent} from './view-schedule/view-schedule-edit/view-schedule-edit.component';
import {ViewScheduleListComponent} from './view-schedule/view-schedule-list/view-schedule-list.component';

const routes: Routes = [
  {
    path: '',
    component: SchoolSchedulingComponent,
    children: [
      {
        path: 'class-allocation',
        component: ClassAllocationComponent,
        data: {
          breadcrumb: {
            label: 'menu.school_scheduling.class_allocation',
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
            component: ClassAllocationListComponent,
            data: {breadcrumb: {skip: true}},
          },
          {
            path: 'add',
            component: ClassAllocationAddComponent,
            data: {
              breadcrumb: {
                label: 'main.add',
                info: 'plus-outline',
                },
              },
          },
          {
            path: ':id/edit',
            component: ClassAllocationEditComponent,
            data: {
              breadcrumb: {
                label: 'main.edit',
                info: 'edit-outline',
              },
            },
          },
          {
            path: 'migrate',
            component: ClassAllocationMigrateComponent,
            data: {
              breadcrumb: {
                label: 'Class Migrate',
                info: 'flip-2-outline',
              },
            },
          },
        ],
      },
      {
        path: 'teacher-subject',
        component: TeacherSubjectComponent,
        data: {
          breadcrumb: {
            label: 'Teacher Subject',
            info: 'people-outline',
          },
        },
        children: [
          {
            path: '',
            component: TeacherSubjectListComponent,
          },
          {
            path: 'add',
            component: TeacherSubjectAddComponent,
            data: {
              breadcrumb: {
                label: 'Add Teacher Subject',
                info: 'plus-square-outline',
              },
            },
          },
          {
            path: 'add-from-existing',
            component: TeacherSubjectAddFromExistingComponent,
            data: {
              breadcrumb: {
                label: 'Add From Existing',
                info: 'plus-circle-outline',
              },
            },
          },
          {
            path: ':teacher_subject_id/edit',
            component: TeacherSubjectEditComponent,
            data: {
              breadcrumb: {
                label: 'Edit Teacher Subject',
                info: 'edit-2-outline',
              },
            },
          },
        ],
      },
      {
        path: 'special-subject-allocation',
        component: SpecialSubjectAllocationComponent,
        data: {
          breadcrumb: {
            label: 'menu.school_scheduling.special_subject_allocation',
            info: 'people-outline',
          },
        },
        children: [
          {
            path: '',
            component: SpecialSubjectAllocationListComponent,
          },
          {
            path: 'list',
            component: SpecialSubjectAllocationListComponent,
          },
          {
            path: 'add',
            component: SpecialSubjectAllocationAddComponent,
            data: {
              breadcrumb: {
                label: 'main.add',
                info: 'plus-square-outline',
              },
            },
          },
          {
            path: 'add-from-existing',
            component: SpecialSubjectAllocationAddFromExistingComponent,
            data: {
              breadcrumb: {
                label: 'main.add_from_existing',
                info: 'plus-square-outline',
              },
            },
          },
          {
            path: ':staff_id/:subject_id/:class_name/edit',
            component: SpecialSubjectAllocationEditComponent,
            data: {
              breadcrumb: {
                label: 'main.edit',
                info: 'edit-outline',
              },
            },
          },
        ],
      },
      {
        path: 'view-schedule',
        component: ViewScheduleComponent,
        data: {
          breadcrumb: {skip: true},
        },
        children: [
          {
            path: '',
            component: ViewScheduleListComponent,
          },
          {
            path: 'list',
            component: ViewScheduleListComponent,
          },
          {
            path: 'add',
            component: ViewScheduleAddComponent,
            data: {
              breadcrumb: {
                label: 'Schedule Add Weekly',
                info: 'plus-square-outline',
              },
            },
          },
          {
            path: 'edit',
            component: ViewScheduleEditComponent,
            data: {
              breadcrumb: {
                label: 'Schedule Edit Weekly',
                info: 'edit-outline',
              },
            },
          },
        ],
      },
    ],
    data: {
      breadcrumb: {
        label: 'menu.school_scheduling.school_scheduling',
        info: 'clock-outline',
        disable: true,
      },
    },
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class SchoolSchedulingRoutingModule {
}
