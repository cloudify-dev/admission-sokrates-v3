import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'skr-school-location-multi-select',
  templateUrl: './school-location-multi-select.component.html',
  styleUrls: ['./school-location-multi-select.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SchoolLocationMultiSelectComponent {
  @Input() selectedSchoolLocationIds: number[] = [];
  @Input() lockedSchoolLocations: any[] = [];
  @Output() selectedSchoolLocationIdsChange = new EventEmitter<number[]>();
}
