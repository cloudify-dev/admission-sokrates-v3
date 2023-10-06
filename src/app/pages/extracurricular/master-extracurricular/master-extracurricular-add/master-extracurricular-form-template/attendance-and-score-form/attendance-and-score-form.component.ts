import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
} from '@angular/core';
import {FormArray, FormControl, FormGroup, Validators} from '@angular/forms';

@Component({
  selector: 'skr-attendance-and-score-form',
  templateUrl: './attendance-and-score-form.component.html',
  styleUrls: ['./attendance-and-score-form.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AttendanceAndScoreFormComponent implements OnInit {

  @Output()
  onNext = new EventEmitter();

  @Output()
  onPrev = new EventEmitter();

  attendanceAndScore: FormGroup;

  error = null;

  exculScore = false;
  exculAttendance = false;

  constructor() {
  }

  ngOnInit(): void {
    this.initAttendanceAndScoreForm();
  }

  initAttendanceAndScoreForm(): void {
    this.attendanceAndScore = new FormGroup({
      is_scoring: new FormControl(false),
      is_attendance: new FormControl(false),
      extracurricular_score: new FormControl('Predicated Only'),
      extracurricular_attendance: new FormControl('No'),
      score_ranges: new FormArray([]),
    });
    this.initExculScore();
    this.initExculAttendance();
    this.onPushExculRanges();
  }

  initExculScore(): void {
    if (this.attendanceAndScore.controls['extracurricular_score'].value === 'Predicate and Score') {
      this.exculScore = true;
    }
  }

  initExculAttendance(): void {
    if (this.attendanceAndScore.controls['extracurricular_attendance'].value === 'Yes') {
      this.exculAttendance = true;
    }
  }

  onNewExculRanges(range: any = null): FormGroup {
    return new FormGroup({
      'excul_score_range_id': new FormControl(range ? range.excul_score_range_id : null),
      'score_name': new FormControl(range ? range.score_name : null, Validators.required),
      'score_details': new FormArray([this.onNewExculScoreDetails()]),
    });
  }

  onNewExculScoreDetails(score: any = null): FormGroup {
    return new FormGroup({
      'excul_score_detail_id': new FormControl(score ? score.excul_score_detail_id : null),
      'min_score': new FormControl(score ? score.min_score : null),
      'max_score': new FormControl(score ? score.max_score : null),
      'predicate': new FormControl(score ? score.predicate : null, [
        Validators.required,
        Validators.maxLength(3),
      ]),
      'description': new FormControl(score ? score.description : null, Validators.required),
    });
  }

  onGetExculRanges(): FormArray {
    return (this.attendanceAndScore.controls['score_ranges']) as FormArray;
  }

  onGetExculScoreDetails(index): FormArray {
    return (this.onGetExculRanges().at(index).get('score_details')) as FormArray;
  }

  onPopExculRanges(): void {
    const idx = this.onGetExculRanges().length - 1;
    this.onGetExculRanges().removeAt(idx);
  }

  onPushExculRanges(): void {
    this.onGetExculRanges().push(this.onNewExculRanges());
  }

  onPopExculScoreDetails(index): void {
    const idx = this.onGetExculScoreDetails(index).length - 1;
    this.onGetExculScoreDetails(index).removeAt(idx);
  }

  onPushExculScoreDetails(index, score: any = null): void {
    this.onGetExculScoreDetails(index).push(this.onNewExculScoreDetails(score));
  }

  onToggleExtracurricularScore(status): void {
    this.attendanceAndScore.controls['is_scoring'].setValue(status);
    this.attendanceAndScore.controls['extracurricular_score'].setValue(status ? 'Predicate and Score' : 'Predicted Only');
  }

  onToggleExtracurricularAttendance(status): void {
    this.attendanceAndScore.controls['is_attendance'].setValue(status);
    this.attendanceAndScore.controls['extracurricular_attendance'].setValue(status ? 'Yes' : 'No');
  }

  onClickNext(): void {
    this.onNext.emit(this.attendanceAndScore.value);
  }

  onClickPrev(): void {
    this.onPrev.emit(null);
  }
}
