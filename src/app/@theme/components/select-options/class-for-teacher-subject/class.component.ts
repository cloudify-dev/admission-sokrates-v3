import {ChangeDetectorRef, Component, EventEmitter, Input, OnChanges, OnInit, Output} from '@angular/core';
import {NbToastrService} from '@nebular/theme';
import {LocalStorageService} from '../../../../@core/utils/local-storage.service';
import {AcademicService} from '../../../../@core/api/academic.service';
import {code} from '../../../../@core/data/code';

@Component({
  selector: 'skr-select-class',
  templateUrl: './class.component.html',
  styleUrls: ['./class.component.scss'],
})
export class ClassComponent implements OnInit, OnChanges {

  localStorageName = 'client.select_class';
  loading = false;

  @Input()
  shape = 'Rectangle';

  @Input()
  size = 'medium';

  @Input()
  multiple = false;

  @Input()
  groupBy = null;

  @Input()
  placeholder = 'Select Class';

  @Input()
  academicYear = null;

  @Input()
  periodId = null;

  @Input()
  schoolLevelId = null;

  @Input()
  schoolLocationId = null;

  @Input()
  yearLevelId = null;

  @Input()
  isDisabled = false;

  @Output()
  classChanged = new EventEmitter();

  @Output()
  open = new EventEmitter<any>();

  selectedItem = null;
  container = null;
  items = [];
  subscriber: any;
  text = false;

  constructor(
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private localStorageService: LocalStorageService,
    private classService: AcademicService,
  ) { }

  ngOnInit(): void {
    this.getClass();
  }

  onChangeSelected(item) {
    if (!this.selectedItem) {
      this.selectedItem = null;
      this.classChanged.emit(null);
      return;
    }

    this.classChanged.emit(item);
    this.onSaveLocalStorage(item);
  }

  getClass() {

    if (this.isDisabled) {
      return;
    }

    this.loading = true;

    if (this.subscriber) {
      this.subscriber.unsubscribe();
    }
    this.subscriber = this.classService.getClassSelectOptions({
      academic_year: this.academicYear,
      period_id: this.periodId,
      school_level_id: this.schoolLevelId,
      school_location_id: this.schoolLocationId,
      year_level_id: this.yearLevelId,
      multiple: this.multiple,
    })
      .subscribe(response => {
        if (response.status) {
          this.items = response.data;
          this.onCheckLocalStorage();
        } else {
          this.toastr.danger(response.message, code.error.error);
        }
        this.loading = false;
      }, error => {
        this.loading = false;
        this.toastr.danger(error);
      });
  }

  onCheckLocalStorage() {
    this.localStorageService.getItem<any>(this.localStorageName)
      .subscribe(response => {
        if (!response) {
          return;
        }

        const item = this.items.find(i => +i.class_id === +response.class_id);
        if (item) {

          this.selectedItem = response;
          this.classChanged.emit(this.selectedItem);
        }

      }, error => {
        this.toastr.danger(error);
      });
  }

  onSaveLocalStorage(item) {
    if (!this.selectedItem) {
      return;
    }
    this.localStorageService.setItem(this.localStorageName,
      {
        class_id: item.class_id,
        class_name: item.class_name,
        school_location_id: this.schoolLocationId,
        academic_year: this.academicYear,
      }).subscribe(response => {}, error => {
      this.toastr.danger(error);
    });
  }

  onOpen() {
    if (this.selectedItem) {
      const keys = Object.keys(this.selectedItem);
      this.open.emit(keys);
    }
  }

  ngOnChanges(changes): void {
    this.selectedItem = null;
    this.items = [];

    if (changes.academicYear
      || changes.periodId
      || changes.schoolLevelId
      || changes.schoolLocationId
      || changes.yearLevelId
    ) {
      this.getClass();
    }
  }
}
