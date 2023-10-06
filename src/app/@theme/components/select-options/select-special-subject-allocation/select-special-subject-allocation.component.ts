import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Input, OnChanges,
  OnInit,
  Output, SimpleChanges,
} from '@angular/core';
import {AcademicService} from '../../../../@core/api/academic.service';
import {NbToastrService} from '@nebular/theme';
import {code} from '../../../../@core/data/code';

@Component({
  selector: 'skr-select-special-subject-allocation',
  templateUrl: './select-special-subject-allocation.component.html',
  styleUrls: ['./select-special-subject-allocation.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SelectSpecialSubjectAllocationComponent implements OnInit, OnChanges {

  @Input()
  all = false;

  @Input()
  multiple = false;

  @Input()
  isDisabled = false;

  @Input()
  academicYear = null;

  @Input()
  periodId = null;

  @Input() periodIds = [];
  @Input() isMultiplePeriod = false;

  @Input()
  isAllPeriod = false;

  @Input()
  schoolLevelId = null;

  @Input()
  schoolLocationId = null;

  @Input()
  yearLevelId = null;

  @Input()
  pathwayId = null;

  @Input()
  subjectId = null;

  @Input()
  placeholder = 'Select Special Subject';

  @Output()
  specialSubjectChanged = new EventEmitter();

  selectedItem = null;
  items = null;

  subscriber = null;
  loading = false;

  constructor(
    private ref: ChangeDetectorRef,
    private academicService: AcademicService,
    private toastr: NbToastrService,
  ) { }

  ngOnInit(): void {
    this.getSpecialSubjects();
  }

  getSpecialSubjects(): void {
    if (this.isDisabled) {
      return;
    }

    if (this.subscriber) {
      this.subscriber.unsubscribe();
    }

    this.loading = true;
    this.subscriber =
      this
        .academicService
        .getSpecialSubjectAllocationOptionList({
          academic_year: this.academicYear,
          is_multiple_period: this.isMultiplePeriod,
          period_ids: this.periodIds,
          period_id: this.periodId,
          is_all_period: this.isAllPeriod,
          school_level_id: this.schoolLevelId,
          school_location_id: this.schoolLocationId,
          year_level_id: this.yearLevelId,
          pathway_id: this.pathwayId,
        })
        .subscribe(res => {
          if (res.status) {
            this.items = res.data;
            if (this.subjectId) {
              this.selectedItem = this.items.find(i => +i.subject_id === +this.subjectId);
            }
          } else  {
            this.toastr.danger(code.error.error, res.message);
          }
          this.loading = false;
          this.ref.detectChanges();
        }, err => {
          this.loading = false;
          this.toastr.danger(code.error.error, code.error.internal_server_error);
          this.ref.detectChanges();
        });
  }

  onChangeSelected(): void {
    if (!this.selectedItem) {
      this.specialSubjectChanged.emit(null);
      return;
    }
    this.specialSubjectChanged.emit(this.selectedItem);
  }

  ngOnChanges(changes: SimpleChanges): void {
    this.selectedItem = null;
    this.items = null;

    if (
      changes.academicYear ||
      changes.periodId ||
      changes.isAllPeriod ||
      changes.schoolLelvelId ||
      changes.schoolLocationId ||
      changes.yearLevelId ||
      changes.subjectId ||
      changes.pathwayId ||
      changes.isDisabled ||
      changes.isMultiplePeriod ||
      changes.periodIds
    ) {
      this.getSpecialSubjects();
    }
  }

}
