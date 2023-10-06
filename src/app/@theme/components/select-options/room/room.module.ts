import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {RoomComponent} from './room.component';
import {NgSelectModule} from '@ng-select/ng-select';
import {FormsModule} from '@angular/forms';
import {AssetService} from '../../../../@core/api/asset.service';

@NgModule({
  declarations: [RoomComponent],
  imports: [
    CommonModule,
    NgSelectModule,
    FormsModule,
  ],
  providers: [AssetService],
  exports: [RoomComponent],
})
export class RoomModule { }

