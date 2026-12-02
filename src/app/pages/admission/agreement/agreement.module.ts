import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { AgreementRoutingModule } from './agreement-routing.module';
import { AdmissionSharedModule } from '../admission-shared.module';
import { ThemeModule } from '../../../@theme/theme.module';
import { CKEditorModule } from '@ckeditor/ckeditor5-angular';
import { AdmissionCandidateAgreementDetailModule } from '../../../@core/components/admission-candidate-agreement-detail/admission-candidate-agreement-detail.module';
import { AdmissionCandidateAgreementUpsertModule } from '../../../@core/components/admission-candidate-agreement-upsert/admission-candidate-agreement-upsert.module';
import { NbTooltipModule } from '@nebular/theme';

// Components
import { AgreementComponent } from './agreement.component';
import { AgreementListComponent } from './agreement-list/agreement-list.component';

@NgModule({
  declarations: [AgreementComponent, AgreementListComponent],
  imports: [
    AgreementRoutingModule,
    AdmissionSharedModule,
    ThemeModule,
    CKEditorModule,
    AdmissionCandidateAgreementDetailModule,
    AdmissionCandidateAgreementUpsertModule,
    NbTooltipModule,
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class AgreementModule {}
