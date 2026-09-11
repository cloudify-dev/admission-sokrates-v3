import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { NbSpinnerModule, NbToggleModule } from '@nebular/theme';
import { CKEditorModule } from '@ckeditor/ckeditor5-angular';
import { TranslateModule } from '@ngx-translate/core';
import { AdmissionCandidateAgreementUpsertComponent } from './admission-candidate-agreement-upsert.component';

@NgModule({
  declarations: [AdmissionCandidateAgreementUpsertComponent],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    NbSpinnerModule,
    NbToggleModule,
    CKEditorModule,
    TranslateModule,
  ],
  exports: [AdmissionCandidateAgreementUpsertComponent],
})
export class AdmissionCandidateAgreementUpsertModule {}