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
import { code } from '../../../../@core/data/code';
import { NbSelectComponent, NbToastrService } from '@nebular/theme';
import { ConfigService } from '../../../../@core/utils/config.service';
import { LocalStorageService } from '../../../../@core/utils/local-storage.service';
import { AdmissionService } from '../../../../@core/api/admission.service';

@Component({
  selector: 'skr-select-academic-year',
  templateUrl: './academic-year.component.html',
  styleUrls: ['./academic-year.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AcademicYearComponent implements OnInit, OnChanges {
  @ViewChild('selectAcademicYear') selectAcademicYear: NbSelectComponent;

  loading = false;

  @Input()
  shape = 'Rectangle';

  @Input()
  isEdit = false;

  @Input()
  size = 'medium';

  @Input()
  placeholder = null;

  @Input()
  all = false;

  @Input()
  multiple = false;

  @Input()
  isDisabled = false;

  @Input()
  academicYearId = null;

  @Input()
  academicYear = null;

  @Input()
  defaultAcademicYearOffset: number = null;

  @Input()
  usingLocalStorage = true;

  @Input()
  localStorageName = 'client.select_academic_year';

  @Input()
  tag = null;

  @Output()
  academicYearChanged = new EventEmitter();

  selectedItem = null;
  items = [];
  subscriber: any;
  val_json = null;
  error = null;

  constructor(
    private admissionService: AdmissionService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private config: ConfigService,
  ) {}

  ngOnInit(): void {
    this.getAcademicYears();
  }

  onChangeSelected() {
    if (!this.selectedItem) {
      this.selectedItem = null;
      this.academicYearChanged.emit(null);
      this.onClearLocalStorage();
      return;
    }

    this.academicYearChanged.emit(this.selectedItem);
    this.onSaveLocalStorage();
  }

  getAcademicYears() {
    this.selectedItem = null;
    this.items = [];

    if (this.isDisabled) {
      return;
    }

    this.loading = true;

    if (this.subscriber) {
      this.subscriber.unsubscribe();
    }

    this.subscriber = this.admissionService.getAdmissionAcademicYears({ tag: this.tag || null }).subscribe(
      (res) => {
        if (res.status) {
          this.items = res.data.slice();

          if (this.academicYearId) {
            this.selectedItem = this.items.find((i) => +i.academic_year_id === +this.academicYearId);
            this.onChangeSelected();
            this.ref.detectChanges();
          } else if (this.defaultAcademicYearOffset !== null && this.defaultAcademicYearOffset !== undefined) {
            this.onSelectDefaultAcademicYear();
          } else {
            this.onCheckLocalStorage();
          }

          if (this.items.length <= 0) {
            this.items = [];
            this.loading = false;
            this.ref.detectChanges();
            return;
          }
        } else {
          this.loading = false;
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

  // getCurrentAcademicYear() {
  //   this.academicService.getCurrentAcademicYear()
  //     .subscribe(res => {
  //       if (res.status) {
  //         const currentAcademicYear = res.data;
  //
  //         if (currentAcademicYear) {
  //           this.selectedItem = currentAcademicYear;
  //           this.onChangeSelected();
  //           // this.autoSelectValueFirstTime();
  //         }
  //
  //       } else {
  //         this.toastr.danger(res.message, code.error.error);
  //       }
  //       this.loading = false;
  //     }, err => {
  //       this.toastr.danger(code.error.internal_server_error, code.error.error);
  //       this.loading = false;
  //     });
  // }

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
      (academicYear) => +academicYear.academic_year_id === +val_json.academic_year_id,
    );

    if (!this.selectedItem) {
      this.loading = false;
      this.ref.detectChanges();
    }

    this.onChangeSelected();
    this.loading = false;
    this.ref.detectChanges();
  }

  onSelectDefaultAcademicYear() {
    const startYear = new Date().getFullYear() + +this.defaultAcademicYearOffset;
    const academicYearVal = `${startYear}-${startYear + 1}`;

    this.selectedItem = this.items.find((academicYear) => academicYear.academic_year_val === academicYearVal);

    if (this.selectedItem) {
      this.onChangeSelected();
    }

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
        academic_year_id: this.selectedItem.academic_year_id,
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
    if (!this.selectedItem) {
      return;
    }

    this.selectedItem = null;
    if (changes.academic_year_id && this.academicYearId) {
      if (this.items.length > 0) {
        this.selectedItem = this.items.find((i) => +i.academic_year_id === +this.academicYearId);
        this.onChangeSelected();
      } else {
        this.getAcademicYears();
      }
      return;
    }

    this.academicYearChanged.emit(null);
  }

  // ngOnChanges(changes): void {
  //   this.selectedItem = null;
  //   this.items = [];
  //
  //   if (
  //     changes.academicYear
  //     || changes.isDisabled
  //   ) {
  //     this.getAcademicYears();
  //   }
  // }
}
