import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TransferCandidateRoutingModule } from './transfer-candidate-routing.module';

// Nebular Modules
import {
  NbAlertModule,
  NbButtonModule,
  NbCardModule,
  NbCheckboxModule,
  NbFormFieldModule,
  NbIconModule,
  NbInputModule,
  NbSearchModule,
  NbSpinnerModule,
  NbTabsetModule,
  NbToggleModule,
} from '@nebular/theme';

// Third-party Modules
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { TranslateModule } from '@ngx-translate/core';
import { NgIconsModule } from '@ng-icons/core';
import { HeroExclamationCircle } from '@ng-icons/heroicons';

// Sokrates Modules
import { ThemeModule } from '../../../@theme/theme.module';
import { AdmissionCandidateExportExcelModule } from '../../../@core/components/admission-candidate-export-excel/admission-candidate-export-excel.module';
import { SelectBatchModule } from '../../../@core/components/select-batch/select-batch.module';
import { SelectBatchStepModule } from '../../../@core/components/select-batch-step/select-batch-step.module';
import { AcademicYearModule } from '../../../@theme/components/select-options/academic-year/academic-year.module';
import { SchoolLevelAndLocationFilteredModule } from '../../../@theme/components/select-options/school-level-and-location-filtered/school-level-and-location-filtered.module';
import { YearLevelFilteredModule } from '../../../@theme/components/select-options/year-level-filtered/year-level-filtered.module';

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
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    TransferCandidateRoutingModule,

    // Nebular
    NbAlertModule,
    NbButtonModule,
    NbCardModule,
    NbCheckboxModule,
    NbFormFieldModule,
    NbIconModule,
    NbInputModule,
    NbSearchModule,
    NbSpinnerModule,
    NbTabsetModule,
    NbToggleModule,

    // Third-party
    NgxDatatableModule,
    TranslateModule,
    NgIconsModule.withIcons({ HeroExclamationCircle }),

    // Sokrates
    ThemeModule,
    AdmissionCandidateExportExcelModule,
    SelectBatchModule,
    SelectBatchStepModule,
    AcademicYearModule,
    SchoolLevelAndLocationFilteredModule,
    YearLevelFilteredModule,
  ],
})
export class TransferCandidateModule {}
