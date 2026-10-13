import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import {
  NbButtonModule,
  NbSpinnerModule,
  NbInputModule,
  NbSelectModule,
  NbToggleModule,
  NbIconModule,
} from '@nebular/theme';
import { CKEditorModule } from '@ckeditor/ckeditor5-angular';
import { TranslateModule } from '@ngx-translate/core';
import { AdmissionCandidateAgreementUpsertComponent } from './admission-candidate-agreement-upsert.component';
import { SelectMultipleSchoolLocationModule } from '../select-multiple-school-location/select-multiple-school-location.module';

@NgModule({
  declarations: [AdmissionCandidateAgreementUpsertComponent],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    NbButtonModule,
    NbIconModule,
    NbSpinnerModule,
    NbInputModule,
    NbSelectModule,
    NbToggleModule,
    CKEditorModule,
    TranslateModule,
    SelectMultipleSchoolLocationModule,
  ],
  exports: [AdmissionCandidateAgreementUpsertComponent],
})
export class AdmissionCandidateAgreementUpsertModule {}
