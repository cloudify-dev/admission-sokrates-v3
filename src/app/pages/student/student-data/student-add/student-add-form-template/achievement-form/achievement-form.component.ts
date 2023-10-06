import {ChangeDetectionStrategy, Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {FormArray, FormBuilder, FormControl, FormGroup, FormGroupDirective, Validators} from '@angular/forms';

@Component({
  selector: 'skr-achievement-form',
  templateUrl: './achievement-form.component.html',
  styleUrls: ['./achievement-form.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AchievementFormComponent implements OnInit {
  loading = false;

  @Output()
  onNext = new EventEmitter();

  @Output()
  onPrev = new EventEmitter();

  @Input()
  achievementFormGroup: FormGroup;

  @Output()
  achievementFormGroupChange = new EventEmitter<FormGroup>();

  lenghtOfAchievementForm: any = 0;
  disabled: boolean;
  isLoading: boolean;
  years = [];
  disabledMinus: boolean;

  constructor(
    private fb: FormBuilder,
  ) {
  }

  ngOnInit(): void {
    this.disabledMinus = true;

    this.achievementFormGroup = new FormGroup({
      'achievements': new FormArray([]),
    });

    this.achievementFormGroup.statusChanges.subscribe(res => {
      this.achievementFormGroupChange.emit(this.achievementFormGroup);
    });

    const getYear = new Date();
    const year = getYear.getFullYear();
    for (let i = 1999; i <= year; i++) {
      this.years.push(String(i));
    }
    this.isLoading = false;
  }

  getAchievementFormArray(): FormArray {
    return this.achievementFormGroup.controls['achievements'] as FormArray;
  }

  popData(lastIndex) {
    if (this.getAchievementFormArray().length > 0) {
      this.disabledMinus = false;
      this.lenghtOfAchievementForm--;
      this.getAchievementFormArray().removeAt(parseInt(lastIndex, null) - 1);
      this.lenghtOfAchievementForm = this.getAchievementFormArray().length;
    }
    if (this.getAchievementFormArray().length === 0) this.disabledMinus = true;
    this.disabled = false;
  }

  pushData() {
    this.lenghtOfAchievementForm++;
    if (this.lenghtOfAchievementForm > 0) this.disabledMinus = false;
    if (this.lenghtOfAchievementForm === 5) {
      this.disabled = true;
    }

    this.getAchievementFormArray().push(this.newAchievement(this.lenghtOfAchievementForm));
    this.lenghtOfAchievementForm = this.getAchievementFormArray().length;
  }

  newAchievement(counterLine: number): FormGroup {
    return new FormGroup({
      achievement_year: new FormControl(null, {
        validators: [
          Validators.required,
        ],
      }),
      achievement_name: new FormControl(null, {
        validators: [
          Validators.required,
        ],
      }),
      achievement_event_name: new FormControl(null, {
        validators: [
          Validators.required,
        ],
      }),
      description: new FormControl(null),
      year: new FormControl(null),
      line_no: new FormControl(counterLine),
    });
  }

  onClickNext(achievementForm: FormGroupDirective) {
    this.onNext.emit(true);
  }

  onClickPrev() {
    this.onPrev.emit(null);
  }
}
