import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { BatchRoutingModule } from './batch-routing.module';
import { AdmissionSharedModule } from '../admission-shared.module';
import { ThemeModule } from '../../../@theme/theme.module';
import { AcademicYearModule } from '../../../@theme/components/select-options/academic-year/academic-year.module';
import { AcademicYearCurrentModule } from '../../../@theme/components/select-options/academic-year-current/academic-year-current.module';
import { SchoolLevelAndLocationFilteredModule } from '../../../@theme/components/select-options/school-level-and-location-filtered/school-level-and-location-filtered.module';
import { SchoolLocationModule } from '../../../@theme/components/select-options/school-location/school-location.module';
import { YearLevelFilteredModule } from '../../../@theme/components/select-options/year-level-filtered/year-level-filtered.module';
import { CKEditorModule } from '@ckeditor/ckeditor5-angular';
import { NbDateFnsDateModule } from '@nebular/date-fns';
import { DragDropModule } from '@angular/cdk/drag-drop';
import { DirectiveModule } from '../../../@core/directives/directive.module';
import { AlertIntroduceSokratesNextModule } from '../../../@core/components/alert-introduce-sokrates-next/alert-introduce-sokrates-next.module';
import { PaymentCategoryModalModule } from '../../../@core/components/payment-category-modal/payment-category-modal.module';
import { CopyBatchSourceModule } from '../../../@core/components/copy-batch-source/copy-batch-source.module';

// Components
import { BatchComponent } from './batch.component';
import { BatchListComponent } from './batch-list/batch-list.component';
import { BatchAddComponent } from './batch-add/batch-add.component';
import { BatchAddBulkComponent } from './batch-add-bulk/batch-add-bulk.component';
import { BatchEditComponent } from './batch-edit/batch-edit.component';
import { SelectCustomFormModule } from '../../../@core/components/select-custom-form/select-custom-form.module';
import { NgxMaterialTimepickerModule } from 'ngx-material-timepicker';

@NgModule({
  declarations: [
    BatchComponent,
    BatchListComponent,
    BatchAddComponent,
    BatchAddBulkComponent,
    BatchEditComponent,
  ],
  imports: [
    BatchRoutingModule,
    AdmissionSharedModule,
    ThemeModule,
    AcademicYearModule,
    AcademicYearCurrentModule,
    SchoolLevelAndLocationFilteredModule,
    SchoolLocationModule,
    YearLevelFilteredModule,
    CKEditorModule,
    NbDateFnsDateModule,
    DragDropModule,
    DirectiveModule,
    AlertIntroduceSokratesNextModule,
    SelectCustomFormModule,
    PaymentCategoryModalModule,
    CopyBatchSourceModule,
    NgxMaterialTimepickerModule,
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class BatchModule {}

