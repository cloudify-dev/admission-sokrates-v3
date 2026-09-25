import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { NbButtonModule, NbSpinnerModule, NbInputModule, NbSelectModule, NbToggleModule } from '@nebular/theme';
import { CKEditorModule } from '@ckeditor/ckeditor5-angular';
import { TranslateModule } from '@ngx-translate/core';
import { AdmissionCandidateAgreementUpsertComponent } from './admission-candidate-agreement-upsert.component';

@NgModule({
  declarations: [AdmissionCandidateAgreementUpsertComponent],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    NbButtonModule,
    NbSpinnerModule,
    NbInputModule,
    NbSelectModule,
    NbToggleModule,
    CKEditorModule,
    TranslateModule,
  ],
  exports: [AdmissionCandidateAgreementUpsertComponent],
})
export class AdmissionCandidateAgreementUpsertModule {}
