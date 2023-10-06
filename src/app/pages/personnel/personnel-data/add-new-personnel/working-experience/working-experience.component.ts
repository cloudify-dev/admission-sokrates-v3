import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import {FormArray, FormBuilder, FormControl, FormGroup, FormGroupDirective, Validators} from '@angular/forms';
import * as moment from 'moment';

@Component({
  selector: 'skr-working-experience',
  templateUrl: './working-experience.component.html',
  styleUrls: ['./working-experience.component.scss'],
})
export class WorkingExperienceFormComponent implements OnInit {
  @Input()
  personnelWorkingExperienceFormGroup: FormGroup;

  @Input()
  personnelWorkingExperienceGroup: number;

  @Output()
  personnelWorkingExperienceFormGroupChange = new EventEmitter<FormGroup>();

  @Output()
  onNext = new EventEmitter();

  @Output()
  onPrev = new EventEmitter();

  personnel_experiences: FormArray;
  lengthOfWorkingExperienceForm = 0;
  disabled: boolean;
  disabledMinus: boolean;
  isLoading = true;

  constructor(
    private fb: FormBuilder,
    ) {
  }

  ngOnInit(): void {
    this.disabledMinus = true;

    this.personnelWorkingExperienceFormGroup = new FormGroup({
      'working_experience': new FormArray([]),
    });

    this.personnelWorkingExperienceFormGroup.statusChanges
      .subscribe(res => {
        this.personnelWorkingExperienceFormGroupChange.emit(this.personnelWorkingExperienceFormGroup);
      });
    this.isLoading = false;
  }

  workingExperienceArray(): FormArray {
    return this.personnelWorkingExperienceFormGroup.controls['working_experience'] as FormArray;
  }

  onChangePeriodFrom(item) {
    this.personnelWorkingExperienceFormGroup.controls['working_period_from'].setValue(moment(new Date(item)).toISOString());
  }

  onChangePeriodTo(item) {
    this.personnelWorkingExperienceFormGroup.controls['working_period_To'].setValue(moment(new Date(item)).toISOString());
  }

  popData(lastIndex) {
    if (this.workingExperienceArray().length > 0) {
      this.disabledMinus = false;
      this.lengthOfWorkingExperienceForm--;
      this.workingExperienceArray().removeAt(parseInt(lastIndex, 10) - 1);
      this.lengthOfWorkingExperienceForm = this.workingExperienceArray().length;
    }
    if (this.workingExperienceArray().length === 0) this.disabledMinus = true;
    this.disabled = false;
  }

  pushData() {
    this.lengthOfWorkingExperienceForm++;
    if (this.lengthOfWorkingExperienceForm > 0) this.disabledMinus = false;
    if (this.lengthOfWorkingExperienceForm === 5) {
      this.disabled = true;
    }

    this.workingExperienceArray().push(this.newWorkingExperience());
    this.lengthOfWorkingExperienceForm = this.workingExperienceArray().length;
  }

  newWorkingExperience(): FormGroup {
    return new FormGroup({
      employer_name: new FormControl(null, Validators.required),
      position: new FormControl(null),
      location: new FormControl(null),
      working_period_from: new FormControl(null),
      working_period_to: new FormControl(null),
      description: new FormControl(null),
    });
  }

  onClickNext(workingExperienceForm: FormGroupDirective) {
    this.onNext.emit(true);
  }

  onClickPrev() {
    this.onPrev.emit(null);
  }

}
