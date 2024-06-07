import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgSelectModule } from '@ng-select/ng-select';
import { TranslateModule } from '@ngx-translate/core';
import { FormsModule } from '@angular/forms';
import { SelectYearLevelBatchQuotaAuthlessComponent } from './select-year-level-batch-quota-authless.component';
import { AcademicService } from '../../api/academic.service';

@NgModule({
  declarations: [SelectYearLevelBatchQuotaAuthlessComponent],
  exports: [SelectYearLevelBatchQuotaAuthlessComponent],
  providers: [AcademicService],
  imports: [CommonModule, NgSelectModule, TranslateModule, FormsModule],
})
export class SelectYearLevelBatchQuotaAuthlessModule {}
