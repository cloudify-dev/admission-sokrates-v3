import {ChangeDetectionStrategy, Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {FormArray, FormBuilder, FormControl, FormGroup, FormGroupDirective, Validators} from '@angular/forms';
import * as moment from 'moment';

@Component({
  selector: 'skr-sibling-form',
  templateUrl: './sibling-form.component.html',
  styleUrls: ['./sibling-form.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SiblingFormComponent implements OnInit {

  @Input()
  studentSiblingFormGroup: FormGroup;

  @Output()
  studentSiblingFormGroupChange = new EventEmitter<FormGroup>();

  @Input()
  student_sibling_group: number;

  @Input()
  enrollSchoolLevelId = null;

  @Input()
  enrollSchoolLocationId = null;

  @Input()
  enrollYearLevelId = null;

  @Output()
  onNext = new EventEmitter();

  @Output()
  onPrev = new EventEmitter();

  @Output() studentParentUser: EventEmitter<Object> = new EventEmitter();

  lengthOfSiblingForm = 0;
  disabled: boolean;
  disabledMinus: boolean;
  isLoading = true;

  students: any;

  constructor(
    private fb: FormBuilder,
  ) {
  }

  ngOnInit(): void {
    this.disabledMinus = true;

    this.studentSiblingFormGroup = new FormGroup({
      'siblings': new FormArray([]),
    });

    this.studentSiblingFormGroup.statusChanges
      .subscribe(res => {
        this.studentSiblingFormGroupChange.emit(this.studentSiblingFormGroup);
      });

    this.isLoading = false;
  }

  siblingsFormArray(): FormArray {
    return this.studentSiblingFormGroup.controls['siblings'] as FormArray;
  }

  popData(lastIndex) {
    if (this.siblingsFormArray().length > 0) {
      this.disabledMinus = false;
      this.lengthOfSiblingForm--;
      this.siblingsFormArray().removeAt(parseInt(lastIndex, 10) - 1);
      this.lengthOfSiblingForm = this.siblingsFormArray().length;
    }
    if (this.siblingsFormArray().length === 0) this.disabledMinus = true;
    this.disabled = false;
  }

  pushData() {
    this.lengthOfSiblingForm++;
    if (this.lengthOfSiblingForm > 0) this.disabledMinus = false;
    if (this.lengthOfSiblingForm === 5) {
      this.disabled = true;
    }

    this.siblingsFormArray().push(this.newSibling());
    this.lengthOfSiblingForm = this.siblingsFormArray().length;
  }

  newSibling(): FormGroup {
    return new FormGroup({
      sibling_name: new FormControl(null),
      sibling_nis: new FormControl(null),
      admission_form_id: new FormControl(null),
      year_level_id: new FormControl(null),
      gender: new FormControl(null, Validators.required),
      date_of_birth: new FormControl(null, Validators.required),
      date_of_birth_label: new FormControl(null, Validators.required),
      place_of_birth: new FormControl(null, Validators.required),
      student_sibling_group: new FormControl(null),
      sibling_same_enrolling: new FormControl(false),
      sibling_same_school: new FormControl(false),
    });
  }

  onChangeSelectSiblingStatus(item, index) {
    this.siblingsFormArray().controls[index].reset();
    if (item === 'school') {
      this.siblingsFormArray().controls[index]['controls'].sibling_same_school.patchValue(true);
      this.siblingsFormArray().controls[index]['controls'].sibling_same_enrolling.patchValue(false);
    } else if (item === 'enroll') {
      this.siblingsFormArray().controls[index]['controls'].sibling_same_school.patchValue(false);
      this.siblingsFormArray().controls[index]['controls'].sibling_same_enrolling.patchValue(true);
    } else {
      this.siblingsFormArray().controls[index]['controls'].sibling_same_school.patchValue(false);
      this.siblingsFormArray().controls[index]['controls'].sibling_same_enrolling.patchValue(false);
      this.siblingsFormArray().controls[index]['controls'].student_data.patchValue(null);
      this.siblingsFormArray().controls[index]['controls'].sibling_name.patchValue(null);
      this.siblingsFormArray().controls[index]['controls'].sibling_nis.patchValue(null);
      this.siblingsFormArray().controls[index]['controls'].year_level_id.patchValue(null);
      this.siblingsFormArray().controls[index]['controls'].gender.patchValue(null);
      this.siblingsFormArray().controls[index]['controls'].date_of_birth.patchValue(null);
      this.siblingsFormArray().controls[index]['controls'].date_of_birth_label.patchValue(null);
      this.siblingsFormArray().controls[index]['controls'].place_of_birth.patchValue(null);
    }
  }

  onChangeStudentSibling(studentData, index: number) {
    if (studentData) {
      this.siblingsFormArray().controls[index].patchValue({
        sibling_name: studentData.student_name,
        sibling_nis: studentData.nis,
        year_level_id: studentData.enroll_year_level_id,
        gender: studentData.gender,
        place_of_birth: studentData.place_of_birth,
        date_of_birth: studentData.date_of_birth,
        date_of_birth_label: moment(new Date(studentData.date_of_birth)).format('MMM, DD YYYY'),
      });
    } else {
      this.siblingsFormArray().controls[index].patchValue({
        sibling_name: null,
        sibling_nis: null,
        year_level_id: null,
        gender: null,
        place_of_birth: null,
        date_of_birth: null,
        date_of_birth_label: null,
      });
    }
  }

  onChangeDate(item, index): void {
    this.siblingsFormArray().controls[index].patchValue({
      date_of_birth: new Date(item).toISOString(),
      date_of_birth_label: moment(new Date(item)).format('MMM, DD YYYY'),
    });
  }

  onClickNext(siblingForm: FormGroupDirective) {
    this.onNext.emit(true);
  }

  onClickPrev() {
    this.onPrev.emit(null);
  }
}
