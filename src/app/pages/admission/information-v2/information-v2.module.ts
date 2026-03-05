import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NbDateFnsDateModule } from '@nebular/date-fns';
import {
  NbAlertModule,
  NbButtonModule,
  NbCardModule,
  NbCheckboxModule,
  NbContextMenuModule,
  NbDatepickerModule,
  NbFormFieldModule,
  NbIconModule,
  NbInputModule,
  NbLayoutModule,
  NbRouteTabsetModule,
  NbSpinnerModule,
  NbTabsetModule,
  NbAccordionModule,
  NbBadgeModule,
} from '@nebular/theme';
import { TranslateModule } from '@ngx-translate/core';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { SweetAlert2Module } from '@sweetalert2/ngx-sweetalert2';
import { NgSelectModule } from '@ng-select/ng-select';
import { DropzoneModule } from 'ngx-dropzone-wrapper';

import { NgxDropzoneModule } from 'ngx-dropzone';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { QrCodeModule } from 'ng-qrcode';
import { InformationRoutingModule } from './information-v2-routing.module';
import { AlertIntroduceSokratesNextModule } from '../../../@core/components/alert-introduce-sokrates-next/alert-introduce-sokrates-next.module';
import { ThemeModule } from '../../../@theme/theme.module';
import { ReligionModule } from '../../../@theme/components/select-options/religion/religion.module';
import { YearLevelFilteredModule } from '../../../@theme/components/select-options/year-level-filtered/year-level-filtered.module';
import { NationalityModule } from '../../../@theme/components/select-options/nationality/nationality.module';
import { SchoolLevelModule } from '../../../@theme/components/select-options/school-level/school-level.module';
import { SelectBatchModule } from '../../../@core/components/select-batch/select-batch.module';
import { FileService } from '../../../@core/utils/file.service';
import { CkeditorService } from '../../../@core/utils/ckeditor.service';
import { AdmissionService } from '../../../@core/api/admission.service';
import { SelectAdmissionPaymentMethodsModule } from '../../../@core/components/select-admission-payment-methods/select-admission-payment-methods.module';
import { StoreNewService } from '../../../@core/api/store-new.service';
import { SelectProvinceModule } from '../../../@theme/components/select-options/select-province/select-province.module';
import { SelectRegencyModule } from '../../../@theme/components/select-options/select-regency/select-regency.module';
import { SelectSubdistrictModule } from '../../../@theme/components/select-options/select-subdistrict/select-subdistrict.module';
import { SelectVillageModule } from '../../../@theme/components/select-options/select-village/select-village.module';
import { SelectMasterDiscountModule } from '../../../@core/components/select-master-discount/select-master-discount.module';
import { AdmissionCandidateAgreementModule } from '../../../@core/components/admission-candidate-agreement/admission-candidate-agreement.module';
import { InformationV2FileComponent } from './information-v2-file/information-v2-file.component';
import { InformationV2FinalPaymentComponent } from './information-v2-final-payment/information-v2-final-payment.component';
import { InformationV2ProfileAchievementComponent } from './information-v2-profile/information-v2-profile-achievement/information-v2-profile-achievement.component';
import { InformationV2ProfileParentComponent } from './information-v2-profile/information-v2-profile-parent/information-v2-profile-parent.component';
import { InformationV2ProfileSiblingsComponent } from './information-v2-profile/information-v2-profile-siblings/information-v2-profile-siblings.component';
import { InformationV2ProfileStudentComponent } from './information-v2-profile/information-v2-profile-student/information-v2-profile-student.component';
import { InformationV2RegistrationPaymentComponent } from './information-v2-registration-payment/information-v2-registration-payment.component';
import { InformationV2RegistrationComponent } from './information-v2-registration/information-v2-registration.component';
import { InformationV2StoreComponent } from './information-v2-store/information-v2-store.component';
import { InformationV2TestResultComponent } from './information-v2-test-result/information-v2-test-result.component';
import { InformationV2Component } from './information-v2.component';
import { InformationV2ProfileAchievementEditComponent } from './information-v2-profile/information-v2-profile-achievement/information-v2-profile-achievement-edit/information-profile-achievement-edit.component';
import { InformationV2ProfileParentEditComponent } from './information-v2-profile/information-v2-profile-parent/information-v2-profile-parent-edit/information-profile-parent-edit.component';
import { InformationV2ProfileSiblingsEditComponent } from './information-v2-profile/information-v2-profile-siblings/information-v2-profile-siblings-edit/information-profile-siblings-edit.component';
import { InformationV2ProfileStudentEditComponent } from './information-v2-profile/information-v2-profile-student/information-v2-profile-student-edit/information-profile-student-edit.component';
import { InformationV2ProfileComponent } from './information-v2-profile/information-v2-profile.component';
import { InformationV2TestScheduleComponent } from './information-v2-test-schedule/information-v2-test-schedule.component';

@NgModule({
  declarations: [
    InformationV2Component,
    InformationV2ProfileComponent,
    InformationV2RegistrationComponent,
    InformationV2StoreComponent,
    InformationV2FinalPaymentComponent,
    InformationV2FileComponent,
    InformationV2ProfileStudentComponent,
    InformationV2ProfileParentComponent,
    InformationV2ProfileSiblingsComponent,
    InformationV2ProfileAchievementComponent,
    InformationV2ProfileStudentEditComponent,
    InformationV2ProfileParentEditComponent,
    InformationV2ProfileSiblingsEditComponent,
    InformationV2ProfileAchievementEditComponent,
    InformationV2TestResultComponent,
    InformationV2TestScheduleComponent,
    InformationV2RegistrationPaymentComponent,
  ],
  imports: [
    CommonModule,
    InformationRoutingModule,
    NbDateFnsDateModule.forChild({
      formatOptions: { useAdditionalWeekYearTokens: true, useAdditionalDayOfYearTokens: true },
      parseOptions: { useAdditionalWeekYearTokens: true, useAdditionalDayOfYearTokens: true },
    }),
    AlertIntroduceSokratesNextModule,
    NbTabsetModule,
    NbContextMenuModule,
    NbCardModule,
    TranslateModule,
    NbIconModule,
    ReactiveFormsModule,
    FormsModule,
    NbAlertModule,
    NbSpinnerModule,
    SweetAlert2Module,
    NbDatepickerModule,
    NgSelectModule,
    ThemeModule,
    DropzoneModule,
    NbInputModule,
    NbButtonModule,
    NbRouteTabsetModule,
    NbCheckboxModule,
    ReligionModule,
    YearLevelFilteredModule,
    NationalityModule,
    NbFormFieldModule,
    SchoolLevelModule,
    SelectBatchModule,
    NgxDropzoneModule,
    NgxDatatableModule,
    QrCodeModule,
    NbLayoutModule,
    SelectAdmissionPaymentMethodsModule,
    SelectMasterDiscountModule,
    SelectProvinceModule,
    SelectRegencyModule,
    SelectSubdistrictModule,
    SelectVillageModule,
    AdmissionCandidateAgreementModule,
    NbAccordionModule,
    NbBadgeModule,
  ],
  providers: [FileService, CkeditorService, AdmissionService, StoreNewService],
})
export class InformationV2Module {}
