import { NgModule } from '@angular/core';
import { DiscountRoutingModule } from './discount-routing.module';
import { AdmissionSharedModule } from '../admission-shared.module';

// Additional modules
import { SelectBatchTargetModule } from '../../../@core/components/select-batch-target/select-batch-target.module';
import { SelectMasterDiscountModule } from '../../../@core/components/select-master-discount/select-master-discount.module';
import { AdmissionCandidateDiscountApprovalModule } from '../../../@core/components/admission-candidate-discount-approval/admission-candidate-discount-approval.module';
import { AdmissionCandidateExportExcelModule } from '../../../@core/components/admission-candidate-export-excel/admission-candidate-export-excel.module';
import { ThemeModule } from '../../../@theme/theme.module';

// Components
import { DiscountComponent } from './discount.component';
import { MasterDiscountListComponent } from './master-discount-list/master-discount-list.component';
import { MappingDiscountComponent } from './mapping-discount/mapping-discount.component';
import { MappingDiscountV2Component } from './mapping-discount-v2/mapping-discount-v2.component';
import { DiscountApprovalComponent } from './discount-approval/discount-approval.component';
import { DiscountApprovalV2Component } from './discount-approval-v2/discount-approval-v2.component';

@NgModule({
  declarations: [
    DiscountComponent,
    MasterDiscountListComponent,
    MappingDiscountComponent,
    MappingDiscountV2Component,
    DiscountApprovalComponent,
    DiscountApprovalV2Component,
  ],
  imports: [
    DiscountRoutingModule,
    AdmissionSharedModule,
    ThemeModule,
    SelectBatchTargetModule,
    SelectMasterDiscountModule,
    AdmissionCandidateDiscountApprovalModule,
    AdmissionCandidateExportExcelModule,
  ],
})
export class DiscountModule {}

