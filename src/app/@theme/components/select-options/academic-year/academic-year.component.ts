import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output, ViewChild,
} from '@angular/core';
import {AcademicService} from '../../../../@core/api/academic.service';
import {code} from '../../../../@core/data/code';
import {NbOptionComponent, NbSelectComponent, NbToastrService} from '@nebular/theme';
import {ConfigService} from '../../../../@core/utils/config.service';
import {AcademicYearModel} from '../../../../@core/data/academic-year';
import {LocalStorageService} from '../../../../@core/utils/local-storage.service';
import {AdmissionService} from '../../../../@core/api/admission.service';

@Component({
  selector: 'skr-select-academic-year',
  templateUrl: './academic-year.component.html',
  styleUrls: ['./academic-year.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AcademicYearComponent implements OnInit {
  @ViewChild('selectAcademicYear') selectAcademicYear: NbSelectComponent;
  @ViewChild('selectAcademicYearOnly') selectAcademicYearOnly: NbSelectComponent;

  localStorageName = 'client.select_academic_year';
  loading = false;

  @Input()
  shape = 'Rectangle';

  @Input()
  isEdit = false;

  @Input()
  size = 'medium';

  @Input()
  placeholder = 'Select Academic Year';

  @Input()
  all = false;

  @Input()
  multiple = false;

  @Input()
  isDisabled = false;

  @Input()
  academicYearOnly = false;

  @Input()
  academicYear = null;

  @Input()
  usingLocalStorage = true;

  @Output()
  academicYearChanged = new EventEmitter();

  selectedItem = null;
  items = [];
  subscriber: any;
  val_json = null;
  error = null;

  constructor(
    // private academicService: AcademicService,
    private admissionService: AdmissionService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private localStorageService: LocalStorageService,
  ) {
  }

  ngOnInit(): void {
    this.getAcademicYears();
  }

  onChangeSelected() {
    if (!this.selectedItem) {
      this.academicYearChanged.emit(null);
      return;
    }
    this.academicYearChanged.emit(this.items.find(i => i.id === this.selectedItem));
    if (this.selectedItem !== null) {
      this.onSaveLocalStorage();
    }
  }

  getAcademicYears() {

    if (this.isDisabled) {
      return;
    }

    this.loading = true;

    if (this.subscriber) {
      this.subscriber.unsubscribe();
    }

    this.subscriber = this.admissionService.getAdmissionAcademicYears()
      .subscribe(res => {
        if (res.status) {
          this.items = res.data.slice()
            .map((academicYear, idx) => {
              academicYear.id = idx + 1;
              academicYear.period_id_for_school_level = academicYear.period_id;
              return academicYear;
            });

          if (this.items.length <= 0) {
            this.items = [];
            this.loading = false;
            this.ref.detectChanges();
            return;
          }

          this.selectedItem = this.items.find(i => i.current === true).id;
          if (this.selectedItem) {
            this.onChangeSelected();
          }

          if (this.academicYear) {
            this.selectedItem = this.items.find(i => i.academic_year === this.academicYear);
          } else {
            if (this.academicYearOnly) {
              const tempData = this.items.slice();
              const academicItems = this.items.reduce(function (r, a) {
                r[a.academic_year] = r[a.make] || [];
                r[a.academic_year].push(a);
                return r;
              }, {});
              const academicItemsArr = Object.keys(academicItems).map(function(i) {
                const data = academicItems[i][0];
                return data;
              });
              this.items = academicItemsArr.sort((a, b) => (a.academic_year < b.academic_year ? 1 : -1));
              if (this.selectedItem) {
                const academicYear = tempData.find(i => i.id === this.selectedItem);
                this.selectedItem = this.items.find(i => i.academic_year === academicYear.academic_year).id;
              }
            }
            this.onCheckLocalStorage();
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

    this.localStorageService.getItem(this.localStorageName)
      .subscribe(response => {
        if (!response) {
          // this.getCurrentAcademicYear();
          return;
        }
        this.val_json = response;
        let academic = null;
        if (!this.academicYearOnly) {
          academic = this.items
            .find(period => period.academic_year === this.val_json.academic_year && period.period_id === this.val_json.period_id);
        } else {
          academic = this.items.find(i => i.academic_year === this.val_json.academic_year);
        }
        if (academic) {
          this.selectedItem = academic.id;
        }

        if (!this.selectedItem) {
          this.loading = false;
          this.ref.detectChanges();
        }

        this.onChangeSelected();
        this.autoSelectValueFirstTime();
        this.loading = false;
        this.ref.detectChanges();
      }, error => {
        this.error = error;
        this.toastr.danger(this.error);
      });
  }

  onSaveLocalStorage() {
    if (!this.selectedItem) {
      return;
    }

    const academic = this.items.find(i => i.id === this.selectedItem);
    if (academic) {
      if (!this.academicYearOnly) {
        this.localStorageService.setItem(this.localStorageName,
          {
            academic_year: academic.academic_year,
            period_id: academic.period_id,
          });
      } else {
        this.localStorageService.setItem(this.localStorageName,
          {
            academic_year: academic.academic_year,
            period_id: academic.period_id,
            angkatan: academic.angkatan,
          });
      }
    }
  }

  autoSelectValueFirstTime() {

    if (!this.selectedItem) {
      return;
    }

    if (!this.academicYearOnly) {
      setTimeout(() => {
        if (this.selectAcademicYear) {
          const selectedOptions: NbOptionComponent[] = [];
          for (const option of this.selectAcademicYear.options['_results']) {
            if (option.value && this.selectedItem.academic_year === option.value.academic_year &&
              this.selectedItem.period_id === option.value.period_id) {
              selectedOptions.push(option);
            }
          }
          for (const option of selectedOptions) {
            this.selectAcademicYear['selectOption'](option);
          }
          this.selectAcademicYear['cd'].detectChanges();
        }
      }, 1000);
    } else {
      setTimeout(() => {
        if (this.selectAcademicYearOnly) {
          const selectedOptions: NbOptionComponent[] = [];
          for (const option of this.selectAcademicYearOnly.options['_results']) {
            if (option.value && this.selectedItem.academic_year === option.value.academic_year) {
              selectedOptions.push(option);
            }
          }
          for (const option of selectedOptions) {
            this.selectAcademicYearOnly['selectOption'](option);
          }
          this.selectAcademicYearOnly['cd'].detectChanges();
        }
      }, 1000);
    }
  }

}
