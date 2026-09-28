import { NgModule } from '@angular/core';
import { DashboardRoutingModule } from './dashboard-routing.module';
import { AdmissionSharedModule } from '../admission-shared.module';

// Additional modules
import { NgApexchartsModule } from 'ng-apexcharts';
import { AdmissionCandidateExportExcelModule } from '../../../@core/components/admission-candidate-export-excel/admission-candidate-export-excel.module';
import { ThemeModule } from '../../../@theme/theme.module';

// Components - Dashboard
import { DashboardComponent } from './dashboard/dashboard.component';
import { DashboardListComponent } from './dashboard/dashboard-list/dashboard-list.component';

@NgModule({
  declarations: [
    DashboardComponent,
    DashboardListComponent,
  ],
  imports: [
    DashboardRoutingModule,
    AdmissionSharedModule,
    NgApexchartsModule,
    ThemeModule,
    AdmissionCandidateExportExcelModule,
  ],
})
export class DashboardModule {}
