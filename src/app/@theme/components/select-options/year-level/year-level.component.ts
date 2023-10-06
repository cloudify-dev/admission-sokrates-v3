import {
  ChangeDetectionStrategy, ChangeDetectorRef,
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
} from '@angular/core';
import {AcademicService} from '../../../../@core/api/academic.service';
import {NbToastrService} from '@nebular/theme';
import {code} from '../../../../@core/data/code';

@Component({
  selector: 'skr-select-year-level',
  templateUrl: './year-level.component.html',
  styleUrls: ['./year-level.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class YearLevelComponent implements OnInit, OnChanges {

  @Input()
  all = false;

  @Input()
  placeholder = 'Select Year Level';

  @Input()
  shape = 'Rectangle';

  @Input()
  size = 'medium';

  @Input()
  multiple = false;

  @Input()
  isDisabled = false;

  @Input()
  academic_year = null;

  @Input()
  period_id = null;

  @Input()
  angkatan = null;

  @Input()
  school_level_id = null;

  @Input()
  school_location_id = null;

  @Input()
  year_level_id = null;

  @Output()
  yearLevelChanged = new EventEmitter();

  subscriber = null;
  loading = false;
  selectedItem = null;
  items = null;
  text = false;

  constructor(
    private academicService: AcademicService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
  ) {
  }

  ngOnInit(): void {
      this.getYearLevels();
  }

  ngOnChanges(changes: SimpleChanges): void {
    this.selectedItem = null;
    this.items = [];

    if (
      changes.isDisabled
      || changes.academic_year
      || changes.period_id
      || changes.angkatan
      || changes.school_level_id
      || changes.school_location_id
      || changes.year_level_id
    ) {
      this.getYearLevels();
    }
  }

  onChangeSelected(item) {
    this.selectedItem = item;

    this.yearLevelChanged.emit(item);
  }

  getYearLevels(): void {
    if (this.subscriber) {
      this.subscriber.unsubscribe();
    }

    this.loading = true;
    this.subscriber =
      this
        .academicService
        .getYearLevels()
      .subscribe(res => {
        if (res.status) {
          this.items = res.data.slice();
          if (this.year_level_id) {
            this.selectedItem = this.items.find(t => t.year_level_id === this.year_level_id);
            this.yearLevelChanged.emit(this.selectedItem);
          }
        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading = false;
        this.ref.detectChanges();
      }, err => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading = false;
        this.ref.detectChanges();
      });
  }

}
