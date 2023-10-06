import {ChangeDetectionStrategy, Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {FormArray, FormBuilder, FormControl, FormGroup, FormGroupDirective, Validators} from '@angular/forms';
import {NbDateService} from '@nebular/theme';

@Component({
  selector: 'skr-school-history-form',
  templateUrl: './school-history-form.component.html',
  styleUrls: ['./school-history-form.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SchoolHistoryFormComponent implements OnInit {

  loading = false;

  @Output()
  onNext = new EventEmitter();

  @Output()
  onPrev = new EventEmitter();

  @Input()
  schoolHistoryFormGroup: FormGroup;
  @Output()
  schoolHistoryFormGroupChange = new EventEmitter<FormGroup>();

  lengthOfStudentSchoolHistoryForm = 0;
  disabled: boolean;
  isLoading: boolean;
  disabledMinus: boolean;

  min: Date;
  max: Date;

  constructor(
    private fb: FormBuilder,
    protected dateService: NbDateService<Date>,
  ) {
    this.min = this.dateService.addYear(this.dateService.today(), -1000);
    this.max = this.dateService.addYear(this.dateService.today(), 1000);
  }

  ngOnInit(): void {
    this.disabledMinus = true;

    this.schoolHistoryFormGroup = new FormGroup({
      histories: new FormArray([]),
    });

    this.schoolHistoryFormGroup.statusChanges.subscribe(res => {
      this.schoolHistoryFormGroupChange.emit(this.schoolHistoryFormGroup);
    });

    this.isLoading = false;
  }

  getSchoolHistoriesFormArray(): FormArray {
    return this.schoolHistoryFormGroup.controls['histories'] as FormArray;
  }

  popData(lastIndex) {
    if (this.getSchoolHistoriesFormArray().length > 0) {
      this.disabledMinus = false;
      this.lengthOfStudentSchoolHistoryForm--;
      this.getSchoolHistoriesFormArray().removeAt(parseInt(lastIndex, 10) - 1);
      this.lengthOfStudentSchoolHistoryForm = this.getSchoolHistoriesFormArray().length;
    }
    if (this.getSchoolHistoriesFormArray().length === 0) this.disabledMinus = true;
    this.disabled = false;
  }

  pushData() {
    this.lengthOfStudentSchoolHistoryForm++;
    if (this.lengthOfStudentSchoolHistoryForm > 0) this.disabledMinus = false;
    if (this.lengthOfStudentSchoolHistoryForm === 5) {
      this.disabled = true;
    }

    this.getSchoolHistoriesFormArray().push(this.newSchoolHistory());
    this.lengthOfStudentSchoolHistoryForm = this.getSchoolHistoriesFormArray().length;
  }

  newSchoolHistory(): FormGroup {
    return new FormGroup({
      school_name: new FormControl(null, {}),
      school_address: new FormControl(null, {}),
      school_contact: new FormControl(null, {
        validators: Validators.pattern('^[0-9]*$'),
      }),
      last_school_grade: new FormControl(null, {}),
      school_year_enrolled: new FormControl(null, {
        validators: Validators.pattern('^[0-9]*$'),
      }),
      school_year_withdrawn: new FormControl(null, {
        validators: Validators.pattern('^[0-9]*$'),
      }),
      school_enroll_status: new FormControl(null, {}),
      place_of_student_sttb: new FormControl(null, {
        validators: Validators.required,
      }),
      date_of_student_sttb: new FormControl(null, {
        validators: Validators.required,
      }),
      school_level_id: new FormControl(null, {}),
    });
  }

  onClickNext(schoolHistoryForm: FormGroupDirective) {
    this.onNext.emit(true);
  }

  onClickPrev() {
    this.onPrev.emit(null);
  }
}
