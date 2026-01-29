import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdmissionCandidateAgreementDetailComponent } from './admission-candidate-agreement-detail.component';
import {
  NbButtonModule,
  NbCardModule,
  NbIconModule,
  NbInputModule,
  NbSpinnerModule,
  NbFormFieldModule,
  NbAccordionModule,
  NbBadgeModule,
} from '@nebular/theme';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { TranslateModule } from '@ngx-translate/core';
import { ReactiveFormsModule } from '@angular/forms';
import { DirectiveModule } from '../../directives/directive.module';
import { AcademicYearModule } from '../../../@theme/components/select-options/academic-year/academic-year.module';
import { SchoolLevelAndLocationFilteredModule } from '../../../@theme/components/select-options/school-level-and-location-filtered/school-level-and-location-filtered.module';
import { SelectBatchModule } from '../select-batch/select-batch.module';

@NgModule({
  declarations: [AdmissionCandidateAgreementDetailComponent],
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
    NbAccordionModule,
    NbBadgeModule,
  ],
  exports: [AdmissionCandidateAgreementDetailComponent],
})
export class AdmissionCandidateAgreementDetailModule {}
