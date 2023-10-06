import {
  Component,
  OnInit,
  ChangeDetectionStrategy,
  Input,
  Output,
  EventEmitter,
  ChangeDetectorRef,
  SimpleChanges,
  OnChanges,
} from '@angular/core';
import {AdmissionService} from '../../api/admission.service';
import {NbToastrService} from '@nebular/theme';
import {code} from '../../data/code';

@Component({
  selector: 'skr-select-criteria',
  templateUrl: './select-criteria.component.html',
  styleUrls: ['./select-criteria.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SelectCriteriaComponent implements OnInit, OnChanges {

  @Input()
  placeholder = 'Select Test Criteria';

  @Input()
  academicYear = null;

  @Input()
  schoolLevelId = null;

  @Input()
  schoolLocationId = null;

  @Input()
  criteriaId = null;

  @Input()
  isDisabled = false;

  @Output()
  criteriaChanged = new EventEmitter();

  loading = false;
  subscriber = null;

  items = [];
  item = null;

  error = null;

  constructor(
    private admissionService: AdmissionService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
  ) { }

  ngOnInit(): void {
    this.getCriterias();
  }

  getCriterias(): void {
    if (this.isDisabled) {
      return;
    }

    this.loading = true;
    this.subscriber =
      this
        .admissionService
        .criteriaSelect({
          academic_year: this.academicYear,
          school_level_id: this.schoolLevelId,
          school_location_id: this.schoolLocationId,
        })
        .subscribe(res => {
          if (res.status) {
            this.items = res.data;
            if (this.criteriaId) {
              this.item = this.items.find(i => +i.criteria_id === +this.criteriaId);
            }
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading = false;
          this.ref.detectChanges();
        }, err => {
          this.loading = false;
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.ref.detectChanges();
        });
  }

  onChangeCriteria(item): void {
    if (!this.item) {
      this.item = null;
      this.criteriaChanged.emit(null);
      return;
    }

    this.criteriaChanged.emit(item);
  }

  ngOnChanges(changes: SimpleChanges): void {
    this.item = null;
    this.items = [];

    if (
      changes.isDisabled
      || changes.criteriaId
      || changes.academicYear
      || changes.schoolLevelId
      || changes.schoolLocationId
    ) {
      this.getCriterias();
    }
  }

}
