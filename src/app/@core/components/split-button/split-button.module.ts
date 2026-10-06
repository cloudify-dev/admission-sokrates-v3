import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NbIconModule } from '@nebular/theme';

import { SplitButtonComponent } from './split-button.component';

@NgModule({
  declarations: [SplitButtonComponent],
  exports: [SplitButtonComponent],
  imports: [
    CommonModule,
    NbIconModule,
  ],
})
export class SplitButtonModule {}
