import {ChangeDetectionStrategy, ChangeDetectorRef, Component, Input, OnChanges, OnInit, Output} from '@angular/core';
import {AcademicService} from '../../../../@core/api/academic.service';
import {Observable} from 'rxjs';
import {map} from 'rxjs/operators';
import {code} from '../../../../@core/data/code';
import {NbToastrService} from '@nebular/theme';
import { EventEmitter } from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {PeriodGroupModel} from '../../../../@core/data/period-group';

@Component({
  selector: 'skr-academic-data-period',
  templateUrl: './academic-data-period.component.html',
  styleUrls: ['./academic-data-period.component.scss'],
})
export class AcademicDataPeriodComponent implements OnInit, OnChanges {

  @Input()
  loading = false;

  @Input()
  resetFormTrigger = 0;

  @Output()
  onNext = new EventEmitter();

  @Output()
  onPrev = new EventEmitter();

  error = null;

  periodGroups: PeriodGroupModel[] = [];
  periodForm: FormGroup;
  periodValueInvalid = false;

  constructor(
    private academicService: AcademicService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
  ) { }

  ngOnInit(): void {
    this.initForm();
    this.getPeriods();
  }

  initForm() {
    this.periodForm = new FormGroup({
      'period_group': new FormControl(null, Validators.required),
    });
  }

  getPeriods() {
    this.loading = true;
    this.academicService.getPeriodGroups()
      .subscribe(res => {
        if (res.status) {
          this.periodGroups = res.data;
        }
        this.loading = false;
        this.ref.detectChanges();
      }, err => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading = false;
        this.ref.detectChanges();
      });
  }

  onChangePeriodGroup(idx) {
    this.periodForm.controls['period_group'].markAsTouched();
    this.periodForm.controls['period_group'].setValue(this.periodGroups[idx]);
  }

  onChangePeriod(idx) {
    let valid = true;
    for (let i = 0; i < this.periodGroups[idx].periods.length; i++) {
      if (!this.periodGroups[idx].periods[i].period_name || !this.periodGroups[idx].periods[i].period_shortname) {
        valid = false;
        break;
      }
    }
    this.periodValueInvalid = !valid;
  }

  onClickNext() {
    this.onNext.emit(this.periodForm.value);
  }

  onClickPrev() {
    this.onPrev.emit(null);
  }

  ngOnChanges(changes): void {
    if (changes.resetFormTrigger) {
      this.initForm();
    }
  }
}
