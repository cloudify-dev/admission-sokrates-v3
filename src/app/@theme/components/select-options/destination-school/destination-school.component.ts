import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnDestroy,
  OnInit,
  Output,
  SimpleChanges,
} from '@angular/core';
import { code } from '../../../../@core/data/code';
import { NbToastrService } from '@nebular/theme';
import { ConfigService } from '../../../../@core/utils/config.service';
import { LocalStorageService } from '../../../../@core/utils/local-storage.service';
import { AdmissionService } from '../../../../@core/api/admission.service';

@Component({
  selector: 'skr-select-destination-school',
  templateUrl: './destination-school.component.html',
  styleUrls: ['./destination-school.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DestinationSchoolComponent implements OnInit, OnChanges, OnDestroy {
  localStorageName = 'client.select_destination_school';
  loading = false;

  @Input()
  shape = 'Rectangle';

  @Input()
  size = 'medium';

  @Input()
  placeholder = 'Select Destination School';

  @Input()
  isDisabled = false;

  @Input()
  destinations: any[] = [];

  @Input()
  academicYear: string = null;

  @Input()
  academicYearBatch: string = null;

  @Input()
  schoolLevelId: number = null;

  @Input()
  schoolLocationId: number = null;

  @Input()
  selectedCandidates: any[] = [];

  @Input()
  usingLocalStorage = true;

  @Output()
  destinationSchoolChanged = new EventEmitter();

  @Output()
  loadingChange = new EventEmitter<boolean>();

  selectedItem = null;
  items = [];
  subscriber: any;
  error = null;

  constructor(
    private admissionService: AdmissionService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private localStorageService: LocalStorageService,
    private config: ConfigService,
  ) {}

  ngOnInit(): void {
    // Component will be loaded via ngOnChanges when inputs are set
  }

  onChangeSelected() {
    if (!this.selectedItem) {
      this.selectedItem = null;
      this.destinationSchoolChanged.emit(null);
      return;
    }

    this.destinationSchoolChanged.emit(this.selectedItem);
    this.onSaveLocalStorage();
  }

  getBatchInternal(): void {
    if (!this.schoolLocationId || !this.schoolLevelId || !this.academicYear || !this.academicYearBatch) {
      this.items = [];
      this.selectedItem = null;
      this.ref.detectChanges();
      return;
    }

    this.selectedItem = null;
    this.items = [];

    if (this.isDisabled) {
      return;
    }

    this.loading = true;
    this.loadingChange.emit(true);

    if (this.subscriber) {
      this.subscriber.unsubscribe();
    }

    this.subscriber = this.admissionService
      .batchInternal({
        academic_year: this.academicYear,
        academic_year_batch: this.academicYearBatch,
        school_level_id: this.schoolLevelId,
        school_location_id: this.schoolLocationId,
        candidates: this.selectedCandidates || [],
      })
      .subscribe(
        (res) => {
          if (res.status) {
            this.items = res.data.slice();

            // Check localStorage after data is loaded
            this.onCheckLocalStorage();

            if (this.items.length <= 0) {
              this.items = [];
              this.loading = false;
              this.loadingChange.emit(false);
              this.ref.detectChanges();
              return;
            }
          } else {
            this.loading = false;
            this.loadingChange.emit(false);
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading = false;
          this.loadingChange.emit(false);
          this.ref.detectChanges();
        },
        (err) => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading = false;
          this.loadingChange.emit(false);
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

    try {
      const val_json = JSON.parse(val);

      this.selectedItem = this.items.find(
        (item) =>
          +item.school_level_id === +val_json.school_level_id &&
          +item.school_location_id === +val_json.school_location_id &&
          +item.batch_id === +val_json.batch_id,
      );

      if (this.selectedItem) {
        this.onChangeSelected();
      }

      this.loading = false;
      this.ref.detectChanges();
    } catch (e) {
      console.error('Error parsing localStorage for destination school:', e);
    }
  }

  onSaveLocalStorage() {
    if (!this.usingLocalStorage || !this.selectedItem) {
      return;
    }

    this.config.setConfig(
      this.localStorageName,
      JSON.stringify({
        school_level_id: this.selectedItem.school_level_id,
        school_location_id: this.selectedItem.school_location_id,
        batch_id: this.selectedItem.batch_id,
        label: this.selectedItem.label,
      }),
    );
  }

  ngOnChanges(changes: SimpleChanges): void {
    // Reload data when critical inputs change
    if (changes.academicYear || changes.academicYearBatch || changes.schoolLevelId || changes.schoolLocationId) {
      // Only reload if we have all required parameters
      if (this.academicYear && this.academicYearBatch && this.schoolLevelId && this.schoolLocationId) {
        this.getBatchInternal();
      } else {
        // Reset if parameters are incomplete
        this.items = [];
        this.selectedItem = null;
        this.destinationSchoolChanged.emit(null);
        this.ref.detectChanges();
      }
    }
  }

  ngOnDestroy(): void {
    if (this.subscriber) {
      this.subscriber.unsubscribe();
    }
  }
}
