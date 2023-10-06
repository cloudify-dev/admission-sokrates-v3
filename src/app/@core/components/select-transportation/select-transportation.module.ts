import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {NgSelectModule} from '@ng-select/ng-select';
import {FormsModule} from '@angular/forms';
import {AssetService} from '../../api/asset.service';
import {SelectTransportationComponent} from './select-transportation.component';

@NgModule({
  declarations: [SelectTransportationComponent],
  imports: [
    CommonModule,
    NgSelectModule,
    FormsModule,
  ],
  providers: [AssetService],
  exports: [SelectTransportationComponent],
})
export class SelectTransportationModule { }

