import {Component, OnInit, ChangeDetectionStrategy, Input, Output, EventEmitter} from '@angular/core';

@Component({
  selector: 'skr-select-living-with',
  templateUrl: './select-living-with.component.html',
  styleUrls: ['./select-living-with.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SelectLivingWithComponent implements OnInit {

  @Input() isDisabled = false;
  @Input() livingWith = null;
  @Output() livingWithChanged = new EventEmitter();

  items = [
    'On Foot',
    'Motorcycle',
    'Private Car',
    'Bicycle',
    'Public Transport (Angkot, Bus)',
    'Train',
    'Ojek',
    'Other',
  ];

  item = null;

  constructor() { }

  ngOnInit(): void {
    if (this.livingWith) {
      this.item = this.items.find(this.livingWith);
    }
  }

  onChangeSelected(data): void {
    this.item = data || null;
    this.livingWithChanged.emit(data || null);
  }


}
