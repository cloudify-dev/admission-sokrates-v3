import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output, SimpleChanges,
} from '@angular/core';
import {FormArray, FormControl, FormGroup, Validators} from '@angular/forms';

@Component({
  selector: 'skr-attendance-and-score-form-edit',
  templateUrl: './attendance-and-score-form-edit.component.html',
  styleUrls: ['./attendance-and-score-form-edit.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AttendanceAndScoreFormEditComponent implements OnInit, OnChanges {

  @Input()
  attendanceAndScoreData = null;

  @Output()
  onNext = new EventEmitter();

  @Output()
  onPrev = new EventEmitter();

  error = null;
  reset = 0;

  exculScore = false;
  exculAttendance = false;

  attendanceAndScore: FormGroup;

  constructor(
  ) {
  }

  ngOnInit(): void {
    this.initForm();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes.attendanceAndScoreData) {
      if (this.attendanceAndScoreData === null) {
        return;
      }
      if (this.reset === 0) {
        this.patchExtracurricularAttendanceAndScoreData();
      }
      this.reset++;
    }
  }

  initForm(): void {
    this.attendanceAndScore = new FormGroup({
      is_scoring: new FormControl(false),
      is_attendance: new FormControl(false),
      extracurricular_score: new FormControl('Predicated Only'),
      extracurricular_attendance: new FormControl('No'),
      score_ranges: new FormArray([]),
    });
  }

  patchExtracurricularAttendanceAndScoreData(): void {
    this.attendanceAndScore.patchValue({
      is_scoring: this.attendanceAndScoreData.is_scoring,
      is_attendance: this.attendanceAndScoreData.is_attendance,
      extracurricular_score: this.attendanceAndScoreData.extracurricular_score || 'Predicated Only',
      extracurricular_attendance: this.attendanceAndScoreData.extracurricular_attendance || 'No',
    });

    this.initExculScore();
    this.initExculAttendance();
    this.onCheckExculScore();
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

  onCheckExculScore(): void {
    if (
      !this.attendanceAndScoreData.score_ranges
      || this.attendanceAndScoreData.score_ranges.length <= 0
    ) {
      return;
    }

    const scoreRanges = this.attendanceAndScoreData.score_ranges;
    for (let i = 0; i < scoreRanges.length; i++) {
      this.onPushExculScoreRanges(scoreRanges[i]);
      const scoreDetails = scoreRanges[i].score_details;
      for (let j = 0; j < scoreDetails.length; j++) {
        this.onGetExculScoreDetails(i).push(new FormGroup({
          description: new FormControl(scoreDetails[j].description, Validators.required),
          excul_score_detail_id: new FormControl(scoreDetails[j].excul_score_detail_id),
          max_score: new FormControl(scoreDetails[j].max_score),
          min_score: new FormControl(scoreDetails[j].min_score),
          predicate: new FormControl(scoreDetails[j].predicate, [
            Validators.required,
            Validators.maxLength(3),
          ]),
        }));
      }
    }
  }

  onToggleExtracurricularScore(item): void {
    this.attendanceAndScore.controls['is_scoring'].setValue(item);
    this.attendanceAndScore.controls['extracurricular_score'].setValue(item ? 'Predicate and Score' : 'Predicted Only');
  }

  onToggleExtracurricularAttendance(item): void {
    this.attendanceAndScore.controls['is_attendance'].setValue(item);
    this.attendanceAndScore.controls['extracurricular_attendance'].setValue(item ? 'Yes' : 'No');
  }

  onGetExculScoreRanges(): FormArray {
    return this.attendanceAndScore.controls['score_ranges'] as FormArray;
  }

  onPushExculScoreRanges(data: any): void {
    return this.onGetExculScoreRanges().push(new FormGroup({
      'excul_score_range_id': new FormControl(data ? data.excul_score_range_id : null),
      'score_name': new FormControl(data ? data.score_name : null, Validators.required),
      'score_details': new FormArray(data ? [] : [new FormGroup({
        'excul_score_detail_id': new FormControl(data ? data.excul_score_detail_id : null),
        'min_score': new FormControl(data ? data.min_score : null),
        'max_score': new FormControl(data ? data.max_score : null),
        'predicate': new FormControl(data ? data.predicate : null, [
          Validators.required,
          Validators.maxLength(3),
        ]),
        'description': new FormControl(data ? data.description : null, Validators.required),
      })]),
    }));
  }

  onPopExculScoreRanges(): void {
    const lastIndex = this.onGetExculScoreRanges().length - 1;
    this.onGetExculScoreRanges().removeAt(lastIndex);
  }

  onPopExculScoreDetails(index: number): void {
    const lastIndex = this.onGetExculScoreDetails(index).length - 1;
    this.onGetExculScoreDetails(index).removeAt(lastIndex);
  }

  onGetExculScoreDetails(index: number): FormArray {
    return this.onGetExculScoreRanges().at(index).get('score_details') as FormArray;
  }

  onPushScoreDetails(index: number, data: any): void {
    return this.onGetExculScoreDetails(index).push(new FormGroup({
      'excul_score_detail_id': new FormControl(data ? data.excul_score_detail_id : null),
      'min_score': new FormControl(data ? data.min_score : null),
      'max_score': new FormControl(data ? data.max_score : null),
      'predicate': new FormControl(data ? data.predicate : null, [
        Validators.required,
        Validators.maxLength(3),
      ]),
      'description': new FormControl(data ? data.description : null, Validators.required),
    }));
  }

  onClickNext(): void {
    this.onNext.emit(this.attendanceAndScore.value);
  }

  onClickPrev(): void {
    this.onPrev.emit(null);
  }

}
