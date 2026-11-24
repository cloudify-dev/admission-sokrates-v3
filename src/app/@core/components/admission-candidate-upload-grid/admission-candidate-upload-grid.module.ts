import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NbButtonModule, NbIconModule, NbSpinnerModule } from '@nebular/theme';
import { AdmissionCandidateUploadGridComponent } from './admission-candidate-upload-grid.component';

@NgModule({
  declarations: [AdmissionCandidateUploadGridComponent],
  exports: [AdmissionCandidateUploadGridComponent],
  imports: [CommonModule, NbButtonModule, NbIconModule, NbSpinnerModule],
  // <revo-grid> is a web component (registered in revogrid-loader.js).
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class AdmissionCandidateUploadGridModule {}
