import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';

import {NgxDatatableModule} from '@swimlane/ngx-datatable';
import {
  NbAlertModule,
  NbButtonModule,
  NbCardModule,
  NbFormFieldModule,
  NbIconModule,
  NbInputModule,
  NbSpinnerModule,
  NbSelectModule,
  NbToggleModule,
  NbCheckboxModule,
  NbTabsetModule,
  NbTooltipModule,
  NbDialogModule, NbTimepickerModule,
} from '@nebular/theme';
import {DirectiveModule} from '../../@core/directives/directive.module';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {AlertIntroduceSokratesNextModule} from '../../@core/components/alert-introduce-sokrates-next/alert-introduce-sokrates-next.module';
import {TranslateModule} from '@ngx-translate/core';

import {MasterReportCardSelectOptionsModule} from '../../@theme/components/select-options/master-report-card/master-report-card.module';
import {FontAwesomeModule} from '@fortawesome/angular-fontawesome';
import {FileService} from '../../@core/utils/file.service';
import {SchoolSchedulingRoutingModule} from './school-scheduling-routing.module';
import {SchoolSchedulingComponent} from './school-scheduling.component';
import {ClassAllocationComponent} from './class-allocation/class-allocation.component';
import {ClassAllocationListComponent} from './class-allocation/class-allocation-list/class-allocation-list.component';
import {ClassAllocationAddComponent} from './class-allocation/class-allocation-add/class-allocation-add.component';
import {SchoolLocationModule} from '../../@theme/components/select-options/school-location/school-location.module';
import {AcademicYearModule} from '../../@theme/components/select-options/academic-year/academic-year.module';
import {YearLevelModule} from '../../@theme/components/select-options/year-level/year-level.module';
import {SchoolLevelRelationModule} from '../../@theme/components/select-options/school-level-relation/school-level-relation.module';
import {RoomModule} from '../../@theme/components/select-options/room/room.module';
import {ClassAllocationEditComponent} from './class-allocation/class-allocation-edit/class-allocation-edit.component';
import {SchoolLevelAndLocationFilteredModule} from '../../@theme/components/select-options/school-level-and-location-filtered/school-level-and-location-filtered.module';
import {YearLevelFilteredModule} from '../../@theme/components/select-options/year-level-filtered/year-level-filtered.module';
import { TeacherSubjectComponent } from './teacher-subject/teacher-subject.component';
import { TeacherSubjectListComponent } from './teacher-subject/teacher-subject-list/teacher-subject-list.component';
import { TeacherSubjectAddComponent } from './teacher-subject/teacher-subject-add/teacher-subject-add.component';
import { TeacherSubjectEditComponent } from './teacher-subject/teacher-subject-edit/teacher-subject-edit.component';
import {SweetAlert2Module} from '@sweetalert2/ngx-sweetalert2';
import {NgSelectModule} from '@ng-select/ng-select';
import { TeacherSubjectAddFromExistingComponent } from './teacher-subject/teacher-subject-add-from-existing/teacher-subject-add-from-existing.component';
import {SchoolLevelModule} from '../../@theme/components/select-options/school-level/school-level.module';
import {TeacherSelectOptionsModule} from '../../@theme/components/select-options/teacher/teacher.module';
import {SubjectModule} from '../../@theme/components/select-options/subject/subject.module';
import { SpecialSubjectAllocationComponent } from './special-subject-allocation/special-subject-allocation.component';
import { SpecialSubjectAllocationAddComponent } from './special-subject-allocation/special-subject-allocation-add/special-subject-allocation-add.component';
import { SpecialSubjectAllocationListComponent } from './special-subject-allocation/special-subject-allocation-list/special-subject-allocation-list.component';
import { SpecialSubjectAllocationEditComponent } from './special-subject-allocation/special-subject-allocation-edit/special-subject-allocation-edit.component';
import { SpecialSubjectAllocationAddFromExistingComponent } from './special-subject-allocation/special-subject-allocation-add-from-existing/special-subject-allocation-add-from-existing.component';
import {ThemeModule} from '../../@theme/theme.module';
import {SelectSpecialSubjectAllocationModule} from '../../@theme/components/select-options/select-special-subject-allocation/select-special-subject-allocation.module';
import {SelectClassModule} from '../../@core/components/select-class/select-class.module';
import { ClassAllocationMigrateComponent } from './class-allocation/class-allocation-migrate/class-allocation-migrate.component';
import {StaffModule} from '../../@theme/components/select-options/staff/staff.module';
import { ViewScheduleComponent } from './view-schedule/view-schedule.component';
import { ViewScheduleAddComponent } from './view-schedule/view-schedule-add/view-schedule-add.component';
import { ViewScheduleEditComponent } from './view-schedule/view-schedule-edit/view-schedule-edit.component';
import { ViewScheduleListComponent } from './view-schedule/view-schedule-list/view-schedule-list.component';
import {CalendarCommonModule, CalendarDayModule, CalendarMonthModule, CalendarWeekModule} from 'angular-calendar';
import {DragDropModule} from '@angular/cdk/drag-drop';
import {NbDateFnsDateModule, NbDateFnsDateService} from '@nebular/date-fns';
import {FilteredTeacherSelectOptionsModule} from '../../@theme/components/select-options/filtered-teacher/filtered-teacher.module';

