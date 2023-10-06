import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Input, OnChanges,
  OnInit,
  Output,
  ViewChild,
} from '@angular/core';
import {AcademicService} from '../../../../@core/api/academic.service';
import {NbOptionComponent, NbSelectComponent, NbToastrService} from '@nebular/theme';
import {code} from '../../../../@core/data/code';
import {LocalStorageService} from '../../../../@core/utils/local-storage.service';

@Component({
  selector: 'skr-select-school',
  templateUrl: './school.component.html',
  styleUrls: ['./school.component.scss'],
})
export class SelectSchoolComponent implements OnInit, OnChanges {
  @ViewChild('selectSchool') selectSchool: NbSelectComponent;

  localStorageName = 'client.select_school';
  loading = false;

  @Input()
  placeholder = 'Select School';

  @Input()
  shape = 'Rectangle';

  @Input()
  size = 'medium';

  @Input()
  isDisabled = false;

  @Input()
  multiple = false;

  @Input()
  schoolLevelIds = [];

  @Output()
  schoolChanged = new EventEmitter();

  selectedItem = null;
  items = [];
  subscriber: any;

  constructor(
    private academicService: AcademicService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private localStorageService: LocalStorageService,
  ) {
  }

  ngOnInit(): void {
    this.getSchools();
  }

  onChangeSelected() {
    if (!this.selectedItem) {
      this.selectedItem = null;
      this.schoolChanged.emit(null);
      return;
    }

    this.schoolChanged.emit(this.selectedItem);
    this.onSaveLocalStorage();
  }

  getSchools() {

    if (this.isDisabled) {
      return;
    }

    this.loading = true;

    if (this.subscriber) {
      this.subscriber.unsubscribe();
    }

    this.subscriber = this.academicService.getFilteredSchools({
      'school_level_ids': this.schoolLevelIds,
    })
      .subscribe(res => {
        if (res.status) {
          this.items = res.data.slice();
          this.onCheckLocalStorage();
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
        this.selectedItem = this.items.find(school => school.school_id === val_json.school_id);

        if (!this.selectedItem) {
          this.loading = false;
          this.ref.detectChanges();
        }

        this.onChangeSelected();
        this.autoSelectValueFirstTime();
        this.loading = false;
        this.ref.detectChanges();
      });
  }

  onSaveLocalStorage() {
    if (!this.selectedItem) {
      return;
    }

    this.localStorageService.setItem(this.localStorageName, {
      school_id: this.selectedItem.school_id,
    });
  }

  autoSelectValueFirstTime() {

    if (!this.selectedItem) {
      return;
    }

    setTimeout(() => {
      if (this.selectSchool) {
        const selectedOptions: NbOptionComponent[] = [];
        for (const option of this.selectSchool.options['_results']) {
          if (option.value && this.selectedItem.school_id === option.value.school_id) {
            selectedOptions.push(option);
          }
        }
        for (const option of selectedOptions) {
          this.selectSchool['selectOption'](option);
        }
        this.selectSchool['cd'].detectChanges();
      }
    }, 1000);
  }

  ngOnChanges(changes): void {
    this.selectedItem = null;
    this.items = [];

    if (changes.schoolLevelIds) {
      this.getSchools();
    }
  }
}
