import {NbToastrService} from '@nebular/theme';
import {ScoringService} from '../../../../@core/api/scoring.service';
import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnDestroy, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {code} from '../../../../@core/data/code';

@Component({
  selector: 'skr-competency-list',
  templateUrl: './competency-list.component.html',
  styleUrls: ['./competency-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CompetencyListComponent implements OnInit, OnDestroy {

  selectOption: FormGroup;

  loading = {
    competencies: false,
  };

  subscription = {
    competencies: null,
  };

  competency = [];

  constructor(
    private scoringService: ScoringService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
  ) {

  }

  ngOnInit(): void {
    this.selectOption = new FormGroup({
      academic_year: new FormControl(null, Validators.required),
      period_id: new FormControl(null, Validators.required),
      school_level_id: new FormControl(null, Validators.required),
      school_location_id: new FormControl(null, Validators.required),
      year_level_id: new FormControl(null, Validators.required),
      pathway_id: new FormControl(null, Validators.required),
      subject_id: new FormControl(null, Validators.required),
    });
  }

  ngOnDestroy() {
    if (this.subscription.competencies) {
      this.subscription.competencies.unsubscribe();
    }
  }

  onChangeAcademicYear(item) {
    this.selectOption.controls['academic_year'].markAsTouched();
    this.selectOption.controls['academic_year'].setValue(item ? item.academic_year : null);

    this.selectOption.controls['period_id'].setValue(item ? item.period_id : null);

    this.selectOption.controls['school_level_id'].setValue(null);
    this.selectOption.controls['school_location_id'].setValue(null);
    this.selectOption.controls['year_level_id'].setValue(null);
    this.selectOption.controls['pathway_id'].setValue(null);
    this.selectOption.controls['subject_id'].setValue(null);
  }

  onChangeSchoolLevelAndLocation(item) {
    this.selectOption.controls['school_location_id'].setValue(item ? item.school_location_id : null);
    this.selectOption.controls['school_level_id'].setValue(item ? item.school_level_id : null);
    this.selectOption.controls['year_level_id'].setValue(null);
    this.selectOption.controls['pathway_id'].setValue(null);
    this.selectOption.controls['subject_id'].setValue(null);
  }

  onChangeYearLevel(item) {
    this.selectOption.controls['year_level_id'].setValue(item ? item.year_level_id : null);
    this.selectOption.controls['pathway_id'].setValue(item ? item.pathway_id : null);
    this.selectOption.controls['subject_id'].setValue(null);
  }

  onChangeSubject(item) {
    this.selectOption.controls['subject_id'].setValue(item ? item.subject_id : null);

    this.getCompetencies();
  }

  getCompetencies() {
    if (this.selectOption.invalid) {
      return;
    }

    if (this.subscription.competencies) {
      this.subscription.competencies.unsubscribe();
    }

    this.competency = [];
    this.loading.competencies = true;

    this.ref.markForCheck();

    this.scoringService.competencyTable({
      subject_id: this.selectOption.controls['subject_id'].value,
    })
      .subscribe(res => {
        if (res.status) {
          this.competency = res.data.competency;
        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading.competencies = false;
        this.ref.markForCheck();
      }, err => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.competencies = false;
        this.ref.markForCheck();
      });
  }
}
