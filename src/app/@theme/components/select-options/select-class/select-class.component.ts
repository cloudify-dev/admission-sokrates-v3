import {
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
} from '@angular/core';
import {AcademicService} from '../../../../@core/api/academic.service';

@Component({
  selector: 'skr-select-class',
  templateUrl: './select-class.component.html',
  styleUrls: ['./select-class.component.scss'],
})
export class SelectClassComponent implements OnInit, OnChanges {

  @Input()
  placeholder = 'Select Class';

  @Input()
  isDisabled = false;

  @Input()
  shape = 'rectangle';

  @Input()
  size = 'tiny';

  @Input()
  status = 'basic';

  @Input()
  academicYear = null;

  @Input()
  periodId = null;

  @Input()
  schoolLevelId = null;

  @Input()
  schoolLocationId = null;

  @Input()
  yearLevelId = null;

  @Input()
  multiple = false;

  @Output()
  classChanged = new EventEmitter();

  loading = false;

  items = null;
  selectedItem = null;

  constructor(
    private ref: ChangeDetectorRef,
    private academicService: AcademicService,
  ) {
  }

  ngOnInit() {
    this.getClasses();
  }

  getClasses() {
    this.loading = true;
    this.academicService.getClassSelectOptions({
      academic_year: this.academicYear,
      period_id: this.periodId,
      school_level_id: this.schoolLevelId,
      school_location_id: this.schoolLocationId,
      year_level_id: this.yearLevelId,
    })
      .subscribe(res => {
        if (res.status) {
          this.items = res.data;
        }
        this.loading = false;
        this.ref.detectChanges();
      }, err => {
        this.loading = false;
        this.ref.detectChanges();
      });
  }

  onChangeSelected(item): void {
    if (!this.selectedItem) {
      this.classChanged.emit(null);
      return;
    }

    this.selectedItem = item;
    this.classChanged.emit(this.selectedItem);
  }

  ngOnChanges(changes: SimpleChanges): void {
    this.items = null;
    this.selectedItem = null;

    if (
      changes.academicYear ||
      changes.periodId ||
      changes.schoolLevelId ||
      changes.schoolLocationId ||
      changes.yearLevelId
    ) {
      this.getClasses();
    }
  }

}
