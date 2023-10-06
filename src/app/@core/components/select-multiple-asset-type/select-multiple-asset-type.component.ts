import {Component, OnInit, ChangeDetectionStrategy, Input, Output, EventEmitter} from '@angular/core';

@Component({
  selector: 'skr-select-multiple-asset-type',
  templateUrl: './select-multiple-asset-type.component.html',
  styleUrls: ['./select-multiple-asset-type.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SelectMultipleAssetTypeComponent implements OnInit {

  @Input() isDisabled = false;
  @Input() placeholder = 'All Asset Type';
  @Output() assetTypeChanged = new EventEmitter();

  types = ['Building', 'Room', 'Equipment', 'Transportation', 'Inventory'];
  item = null;

  constructor() { }

  ngOnInit(): void {
  }

  onChangeAssetType(item: any): void {
    this.assetTypeChanged.emit(item);
  }

}
