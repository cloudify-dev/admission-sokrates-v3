import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import {FormArray, FormBuilder, FormControl, FormGroup, FormGroupDirective, Validators} from '@angular/forms';
import * as moment from 'moment';

@Component({
  selector: 'skr-education-background',
  templateUrl: './education-background.component.html',
  styleUrls: ['./education-background.component.scss'],
})
export class EducationBackgroundComponent implements OnInit {
  @Input()
  personnelEducationFormGroup: FormGroup;

  @Input()
  personnelEducationGroup: number;

  @Output()
  personnelEducationFormGroupChange = new EventEmitter<FormGroup>();

  @Output()
  onNext = new EventEmitter();

  @Output()
  onPrev = new EventEmitter();

  lengthOfEducationForm = 0;
  disabled: boolean;
  disabledMinus: boolean;
  isLoading = true;

  constructor(
    private fb: FormBuilder,
    ) {
  }

  ngOnInit(): void {
    this.disabledMinus = true;
    this.personnelEducationFormGroup = new FormGroup({
      'education': new FormArray([]),
    });

    this.personnelEducationFormGroup.statusChanges
      .subscribe(res =>  {
        this.personnelEducationFormGroupChange.emit(this.personnelEducationFormGroup);
      });

    this.isLoading = false;
  }

  educationArray(): FormArray {
    return this.personnelEducationFormGroup.controls['education'] as FormArray;
  }

  onChangeEnrolledFrom(item) {
    this.personnelEducationFormGroup.controls['enrolled_from'].setValue(moment(new Date(item)).toISOString());
  }

  onChangeEnrolledTo(item) {
    this.personnelEducationFormGroup.controls['enrolled_to'].setValue(moment(new Date(item)).toISOString());
  }

  popData(lastIndex) {
    if (this.educationArray().length > 0) {
      this.disabledMinus = false;
      this.lengthOfEducationForm--;
      this.educationArray().removeAt(parseInt(lastIndex, 10) - 1);
      this.lengthOfEducationForm = this.educationArray().length;
    }
    if (this.educationArray().length === 0) this.disabledMinus = true;
    this.disabled = false;
  }

  pushData() {
    this.lengthOfEducationForm++;
    if (this.lengthOfEducationForm > 0) this.disabledMinus = false;
    if (this.lengthOfEducationForm === 5) {
      this.disabled = true;
    }

    this.educationArray().push(this.newEducation());
    this.lengthOfEducationForm = this.educationArray().length;
  }

  newEducation(): FormGroup {
    return new FormGroup({
      institution_name: new FormControl(null, Validators.required),
      enrolled_from: new FormControl(null),
      enrolled_to: new FormControl(null),
      graduated: new FormControl(null),
      degree: new FormControl(null),
      field_of_study: new FormControl(null),
      grade: new FormControl(null),
    });
  }

  onGraduatedPersonnel(item, index) {
    this.educationArray().controls[index]['controls'].graduated.setValue(item === true ? item : false);
  }

  onClickNext(educationForm: FormGroupDirective) {
    this.onNext.emit(true);
  }

  onClickPrev() {
    this.onPrev.emit(null);
  }

}
