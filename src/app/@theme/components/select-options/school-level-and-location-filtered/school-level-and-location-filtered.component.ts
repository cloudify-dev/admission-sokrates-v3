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
import { AcademicService } from '../../../../@core/api/academic.service';
import { code } from '../../../../@core/data/code';
import { NbOptionComponent, NbSelectComponent, NbToastrService } from '@nebular/theme';
import { LocalStorageService } from '../../../../@core/utils/local-storage.service';
import { AuthService } from '../../../../@core/api/auth.service';
import { AdmissionService } from '../../../../@core/api/admission.service';
import { ConfigService } from '../../../../@core/utils/config.service';

@Component({
  selector: 'skr-select-school-level-and-location-filtered',
  templateUrl: './school-level-and-location-filtered.component.html',
  styleUrls: ['./school-level-and-location-filtered.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SchoolLevelAndLocationFilteredComponent implements OnInit, OnChanges {
  @ViewChild('selectSchoolLevelAndLocationFiltered') selectSchoolLevelAndLocationFiltered: NbSelectComponent;

  loading = false;

  @Input()
  isMultiplePeriod = false;

  @Input()
  periodIds = [];

  @Input()
  shape = 'Rectangle';

  @Input()
  isEdit = false;

  @Input()
  size = 'medium';

  @Input()
  placeholder = 'other.menu_admission.batch.add.school_location';

  @Input()
  all = false;

  @Input()
  multiple = false;

  @Input()
  groupBy = 'school_name';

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
  location = false;

  @Input()
  usingLocalStorage = true;

  @Input()
  localStorageName = 'client.select_school_level_and_location_filtered';

  @Input()
  isReadOnly = false;

  @Input()
  skipUserAccessValidation = false;

  @Output()
  schoolLevelAndLocationChanged = new EventEmitter();

  @Output()
  open = new EventEmitter<any>();

  selectedItem = null;
  items = [];
  subscriber: any;
  text = false;
  container = null;

  constructor(
    // private academicService: AcademicService,
    private admissionService: AdmissionService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private localStorageService: LocalStorageService,
    private authService: AuthService,
    private config: ConfigService,
  ) {}

  ngOnInit(): void {
    if (this.location === true) {
      this.text = true;
    }

    this.getFilteredSchoolLevelAndLocations();
  }

  onChangeSelected() {
    if (!this.selectedItem) {
      this.selectedItem = null;
      this.schoolLevelAndLocationChanged.emit(null);
      this.onClearLocalStorage();
      return;
    }

    this.schoolLevelAndLocationChanged.emit(this.selectedItem);
    this.onSaveLocalStorage();
  }

  getFilteredSchoolLevelAndLocations() {
    if (this.isDisabled) {
      return;
    }

    this.loading = true;

    if (this.subscriber) {
      this.subscriber.unsubscribe();
    }

    this.subscriber = this.admissionService
      .getAdmissionFilteredSchoolLevelAndLocations({
        academic_year: this.academicYear,
        is_multiple_period: this.isMultiplePeriod,
        period_id: this.periodId,
        period_ids: this.periodIds,
        angkatan: this.angkatan,
        skip_user_access_validation: this.skipUserAccessValidation,
      })
      .subscribe(
        async (res) => {
          if (res.status) {
            if (!this.skipUserAccessValidation) {
              this.items = await this.authService.filterItemsByUserAccess(res.data);
            } else {
              this.items = res.data;
            }

            if (this.schoolLevelId && this.schoolLocationId) {
              this.selectedItem = this.items.find(
                (school_location) =>
                  +school_location.school_level_id === +this.schoolLevelId &&
                  +school_location.school_location_id === +this.schoolLocationId,
              );
              this.onChangeSelected();
            } else if (this.schoolLocationId) {
              this.selectedItem = this.items.find(
                (school_location) => +school_location.school_location_id === +this.schoolLocationId,
              );
              this.onChangeSelected();
            } else {
              this.onCheckLocalStorage();
            }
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

    this.selectedItem = this.items.find(
      (school_location) =>
        +school_location.school_level_id === +val_json.school_level_id &&
        +school_location.school_location_id === +val_json.school_location_id,
    );

    if (!this.selectedItem) {
      this.loading = false;
      this.ref.detectChanges();
    }

    this.onChangeSelected();
    this.loading = false;
    this.ref.detectChanges();
  }

  onSaveLocalStorage() {
    if (!this.usingLocalStorage || !this.selectedItem) {
      return;
    }

    this.config.setConfig(
      this.localStorageName,
      JSON.stringify({
        school_level_id: +this.selectedItem.school_level_id,
        school_location_id: +this.selectedItem.school_location_id,
      }),
    );
  }

  onClearLocalStorage() {
    if (!this.usingLocalStorage) {
      return;
    }

    this.config.unsetConfig(this.localStorageName);
  }

  ngOnChanges(changes: any): void {
    if (this.isDisabled) {
      return;
    }

    this.selectedItem = null;
    if (
      changes.academicYear ||
      changes.periodId ||
      changes.isMultiplePeriod ||
      changes.schoolLocationId ||
      changes.schoolLevelId ||
      changes.isDisabled ||
      changes.periodIds
    ) {
      if (this.items.length > 0) {
        this.selectedItem = this.items.find(
          (school_location) =>
            +school_location.school_level_id === +this.schoolLevelId &&
            +school_location.school_location_id === +this.schoolLocationId,
        );

        this.onChangeSelected();
      } else {
        this.getFilteredSchoolLevelAndLocations();
      }
      return;
    }

    this.schoolLevelAndLocationChanged.emit(null);
  }

  onOpen() {
    if (this.selectedItem) {
      const keys = Object.keys(this.selectedItem);
      this.open.emit(keys);
    }
  }
}
