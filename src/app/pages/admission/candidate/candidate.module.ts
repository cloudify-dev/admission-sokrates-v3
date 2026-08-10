import { NgModule } from '@angular/core';
import { AdmissionSharedModule } from '../admission-shared.module';
import { ThemeModule } from '../../../@theme/theme.module';
import { AdmissionCandidateExportExcelModule } from '../../../@core/components/admission-candidate-export-excel/admission-candidate-export-excel.module';
import { AcademicYearModule } from '../../../@theme/components/select-options/academic-year/academic-year.module';
import { SchoolLevelAndLocationFilteredModule } from '../../../@theme/components/select-options/school-level-and-location-filtered/school-level-and-location-filtered.module';
import { SelectBatchModule } from '../../../@core/components/select-batch/select-batch.module';

// Components (Legacy - only StoreComponent is still used)
import { StoreComponent } from './candidate-list/store/store.component';

@NgModule({
  declarations: [
    StoreComponent,
  ],
  exports: [
    StoreComponent, // Export for use in other modules
  ],
  imports: [
    AdmissionSharedModule,
    ThemeModule,
    AdmissionCandidateExportExcelModule,
    AcademicYearModule,
    SchoolLevelAndLocationFilteredModule,
    SelectBatchModule,
  ],
})
export class CandidateModule {}

