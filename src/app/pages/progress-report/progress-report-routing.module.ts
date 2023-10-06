import {NgModule} from '@angular/core';
import {Routes, RouterModule} from '@angular/router';
import {ProgressReportComponent} from './progress-report.component';
import {ReportCardComponent} from './report-card/report-card.component';
import {GraduateStatusComponent} from './graduate-status/graduate-status.component';
import {GraduateApprovalComponent} from './graduate-approval/graduate-approval.component';
import {CriteriaSetupComponent} from './criteria-setup/criteria-setup.component';
import {CriteriaSetupViewComponent} from './criteria-setup/criteria-setup-view/criteria-setup-view.component';
import {CriteriaSetupAddComponent} from './criteria-setup/criteria-setup-add/criteria-setup-add.component';
import {CriteriaSetupEditComponent} from './criteria-setup/criteria-setup-edit/criteria-setup-edit.component';
import {GraduateStatusViewComponent} from './graduate-status/graduate-status-view/graduate-status-view.component';
import {GraduateApprovalViewComponent} from './graduate-approval/graduate-approval-view/graduate-approval-view.component';
import {ProgressReportSummaryViewComponent} from './progress-report-summary/progress-report-summary-view/progress-report-summary-view.component';
import {ProgressReportSummaryComponent} from './progress-report-summary/progress-report-summary.component';
import {StudentPortfolioViewComponent} from './student-portfolio/student-portfolio-view/student-portfolio-view.component';

const routes: Routes = [
  {
    path: '',
    component: ProgressReportComponent,
    children: [
      {
        path: 'report-card',
        component: ReportCardComponent,
        data: {
          breadcrumb: {
            label: 'menu.progress_report.report_card',
            info: 'file-text-outline',
          },
        },
      },
      {
        path: 'graduate-status',
        component: GraduateStatusComponent,
        data: {
          breadcrumb: {
            label: 'menu.progress_report.graduate_status',
            info: 'file-text-outline',
          },
        },
        children: [
          {
            path: '',
            redirectTo: 'view',
          },
          {
            path: 'view',
            component: GraduateStatusViewComponent,
            data: {breadcrumb: {skip: true}},
          },
        ],
      },
      {
        path: 'criteria-setup',
        component: CriteriaSetupComponent,
        data: {
          breadcrumb: {
            label: 'Criteria Setup',
            info: 'file-text-outline',
          },
        },
        children: [
          {
            path: '',
            redirectTo: 'view',
          },
          {
            path: 'view',
            component: CriteriaSetupViewComponent,
            data: {breadcrumb: {skip: true}},
          },
          {
            path: 'add',
            component: CriteriaSetupAddComponent,
            data: {
              breadcrumb: {
                label: 'Add Criteria Setup',
              },
            },
          },
          {
            path: 'edit/:id',
            component: CriteriaSetupEditComponent,
            data: {
              breadcrumb: {
                label: 'Edit Criteria Setup',
              },
            },
          },
        ],
      },
      {
        path: 'graduate-approval',
        component: GraduateApprovalComponent,
        data: {
          breadcrumb: {
            label: 'menu.progress_report.graduate_approval',
            info: 'file-text-outline',
          },
        },
        children: [
          {
            path: '',
            redirectTo: 'view',
          },
          {
            path: 'view',
            component: GraduateApprovalViewComponent,
            data: {breadcrumb: {skip: true}},
          },
        ],
      },
      {
        path: 'progress-report-summary',
        component: ProgressReportSummaryComponent,
        data: {
          breadcrumb: {
            label: 'Progress Report Summary',
            info: 'file-text-outline',
          },
        },
        children: [
          {
            path: '',
            redirectTo: 'view',
          },
          {
            path: 'view',
            component: ProgressReportSummaryViewComponent,
            data: {breadcrumb: {skip: true}},
          },
        ],
      },
      {
        path: 'portfolio-view',
        component: StudentPortfolioViewComponent,
        data: {
          breadcrumb: {
            label: 'menu.progress_report.portfolio',
            info: 'file-text-outline',
          },
        },
      },
    ],
    data: {
      breadcrumb: {
        label: 'menu.progress_report.progress_report',
        info: 'pie-chart-outline',
        disable: true,
      },
    },
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})

export class ProgressReportRoutingModule {
}
