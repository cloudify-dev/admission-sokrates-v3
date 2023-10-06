import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
} from '@angular/core';
import { NbToastrService } from '@nebular/theme';
import { LocalStorageService } from '../../utils/local-storage.service';
import { AcademicService } from '../../api/academic.service';
import { code } from '../../data/code';

@Component({
  selector: 'skr-select-class',
  templateUrl: './select-class.component.html',
  styleUrls: ['./select-class.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SelectClassComponent implements OnInit, OnChanges {
  localStorageName = 'client.select_class';

  @Input()
  groupBy = 'pathway_name';
  @Input()
  all = false;

  @Input()
  isDisabled = false;

  @Output()
  classChanged = new EventEmitter();

  /**
   * Parameter start
   */
  @Input()
  academicYear = null;

  @Input()
  periodId = null;

  @Input() periodIds = undefined;

  @Input() isAllPeriod = false;
  @Input() isMultiplePeriod = false;

  @Input()
  angkatan = null;

  @Input()
  schoolLocationId = null;

  @Input()
  schoolLevelId = null;

  @Input()
  yearLevelId = null;

  @Input()
  pathwayId = null;

  @Input()
  classId = null;

  @Input()
  staffId = null;

  @Input()
  coStaffId = null;

  @Input()
  multiple = false;

  @Input()
  commentBy = null;

  @Input()
  isMultipleYearLevel = false;

  @Input() usingLocalStorage = true;
  @Input() classIds = [];
  @Input() isGraduateClass = false;
  item = null;
  items = [];

  loading = {
    items: null,
  };

  subscription = {
    items: null,
  };

  constructor(
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private localStorageService: LocalStorageService,
    private classService: AcademicService,
  ) {}

  ngOnInit(): void {
    this.getItems();
  }

  onChangeSelected(item) {
    if (!item) {
      this.item = null;
      this.classChanged.emit(null);
      this.onSaveLocalStorage(null);
      return;
    }

    this.classChanged.emit(item);
    this.onSaveLocalStorage(item);
  }

  getItems() {
    if (this.isDisabled) {
      return;
    }

    this.loading.items = true;
    this.ref.detectChanges();

    if (this.subscription.items && !this.subscription.items.closed) {
      this.subscription.items.unsubscribe();
    }

    this.subscription.items = this.classService
      .selectClass({
        academic_year: this.academicYear,
        period_id: this.periodId,
        period_ids: this.periodIds,
        is_all_period: this.isAllPeriod,
        is_multiple_period: this.isMultiplePeriod,
        angkatan: this.angkatan,
        school_level_id: this.schoolLevelId,
        school_location_id: this.schoolLocationId,
        year_level_id: this.yearLevelId,
        pathway_id: this.pathwayId,
        staff_id: this.staffId,
        co_staff_id: this.coStaffId,
        multiple: this.multiple,
        is_multiple_year_level: this.isMultipleYearLevel,
        is_graduate_class: this.isGraduateClass,
      })
      .subscribe(
        (res) => {
          if (res.status) {
            this.items = res.data;
            if (this.multiple) {
              if (this.classIds.length > 0) {
                const selectedItems = [];
                let indexes = [];
                this.items.forEach((i, iIndex) => {
                  const classIds = i.classes.map(j => j.class_id);
                  classIds.forEach(j => {
                    const index = this.classIds.findIndex(classId => +classId === +j);
                    if (index !== -1) {
                      indexes.push(iIndex);
                    }
                  });
                });
                indexes = [...new Set(indexes)];
                indexes.forEach(index => {
                  selectedItems.push(this.items[index]);
                });
                this.item = selectedItems;
              }

            } else {
              if (this.classId) {
                const classIdSelected = this.items.find((classes) => +classes.class_id === +this.classId);
                if (classIdSelected) {
                  this.item = classIdSelected;
                }
              } else {
                this.onCheckLocalStorage();
              }
            }
          } else {
            this.toastr.danger(res.message, code.error.error);
          }

          this.loading.items = false;
          this.ref.detectChanges();
        },
        (err) => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);

          this.loading.items = false;
          this.ref.detectChanges();
        },
      );
  }

  onCheckLocalStorage() {
    if (!this.localStorageName || !this.usingLocalStorage) {
      return;
    }

    this.localStorageService.getItem<any>(this.localStorageName).subscribe(
      (res) => {
        if (!res) {
          return;
        }

        const item = this.items.find((i) => +i.class_id === +res.class_id);
        if (item) {
          this.item = item;
          this.classChanged.emit(this.item);
        }
      },
      (error) => {
        this.toastr.danger(error);
      },
    );
  }

  onSaveLocalStorage(item) {
    if (!this.item || !this.usingLocalStorage) {
      return;
    }

    if (!item) {
      this.localStorageService.removeItem(this.localStorageName).subscribe();

      return;
    }

    this.localStorageService
      .setItem(this.localStorageName, {
        class_id: item.class_id,
      })
      .subscribe();
  }

  ngOnChanges(changes): void {
    this.item = null;
    this.items = [];

    if (
      changes.academicYear ||
      changes.periodId ||
      changes.isMultiplePeriod ||
      changes.angkatan ||
      changes.schoolLevelId ||
      changes.schoolLocationId ||
      changes.yearLevelId ||
      changes.pathwayId ||
      changes.classId ||
      changes.isDisabled ||
      changes.commentBy ||
      changes.groupBy ||
      changes.periodIds ||
      changes.isAllPeriod ||
      changes.classIds ||
      changes.isGraduateClass
    ) {
      this.getItems();
    }
  }
}
