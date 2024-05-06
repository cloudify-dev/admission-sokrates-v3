import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {TranslateModule} from '@ngx-translate/core';
import {
  NbButtonModule,
  NbSpinnerModule,
} from '@nebular/theme';
import {AdmissionService} from '../../api/admission.service';
import {AdmissionAgreementEditComponent} from './admission-agreement-master-edit.component';
import {CkeditorService} from '../../../@core/utils/ckeditor.service';
import {
    CKEditorModule,
  } from '@ckeditor/ckeditor5-angular';

@NgModule({
    declarations: [
        AdmissionAgreementEditComponent,
    ],
    exports: [
        AdmissionAgreementEditComponent,
    ],
    imports: [
      CommonModule,
      TranslateModule,
      NbButtonModule,
      NbSpinnerModule,
      CKEditorModule,
    ],
    providers: [
      AdmissionService,
      CkeditorService,
    ],
  })
  export class AdmissionAgreementEditModule {
  }
