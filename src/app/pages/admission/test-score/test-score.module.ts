import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { TestScoreRoutingModule } from './test-score-routing.module';
import { AdmissionSharedModule } from '../admission-shared.module';
import { ThemeModule } from '../../../@theme/theme.module';
import { SelectBatchModule } from '../../../@core/components/select-batch/select-batch.module';
import { AcademicYearModule } from '../../../@theme/components/select-options/academic-year/academic-year.module';
import { SchoolLevelAndLocationFilteredModule } from '../../../@theme/components/select-options/school-level-and-location-filtered/school-level-and-location-filtered.module';
import { NgApexchartsModule } from 'ng-apexcharts';

// Components
import { TestScoreComponent } from './test-score.component';
import { TestScoreListComponent } from './test-score-list/test-score-list.component';
import { TestScoreInputComponent } from './test-score-input/test-score-input.component';

@NgModule({
  declarations: [
    TestScoreComponent,
    TestScoreListComponent,
    TestScoreInputComponent,
  ],
  imports: [
    TestScoreRoutingModule,
    AdmissionSharedModule,
    ThemeModule,
    SelectBatchModule,
    AcademicYearModule,
    SchoolLevelAndLocationFilteredModule,
    NgApexchartsModule,
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class TestScoreModule {}

