import {ReportCardService} from '../../api/report-card.service';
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
import {NbSelectComponent, NbToastrService} from '@nebular/theme';
import {LocalStorageService} from '../../utils/local-storage.service';
import {code} from '../../data/code';

@Component({
  selector: 'skr-select-report-additional-category',
  templateUrl: './select-report-additional-category.component.html',
  styleUrls: ['./select-report-additional-category.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SelectReportAdditionalCategoryComponent implements OnInit, OnChanges {
  @ViewChild('selectReportAdditionalCategory') selectReportAdditionalCategory: NbSelectComponent;

  localStorageName = 'client.select_report_additional_category';
  loading = false;

  @Input()
  shape = 'Rectangle';

  @Input()
  size = 'medium';

  @Input()
  placeholder = 'Select Report Additional Category';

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
  yearLevelId = null;

  @Input()
  pathwayId = null;


  @Input()
  periodIds = [];

  @Input()
  usingLocalStorage = true;

  @Output()
  reportAdditionalCategoryChanged = new EventEmitter();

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
    private reportCardService: ReportCardService,
  ) { }

  ngOnInit(): void {
    this.getReportAdditionalCategory();
  }

  ngOnChanges(changes): void {
    this.selectedItem = null;
    this.items = [];

    if (
      changes.academicYear
      || changes.periodId
      || changes.periodIds
      || changes.angkatan
      || changes.schoolLocationId
      || changes.schoolLevelId
      || changes.yearLevelId
      || changes.pathwayId
    ) {
      this.getReportAdditionalCategory();
    }
  }

  onChangeSelected() {
    if (!this.selectedItem) {
      this.selectedItem = null;
      this.reportAdditionalCategoryChanged.emit(null);
      return;
    }

    this.reportAdditionalCategoryChanged.emit(this.selectedItem);
    this.onSaveLocalStorage();
  }

  getReportAdditionalCategory() {

    if (this.isDisabled) {
      return;
    }

    this.loading = true;

    if (this.subscriber) {
      this.subscriber.unsubscribe();
    }
    this.subscriber = this
      .reportCardService
      .reportAdditionalCategorySelect({
        academic_year: this.academicYear,
        period_id: this.periodId,
        period_ids: this.periodIds,
        school_level_id: this.schoolLevelId,
        school_location_id: this.schoolLocationId,
        year_level_id: this.yearLevelId,
        pathway_id: this.pathwayId,
      })
      .subscribe(response => {
        if (response.status) {
          this.items = response.data;
          if (this.usingLocalStorage) {
            this.onCheckLocalStorage();
          }
        } else {
          this.toastr.danger(response.message, code.error.error);
        }
        this.loading = false;
        this.ref.detectChanges();
      }, error => {
        this.loading = false;
        this.ref.detectChanges();
        this.toastr.danger(error);
      });
  }

  onCheckLocalStorage() {
    this.localStorageService.getItem(this.localStorageName)
      .subscribe(response => {
        if (!response) {
          return;
        }
        this.container = response;
        this.selectedItem = response;
        this.onChangeSelected();
        this.loading = false;
        this.ref.detectChanges();
      }, error => {
        this.toastr.danger(error);
      });
  }

  onSaveLocalStorage() {
    if (!this.selectedItem) {
      return;
    }
    this.localStorageService.setItem(this.localStorageName,
      {
        report_additional_category_id: this.selectedItem.report_additional_category_id,
        academic_calendar_ids: this.selectedItem.academic_calendar_ids,
        category_name: this.selectedItem.category_name,
        is_term: this.selectedItem.is_term,
        all_student: this.selectedItem.all_student,
        year_levels: this.selectedItem.year_levels,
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

}
