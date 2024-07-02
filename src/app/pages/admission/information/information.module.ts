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
} from '@nebular/theme';
import { TranslateModule } from '@ngx-translate/core';
import { ReactiveFormsModule } from '@angular/forms';
import { SweetAlert2Module } from '@sweetalert2/ngx-sweetalert2';
import { NgSelectModule } from '@ng-select/ng-select';
import { DropzoneModule } from 'ngx-dropzone-wrapper';

import { NgxDropzoneModule } from 'ngx-dropzone';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { QrCodeModule } from 'ng-qrcode';
import { InformationRoutingModule } from './information-routing.module';
import { InformationRegistrationPaymentComponent } from './information-registration-payment/information-registration-payment.component';
import { InformationTestScheduleComponent } from './information-test-schedule/information-test-schedule.component';
import { InformationTestResultComponent } from './information-test-result/information-test-result.component';
import { InformationProfileAchievementEditComponent } from './information-profile/information-profile-achievement/information-profile-achievement-edit/information-profile-achievement-edit.component';
import { InformationProfileSiblingsEditComponent } from './information-profile/information-profile-siblings/information-profile-siblings-edit/information-profile-siblings-edit.component';
import { InformationComponent } from './information.component';
import { InformationProfileComponent } from './information-profile/information-profile.component';
import { InformationFinalPaymentComponent } from './information-final-payment/information-final-payment.component';
import { InformationFileComponent } from './information-file/information-file.component';
import { InformationProfileStudentComponent } from './information-profile/information-profile-student/information-profile-student.component';
import { InformationProfileSiblingsComponent } from './information-profile/information-profile-siblings/information-profile-siblings.component';
import { InformationProfileAchievementComponent } from './information-profile/information-profile-achievement/information-profile-achievement.component';
import { InformationProfileParentComponent } from './information-profile/information-profile-parent/information-profile-parent.component';
import { InformationRegistrationComponent } from './information-registration/information-registration.component';
import { InformationProfileStudentEditComponent } from './information-profile/information-profile-student/information-profile-student-edit/information-profile-student-edit.component';
import { InformationProfileParentEditComponent } from './information-profile/information-profile-parent/information-profile-parent-edit/information-profile-parent-edit.component';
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
import { InformationStoreComponent } from './information-store/information-store.component';
import { StoreNewService } from '../../../@core/api/store-new.service';
import { SelectProvinceModule } from '../../../@theme/components/select-options/select-province/select-province.module';
import { SelectRegencyModule } from '../../../@theme/components/select-options/select-regency/select-regency.module';
import { SelectSubdistrictModule } from '../../../@theme/components/select-options/select-subdistrict/select-subdistrict.module';
import { SelectVillageModule } from '../../../@theme/components/select-options/select-village/select-village.module';
import {SelectAdmissionPaymentMethodsModule} from '../../../@core/components/select-admission-payment-methods/select-admission-payment-methods.module';
import {SelectMasterDiscountModule} from '../../../@core/components/select-master-discount/select-master-discount.module';

@NgModule({SelectAdmissionPaymentMethodsModule
  declarations: [
    InformationComponent,
    InformationProfileComponent,
    InformationRegistrationComponent,
    InformationStoreComponent,
    InformationFinalPaymentComponent,
    InformationFileComponent,
    InformationProfileStudentComponent,
    InformationProfileParentComponent,
    InformationProfileSiblingsComponent,
    InformationProfileAchievementComponent,
    InformationProfileStudentEditComponent,
    InformationProfileParentEditComponent,
    InformationProfileSiblingsEditComponent,
    InformationProfileAchievementEditComponent,
    InformationTestResultComponent,
    InformationTestScheduleComponent,
    InformationRegistrationPaymentComponent,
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
    SelectAdmissionPaymentMethodsModule,SelectMasterDiscountModule,
  SelectProvinceModule,
    SelectRegencyModule,
    SelectSubdistrictModule,
    SelectVillageModule,
  ],
  providers: [FileService, CkeditorService, AdmissionService, StoreNewService],
})
export class InformationModule {}
