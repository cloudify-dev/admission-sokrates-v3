import {
  ChangeDetectionStrategy, ChangeDetectorRef,
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  ViewChild,
} from '@angular/core';
import {AdmissionService} from '../../../../@core/api/admission.service';
import {NbSelectComponent, NbToastrService} from '@nebular/theme';
import {code} from '../../../../@core/data/code';
import {LocalStorageService} from '../../../../@core/utils/local-storage.service';

@Component({
  selector: 'skr-select-school-level',
  templateUrl: './school-level.component.html',
  styleUrls: ['./school-level.component.scss'],
})
export class SchoolLevelComponent implements OnInit, OnChanges {
  @ViewChild('selectSchoolLevel') selectSchoolLevel: NbSelectComponent;

  localStorageName = 'client.select_school_level';
  loading = false;

  @Input()
  all = false;

  @Input()
  placeholder = 'Select School Level';

  @Input()
  shape = 'Rectangle';

  @Input()
  size = 'medium';

  @Input()
  multiple = false;

  @Input()
  isDisabled = false;

  @Input()
  school_level_id = null;

  @Input()
  schoolIds = [];

  @Input()
  sameLevel = false;

  @Output()
  schoolLevelChanged = new EventEmitter();

  selectedItem = null;
  items = [];
  subscriber: any;
  text = false;

  constructor(
    private admissionService: AdmissionService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private localStorageService: LocalStorageService,
  ) {
  }

  ngOnInit(): void {
    this.getSchoolLevels();
  }

  onChangeSelected() {
    if (!this.selectedItem) {
      this.selectedItem = null;
      this.schoolLevelChanged.emit(null);
      return;
    }

    this.schoolLevelChanged.emit(this.selectedItem);
    this.onSaveLocalStorage();
  }

  getSchoolLevels() {
    this.selectedItem = null;
    this.items = [];

    if (this.isDisabled) {
      return;
    }
    this.loading = true;

    if (this.subscriber) {
      this.subscriber.unsubscribe();
    }

    this.subscriber = this.admissionService.getAdmissionFilteredSchoolLevels({
      school_ids: this.schoolIds,
      same_level: this.sameLevel,
    })
      .subscribe(res => {
        if (res.status) {
          this.items = res.data.slice();

          if (this.school_level_id) {
            this.selectedItem = this.items.find(t => t.school_level_id === this.school_level_id);
            this.schoolLevelChanged.emit(this.selectedItem);
          } else {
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

  onCheckLocalStorage() {
    this.localStorageService.getItem(this.localStorageName)
      .subscribe(response => {
        if (!response) {
          return;
        }
        let val_json = null;
        val_json = response;
        this.selectedItem = this.items
          .find(school_level => school_level.school_level_id === val_json.school_level_id);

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

    this.localStorageService.setItem(this.localStorageName, {
      school_level_id: this.selectedItem.school_level_id,
    });
  }


  ngOnChanges(changes): void {
    if (changes.schoolIds) {
      this.getSchoolLevels();
    }
  }
}
