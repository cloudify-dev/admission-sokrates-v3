import { NgModule } from '@angular/core';
import { TransferCandidateRoutingModule } from './transfer-candidate-routing.module';
import { AdmissionSharedModule } from '../admission-shared.module';
import { ThemeModule } from '../../../@theme/theme.module';
import { AdmissionCandidateExportExcelModule } from '../../../@core/components/admission-candidate-export-excel/admission-candidate-export-excel.module';
import { SelectBatchModule } from '../../../@core/components/select-batch/select-batch.module';
import { AcademicYearModule } from '../../../@theme/components/select-options/academic-year/academic-year.module';
import { SchoolLevelAndLocationFilteredModule } from '../../../@theme/components/select-options/school-level-and-location-filtered/school-level-and-location-filtered.module';
import { NgIconsModule } from '@ng-icons/core';
import { HeroExclamationCircle } from '@ng-icons/heroicons';

// Waiting List Components
import { WaitingListComponent } from './waiting-list/waiting-list.component';
import { WaitingListListComponent } from './waiting-list/waiting-list/waiting-list-list.component';
import { AllCandidateWaitingListComponent } from './waiting-list/waiting-list/all-list/waiting-list-all.component';
import { WaitingListAddComponent } from './waiting-list/waiting-list-add/waiting-list-add.component';

// Re-Register Candidate Components
import { ReRegisterCandidateListComponent } from './re-register-candidate/re-register-candidate-list.component';
import { ReRegisterCandidateListListComponent } from './re-register-candidate/re-register-candidate-list/re-register-candidate-list-list.component';
import { AllReRegisterCandidateListComponent } from './re-register-candidate/re-register-candidate-list/all-list/re-register-candidate-list-all.component';
import { ReRegisterCandidateListAddComponent } from './re-register-candidate/re-register-candidate-list-add/re-register-candidate-list-add.component';
import { SelectBatchStepModule } from '../../../@core/components/select-batch-step/select-batch-step.module';

@NgModule({
  declarations: [
    // Waiting List
    WaitingListComponent,
    WaitingListListComponent,
    AllCandidateWaitingListComponent,
    WaitingListAddComponent,
    // Re-Register Candidate
    ReRegisterCandidateListComponent,
    ReRegisterCandidateListListComponent,
    AllReRegisterCandidateListComponent,
    ReRegisterCandidateListAddComponent,
  ],
  imports: [
    TransferCandidateRoutingModule,
    AdmissionSharedModule,
    ThemeModule,
    AdmissionCandidateExportExcelModule,
    SelectBatchModule,
    SelectBatchStepModule,
    AcademicYearModule,
    SchoolLevelAndLocationFilteredModule,
    NgIconsModule.withIcons({ HeroExclamationCircle }),
  ],
})
export class TransferCandidateModule {}

