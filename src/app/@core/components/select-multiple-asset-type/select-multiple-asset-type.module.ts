import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {NgSelectModule} from '@ng-select/ng-select';
import {FormsModule} from '@angular/forms';
import {AssetService} from '../../api/asset.service';
import {SelectMultipleAssetTypeComponent} from './select-multiple-asset-type.component';
import {TranslateModule} from '@ngx-translate/core';

@NgModule({
  declarations: [SelectMultipleAssetTypeComponent],
    imports: [
        CommonModule,
        NgSelectModule,
        FormsModule,
        TranslateModule,
    ],
  providers: [AssetService],
  exports: [SelectMultipleAssetTypeComponent],
})
export class SelectMultipleAssetTypeModule { }
