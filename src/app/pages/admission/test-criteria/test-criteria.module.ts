import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { TestCriteriaRoutingModule } from './test-criteria-routing.module';
import { AdmissionSharedModule } from '../admission-shared.module';

// Additional modules
import { SelectAssessmentModule } from '../../../@core/components/select-assessment/select-assessment.module';

// Components
import { TestCriteriaComponent } from './test-criteria.component';
import { TestCriteriaListComponent } from './test-criteria-list/test-criteria-list.component';
import { TestCriteriaAddComponent } from './test-criteria-add/test-criteria-add.component';
import { TestCriteriaEditComponent } from './test-criteria-edit/test-criteria-edit.component';
import { TestCriteriaAddFromExistingComponent } from './test-criteria-add-from-existing/test-criteria-add-from-existing.component';

@NgModule({
  declarations: [
    TestCriteriaComponent,
    TestCriteriaListComponent,
    TestCriteriaAddComponent,
    TestCriteriaEditComponent,
    TestCriteriaAddFromExistingComponent,
  ],
  imports: [
    TestCriteriaRoutingModule,
    AdmissionSharedModule,
    SelectAssessmentModule,
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class TestCriteriaModule {}