@NgModule({
  declarations: [
    SchoolSchedulingComponent,
    ClassAllocationComponent,
    ClassAllocationListComponent,
    ClassAllocationAddComponent,
    ClassAllocationEditComponent,
    TeacherSubjectComponent,
    TeacherSubjectListComponent,
    TeacherSubjectAddComponent,
    TeacherSubjectEditComponent,
    TeacherSubjectAddFromExistingComponent,
    SpecialSubjectAllocationComponent,
    SpecialSubjectAllocationAddComponent,
    SpecialSubjectAllocationListComponent,
    SpecialSubjectAllocationEditComponent,
    SpecialSubjectAllocationAddFromExistingComponent,
    ClassAllocationMigrateComponent,
    ViewScheduleComponent,
    ViewScheduleAddComponent,
    ViewScheduleEditComponent,
    ViewScheduleListComponent,
  ],
    imports: [
        CommonModule,
        SchoolSchedulingRoutingModule,
        NgxDatatableModule,
        NbButtonModule,
        DirectiveModule,
        NbCardModule,
        NbFormFieldModule,
        NbInputModule,
        NbIconModule,
        NbToggleModule,
        ReactiveFormsModule,
        NbSpinnerModule,
        NbAlertModule,
        NbSelectModule,
        NbCardModule,
        NbCheckboxModule,
        AlertIntroduceSokratesNextModule,
        TranslateModule,
        NbTabsetModule,
        MasterReportCardSelectOptionsModule,
        FontAwesomeModule,
        NbTooltipModule,
        SchoolLocationModule,
        AcademicYearModule,
        YearLevelModule,
        SchoolLevelRelationModule,
        RoomModule,
        SchoolLevelAndLocationFilteredModule,
        YearLevelFilteredModule,
        FormsModule,
        NbDialogModule,
        SweetAlert2Module,
        NgSelectModule,
        SchoolLevelModule,
        TeacherSelectOptionsModule,
        FilteredTeacherSelectOptionsModule,
        SubjectModule,
        SelectClassModule,
        SubjectModule,
        ThemeModule,
        SelectSpecialSubjectAllocationModule,
        StaffModule,
        NbTimepickerModule,
        CalendarCommonModule,
        CalendarMonthModule,
        CalendarWeekModule,
        CalendarDayModule,
        DragDropModule,
        NbDateFnsDateModule.forChild({
            parseOptions: {useAdditionalWeekYearTokens: true, useAdditionalDayOfYearTokens: true},
            formatOptions: {useAdditionalWeekYearTokens: true, useAdditionalDayOfYearTokens: true},
        }),
        TeacherSelectOptionsModule,
    ],
  providers: [
    FileService,
  ],
})
export class SchoolSchedulingModule {
}
