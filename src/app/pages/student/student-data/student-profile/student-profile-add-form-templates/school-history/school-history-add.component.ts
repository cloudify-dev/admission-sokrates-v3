import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {FormArray, FormControl, FormGroup, Validators} from '@angular/forms';
import {StudentDataService} from '../../../../../../@core/api/student-data.service';
import {code} from '../../../../../../@core/data/code';
import {NbDateService, NbToastrService} from '@nebular/theme';
import {TranslateService} from '@ngx-translate/core';

@Component({
  selector: 'skr-student-data-add-form-school-history',
  templateUrl: './school-history-add.component.html',
  styleUrls: ['./school-history-add.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})

export class StudentDataFormAddSchoolHistoryComponent implements OnInit {

  @Input()
  schoolHistoryFormGroup: FormGroup;

  @Output()
  schoolHistoryFormGroupChange = new EventEmitter<FormGroup>();

  schoolHistory: FormArray;
  id: number;
  error = null;

  lengthOfStudentSchoolHistoryForm = 0;
  disabled: boolean;
  disabledMinus: boolean;

  loading = {
    init: false,
    save: false,
  };

  min: Date;
  max: Date;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private toastr: NbToastrService,
    private studentDataService: StudentDataService,
    private ref: ChangeDetectorRef,
    private translateService: TranslateService,
    protected dateService: NbDateService<Date>,
  ) {
    this.min = this.dateService.addYear(this.dateService.today(), -1000);
    this.max = this.dateService.addYear(this.dateService.today(), 1000);
  }

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.disabledMinus = true;

    this.schoolHistoryFormGroup = new FormGroup({
      histories: new FormArray([this.newSchoolHistory()]),
    });

    this.schoolHistoryFormGroup.statusChanges.subscribe(res => {
      this.schoolHistoryFormGroupChange.emit(this.schoolHistoryFormGroup);
    });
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

  onChangeSchoolLevelRelation(item, index) {
    this.getSchoolHistoriesFormArray().controls[index]['controls'].school_level_id.setValue(item ? +item.school_level_id : null);
  }

  onClickBack() {
    if (this.router.url === '/pages/student/student-data/' + this.id + '/school-history-add') {
      this.router.navigate(['pages/student/student-data', this.id, 'profile']);
    } else {
      this.router.navigate(['pages/student/my-profile']);
    }
  }

  onSubmit(form) {
    this.loading.save = true;

    // tampilan datepicker itu 13 mei, tapi value sebenarnya itu somehow jadi 12 mei --> ngebug
    // validasi datepicker, yang kesave biar +1 hari
    form.value.histories.forEach(schoolHistory => {
      const dateOfStudentSttb = new Date(schoolHistory.date_of_student_sttb);
      schoolHistory.date_of_student_sttb = new Date(dateOfStudentSttb.setMinutes(dateOfStudentSttb.getMinutes() - dateOfStudentSttb.getTimezoneOffset())).toISOString();
    });

    this.studentDataService.studentSchoolHistoryCreate({
      student_id: this.id,
      student_school_histories: form.value.histories,
    })
      .subscribe(response => {
        if (response.status) {
          this.loading.save = false;
          this.translateService.get('student_data.menu')
            .subscribe(text => {
              this.toastr.success(text.add_school_history, code.success.success, {
                destroyByClick: true,
                duration: 2000,
                icon: 'checkmark-circle-outline',
              });
              this.onClickBack();
            });
        } else {
          this.loading.save = false;
          this.error = response.message;
          this.toastr.danger(response.message);
        }
        this.loading.save = false;
        this.ref.detectChanges();
      }, error => {
        this.loading.save = false;
        this.error = code.error.internal_server_error;
        this.toastr.danger(code.error.internal_server_error, code.error.error);
      });
  }
}
