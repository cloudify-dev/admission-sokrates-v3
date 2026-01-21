import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NbCardModule, NbLayoutModule, NbSelectModule, NbSpinnerModule } from '@nebular/theme';
import { DestinationSchoolComponent } from './destination-school.component';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { NgSelectModule } from '@ng-select/ng-select';

@NgModule({
  declarations: [DestinationSchoolComponent],
  imports: [
    CommonModule,
    NbSelectModule,
    NbLayoutModule,
    NbCardModule,
    NbSpinnerModule,
    FormsModule,
    TranslateModule,
    NgSelectModule,
  ],
  exports: [DestinationSchoolComponent],
})
export class DestinationSchoolModule {}
