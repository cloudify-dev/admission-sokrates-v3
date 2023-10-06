import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
} from '@angular/core';
import { AcademicService } from '../../../../@core/api/academic.service';
import { code } from '../../../../@core/data/code';
import { NbToastrService } from '@nebular/theme';

@Component({
  selector: 'skr-select-school-location',
  templateUrl: './school-location.component.html',
  styleUrls: ['./school-location.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SchoolLocationComponent implements OnInit, OnChanges {

  @Input()
  placeholder = 'Select School Location';

  @Input()
  groupBy = 'school_short_name';

  @Input()
  shape = 'Rectangle';

  @Input()
  size = 'medium';

  @Input()
  multiple = false;

  @Input()
  isDisabled = false;

  @Input()
  isFirstYearLevel = false;

  @Input()
  isPreviousOrOtherSchoolLocations = false;

  @Input()
  academic_year = null;

  @Input()
  period_id = null;

  @Input()
  angkatan = null;

  @Input()
  school_id = null;

  @Input()
  order_number = null;

  @Input()
  school_level_id = null;

  @Input()
  school_location_id = null;

  @Output()
  schoolLocationChanged = new EventEmitter();

  selectedItem = null;
  items = [];

  loading = false;

  constructor(
    private academicService: AcademicService,
    private ref: ChangeDetectorRef,
    private toastr: NbToastrService,
  ) {}

  ngOnInit(): void {
    this.getSchoolLocations();
  }

  onChangeSelected(item) {
    this.selectedItem = item ? item : null;
    this.schoolLocationChanged.emit(item ? item : null);
  }

  getSchoolLocations() {
    this.loading = true;
    this.academicService
      .getSchoolLocations({
        academic_year: this.academic_year,
        period_id: this.period_id,
        angkatan: this.angkatan,
        school_id: this.school_id,
        order_number: this.order_number,
        school_level_id: this.school_level_id,
        school_location_id: this.school_location_id,

        is_previous_or_other_school_locations: this.isPreviousOrOtherSchoolLocations,
        is_first_year_level: this.isFirstYearLevel,
      })
      .subscribe(
        (res) => {
          if (res.status) {
            this.items = res.data.slice();
            if (this.school_location_id) {
              this.selectedItem = this.items.find((i) => i.school_location_id === this.school_location_id);
            }
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading = false;
          this.ref.detectChanges();
        },
        (err) => {
          this.loading = false;
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.ref.detectChanges();
        },
      );
  }

  ngOnChanges(changes: SimpleChanges): void {
    this.items = [];
    this.selectedItem = null;

    if (
      changes.academic_year ||
      changes.period_id ||
      changes.angkatan ||
      changes.school_id ||
      changes.order_number ||
      changes.school_level_id ||
      changes.school_location_id ||
      changes.isPreviousOrOtherSchoolLocations ||
      changes.isFirstYearLevel
      || changes.groupBy
    ) {
      this.getSchoolLocations();
    }
  }

}
