import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ManagementReportComponent } from './management-report.component';
import {ManagementReportRoutingModule} from './management-report-routing.module';
import {SchoolFeeReportByRangeComponent} from './school-fee-report-by-range/school-fee-report-by-range.component';
import {SchoolFeeReportComponent} from './school-fee-report/school-fee-report.component';
import {
  NbAccordionModule,
  NbAlertModule,
  NbButtonModule,
  NbCalendarModule,
  NbCardModule,
  NbCheckboxModule,
  NbContextMenuModule,
  NbDatepickerModule,
  NbFormFieldModule,
  NbIconModule,
  NbInputModule, NbPopoverModule,
  NbRouteTabsetModule,
  NbSelectModule,
  NbSpinnerModule,
  NbStepperModule,
  NbTabsetModule, NbTimepickerModule,
  NbToastrModule,
  NbToggleModule, NbTooltipModule,
} from '@nebular/theme';
import {RouterModule} from '@angular/router';
import {SchoolLocationModule} from '../../@theme/components/select-options/school-location/school-location.module';
import {SelectSchoolModule} from '../../@theme/components/select-options/school/school.module';
import {
  SchoolLevelAndLocationFilteredModule,
} from '../../@theme/components/select-options/school-level-and-location-filtered/school-level-and-location-filtered.module';
import {DirectiveModule} from '../../@core/directives/directive.module';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {
  AlertIntroduceSokratesNextModule,
} from '../../@core/components/alert-introduce-sokrates-next/alert-introduce-sokrates-next.module';
import {TranslateModule} from '@ngx-translate/core';
import {NgSelectModule} from '@ng-select/ng-select';
import {NgxDatatableModule} from '@swimlane/ngx-datatable';
import {SweetAlert2Module} from '@sweetalert2/ngx-sweetalert2';
import {SchoolLevelModule} from '../../@theme/components/select-options/school-level/school-level.module';
import {AcademicYearModule} from '../../@theme/components/select-options/academic-year/academic-year.module';
import {YearLevelModule} from '../../@theme/components/select-options/year-level/year-level.module';
import {SelectClassModule} from '../../@core/components/select-class/select-class.module';
import {
  YearLevelFilteredModule,
} from '../../@theme/components/select-options/year-level-filtered/year-level-filtered.module';
import {NgbDatepickerModule} from '@ng-bootstrap/ng-bootstrap';
import {StudentDataModule} from '../../@theme/components/select-options/student/student.module';
import {
  YearLevelFilteredGroupBySchoolLevelModule,
} from '../../@theme/components/select-options/year-level-filtered-group-by-school-level/year-level-filtered-group-by-school-level.module';
import {FinanceCategoryModule} from '../../@theme/components/select-options/finance-category/finance-category.module';
import {FinanceStatusModule} from '../../@theme/components/select-options/finance-status/finance-status.module';
import {NgApexchartsModule} from 'ng-apexcharts';
import {
  SchoolFeeReportListComponent,
} from './school-fee-report/school-fee-report-list/school-fee-report-list.component';
import {
  SchoolFeeReportByRangeListComponent,
} from './school-fee-report-by-range/school-fee-report-by-range-list/school-fee-report-by-range-list.component';
import { LeggerComponent } from './legger/legger.component';
import {SubjectModule} from '../../@theme/components/select-options/subject/subject.module';
import {ScoringService} from '../../@core/api/scoring.service';
import {ScrollBoxService} from '../../@core/utils/scroll-box.service';
import {NbDateFnsDateModule} from '@nebular/date-fns';
import { TotalStudentComponent } from './total-student/total-student.component';
import { ListOfUsernameComponent } from './list-of-username/list-of-username.component';
import { StudentAndParentsComponent } from './list-of-username/student-and-parents/student-and-parents.component';
import { StaffComponent } from './list-of-username/staff/staff.component';
import { StudentAchievementReportComponent } from './student-achievement-report/student-achievement-report.component';
import { StudentInternshipReportComponent } from './student-internship-report/student-internship-report.component';
import { TeacherSkillReportComponent } from './teacher-skill-report/teacher-skill-report.component';
import { TeacherAchievementComponent } from './teacher-achievement/teacher-achievement.component';
import { UnregisteredExculComponent } from './unregistered-excul/unregistered-excul.component';
import { LearningJourneyComponent } from './learning-journey/learning-journey.component';
import { StudentAttendanceSummaryComponent } from './student-attendance-summary/student-attendance-summary.component';
import { StudentAttendanceReportComponent } from './student-attendance-report/student-attendance-report.component';
import { MeritDemeritScoreSummaryComponent } from './merit-demerit-score-summary/merit-demerit-score-summary.component';
import { GradePassReportComponent } from './grade-pass-report/grade-pass-report.component';
import { ExtracurricularAttendanceReportComponent } from './extracurricular-attendance-report/extracurricular-attendance-report.component';
import { DetailScoreMandarinComponent } from './detail-score-mandarin/detail-score-mandarin.component';
import { SurveyReportComponent } from './survey-report/survey-report.component';
import { LmsReportComponent } from './lms-report/lms-report.component';
import { ScoreReportComponent } from './score-report/score-report.component';
import {MonthSelectOptionsModule} from '../../@theme/components/select-options/month/month.module';
import {PersonnelService} from '../../@core/api/personnel.service';
import { StudentAttendanceSummaryViewComponent } from './student-attendance-summary/student-attendance-summary-view/student-attendance-summary-view.component';

