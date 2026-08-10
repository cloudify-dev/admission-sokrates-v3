import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import {
  NbCheckboxModule,
  NbButtonModule,
  NbSpinnerModule,
  NbRadioModule,
  NbDatepickerModule,
  NbInputModule,
  NbFormFieldModule,
  NbIconModule,
  NbProgressBarModule,
  NbAlertModule,
} from '@nebular/theme';
import { AdmissionService } from '../../api/admission.service';
import { AdmissionCandidateGenerateNisComponent } from './admission-candidate-generate-nis.component';
import { ReactiveFormsModule } from '@angular/forms';
import { AcademicYearModule } from '../../../@theme/components/select-options/academic-year/academic-year.module';
import { NgSelectModule } from '@ng-select/ng-select';
import { TenantService } from '../../api/tenant.service';
import { ThemeModule } from '../../../@theme/theme.module';
import { SchoolLevelAndLocationFilteredModule } from '../../../@theme/components/select-options/school-level-and-location-filtered/school-level-and-location-filtered.module';
import { SelectBatchModule } from '../select-batch/select-batch.module';

@NgModule({
  declarations: [AdmissionCandidateGenerateNisComponent],
  exports: [AdmissionCandidateGenerateNisComponent],
  imports: [
    CommonModule,
    TranslateModule,
    NbCheckboxModule,
    NbButtonModule,
    NbSpinnerModule,
    ReactiveFormsModule,
    NbRadioModule,
    NbDatepickerModule,
    NbInputModule,
    AcademicYearModule,
    NgSelectModule,
    ThemeModule,
    SchoolLevelAndLocationFilteredModule,
    SelectBatchModule,
    NbIconModule,
    NbFormFieldModule,
    NbProgressBarModule,
    NbAlertModule,
  ],
  providers: [AdmissionService, TenantService],
})
export class AdmissionCandidateGenerateNisModule {}
