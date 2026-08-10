import { NgModule } from '@angular/core';
import { ReportsRoutingModule } from './report-routing.module';
import { AdmissionSharedModule } from '../admission-shared.module';

// Additional modules
import { NgApexchartsModule } from 'ng-apexcharts';
import { AdmissionCandidateExportExcelModule } from '../../../@core/components/admission-candidate-export-excel/admission-candidate-export-excel.module';
import { ThemeModule } from '../../../@theme/theme.module';

// Components - Admission Report
import { AdmissionReportComponent } from './admission-report/admission-report.component';
import { AdmissionReportListComponent } from './admission-report/admission-report-list/admission-report-list.component';

// Components - Candidate Report
import { CandidateReportComponent } from './candidate-report/candidate-report.component';
import { CandidateReportListComponent } from './candidate-report/candidate-report-list/candidate-report-list.component';

@NgModule({
  declarations: [
    AdmissionReportComponent,
    AdmissionReportListComponent,
    CandidateReportComponent,
    CandidateReportListComponent,
  ],
  imports: [
    ReportsRoutingModule,
    AdmissionSharedModule,
    NgApexchartsModule,
    ThemeModule,
    AdmissionCandidateExportExcelModule,
  ],
})
export class ReportsModule {}
