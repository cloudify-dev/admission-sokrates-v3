import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Input,
  OnDestroy,
  OnInit,
  Output,
} from '@angular/core';
import {AcademicService} from '../../../../@core/api/academic.service';
import {code} from '../../../../@core/data/code';
import {NbToastrService} from '@nebular/theme';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ScoringService} from '../../../../@core/api/scoring.service';
import {SubjectModel} from '../../../../@core/data/subjects';
import {AcademicScoreParamModel} from '../../../../@core/data/scoring';
import {saveAs} from 'file-saver';
import {ActivatedRoute} from '@angular/router';
import {LocalStorageService} from '../../../../@core/utils/local-storage.service';


@Component({
  selector: 'skr-academic-score-header',
  templateUrl: './academic-score-header.component.html',
  styleUrls: ['./academic-score-header.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AcademicScoreHeaderComponent implements OnInit, OnDestroy {

  @Input()
  academicScoreHeader: AcademicScoreParamModel = {};
  @Output()
  academicScoreHeaderChange: EventEmitter<AcademicScoreParamModel> = new EventEmitter<AcademicScoreParamModel>();
  @Output()
  formValid: EventEmitter<boolean> = new EventEmitter<boolean>();
  @Input()
  mode: 'input' | 'upload' | null = null;
  @Output()
  modeChange: EventEmitter<'input' | 'upload' | null> = new EventEmitter<'input' | 'upload' | null>();

  subscription = {
    form_status: null,
    academic_year: null,
    period: null,
    subject: null,
    class: null,
    competency: {},
    export_excel: null,
  };
  items = {
    academic_year: null,
    period: null,
    period_full: null,
    subject: null,
    class: null,
    competency: {},
  };
  loading = {
    academic_year: false,
    period: false,
    subject: null,
    class: null,
    competency: {},
    export_excel: false,
  };
  model = {
    competency_level: {},
    form_valid: false,
  };

  selectedSubject: SubjectModel = {};
  competencyLevels = [1];
  competencyIdObject = {};

  form: FormGroup;

  constructor(
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private academicService: AcademicService,
    private scoringService: ScoringService,
    private route: ActivatedRoute,
    private localStorageService: LocalStorageService,
  ) {
  }

  ngOnInit(): void {
    this.form = new FormGroup({
      'academic_year': new FormControl(null, Validators.required),
      'period_id': new FormControl(null, Validators.required),
      'academic_calendar_id': new FormControl(null, Validators.required),
      'subject_id': new FormControl(null, Validators.required),
      'is_special': new FormControl(false),
      'class_id': new FormControl(null),
      'class_name': new FormControl(null),
      'staff_id': new FormControl(null),
    });

    this.competencyLevels.forEach(competencyLevel => {
      this.form.addControl(
        `competency_id_${competencyLevel}`,
        new FormControl(null, Validators.required),
      );
    });

    this.subscription.form_status = this.form.statusChanges
      .subscribe(res => {
        if (res === 'VALID') {
          return;
        }

        if (this.model.form_valid) {
          this.academicScoreHeaderChange.emit({});
          this.formValid.emit(false);

          this.model.form_valid = false;
        }
      });

    this.getAcademicYears();
  }

  ngOnDestroy() {
    if (this.subscription.form_status) {
      this.subscription.form_status.unsubscribe();
    }
  }

  getAcademicYears() {
    if (this.subscription.academic_year) {
      this.subscription.academic_year.unsubscribe();
    }

    this.items.academic_year = [];
    this.items.period = [];
    this.loading.academic_year = true;
    this.loading.period = true;

    this.subscription.academic_year = this.academicService.getAcademicYears()
      .subscribe(res => {
        if (res.status) {

          this.items.academic_year = [...new Set(res.data.slice().map(i => i.academic_year))];
          this.items.period_full = res.data.slice();

          const currentAcademicYear = res.meta.current;

          this.localStorageService
            .getItem('client.academic_score_header.academic_year')
            .subscribe(academicYear => {
              if (!academicYear) {

                if (currentAcademicYear) {
                  this.form.controls['academic_year'].setValue(currentAcademicYear.academic_year);
                  this.onChangeAcademicYear();
                  this.form.controls['period_id'].setValue(currentAcademicYear.period_id);
                  this.onChangePeriod();
                }

                return;
              }

              const found = this.items.academic_year.filter(i => i === academicYear);
              if (!found) {
                return;
              }

              this.form.controls['academic_year'].setValue(academicYear);
              this.onChangeAcademicYear();

              this.localStorageService
                .getItem('client.academic_score_header.period_id')
                .subscribe(periodId => {
                  if (!periodId || isNaN(+periodId)) {
                    return;
                  }

                  const found2 = this.items.period.filter(i => +i.period_id === +periodId);
                  if (!found2) {
                    return;
                  }

                  this.form.controls['period_id'].setValue(+periodId);
                  this.onChangePeriod();
                });

            });


        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading.academic_year = false;
        this.loading.period = false;
        this.ref.detectChanges();
      }, err => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.academic_year = false;
        this.loading.period = false;
        this.ref.detectChanges();
      });
  }

  getSubjects() {
    if (
      !this.form.controls['academic_year'].value
      || !this.form.controls['period_id'].value
    ) {
      return;
    }

    if (this.subscription.subject) {
      this.subscription.subject.unsubscribe();
    }

    this.loading.subject = true;

    this.subscription.subject = this.scoringService.academicScoreSubjects({
      academic_year: this.form.controls['academic_year'].value,
      period_id: this.form.controls['period_id'].value,
    })
      .subscribe(res => {
        if (res.status) {
          this.items.subject = res.data;

          this.localStorageService
            .getItem('client.academic_score_header.subject_id')
            .subscribe(subjectId => {
              if (!subjectId || isNaN(+subjectId)) {
                return;
              }

              const subject = this.items.subject.find(i => +i.subject_id === +subjectId);
              if (!subject) {
                return;
              }

              this.selectedSubject = subject;
              this.form.controls['subject_id'].patchValue(subject.subject_id);
              this.form.controls['academic_calendar_id'].setValue(subject.academic_calendar_id);

              this.resetClass();
              this.resetCompetency();

              if (this.selectedSubject?.subject_category === 'CORE') {
                this.getClasses();
              } else {
                this.getCompetencies();
              }
            });

        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading.subject = false;
        this.ref.detectChanges();
      }, err => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);

        this.loading.subject = false;
        this.ref.detectChanges();
      });
  }

  getClasses() {
    if (this.subscription.class) {
      this.subscription.class.unsubscribe();
    }

    const academicCalendarId = this.form.controls['academic_calendar_id'].value;
    if (!academicCalendarId) {
      return;
    }

    this.loading.class = true;

    this.subscription.class = this.scoringService.academicScoreClasses({
      academic_calendar_id: academicCalendarId,
      is_special: this.form.controls['is_special'].value,
    })
      .subscribe(res => {
        if (res.status) {
          this.items.class = res.data;
          if (this.form.value.is_special) {
            this.items.class = this.items.class.filter(i => i.subject_id === this.form.value.subject_id);
          }
          this.localStorageService
            .getItem('client.academic_score_header.class_id')
            .subscribe(classId => {
              if (!classId || isNaN(+classId)) {
                return;
              }

              const class_ = this.items.class.find(i => +i.class_id === +classId);
              if (!class_) {
                return;
              }

              this.form.controls['class_id'].patchValue(class_.class_id);

              this.resetCompetency();

              this.getCompetencies();
            });

        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading.class = false;
        this.ref.detectChanges();
      }, err => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.class = false;
        this.ref.detectChanges();
      });
  }

  getCompetencies(competencyLevel: number = null) {
    if (competencyLevel === null) {
      competencyLevel = this.competencyLevels[0];
    }

    if (this.subscription.competency[competencyLevel]) {
      this.subscription.competency[competencyLevel].unsubscribe();
    }

    const subjectId = this.form.controls['subject_id'].value;
    if (!subjectId) {
      return;
    }

    this.loading.competency[competencyLevel] = true;

    const competencyLevelIdx = this.competencyLevels.indexOf(competencyLevel);
    let parentIds = [];
    if (competencyLevelIdx !== 0) {
      parentIds = this.form.controls[`competency_id_${this.competencyLevels[competencyLevelIdx - 1]}`].value;
    }

    this.subscription.competency[competencyLevel] = this.scoringService.competencies({
      subject_id: subjectId,
      competency_level: competencyLevel,
      parent_ids: parentIds,
    })
      .subscribe(res => {
        if (res.status) {
          for (const competency of res.data) {
            this.competencyIdObject[competency.competency_id] = {
              competency_name: competency.competency_name,
            };
          }

          this.items.competency[competencyLevel] = res.data.map(competency => {
            return {
              ...competency,
              parent_name: competency.parent_id && this.competencyIdObject[competency.parent_id] ?
                this.competencyIdObject[competency.parent_id].competency_name : null,
            };
          });

          this.localStorageService
            .getItem(`client.academic_score_header.competency_id_${competencyLevel}`)
            .subscribe((competencyIds: Array<any> | null) => {
              if (!Array.isArray(competencyIds) || competencyIds.length === 0) {
                return;
              }

              const competencies = this.items.competency[competencyLevel]
                .filter(i => competencyIds.includes(i.competency_id));
              if (!competencies) {
                return;
              }

              this.form.controls[`competency_id_${competencyLevel}`]
                .setValue(competencies.map(i => i.competency_id));
              this.onChangeCompetency(competencyLevel, competencies, null);
            });

        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading.competency[competencyLevel] = false;
        this.ref.detectChanges();
      }, err => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);

        this.loading.competency[competencyLevel] = false;
        this.ref.detectChanges();
      });
  }


  onChangeAcademicYear() {

    this.localStorageService
      .setItem('client.academic_score_header.academic_year', this.form.controls['academic_year'].value)
      .subscribe();

    this.form.controls['period_id']
      .setValue(null);
    this.items.period = this.items.period_full
      .filter(
        i => i.academic_year === this.form.controls['academic_year'].value,
      );

    this.resetSubject();
    this.resetClass();
    this.resetCompetency();
  }

  onChangePeriod() {

    this.localStorageService
      .setItem('client.academic_score_header.period_id', this.form.controls['period_id'].value)
      .subscribe();

    this.resetCompetency();

    this.resetSubject();
    this.resetClass();
    this.getSubjects();
  }

  onChangeSubject($event) {
    this.selectedSubject = {};
    if (this.form.controls['subject_id'].value) {
      this.selectedSubject = $event;
      this.form.controls['academic_calendar_id'].setValue($event.academic_calendar_id);
    } else {
      this.form.controls['academic_calendar_id'].setValue(null);
    }

    this.localStorageService
      .setItem('client.academic_score_header.subject_id', $event ? +$event.subject_id : null)
      .subscribe();

    this.localStorageService
      .removeItem('client.academic_score_header.class_id')
      .subscribe();

    this.localStorageService
      .removeItem('client.academic_score_header.class_name')
      .subscribe();

    this.localStorageService
      .removeItem('client.academic_score_header.staff_id')
      .subscribe();


    this.resetClass();
    this.resetCompetency();
    this.form.controls['is_special'].setValue($event ? $event.subject_category === 'SPECIAL' : false);

    this.form.controls['class_name'].setValue(null);
    this.form.controls['class_id'].setValue(null);
    this.form.controls['staff_id'].setValue(null);
    this.getClasses();
  }

  onChangeClass($event) {

    this.form.controls['class_name'].setValue($event ? $event.class_name : null);
    this.form.controls['staff_id'].setValue($event ? $event.staff_id : null);

    this.localStorageService
      .setItem('client.academic_score_header.class_id', $event ? +$event.class_id : null)
      .subscribe();

    this.localStorageService
      .setItem('client.academic_score_header.class_name', $event ? $event.class_name : null)
      .subscribe();

    this.localStorageService
      .setItem('client.academic_score_header.staff_id', $event ? $event.staff_id : null)
      .subscribe();

    this.resetCompetency();

    if (!$event) {
      return;
    }

    this.getCompetencies();
  }

  onChangeCompetency(competencyLevel: number, $event, oldValue) {

    if (competencyLevel === 1 && $event.length > 1) {
      $event.shift();
      this.form.controls[`competency_id_${competencyLevel}`].setValue([$event[$event.length - 1].competency_id]);
    }

    const competencyLevels = Array.from({length: competencyLevel}, (_, i) => i + 1);

    if (competencyLevel === 1) {
      if ($event.length > 1) {
        $event = [$event[$event.length - 1]];
      }
    }

    this.localStorageService
      .setItem(`client.academic_score_header.competency_id_${competencyLevel}`, $event ? $event.map(i => i.competency_id) : null)
      .subscribe();

    if ($event.map(i => i.has_child).includes(true)) {
      competencyLevels.push($event[0].competency_level + 1);
    }

    for (const competencyLevel_ of competencyLevels) {
      if (!this.form.controls[`competency_id_${competencyLevel_}`]) {
        this.form.addControl(
          `competency_id_${competencyLevel_}`,
          new FormControl(null, Validators.required),
        );
      } else {

        if (competencyLevel_ >= competencyLevel) {
          if (this.competencyLevels.indexOf(competencyLevel_) >= 0) {
            this.resetCompetency(this.competencyLevels.indexOf(competencyLevel_));
          }
        }
      }
    }

    const competencyIdParamPrefix = 'competency_id_';
    for (const [key, value] of Object.entries(this.form.value)) {
      if (key.includes(competencyIdParamPrefix)) {
        const competencyId = key.substr(competencyIdParamPrefix.length);
        if (isNaN(+competencyId)) {
          continue;
        }

        if (!competencyLevels.includes(+competencyId)) {
          this.form.removeControl(`competency_id_${competencyId}`);
        }
      }
    }

    this.competencyLevels = competencyLevels;

    this.model.competency_level[competencyLevel] = $event;

    const competencyLevelIdx = this.competencyLevels.indexOf(competencyLevel);
    if (competencyLevelIdx < (this.competencyLevels.length - 1)) {
      if (this.form.controls[`competency_id_${this.competencyLevels[competencyLevelIdx]}`].value.length > 0) {
        this.getCompetencies(this.competencyLevels[competencyLevelIdx + 1]);
      }
    }

    if (this.form.valid) {
      this.academicScoreHeaderChange.emit(this.form.value);
      this.formValid.emit(true);

      this.model.form_valid = true;
    } else {
      this.academicScoreHeaderChange.emit({});
      this.formValid.emit(false);

      this.model.form_valid = false;
    }
  }


  resetSubject() {
    this.selectedSubject = {};
    this.items.class = [];
    this.form.controls['subject_id'].setValue(null);
  }

  resetClass() {
    this.items.class = [];
    this.form.controls['class_id'].setValue(null);
  }

  resetCompetency(competencyLevelIdx = -1) {
    for (let idx = competencyLevelIdx + 1; idx < this.competencyLevels.length; idx++) {
      this.items.competency[this.competencyLevels[idx]] = [];
      this.form.controls[`competency_id_${this.competencyLevels[idx]}`].setValue(null);
    }
  }

  onExportExcel() {
    if (this.subscription.export_excel && !this.subscription.export_excel.closed) {
      return;
    }

    const exportExcelName = [
      'Scoring',
      this.form.controls['academic_year'].value,
      this.items.period_full.find(i => i.period_id === this.form.controls['period_id'].value)?.period_name,
      this.items.subject.find(i => i.subject_id === this.form.controls['subject_id'].value)?.label,
      this.items.class.find(i => i.class_id === this.form.controls['class_id'].value)?.class_name,
    ];

    if (this.form.controls['competency_id_1'].value
      && this.form.controls['competency_id_1'].value.length > 0) {
      exportExcelName
        .push(
          this.items.competency[1]
            .find(i => i.competency_id === this.form.controls['competency_id_1'].value[0])
            ?.competency_name,
        );
    }

    this.loading.export_excel = true;
    this.subscription.export_excel = this.scoringService.academicScoreScoreExportExcel(this.form.value)
      .subscribe(res => {
        saveAs(res, `${exportExcelName.filter(Boolean).join(' - ')}.xlsx`);

        this.loading.export_excel = false;
        this.ref.markForCheck();
      }, err => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);

        this.loading.export_excel = false;
        this.ref.markForCheck();
      });
  }
}
