import { NgModule } from '@angular/core';
import { AdmissionFeeTransactionRoutingModule } from './admission-fee-transaction-routing.module';
import { AdmissionSharedModule } from '../admission-shared.module';
import { ThemeModule } from '../../../@theme/theme.module';
import { AcademicYearModule } from '../../../@theme/components/select-options/academic-year/academic-year.module';
import { SchoolLevelAndLocationFilteredModule } from '../../../@theme/components/select-options/school-level-and-location-filtered/school-level-and-location-filtered.module';
import { SelectBatchModule } from '../../../@core/components/select-batch/select-batch.module';
import { AdmissionFeeTransactionExportExcelModule } from '../../../@core/components/admission-fee-transaction-export-excel/admission-fee-transaction-export-excel.module';

// Components
import { AdmissionFeeTransactionComponent } from './admission-fee-transaction.component';
import { AdmissionFeeTransactionListComponent } from './admission-fee-transaction-list/admission-fee-transaction-list.component';

@NgModule({
  declarations: [
    AdmissionFeeTransactionComponent,
    AdmissionFeeTransactionListComponent,
  ],
  imports: [
    AdmissionFeeTransactionRoutingModule,
    AdmissionSharedModule,
    ThemeModule,
    AcademicYearModule,
    SchoolLevelAndLocationFilteredModule,
    SelectBatchModule,
    AdmissionFeeTransactionExportExcelModule,
  ],
})
export class AdmissionFeeTransactionModule {}

