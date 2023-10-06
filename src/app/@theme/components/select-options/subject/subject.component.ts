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
import {NbToastrService} from '@nebular/theme';
import {LocalStorageService} from '../../../../@core/utils/local-storage.service';
import {code} from '../../../../@core/data/code';
import {AcademicService} from '../../../../@core/api/academic.service';

@Component({
  selector: 'skr-select-subject',
  templateUrl: './subject.component.html',
  styleUrls: ['./subject.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SubjectSelectOptionComponent implements OnInit, OnChanges {

  localStorageName = 'client.select_subject';
  loading = false;

  @Input()
  shape = 'Rectangle';

  @Input()
  groupBy = 'pathway_name';

  @Input()
  periodIds = [];

  @Input()
  size = 'medium';

  @Input()
  placeholder = 'Select Subject';

  @Input()
  all = false;

  @Input()
  multiple = false;

  @Input()
  academicYear = null;

  @Input()
  academicCalendarID = null;

  @Input()
  periodId = null;

  @Input()
  schoolLevelId = null;

  @Input()
  schoolLocationId = null;

  @Input()
  yearLevelId = null;

  @Input()
  pathwayId = null;

  @Input()
  isDisabled = false;

  @Input()
  subjectId: number = null;

  @Input()
  usingLocalStorage = true;

  @Input()
  isMultiplePeriod = false;

  @Input()
  groupByYearLevel = false;

  @Input()
  mandatory = false;

  @Output()
  subjectChanged = new EventEmitter();

  @Output()
  open = new EventEmitter<any>();

  selectedItem = null;
  items = [];
  subscriber: any;
  text = false;

  constructor(
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private localStorageService: LocalStorageService,
    private subjectService: AcademicService,
  ) {
  }

  ngOnInit(): void {
    this.getSubject();
  }

  onChangeSelected(item) {
    if (!this.selectedItem) {
      this.selectedItem = null;
      this.subjectChanged.emit(null);
      return;
    }

    this.subjectChanged.emit(item);
    this.onSaveLocalStorage(item);
  }

  getSubject() {

    if (this.isDisabled) {
      return;
    }

    this.loading = true;

    if (this.subscriber) {
      this.subscriber.unsubscribe();
    }
    this.subscriber = this.subjectService.subjectSelectOption({
      academic_year: this.academicYear,
      period_id: this.periodId,
      period_ids: this.periodIds || [],
      school_level_id: this.schoolLevelId,
      school_location_id: this.schoolLocationId,
      year_level_id: this.yearLevelId,
      pathway_id: this.pathwayId,
      academic_calendar_id: this.academicCalendarID,
      is_multiple_period: this.isMultiplePeriod,
      group_by_year_level: this.groupByYearLevel,
    })
      .subscribe(response => {
        if (response.status) {

          this.items = response.data;

          if (this.groupByYearLevel) {
            this.groupBy = 'group_by_year_level';
          }

          if (!this.subjectId) {
            this.onCheckLocalStorage();
          } else {
            const subjectIdSelected = this.items.find(subject => +subject.subject_id === +this.subjectId);
            if (subjectIdSelected) {
              this.selectedItem = subjectIdSelected;
            }
          }
        } else {
          this.toastr.danger(response.message, code.error.error);
        }
        this.loading = false;
        this.ref.detectChanges();
      }, error => {
        this.loading = false;
        this.toastr.danger(error, code.error.error);
        this.ref.detectChanges();
      });
  }

  onCheckLocalStorage() {
    if (!this.localStorageName || !this.usingLocalStorage) {
      return;
    }

    this.localStorageService.getItem(this.localStorageName)
      .subscribe((response: { subject_id: number } | undefined) => {
        if (!response) {
          return;
        }

        this.selectedItem = this.items.find(i => i.subject_id === response.subject_id);

        if (!this.selectedItem) {
          this.ref.detectChanges();
        }

        this.subjectChanged.emit(this.selectedItem);
        this.onChangeSelected(this.selectedItem);
        this.ref.detectChanges();
      }, error => {
        this.toastr.danger(error);
        this.ref.detectChanges();
      });
  }

  onSaveLocalStorage(item) {
    if (!this.selectedItem || !this.usingLocalStorage) {
      return;
    }
    this.localStorageService.setItem(this.localStorageName,
      {
        subject_id: item.subject_id,
        subject_name: item.subject_name,
        school_location_id: this.schoolLocationId,
        academic_year: this.academicYear,
      }).subscribe(response => {
    }, error => {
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

    if (
      changes.academicYear
      || changes.periodId
      || changes.schoolLevelId
      || changes.schoolLocationId
      || changes.yearLevelId
      || changes.pathwayId
      || changes.subjectId
      || changes.periodIds
      || changes.academicCalendarID
      || changes.isMultiplePeriod
    ) {
      this.getSubject();
    }
  }
}
