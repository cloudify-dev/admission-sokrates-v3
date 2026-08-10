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
import { NbSelectComponent, NbToastrService } from '@nebular/theme';
import { AdmissionService } from '../../../../@core/api/admission.service';
import { code } from '../../../../@core/data/code';

import { ConfigService } from '../../../../@core/utils/config.service';
import { AuthService } from '../../../../@core/api/auth.service';
import { timer } from 'rxjs';
import { FormArray } from '@angular/forms';
import swal from 'sweetalert2';

@Component({
  selector: 'skr-select-year-level-filtered',
  templateUrl: './year-level-filtered.component.html',
  styleUrls: ['./year-level-filtered.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class YearLevelFilteredComponent implements OnInit, OnChanges {
  @ViewChild('selectYearLevelFiltered') selectYearLevelFiltered: NbSelectComponent;
  @ViewChild('selectYearLevelFilteredGroupByPathway') selectYearLevelFilteredGroupByPathway: NbSelectComponent;

  localStorageName = 'client.select_year_level_filtered';
  loading = false;

  @Input()
  shape = 'Rectangle';

  @Input()
  size = 'medium';

  @Input()
  placeholder = 'other.menu_admission.batch.add.year_level_name';

  @Input()
  all = false;

  @Input()
  bypassUserAccess = false;

  @Input()
  multiple = false;

  @Input()
  isDisabled = false;

  @Input()
  isReadOnly = false;

  @Input()
  groupByPathway = true;

  @Input()
  academicYear = null;

  @Input()
  periodId = null;
  @Input() periodIds = [];

  @Input() isAllPeriod = false;
  @Input() isMultiplePeriod = false;

  @Input()
  angkatan = null;

  @Input()
  schoolLevelId = null;

  @Input()
  schoolLocationId = null;

  @Input()
  yearLevelId: number = null;

  @Input()
  withUnallocated = false;

  @Input()
  usingLocalStorage = true;

  @Input()
  setTimer = 0;

  @Input()
  yearLevels: FormArray = new FormArray([]);

  @Input()
  batches = [];

  @Input()
  batchId = null;

  @Input()
  studentIndex = null;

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
    private authService: AuthService,
  ) {}

  ngOnInit(): void {
    this.setTimer = +this.setTimer * 1000;

    timer(+this.setTimer).subscribe(() => {
      this.getFilteredYearLevels();
    });
  }

  onChangeSelected() {
    if (this.selectedItem && this.selectedItem.year_level_batch_full) {
      swal
        .fire({
          title: 'Year Level is Full',
          text: 'Please Select Another Year Level',
          icon: 'warning',
          confirmButtonColor: '#3085d6',
          confirmButtonText: 'OK',
          allowOutsideClick: false,
        })
        .then(() => {
          this.selectedItem = null;
          this.ref.detectChanges();
        });
      return;
    }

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

    this.subscriber = this.admissionService
      .getFilteredYearLevels({
        academic_year: this.academicYear,
        period_id: this.periodId,
        is_all_period: this.isAllPeriod,
        is_multiple_period: this.isMultiplePeriod,
        period_ids: this.periodIds,
        angkatan: this.angkatan,
        school_level_id: this.schoolLevelId,
        school_location_id: this.schoolLocationId,
        group_by_pathway: this.groupByPathway,
        batch_id: this.batchId,
      })
      .subscribe(
        async (res) => {
          if (res.status) {
            // bypass ini digunakan pada saat mengisi formulir add external candidate dari register ppdb
            if (!this.bypassUserAccess) {
              this.items = await this.authService.filterItemsByUserAccess(res.data);
            }

            if (this.yearLevels) {
              this.items = [];
              const closedYearLevels = this.yearLevels.controls.filter((yl) => yl.value.year_level_is_closed);

              const closedYearLevelIds = closedYearLevels.map((cyl) => +cyl.value.year_level_id);
              res.data.forEach((item) => {
                if (closedYearLevelIds.indexOf(+item.year_level_id) === -1) {
                  this.items.push(item);
                }
              });
            }

            // logic ini untuk filter year level berdasarkan batch id yang di pilih
            // dan mendeteksi year level id mana yang dibuka dan mana yang ditutup
            // jika year level id ditutup, maka year level id tersebut tidak di tampilkan
            if (this.batchId && this.batches.length > 0) {
              let batchesChosen = this.batches;

              if (this.studentIndex !== null) {
                batchesChosen = this.batches[this.studentIndex];
              }

              const selectedBatch = batchesChosen.filter((batch) => +batch.batch_id === +this.batchId);
              const yearLevelsSelectedBatch = selectedBatch[0].year_levels;

              if (yearLevelsSelectedBatch.length > 0) {
                // jika ada yearLevels, maka filter items dengan yearLevels year_level_id yang sama dan is_closed false
                // dan year level id yang ditutup tidak di tampilkan
                this.items = this.items.filter((item) =>
                  yearLevelsSelectedBatch.some((yl) => +yl.year_level_id === +item.year_level_id && !yl.is_closed),
                );
              }
            }

            if (this.withUnallocated) {
              this.items.push({
                year_level_id: -1,
                year_level_name: 'Unallocated',
              });
            }

            // if (!this.yearLevelId) {
            //   this.onCheckLocalStorage();
            // } else {
            let yearLevel = null;
            if (this.groupByPathway) {
              yearLevel = this.items.find((year_level) => +year_level.year_level_id === +this.yearLevelId);
            } else {
              yearLevel = this.items.find((i) => +i.year_level_id === +this.yearLevelId);
            }
            if (yearLevel) {
              this.selectedItem = yearLevel;
            }
            // }
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading = false;
          this.ref.detectChanges();
        },
        (err) => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading = false;
          this.ref.detectChanges();
        },
      );
  }

  onCheckLocalStorage() {
    if (!this.localStorageName || !this.usingLocalStorage) {
      return;
    }

    const val = this.config.getConfig(this.localStorageName);

    if (!val) {
      return;
    }

    const val_json = JSON.parse(val);
    let yearLevel = null;
    if (this.groupByPathway) {
      yearLevel = this.items.find(
        (year_level) =>
          year_level.year_level_id === val_json.year_level_id && year_level.pathway_id === val_json.pathway_id,
      );
    } else {
      yearLevel = this.items.find((i) => i.year_level_id === val_json.year_level_id);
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
    if (!this.selectedItem || !this.usingLocalStorage) {
      return;
    }

    const yearLevel = this.items.find((year_level) => year_level.year_level_id === this.selectedItem.year_level_id);
    if (yearLevel) {
      if (this.groupByPathway) {
        this.config.setConfig(
          this.localStorageName,
          JSON.stringify({
            year_level_id: yearLevel.year_level_id,
            pathway_id: yearLevel.pathway_id,
          }),
        );
      } else {
        this.config.setConfig(
          this.localStorageName,
          JSON.stringify({
            year_level_id: yearLevel.year_level_id,
          }),
        );
      }
    }
  }

  ngOnChanges(changes): void {
    this.selectedItem = null;
    this.items = [];

    if (
      changes.academicYear ||
      changes.periodId ||
      changes.isAllPeriod ||
      changes.schoolLevelId ||
      changes.schoolLocationId ||
      changes.yearLevelId ||
      changes.isDisabled ||
      changes.isMultiplePeriod ||
      changes.periodIds ||
      changes.batches ||
      changes.batchId
    ) {
      this.getFilteredYearLevels();
    }
  }
}
