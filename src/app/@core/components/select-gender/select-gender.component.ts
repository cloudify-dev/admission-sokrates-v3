import {Component, OnInit, ChangeDetectionStrategy, Input, Output, EventEmitter} from '@angular/core';

@Component({
  selector: 'skr-select-gender',
  templateUrl: './select-gender.component.html',
  styleUrls: ['./select-gender.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SelectGenderComponent implements OnInit {

  @Input() isDisabled = false;
  @Input() gender = null;
  @Output() genderChanged = new EventEmitter();

  items = [
    {
      label: 'Male',
      value: 'M',
    },
    {
      label: 'Female',
      value: 'F',
    },
  ];

  item = null;

  constructor() { }

  ngOnInit(): void {
    if (this.gender) {
      this.item = this.items.find(i => i.value === this.gender);
    }
  }

  onChangeSelected(data): void {
    this.item = data ? data.value : null;
    this.genderChanged.emit(data ? data.value : null);
  }

}
