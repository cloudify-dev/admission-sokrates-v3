import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {NgSelectModule} from '@ng-select/ng-select';
import {FormsModule} from '@angular/forms';
import {AssetService} from '../../api/asset.service';
import {SelectEquipmentComponent} from './select-equipment.component';

@NgModule({
  declarations: [SelectEquipmentComponent],
  imports: [
    CommonModule,
    NgSelectModule,
    FormsModule,
  ],
  providers: [AssetService],
  exports: [SelectEquipmentComponent],
})
export class SelectEquipmentModule { }

