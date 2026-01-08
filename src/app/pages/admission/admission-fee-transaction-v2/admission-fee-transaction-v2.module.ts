import { NgModule } from '@angular/core';
import { AdmissionFeeTransactionV2RoutingModule } from './admission-fee-transaction-v2-routing.module';
import { AdmissionSharedModule } from '../admission-shared.module';
import { ThemeModule } from '../../../@theme/theme.module';
import { AcademicYearModule } from '../../../@theme/components/select-options/academic-year/academic-year.module';
import { SchoolLevelAndLocationFilteredModule } from '../../../@theme/components/select-options/school-level-and-location-filtered/school-level-and-location-filtered.module';
import { SelectBatchModule } from '../../../@core/components/select-batch/select-batch.module';

// Components
import { AdmissionFeeTransactionV2Component } from './admission-fee-transaction-v2.component';
import { AdmissionFeeTransactionV2ListComponent } from './admission-fee-transaction-v2-list/admission-fee-transaction-v2-list.component';

@NgModule({
  declarations: [
    AdmissionFeeTransactionV2Component,
    AdmissionFeeTransactionV2ListComponent,
  ],
  imports: [
    AdmissionFeeTransactionV2RoutingModule,
    AdmissionSharedModule,
    ThemeModule,
    AcademicYearModule,
    SchoolLevelAndLocationFilteredModule,
    SelectBatchModule,
  ],
})
export class AdmissionFeeTransactionV2Module {}

