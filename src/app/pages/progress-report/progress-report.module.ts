import { YearLevelFilteredModule } from '../../@theme/components/select-options/year-level-filtered/year-level-filtered.module';
import { ClassSelectOptionsModule } from '../../@theme/components/select-options/class/class.module';
import { SelectClassModule } from '../../@core/components/select-class/select-class.module';
import { ReportCardService } from '../../@core/api/report-card.service';
import { GraduateService } from '../../@core/api/graduate.service';
import { AcademicService } from '../../@core/api/academic.service';
import {NgSelectModule} from '@ng-select/ng-select';
import {
    NbCardModule,
    NbTabsetModule,
    NbButtonModule,
    NbSelectModule,
    NbInputModule,
    NbIconModule,
    NbCheckboxModule,
    NbDatepickerModule,
    NbContextMenuModule, NbAlertModule, NbToggleModule, NbSpinnerModule,
} from '@nebular/theme';
import { GraduateApprovalComponent } from './graduate-approval/graduate-approval.component';
import { GraduateApprovalViewComponent } from './graduate-approval/graduate-approval-view/graduate-approval-view.component';
import {SelectGraduateStatusModule} from '../../@core/components/select-graduate-status/select-graduate-status.module';
import {CriteriaSetupEditComponent} from './criteria-setup/criteria-setup-edit/criteria-setup-edit.component';
import {CriteriaSetupViewComponent} from './criteria-setup/criteria-setup-view/criteria-setup-view.component';
import {CriteriaSetupAddComponent} from './criteria-setup/criteria-setup-add/criteria-setup-add.component';
import {RouterModule} from '@angular/router';
import {CriteriaSetupComponent} from './criteria-setup/criteria-setup.component';
import {StudentPortfolioViewComponent} from './student-portfolio/student-portfolio-view/student-portfolio-view.component';
import {SubjectModule} from '../../@theme/components/select-options/subject/subject.module';
import {
  ProgressReportSummaryViewComponent,
} from './progress-report-summary/progress-report-summary-view/progress-report-summary-view.component';
import {ProgressReportComponent} from './progress-report.component';
import {ReportCardComponent} from './report-card/report-card.component';
import {GraduateStatusComponent} from './graduate-status/graduate-status.component';
import {GraduateStatusViewComponent} from './graduate-status/graduate-status-view/graduate-status-view.component';
import {NgModule} from '@angular/core';
import {NgxDatatableModule} from '@swimlane/ngx-datatable';
import {CommonModule} from '@angular/common';
import {DirectiveModule} from '../../@core/directives/directive.module';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {TranslateModule} from '@ngx-translate/core';
import {NgApexchartsModule} from 'ng-apexcharts';
import {DropzoneModule} from 'ngx-dropzone-wrapper';
import {ProgressReportRoutingModule} from './progress-report-routing.module';
import {AcademicYearModule} from '../../@theme/components/select-options/academic-year/academic-year.module';
import {
  SchoolLevelAndLocationFilteredModule,
} from '../../@theme/components/select-options/school-level-and-location-filtered/school-level-and-location-filtered.module';
import {ProgressReportSummaryComponent} from './progress-report-summary/progress-report-summary.component';

@NgModule({
  declarations: [
    ProgressReportSummaryComponent,
    ProgressReportSummaryViewComponent,
    ProgressReportComponent,
    ReportCardComponent,
    GraduateStatusComponent,
    GraduateStatusViewComponent,
    GraduateApprovalComponent,
    GraduateApprovalViewComponent,
    CriteriaSetupComponent,
    CriteriaSetupEditComponent,
    CriteriaSetupViewComponent,
    CriteriaSetupAddComponent,
    ProgressReportSummaryComponent,
    ProgressReportSummaryViewComponent,
    StudentPortfolioViewComponent,
  ],

    imports: [
        CommonModule,
        DirectiveModule,
        ReactiveFormsModule,
        FormsModule,
        TranslateModule,
        NgxDatatableModule,

        NgSelectModule,
        RouterModule,
        NbCardModule,
        NbTabsetModule,
        NbButtonModule,
        NbToggleModule,
        NbSelectModule,
        NbInputModule,
        NbIconModule,
        NbCheckboxModule,
        NbDatepickerModule,
        NbContextMenuModule,

        NgApexchartsModule,
        DropzoneModule,

        ClassSelectOptionsModule,


        ProgressReportRoutingModule,
        AcademicYearModule,
        SchoolLevelAndLocationFilteredModule,
        YearLevelFilteredModule,
        SelectClassModule,
        ClassSelectOptionsModule,
        NbAlertModule,
        SelectGraduateStatusModule,
        SubjectModule,
        NbSpinnerModule,
    ],
  providers: [
    ReportCardService,
    GraduateService,
    AcademicService,
  ],
})

export class ProgressReportModule {
}
