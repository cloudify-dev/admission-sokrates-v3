import {RouterModule, Routes} from '@angular/router';
import {NgModule} from '@angular/core';
import {ManagementReportComponent} from './management-report.component';
import {SchoolFeeReportByRangeComponent} from './school-fee-report-by-range/school-fee-report-by-range.component';
import {
  SchoolFeeReportByRangeListComponent,
} from './school-fee-report-by-range/school-fee-report-by-range-list/school-fee-report-by-range-list.component';
import {SchoolFeeReportComponent} from './school-fee-report/school-fee-report.component';
import {
  SchoolFeeReportListComponent,
} from './school-fee-report/school-fee-report-list/school-fee-report-list.component';
import {LeggerComponent} from './legger/legger.component';
import {TotalStudentComponent} from './total-student/total-student.component';
import {ListOfUsernameComponent} from './list-of-username/list-of-username.component';
import {StudentAndParentsComponent} from './list-of-username/student-and-parents/student-and-parents.component';
import {StaffComponent} from './list-of-username/staff/staff.component';
import {StudentInternshipReportComponent} from './student-internship-report/student-internship-report.component';
import {StudentAchievementReportComponent} from './student-achievement-report/student-achievement-report.component';
import {TeacherAchievementComponent} from './teacher-achievement/teacher-achievement.component';
import {TeacherSkillReportComponent} from './teacher-skill-report/teacher-skill-report.component';
import {SurveyReportComponent} from './survey-report/survey-report.component';
import {UnregisteredExculComponent} from './unregistered-excul/unregistered-excul.component';
import {ScoreReportComponent} from './score-report/score-report.component';
import {LmsReportComponent} from './lms-report/lms-report.component';
import {LearningJourneyComponent} from './learning-journey/learning-journey.component';
import {GradePassReportComponent} from './grade-pass-report/grade-pass-report.component';
import {
  ExtracurricularAttendanceReportComponent,
} from './extracurricular-attendance-report/extracurricular-attendance-report.component';
import {DetailScoreMandarinComponent} from './detail-score-mandarin/detail-score-mandarin.component';
import {MeritDemeritScoreSummaryComponent} from './merit-demerit-score-summary/merit-demerit-score-summary.component';
import {StudentAttendanceReportComponent} from './student-attendance-report/student-attendance-report.component';
import {StudentAttendanceSummaryComponent} from './student-attendance-summary/student-attendance-summary.component';
import {
  StudentAttendanceSummaryViewComponent,
} from './student-attendance-summary/student-attendance-summary-view/student-attendance-summary-view.component';


const routes: Routes = [
  {
    path: '',
    component: ManagementReportComponent,
    data: {
      breadcrumb: {
        label: 'Management Reports',
        info: 'file-text-outline',
        disable: true,
      },
    },
    children: [
      {
        path: 'school-fee-report-by-range-list',
        component: SchoolFeeReportByRangeComponent,
        children: [
          {
            path: '',
            component: SchoolFeeReportByRangeListComponent,
            data: {
              breadcrumb: {
                label: '',
              },
            },
          },
        ],
      },
      {
        path: 'school-fee-report',
        component: SchoolFeeReportComponent,
        children: [
          {
            path: '',
            component: SchoolFeeReportListComponent,
            data: {
              breadcrumb: {
                label: '',
              },
            },
          },
        ],
      },
      {
        path: 'legger',
        component: LeggerComponent,
        data: {
          breadcrumb: {
            label: 'Legger',
            info: 'file-text-outline',
          },
        },
      },
      {
        path: 'total-student',
        component: TotalStudentComponent,
        data: {
          breadcrumb: {
            label: 'Total Student',
            info: 'file-text-outline',
          },
        },
      },
      {
        path: 'list-of-username',
        component: ListOfUsernameComponent,
        data: {
          breadcrumb: {
            label: 'List Of Username',
            info: 'file-text-outline',
          },
        },
        children: [
          {
            path: 'student-and-parent',
            component: StudentAndParentsComponent,
            data: {
              breadcrumb: {
                skip: true,
              },
            },
          },
          {
            path: 'staff',
            component: StaffComponent,
            data: {
              breadcrumb: {
                skip: true,
              },
            },
          },
        ],
      },
      {
        path: 'student-internship-report',
        component: StudentInternshipReportComponent,
        data: {
          breadcrumb: {
            label: 'Student Internship Report',
            info: 'file-text-outline',
          },
        },
      },
      {
        path: 'student-achievement-report',
        component: StudentAchievementReportComponent,
        data: {
          breadcrumb: {
            label: 'Student Achievement Report',
            info: 'file-text-outline',
          },
        },
      },
      {
        path: 'teacher-achievement',
        component: TeacherAchievementComponent,
        data: {
          breadcrumb: {
            label: 'Teacher Achievement',
            info: 'file-text-outline',
          },
        },
      },
      {
        path: 'teacher-skill-report',
        component: TeacherSkillReportComponent,
        data: {
          breadcrumb: {
            label: 'Teacher Skill',
            info: 'file-text-outline',
          },
        },
      },
      {
        path: 'survey-report',
        component: SurveyReportComponent,
        data: {
          breadcrumb: {
            label: 'Survey Report',
            info: 'file-text-outline',
          },
        },
      },
      {
        path: 'unregistered-excul',
        component: UnregisteredExculComponent,
        data: {
          breadcrumb: {
            label: 'Unregistered Excul',
            info: 'file-text-outline',
          },
        },
      },
      {
        path: 'score-report',
        component: ScoreReportComponent,
        data: {
          breadcrumb: {
            label: 'Score Report',
            info: 'file-text-outline',
          },
        },
      },
      {
        path: 'lms-report',
        component: LmsReportComponent,
        data: {
          breadcrumb: {
            label: 'LMS Report',
            info: 'file-text-outline',
          },
        },
      },
      {
        path: 'learning-journey',
        component: LearningJourneyComponent,
        data: {
          breadcrumb: {
            label: 'Learning Journey',
            info: 'file-text-outline',
          },
        },
      },
      {
        path: 'grade-pass-report',
        component: GradePassReportComponent,
        data: {
          breadcrumb: {
            label: 'Grade Pass Report',
            info: 'file-text-outline',
          },
        },
      },
      {
        path: 'extracurricular-attendance-report',
        component: ExtracurricularAttendanceReportComponent,
        data: {
          breadcrumb: {
            label: 'Extracurricular Attendance Report',
            info: 'file-text-outline',
          },
        },
      },
      {
        path: 'detail-score-mandarin',
        component: DetailScoreMandarinComponent,
        data: {
          breadcrumb: {
            label: 'Detail Score Mandarin',
            info: 'file-text-outline',
          },
        },
      },
      {
        path: 'merit-demerit-score-summary',
        component: MeritDemeritScoreSummaryComponent,
        data: {
          breadcrumb: {
            label: 'Merit Demerit Score Summary',
            info: 'file-text-outline',
          },
        },
      },
      {
        path: 'student-attendance-report',
        component: StudentAttendanceReportComponent,
        data: {
          breadcrumb: {
            label: 'Student Attendance Report',
            info: 'file-text-outline',
          },
        },
      },
      {
        path: 'student-attendance-summary',
        component: StudentAttendanceSummaryComponent,
        data: {
          breadcrumb: {
            label: 'Student Attendance Summary',
            info: 'file-text-outline',
          },
        },
        children: [
          {
            path: '',
            component: StudentAttendanceSummaryViewComponent,
            data: {
              breadcrumb: {
                skip: true,
              },
            },
          },
        ],
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ManagementReportRoutingModule {}
