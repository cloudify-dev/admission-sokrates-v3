import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { TestScheduleMenuRoutingModule } from './test-schedule-menu-routing.module';
import { AdmissionSharedModule } from '../admission-shared.module';

// CKEditor
import { CKEditorModule } from '@ckeditor/ckeditor5-angular';

// Date
import { NbDateFnsDateModule } from '@nebular/date-fns';

// Additional modules
import { SelectBatchModule } from '../../../@core/components/select-batch/select-batch.module';
import { SelectCriteriaModule } from '../../../@core/components/select-criteria/select-criteria.module';
import { RoomModule } from '../../../@theme/components/select-options/room/room.module';
import { SchoolLevelRelationModule } from '../../../@theme/components/select-options/school-level-relation/school-level-relation.module';
import { YearLevelFilteredModule } from '../../../@theme/components/select-options/year-level-filtered/year-level-filtered.module';
import { ThemeModule } from '../../../@theme/theme.module';

// Components
import { TestScheduleMenuComponent } from './test-schedule-menu.component';
import { TestScheduleMenuListComponent } from './test-schedule-menu-list/test-schedule-menu-list.component';
import { TestScheduleMenuAddComponent } from './test-schedule-menu-add/test-schedule-menu-add.component';
import { TestScheduleMenuAddV2Component } from './test-schedule-menu-add -v2/test-schedule-menu-add-v2.component';
import { TestScheduleMenuEditComponent } from './test-schedule-menu-edit/test-schedule-menu-edit.component';
import { TenantService } from '../../../@core/api/tenant.service';

@NgModule({
  declarations: [
    TestScheduleMenuComponent,
    TestScheduleMenuListComponent,
    TestScheduleMenuAddComponent,
    TestScheduleMenuAddV2Component,
    TestScheduleMenuEditComponent,
  ],
  imports: [
    TestScheduleMenuRoutingModule,
    AdmissionSharedModule,
    CKEditorModule,
    ThemeModule,
    NbDateFnsDateModule.forChild({
      parseOptions: { useAdditionalWeekYearTokens: true, useAdditionalDayOfYearTokens: true },
      formatOptions: { useAdditionalWeekYearTokens: true, useAdditionalDayOfYearTokens: true },
    }),
    SelectBatchModule,
    SelectCriteriaModule,
    RoomModule,
    SchoolLevelRelationModule,
    YearLevelFilteredModule,
  ],
  providers: [TenantService],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class TestScheduleMenuModule {}
