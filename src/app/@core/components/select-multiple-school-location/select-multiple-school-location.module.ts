import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgSelectModule } from '@ng-select/ng-select';
import { FormsModule } from '@angular/forms';
import { SelectMultipleSchoolLocationComponent } from './select-multiple-school-location.component';
import { TranslateModule } from '@ngx-translate/core';

@NgModule({
  declarations: [SelectMultipleSchoolLocationComponent],
  imports: [CommonModule, NgSelectModule, FormsModule, TranslateModule],
  exports: [SelectMultipleSchoolLocationComponent],
})
export class SelectMultipleSchoolLocationModule {}
