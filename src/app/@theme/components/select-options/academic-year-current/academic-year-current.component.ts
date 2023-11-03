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
  selector: 'skr-select-academic-year-current',
  templateUrl: './academic-year-current.component.html',
  styleUrls: ['./academic-year-current.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AcademicYearCurrentComponent implements OnInit {
  @ViewChild('selectAcademicYear') selectAcademicYear: NbSelectComponent;

  localStorageName = 'client.select_academic_year_current';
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
  academicYearId = false;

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

  onChangeSelected(item) {
    if (!this.selectedItem) {
      this.selectedItem = null;
      this.academicYearChanged.emit(null);
      return;
    }

    this.academicYearChanged.emit(item);
    this.onSaveLocalStorage(item);
  }

  getAcademicYears() {
    if (this.isDisabled) {
      return;
    }

    this.loading = true;

    if (this.subscriber) {
      this.subscriber.unsubscribe();
    }

    this.subscriber = this.admissionService.getAdmissionAcademicYearsCurrentBased()
      .subscribe(res => {
        if (res.status) {
          this.items = res.data.slice();

          if (this.items.length <= 0) {
            this.items = [];
            this.loading = false;
            this.ref.detectChanges();
            return;
          }

          if (!this.academicYearId) {
            this.selectedItem = this.items.find(i => i.academic_year_id === +this.academicYearId);
            this.onChangeSelected(this.selectedItem);
            this.onCheckLocalStorage();
          }
        } else {
          this.loading = false;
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

        let val_json = null;
        val_json = response;

        this.selectedItem = this.items
          .find(i => i.academic_year_id === val_json.academic_year_id);

        if (!this.selectedItem) {
          this.loading = false;
          this.ref.detectChanges();
        }

        // console.log('this.selectedItem', this.selectedItem);
        this.academicYearChanged.emit(this.selectedItem);
        this.onChangeSelected(this.selectedItem);
        this.autoSelectValueFirstTime();
        this.loading = false;
        this.ref.detectChanges();
      }, error => {
        this.loading = false;
        this.error = error;
        this.toastr.danger(this.error);
      });
  }

  onSaveLocalStorage(item) {
    // console.log('onSaveLocalStorage', item);
    if (!item || !this.selectedItem) {
      return;
    }

    this.localStorageService.setItem(this.localStorageName,
      {
        academic_year_val: item.academic_year_val,
        academic_year_id: item.academic_year_id,
      }).subscribe(response => {}, error => {
      this.toastr.danger(code.error.internal_server_error);
    });
  }

  autoSelectValueFirstTime() {

    if (!this.selectedItem) {
      return;
    }

    setTimeout(() => {
      if (this.selectAcademicYear) {
        const selectedOptions: NbOptionComponent[] = [];

        for (const option of this.selectAcademicYear.options['_results']) {
          if (option.value && this.selectedItem.academic_year_id === option.value.academic_year_id) {
            selectedOptions.push(option);
          }
        }

        for (const option of selectedOptions) {
          this.selectAcademicYear['selectOption'](option);
        }

        this.selectAcademicYear['cd'].detectChanges();
      }
    }, 1000);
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
