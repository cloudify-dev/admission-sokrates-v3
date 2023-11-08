import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  ViewChild,
} from '@angular/core';
import {AdmissionService} from '../../../../@core/api/admission.service';
import {code} from '../../../../@core/data/code';
import {NbSelectComponent, NbToastrService} from '@nebular/theme';
import {ConfigService} from '../../../../@core/utils/config.service';

@Component({
  selector: 'skr-select-year-level-filtered-no-grouping',
  templateUrl: './year-level-filtered-no-grouping.component.html',
  styleUrls: ['./year-level-filtered-no-grouping.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class YearLevelFilteredNoGroupingComponent implements OnInit, OnChanges {
  @ViewChild('selectYearLevelFiltered') selectYearLevelFiltered: NbSelectComponent;
  @ViewChild('selectYearLevelFilteredGroupByPathway') selectYearLevelFilteredGroupByPathway: NbSelectComponent;

  localStorageName = 'client.select_year_level_filtered';
  loading = false;

  @Input()
  shape = 'Rectangle';

  @Input()
  size = 'medium';

  @Input()
  placeholder = 'Select Year Level';

  @Input()
  all = false;

  @Input()
  multiple = false;

  @Input()
  isDisabled = false;

  @Input()
  groupByPathway = true;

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

  @Output()
  yearLevelChanged = new EventEmitter();

  selectedItem = null;
  items = [];
  subscriber: any;

  constructor(
    private admissionService: AdmissionService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private config: ConfigService,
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
      group_by_pathway: this.groupByPathway,
    })
      .subscribe(res => {
        if (res.status) {
          this.items = res.data.slice();
          if (!this.yearLevelId) {
            this.onCheckLocalStorage();
          } else {
            let yearLevel = null;
            if (this.groupByPathway) {
              yearLevel = this.items
                .find(year_level => year_level.year_level_id === this.yearLevelId);
            } else {
              yearLevel = this.items.find(i => i.year_level_id === this.yearLevelId);
            }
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
    const val = this.config.getConfig(this.localStorageName);

    if (!val) {
      return;
    }

    const val_json = JSON.parse(val);
    let yearLevel = null;
    if (this.groupByPathway) {
      yearLevel = this.items
        .find(year_level => year_level.year_level_id === val_json.year_level_id
          && year_level.pathway_id === val_json.pathway_id);
    } else {
      yearLevel = this.items.find(i => i.year_level_id === val_json.year_level_id);
    }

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
  }

  onSaveLocalStorage() {
    if (!this.selectedItem) {
      return;
    }

    const yearLevel = this.items.find(year_level => year_level.year_level_id === this.selectedItem.year_level_id);
    if (yearLevel) {
      if (this.groupByPathway) {
        this.config.setConfig(this.localStorageName, JSON.stringify({
          year_level_id: yearLevel.year_level_id,
          pathway_id: yearLevel.pathway_id,
        }));
      } else {
        this.config.setConfig(this.localStorageName, JSON.stringify({
          year_level_id: yearLevel.year_level_id,
        }));
      }
    }
  }

  ngOnChanges(changes): void {
    this.selectedItem = null;
    this.items = [];

    if (
      changes.academicYear ||
      changes.periodId ||
      changes.schoolLevelId ||
      changes.schoolLocationId
    ) {
      this.getFilteredYearLevels();
    }
  }
}
