import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, FormGroupDirective, Validators } from '@angular/forms';
import * as moment from 'moment';

@Component({
  selector: 'skr-skill',
  templateUrl: './skill.component.html',
  styleUrls: ['./skill.component.scss'],
})
export class SkillComponent implements OnInit {
  @Input()
  personnelSkillFormGroup: FormGroup;

  @Output()
  personnelSkillFormGroupChange = new EventEmitter<FormGroup>();

  @Input()
  personnelSkillGroup: number;

  @Output()
  onNext = new EventEmitter();

  @Output()
  onPrev = new EventEmitter();

  lengthOfPersonnelSkillForm = 0;
  disabled: boolean;
  disabledMinus: boolean;
  isLoading = true;

  constructor(
    private fb: FormBuilder,
    ) {
  }

  ngOnInit(): void {
    this.disabledMinus = true;

    this.personnelSkillFormGroup = new FormGroup({
      'skill': new FormArray([]),
    });

    this.personnelSkillFormGroup.statusChanges
      .subscribe(res => {
        this.personnelSkillFormGroupChange.emit(this.personnelSkillFormGroup);
      });

    this.isLoading = false;
  }

  onChangePeriodFrom(item) {
    this.personnelSkillFormGroup.controls['learning_period_from'].setValue(moment(new Date(item)).toISOString());
  }

  onChangeEnrolledTo(item) {
    this.personnelSkillFormGroup.controls['learning_period_to'].setValue(moment(new Date(item)).toISOString());
  }

  skillArray(): FormArray {
    return this.personnelSkillFormGroup.controls['skill'] as FormArray;
  }

  popData(lastIndex) {
    if (this.skillArray().length > 0) {
      this.disabledMinus = false;
      this.lengthOfPersonnelSkillForm--;
      this.skillArray().removeAt(parseInt(lastIndex, 10) - 1);
      this.lengthOfPersonnelSkillForm = this.skillArray().length;
    }
    if (this.skillArray().length === 0) this.disabledMinus = true;
    this.disabled = false;
  }

  pushData() {
    this.lengthOfPersonnelSkillForm++;
    if (this.lengthOfPersonnelSkillForm > 0) this.disabledMinus = false;
    if (this.lengthOfPersonnelSkillForm === 5) {
      this.disabled = true;
    }

    this.skillArray().push(this.newSkill());
    this.lengthOfPersonnelSkillForm = this.skillArray().length;
  }

  newSkill(): FormGroup {
    return new FormGroup({
      certification_training: new FormControl(null, Validators.required),
      institution_vendor: new FormControl(null),
      learning_period_from: new FormControl(null),
      learning_period_to: new FormControl(null),
      description: new FormControl(null),
    });
  }

  onClickNext(skillForm: FormGroupDirective) {
    this.onNext.emit(true);
  }

  onClickPrev() {
    this.onPrev.emit(null);
  }

}
