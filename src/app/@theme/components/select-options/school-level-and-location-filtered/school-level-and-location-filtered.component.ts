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
import {AcademicService} from '../../../../@core/api/academic.service';
import {code} from '../../../../@core/data/code';
import {NbOptionComponent, NbSelectComponent, NbToastrService} from '@nebular/theme';
import {LocalStorageService} from '../../../../@core/utils/local-storage.service';
import {AuthService} from '../../../../@core/api/auth.service';
import {AdmissionService} from '../../../../@core/api/admission.service';

@Component({
  selector: 'skr-select-school-level-and-location-filtered',
  templateUrl: './school-level-and-location-filtered.component.html',
  styleUrls: ['./school-level-and-location-filtered.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SchoolLevelAndLocationFilteredComponent implements OnInit, OnChanges {
  @ViewChild('selectSchoolLevelAndLocationFiltered') selectSchoolLevelAndLocationFiltered: NbSelectComponent;

  localStorageName = 'client.select_school_level_and_location_filtered';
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
  placeholder = 'other.school_setting_academic.form.school_level';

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
  ) {
  }

  ngOnInit(): void {
    if (this.location === true) {
      this.text = true;
    }
    this.getFilteredSchoolLevelAndLocations();
  }

  onChangeSelected(item) {
    if (!this.selectedItem) {
      this.selectedItem = null;
      this.schoolLevelAndLocationChanged.emit(null);
      return;
    }

    this.schoolLevelAndLocationChanged.emit(item);
    this.onSaveLocalStorage(item);
  }

  getFilteredSchoolLevelAndLocations() {

    if (this.isDisabled) {
      return;
    }

    this.loading = true;

    if (this.subscriber) {
      this.subscriber.unsubscribe();
    }

    this.subscriber = this.admissionService.getAdmissionFilteredSchoolLevelAndLocations({
      academic_year: this.academicYear,
      is_multiple_period: this.isMultiplePeriod,
      period_id: this.periodId,
      period_ids: this.periodIds,
      angkatan: this.angkatan,
    })
      .subscribe(async res => {
        if (res.status) {
          this.items = await this.authService.filterItemsByUserAccess(res.data);
          if (!this.schoolLevelId || !this.schoolLocationId) {
            this.selectedItem = this.items
              .find(school_location => school_location.school_level_id === +this.schoolLevelId);
            this.onChangeSelected(this.selectedItem);
            this.onCheckLocalStorage();
          } else {
            this.selectedItem = this.items
              .find(school_location => school_location.school_level_id === +this.schoolLevelId
                && school_location.school_location_id === +this.schoolLocationId);
            this.onChangeSelected(this.selectedItem);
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
    if (!this.localStorageName || !this.usingLocalStorage) {
      return;
    }

    this.localStorageService.getItem(this.localStorageName)
      .subscribe(response => {
        if (!response) {
          return;
        }
        let val_json = null;
        val_json = response;
        this.selectedItem = this.items
          .find(school_location => school_location.school_id === val_json.school_id
            && school_location.school_level_id === val_json.school_level_id
            && school_location.school_location_id === val_json.school_location_id);

        if (!this.selectedItem) {
          this.loading = false;
          this.ref.detectChanges();
        }

        this.schoolLevelAndLocationChanged.emit(this.selectedItem);
        this.onChangeSelected(this.selectedItem);
        this.autoSelectValueFirstTime();
        this.loading = false;
        this.ref.detectChanges();
      });
  }

  onSaveLocalStorage(item) {
    if (!item || !this.usingLocalStorage) {
      return;
    }

    this.localStorageService.setItem(this.localStorageName,
      {
      school_id: item.school_id,
      school_level_id: item.school_level_id,
      school_location_id: item.school_location_id,
    }).subscribe(response => {}, error => {
      this.toastr.danger(code.error.internal_server_error);
    });
  }

  autoSelectValueFirstTime() {

    if (!this.selectedItem) {
      return;
    }

    setTimeout(() => {
      if (this.selectSchoolLevelAndLocationFiltered) {
        const selectedOptions: NbOptionComponent[] = [];
        for (const option of this.selectSchoolLevelAndLocationFiltered.options['_results']) {
          if (option.value && this.selectedItem.school_level_id === option.value.school_level_id &&
            this.selectedItem.school_location_id === option.value.school_location_id) {
            selectedOptions.push(option);
          }
        }
        for (const option of selectedOptions) {
          this.selectSchoolLevelAndLocationFiltered['selectOption'](option);
        }
        this.selectSchoolLevelAndLocationFiltered['cd'].detectChanges();
      }
    }, 1000);
  }

  ngOnChanges(changes): void {
    this.selectedItem = null;
    this.items = [];

    if (
      changes.academicYear
      || changes.periodId
      || changes.isMultiplePeriod
      || changes.schoolLocationId
      || changes.schoolLevelId
      || changes.isDisabled
      || changes.periodIds
    ) {
      this.getFilteredSchoolLevelAndLocations();
    }
  }

  onOpen() {
    if (this.selectedItem) {
      const keys = Object.keys(this.selectedItem);
      this.open.emit(keys);
    }
  }
}
