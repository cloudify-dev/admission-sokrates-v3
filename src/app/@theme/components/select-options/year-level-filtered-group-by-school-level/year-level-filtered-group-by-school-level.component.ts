import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
} from '@angular/core';
import {NbToastrService} from '@nebular/theme';
import {AdmissionService} from '../../../../@core/api/admission.service';
import {code} from '../../../../@core/data/code';
import {LocalStorageService} from '../../../../@core/utils/local-storage.service';

@Component({
  selector: 'skr-select-year-level-filtered-group-by-school-level',
  templateUrl: './year-level-filtered-group-by-school-level.component.html',
  styleUrls: ['./year-level-filtered-group-by-school-level.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class YearLevelFilteredGroupBySchoolLevelComponent implements OnInit, OnChanges {

  localStorageName = 'client.select_year_level_filtered_group_by_school_level';
  loading = false;

  @Input()
  shape = 'Rectangle';

  @Input()
  size = 'medium';

  @Input()
  placeholder = 'Select Year Level';

  @Input()
  multiple = false;

  @Input()
  isDisabled = false;

  @Input()
  academicYear = null;

  @Input()
  periodId = null;

  @Input()
  angkatan = null;

  @Input()
  schoolLevelId = null;

  @Input()
  schoolLocationId = null;

  @Input()
  yearLevelId: number = null;

  @Input() isMultiplePeriod = false;
  @Input() groupByPathway = false;

  @Output()
  yearLevelChanged = new EventEmitter();

  selectedItem = null;
  items = [];
  subscriber: any;

  constructor(
    private admissionService: AdmissionService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private localStorageService: LocalStorageService,
  ) {
  }

  ngOnInit(): void {
    this.getFilteredYearLevels();
  }

  onChangeSelected() {
    this.yearLevelChanged.emit(this.selectedItem);

    if (this.selectedItem !== null) {
      this.onSaveLocalStorage();
    }
  }

  getFilteredYearLevels() {

    if (this.isDisabled) {
      return;
    }

    this.loading = true;

    if (this.subscriber) {
      this.subscriber.unsubscribe();
    }

    this.subscriber = this.admissionService.getFilteredYearLevels({
      academic_year: this.academicYear,
      period_id: this.periodId,
      angkatan: this.angkatan,
      school_level_id: this.schoolLevelId,
      school_location_id: this.schoolLocationId,
      is_multiple_period: this.isMultiplePeriod,
      group_by_pathway: this.groupByPathway,
    })
      .subscribe(res => {
        if (res.status) {
          this.items = res.data.slice();
          if (!this.yearLevelId) {
            this.onCheckLocalStorage();
          } else {
            let yearLevel = null;
            yearLevel = this.items.find(i => i.year_level_id === this.yearLevelId);
            if (yearLevel) {
              this.selectedItem = yearLevel;
            }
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

  onCheckLocalStorage() {
    this.localStorageService.getItem(this.localStorageName)
      .subscribe(response => {
        if (!response) {
          return;
        }
        let val_json = null;
        val_json = response;
        let yearLevel = null;
        yearLevel = this.items.find(i => i.year_level_id === val_json.year_level_id);

        if (yearLevel) {
          this.selectedItem = yearLevel;
        }
        if (!this.selectedItem) {
          this.loading = false;
          this.ref.detectChanges();
        }

        this.onChangeSelected();
        this.loading = false;
        this.ref.detectChanges();
      });
  }

  onSaveLocalStorage() {
    if (!this.selectedItem) {
      return;
    }

    const yearLevel = this.items.find(year_level => year_level.year_level_id === this.selectedItem.year_level_id);
    if (yearLevel) {
      this.localStorageService.setItem(this.localStorageName, {
        year_level_id: yearLevel.year_level_id,
      });
    }
  }

  ngOnChanges(changes): void {
    this.selectedItem = null;
    this.items = [];

    if (
      changes.academicYear ||
      changes.periodId ||
      changes.schoolLevelId ||
      changes.schoolLocationId ||
      changes.yearLevelId ||
      changes.isMultiplePeriod ||
      changes.groupByPathway
    ) {
      this.getFilteredYearLevels();
    }
  }
}
