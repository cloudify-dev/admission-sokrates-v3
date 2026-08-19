import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NbButtonModule, NbIconModule } from '@nebular/theme';
import { NgSelectModule } from '@ng-select/ng-select';
import { TranslateModule } from '@ngx-translate/core';
import { CopyBatchSourceComponent } from './copy-batch-source.component';

@NgModule({
  declarations: [CopyBatchSourceComponent],
  exports: [CopyBatchSourceComponent],
  imports: [CommonModule, FormsModule, NgSelectModule, NbButtonModule, NbIconModule, TranslateModule],
})
export class CopyBatchSourceModule {}