@NgModule({
  declarations: [
    ManagementReportComponent,
    SchoolFeeReportByRangeComponent,
    SchoolFeeReportListComponent,
    SchoolFeeReportComponent,
    SchoolFeeReportByRangeListComponent,
    LeggerComponent,
    TotalStudentComponent,
    ListOfUsernameComponent,
    StudentAndParentsComponent,
    StaffComponent,
    StudentAchievementReportComponent,
    StudentInternshipReportComponent,
    TeacherSkillReportComponent,
    TeacherAchievementComponent,
    UnregisteredExculComponent,
    LearningJourneyComponent,
    StudentAttendanceSummaryComponent,
    StudentAttendanceReportComponent,
    MeritDemeritScoreSummaryComponent,
    GradePassReportComponent,
    ExtracurricularAttendanceReportComponent,
    DetailScoreMandarinComponent,
    SurveyReportComponent,
    LmsReportComponent,
    ScoreReportComponent,
    StudentAttendanceSummaryViewComponent,
  ],
    imports: [
        NbDateFnsDateModule.forChild({
            parseOptions: {useAdditionalWeekYearTokens: true, useAdditionalDayOfYearTokens: true},
            formatOptions: {useAdditionalWeekYearTokens: true, useAdditionalDayOfYearTokens: true},
        }),
        NbDatepickerModule,
        RouterModule,
        CommonModule,
        SchoolLocationModule,
        SelectSchoolModule,
        SchoolLevelAndLocationFilteredModule,
        DirectiveModule,
        ReactiveFormsModule,
        AlertIntroduceSokratesNextModule,
        TranslateModule,
        NbCardModule,
        NbButtonModule,
        DirectiveModule,
        NbFormFieldModule,
        NbInputModule,
        NbIconModule,
        NbSpinnerModule,
        NbAlertModule,
        ReactiveFormsModule,
        TranslateModule,
        NbSelectModule,
        NgSelectModule,
        NbContextMenuModule,
        FormsModule,
        NgxDatatableModule,
        NbStepperModule,
        NbCalendarModule,
        NbDatepickerModule,
        NbCheckboxModule,
        NbTabsetModule,
        NbAccordionModule,
        NbToggleModule,
        NbRouteTabsetModule,
        NbToastrModule,
        NbIconModule,
        NbTooltipModule,
        SweetAlert2Module,
        SchoolLevelModule,
        AcademicYearModule,
        YearLevelModule,
        SelectClassModule,
        YearLevelFilteredModule,
        NgbDatepickerModule,
        StudentDataModule,
        NbTimepickerModule,
        YearLevelFilteredGroupBySchoolLevelModule,
        FinanceCategoryModule,
        FinanceStatusModule,
        NgApexchartsModule,
        CommonModule,
        ManagementReportRoutingModule,
        SubjectModule,
        NbPopoverModule,
        MonthSelectOptionsModule,
    ],
  providers: [
    ScoringService,
    PersonnelService,
    ScrollBoxService,
  ],
})
export class ManagementReportModule { }
