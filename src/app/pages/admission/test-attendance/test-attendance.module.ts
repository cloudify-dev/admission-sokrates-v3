import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { TestAttendanceRoutingModule } from './test-attendance-routing.module';
import { AdmissionSharedModule } from '../admission-shared.module';
import { ThemeModule } from '../../../@theme/theme.module';
import { SelectBatchModule } from '../../../@core/components/select-batch/select-batch.module';
import { SelectCriteriaModule } from '../../../@core/components/select-criteria/select-criteria.module';
import { AcademicYearModule } from '../../../@theme/components/select-options/academic-year/academic-year.module';
import { SchoolLevelAndLocationFilteredModule } from '../../../@theme/components/select-options/school-level-and-location-filtered/school-level-and-location-filtered.module';
import { NgSelectModule } from '@ng-select/ng-select';
import { NgxScannerQrcodeModule } from 'ngx-scanner-qrcode';
import { SweetAlert2Module } from '@sweetalert2/ngx-sweetalert2';

// Components
import { TestAttendanceComponent } from './test-attendance.component';
import { TestAttendanceListComponent } from './test-attendance-list/test-attendance-list.component';
import { TestAttendanceQrcodeComponent } from './test-attendance-qrcode/test-attendance-qrcode.component';

@NgModule({
  declarations: [
    TestAttendanceComponent,
    TestAttendanceListComponent,
    TestAttendanceQrcodeComponent,
  ],
  imports: [
    TestAttendanceRoutingModule,
    AdmissionSharedModule,
    ThemeModule,
    SelectBatchModule,
    SelectCriteriaModule,
    AcademicYearModule,
    SchoolLevelAndLocationFilteredModule,
    NgSelectModule,
    NgxScannerQrcodeModule,
    SweetAlert2Module,
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class TestAttendanceModule {}

