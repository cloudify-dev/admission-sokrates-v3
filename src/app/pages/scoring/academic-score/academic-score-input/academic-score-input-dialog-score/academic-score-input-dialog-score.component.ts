import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  ElementRef,
  Input,
  OnInit,
  ViewChild,
} from '@angular/core';
import {NbDialogRef, NbToastrService} from '@nebular/theme';
import {ScoringService} from '../../../../../@core/api/scoring.service';
import {code} from '../../../../../@core/data/code';
import {CompetencyModel, scoreInputValidator, ScoreModel, ScoreRemedialModel} from '../../../../../@core/data/scoring';
import {SubjectModel} from '../../../../../@core/data/subjects';
import {delay} from 'rxjs/operators';

@Component({
  templateUrl: './academic-score-input-dialog-score.component.html',
  styleUrls: ['./academic-score-input-dialog-score.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AcademicScoreInputDialogScoreComponent implements OnInit {

  @Input()
  score: ScoreModel;

  @Input()
  competency: CompetencyModel;

  @Input()
  subject: SubjectModel;

  scoringService: ScoringService;

  loading = {
    student_score_get: false,
    student_score_update_save: false,
  };

  error = {
    student_score_get: null,
    student_score_update_save: null,
    student_score_remedial_update_save: null,
  };

  subscription = {
    student_score_get: null,
    student_score_update_save: null,
    student_score_remedial_save: null,
    student_score_remedial_update_save: null,
  };

  data: ScoreModel = null;

  mode = {
    update: true,
    remedial: false,
    remedial_update: false,
  };

  swalFireOnInit = {
    score_include: false,
    score_exclude: false,
  };

  remedialUpdate: ScoreRemedialModel = this.onNewRemedialUpdate();
  scoreInputValidator = scoreInputValidator;

  @ViewChild('inputScoreRemedial') private inputScoreRemedial: ElementRef;

  constructor(
    protected dialogRef: NbDialogRef<AcademicScoreInputDialogScoreComponent>,
    private ref: ChangeDetectorRef,
    private toastr: NbToastrService,
    // private scoringService: ScoringService,
  ) {
  }

  private static newRemedial(): ScoreModel {
    return {
      score: null,
      is_input: false,
    };
  }

  ngOnInit(): void {
    this.mode = {
      update: true,
      remedial: false,
      remedial_update: false,
    };

    this.scoreGet();
  }

  public dialogScoreClose() {
    this.dialogRef.close();
  }

  public onIncludeExcludeScore(status: 'included' | 'excluded'): void {
    this.loading.student_score_get = true;
    this.ref.markForCheck();

    this.scoringService
      .academicScoreScoreIncludeExclude({
        subject_id: this.data.subject_id,
        student_id: this.data.student_id,
        competency_level: this.data.competency_level,
        competency_id: this.data.competency_id,
        is_included: status === 'included',
      })
      .pipe(delay(500))
      .subscribe(res => {
        if (res.status) {
          this.toastr.success(code.success.data_updated, code.success.success);
          this.data = res.data;
        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading.student_score_get = false;
        this.ref.markForCheck();
        this.dialogRef.close();
      }, err => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.student_score_get = false;
        this.ref.markForCheck();
        this.dialogRef.close();
      });
  }

  public onChangeMode(event, mode: string) {
    // event.preventDefault();

    if (mode === 'remedial') {
      if (this.data.score_real >= this.subject.subject_min_score) {
        return;
      }
    }

    for (const mode_ in this.mode) {
      if (this.mode[mode_] !== undefined) {
        if (mode_ === mode) {
          continue;
        }

        this.mode[mode_] = false;
      }
    }
    this.mode[mode] = true;

    if (mode === 'remedial_update') {
      this.mode['remedial'] = true;
    }

    this.ref.markForCheck();
  }

  public onSaveScore(event) {
    if (event !== true) {
      if (event.key !== 'Enter') {
        return;
      }

      event.preventDefault();
    }

    this.error.student_score_update_save = null;

    if (this.data.update_score === null) {
      this.error.student_score_update_save = 'Update Score is required!';
      return;
    }

    if (!this.data.update_note) {
      this.error.student_score_update_save = 'Reason is required!';
      return;
    }

    this.loading.student_score_update_save = true;

    this.scoringService
      .academicScoreScoreUpdateSave({
        subject_id: this.data.subject_id,
        student_id: this.data.student_id,
        competency_level: this.data.competency_level,
        competency_id: this.data.competency_id,
        update_score: this.data.update_score,
        update_note: this.data.update_note,
      })
      .pipe(delay(500))
      .subscribe(res => {
        if (res.status) {
          this.toastr.success(code.success.data_updated, code.success.success);
          this.dialogRef.close();
        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading.student_score_update_save = false;
        this.ref.detectChanges();
      }, err => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.student_score_update_save = false;
        this.ref.detectChanges();
      });
  }

  public onClickInputRemedialScore(remedialIdx: number) {
    if (this.data.remedials[remedialIdx].remedial_id) {

      // show remedial update
      this.remedialUpdate = this.onNewRemedialUpdate(remedialIdx);
      this.onChangeMode(null, 'remedial_update');

      return;
    }

    this.data.remedials.forEach((value, index) => {
      if (index !== remedialIdx) {
        value.is_input = false;
      }
    });
    this.data.remedials[remedialIdx].is_input = true;
    this.data.remedials[remedialIdx].score = null;
  }

  public onFocusScore() {
    this.inputScoreRemedial.nativeElement.focus();
  }

  public onCancelRemedialScore() {
    this.scoreGet();
  }

  public onSaveRemedialScore(event, remedial) {
    if (event !== true) {
      if (event.key !== 'Enter') {
        return;
      }

      event.preventDefault();
    }

    if (remedial.remedial_id) {
      return;
    }

    if (remedial.score !== null && remedial.score !== undefined && remedial.score !== -1) {
      if (remedial.score < this.competency.competency_min_score || remedial.score > this.competency.competency_max_score) {
        return;
      }
    }

    this.loading.student_score_get = true;

    if (this.subscription.student_score_remedial_save) {
      this.subscription.student_score_remedial_save.unsubscribe();
    }

    this.subscription.student_score_remedial_save = this.scoringService
      .academicScoreScoreRemedialSave({
        subject_id: this.data.subject_id,
        student_id: this.data.student_id,
        competency_level: this.data.competency_level,
        competency_id: this.data.competency_id,
        score: remedial.score,
      })
      .pipe(delay(500))
      .subscribe(res => {
        if (res.status) {
          this.toastr.success(code.success.data_updated, code.success.success);
          this.scoreGet();
        } else {
          this.toastr.danger(res.message, code.error.error);
          this.loading.student_score_get = false;
        }
        this.ref.detectChanges();
        this.ref.markForCheck();
      }, err => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.student_score_get = false;
        this.ref.detectChanges();
        this.ref.markForCheck();
      });
  }

  onSaveScoreRemedialUpdate(event) {
    if (event !== true) {
      if (event.key !== 'Enter') {
        return;
      }

      event.preventDefault();
    }

    this.error.student_score_remedial_update_save = null;

    if (this.remedialUpdate.update_score === null) {
      this.error.student_score_remedial_update_save = 'score_update_required';
      return;
    }

    if (!this.remedialUpdate.update_note) {
      this.error.student_score_remedial_update_save = 'score_update_reason_required';
      return;
    }

    this.loading.student_score_update_save = true;

    this.scoringService
      .academicScoreScoreRemedialUpdateSave({
        subject_id: this.data.subject_id,
        student_id: this.data.student_id,
        competency_level: this.data.competency_level,
        competency_id: this.data.competency_id,
        remedial_id: this.remedialUpdate.remedial_id,
        update_score: this.remedialUpdate.update_score,
        update_note: this.remedialUpdate.update_note,
      })
      .pipe(delay(500))
      .subscribe(res => {
        if (res.status) {
          this.toastr.success(code.success.data_updated, code.success.success);
          this.scoreGet();

          this.remedialUpdate = this.onNewRemedialUpdate();
        } else {
          this.error.student_score_remedial_update_save = res.message;
          this.toastr.danger(res.message, code.error.error);
        }

        this.loading.student_score_update_save = false;
        this.ref.detectChanges();
        this.ref.markForCheck();
      }, err => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.error.student_score_remedial_update_save = code.error.internal_server_error;
        this.loading.student_score_update_save = false;
        this.ref.detectChanges();
        this.ref.markForCheck();
      });
  }

  private onNewRemedialUpdate(remedialIdx: number = null): ScoreRemedialModel {
    if (remedialIdx === null) {
      return {
        remedial_id: null,
        update_score: null,
        update_note: null,
      };
    }

    return {
      ...this.data.remedials[remedialIdx],
      remedial_idx: remedialIdx,
    };
  }

  private scoreGet() {
    this.loading.student_score_get = true;
    this.ref.markForCheck();

    this.subscription.student_score_get = this.scoringService
      .academicScoreScoreGet({
        subject_id: this.score.subject_id,
        student_id: this.score.student_id,
        competency_level: this.score.competency_level,
        competency_id: this.score.competency_id,
        with_history: true,
        with_remedial: true,
      })
      .subscribe(res => {
        if (res.status) {
          if (!res.data.remedials || (res.data.remedials && res.data.remedials.length === 0)) {
            res.data.remedials = [AcademicScoreInputDialogScoreComponent.newRemedial()];
          } else {
            if (res.data.score < this.subject.subject_min_score) {
              // kalo nilai belom lulus kasih remedial input
              res.data.remedials.push(AcademicScoreInputDialogScoreComponent.newRemedial());
            }
          }

          this.data = res.data;
        } else {
          this.error.student_score_get = res.message;
          this.toastr.danger(res.message, code.error.error);
          this.dialogRef.close();
        }

        this.loading.student_score_get = false;
        this.ref.detectChanges();
        this.ref.markForCheck();
      }, err => {
        this.error.student_score_get = code.error.internal_server_error;
        this.toastr.danger(code.error.internal_server_error, code.error.error);

        this.loading.student_score_get = false;
        this.ref.detectChanges();
        this.ref.markForCheck();
        this.dialogRef.close();
      });
  }

}
