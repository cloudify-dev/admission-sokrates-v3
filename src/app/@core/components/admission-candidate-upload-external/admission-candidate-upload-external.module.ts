import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { AdmissionCandidateUploadExternalComponent } from './admission-candidate-upload-external.component';
import { NbCheckboxModule, NbButtonModule, NbSpinnerModule, NbAlertModule } from '@nebular/theme';
import { AdmissionService } from '../../api/admission.service';
import { AcademicYearModule } from '../../../@theme/components/select-options/academic-year/academic-year.module';
import { SchoolLevelAndLocationFilteredModule } from '../../../@theme/components/select-options/school-level-and-location-filtered/school-level-and-location-filtered.module';
import { SelectBatchModule } from '../select-batch/select-batch.module';
import { AdmissionCandidateUploadGridModule } from '../admission-candidate-upload-grid/admission-candidate-upload-grid.module';

@NgModule({
  declarations: [AdmissionCandidateUploadExternalComponent],
  exports: [AdmissionCandidateUploadExternalComponent],
  imports: [
    CommonModule,
    TranslateModule,
    NbCheckboxModule,
    NbButtonModule,
    NbSpinnerModule,
    AcademicYearModule,
    SchoolLevelAndLocationFilteredModule,
    SelectBatchModule,
    NbAlertModule,
    AdmissionCandidateUploadGridModule,
  ],
  providers: [AdmissionService],
})
export class AdmissionCandidateUploadExternalModule {}
