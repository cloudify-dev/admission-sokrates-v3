import { NgModule } from '@angular/core';
import { AgreementRoutingModule } from './agreement-routing.module';
import { AdmissionSharedModule } from '../admission-shared.module';
import { ThemeModule } from '../../../@theme/theme.module';
import { CKEditorModule } from '@ckeditor/ckeditor5-angular';

// Components
import { AgreementComponent } from './agreement.component';
import { AgreementListComponent } from './agreement-list/agreement-list.component';

@NgModule({
  declarations: [
    AgreementComponent,
    AgreementListComponent,
  ],
  imports: [
    AgreementRoutingModule,
    AdmissionSharedModule,
    ThemeModule,
    CKEditorModule,
  ],
})
export class AgreementModule {}

