import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TableEntriesControlComponent } from './table-entries-control.component';
import { NbSelectModule } from '@nebular/theme';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    NbSelectModule,
  ],
  declarations: [TableEntriesControlComponent],
  exports: [TableEntriesControlComponent],
})
export class TableEntriesControlModule {
}
