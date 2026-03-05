import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// Admission Report
import { AdmissionReportComponent } from './admission-report/admission-report.component';
import { AdmissionReportListComponent } from './admission-report/admission-report-list/admission-report-list.component';

// Candidate Report
import { CandidateReportComponent } from './candidate-report/candidate-report.component';
import { CandidateReportListComponent } from './candidate-report/candidate-report-list/candidate-report-list.component';

const routes: Routes = [
  {
    path: 'admission',
    component: AdmissionReportComponent,
    data: {
      breadcrumb: {
        label: 'menu.admission.report',
        info: 'file-text-outline',
      },
    },
    children: [
      {
        path: '',
        component: AdmissionReportListComponent,
        data: {
          breadcrumb: {
            label: 'menu.admission.report',
            info: 'file-text-outline',
          },
        },
      },
    ],
  },
  {
    path: 'candidate',
    component: CandidateReportComponent,
    data: {
      breadcrumb: {
        label: 'menu.admission.candidate_report',
        info: 'file-text-outline',
      },
    },
    children: [
      {
        path: '',
        component: CandidateReportListComponent,
        data: {
          breadcrumb: {
            label: 'menu.admission.candidate_report',
            info: 'file-text-outline',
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
export class ReportsRoutingModule {}
