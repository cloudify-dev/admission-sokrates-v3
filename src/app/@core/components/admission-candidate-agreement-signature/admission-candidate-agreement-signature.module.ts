import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdmissionCandidateAgreementSignatureComponent } from './admission-candidate-agreement-signature.component';
import {
  NbButtonModule,
  NbCardModule,
  NbIconModule,
  NbInputModule,
  NbSpinnerModule,
  NbFormFieldModule,
} from '@nebular/theme';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { TranslateModule } from '@ngx-translate/core';
import { ReactiveFormsModule } from '@angular/forms';
import { DirectiveModule } from '../../directives/directive.module';
import { AcademicYearModule } from '../../../@theme/components/select-options/academic-year/academic-year.module';
import { SchoolLevelAndLocationFilteredModule } from '../../../@theme/components/select-options/school-level-and-location-filtered/school-level-and-location-filtered.module';
import { SelectBatchModule } from '../select-batch/select-batch.module';

@NgModule({
  declarations: [AdmissionCandidateAgreementSignatureComponent],
  imports: [
    CommonModule,
    NbCardModule,
    NbButtonModule,
    NbIconModule,
    NbInputModule,
    NbSpinnerModule,
    NgxDatatableModule,
    TranslateModule,
    ReactiveFormsModule,
    DirectiveModule,
    NbFormFieldModule,
    AcademicYearModule,
    SchoolLevelAndLocationFilteredModule,
    SelectBatchModule,
  ],
  exports: [AdmissionCandidateAgreementSignatureComponent],
})
export class AdmissionCandidateAgreementSignatureModule {}
