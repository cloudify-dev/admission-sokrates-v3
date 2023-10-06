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
import {NbDateService, NbToastrService} from '@nebular/theme';
import {code} from '../../../../../../@core/data/code';
import {TranslateService} from '@ngx-translate/core';

@Component({
  selector: 'skr-student-data-edit-form-school-history',
  templateUrl: './school-history-edit.component.html',
  styleUrls: ['./school-history-edit.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StudentDataFormEditSchoolHistoryComponent implements OnInit {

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
  deletedSchoolHistories = [];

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
    this.disabledMinus = true;
    this.schoolHistoryFormGroup = new FormGroup({
      histories: new FormArray([]),
    });

    this.id = Number(this.route.snapshot.paramMap.get('id'));

    this.getSchoolHistories();

    this.schoolHistoryFormGroup.statusChanges.subscribe(res => {
      this.schoolHistoryFormGroupChange.emit(this.schoolHistoryFormGroup);
    });

    this.loading.init = false;
  }

  getSchoolHistories() {
    this.loading.init = true;
    this.studentDataService.studentSchoolHistoryDetail(this.id)
      .subscribe(response => {
        if (response.status) {
          const dataSchoolHistory = response.data;
          for (let i = 0; i < dataSchoolHistory.length; i++) {
            this.lengthOfStudentSchoolHistoryForm++;
            if (this.lengthOfStudentSchoolHistoryForm > 0) this.disabledMinus = false;
            if (this.lengthOfStudentSchoolHistoryForm === 5) {
              this.disabled = true;
            }

            this.getSchoolHistoriesFormArray().push(new FormGroup({
              school_history_id:  new FormControl(dataSchoolHistory[i] ? +dataSchoolHistory[i].school_history_id : null, {}),
              school_name: new FormControl(dataSchoolHistory[i] ? dataSchoolHistory[i].school_name : null, {}),
              school_address: new FormControl(dataSchoolHistory[i] ? dataSchoolHistory[i].school_address : null, {}),
              school_contact: new FormControl(dataSchoolHistory[i] ? dataSchoolHistory[i].school_contact : null, {}),
              last_school_grade: new FormControl(dataSchoolHistory[i] ? dataSchoolHistory[i].last_school_grade : null, {}),
              school_year_enrolled: new FormControl(dataSchoolHistory[i] ? dataSchoolHistory[i].school_year_enrolled : null, {}),
              school_year_withdrawn: new FormControl(dataSchoolHistory[i] ? dataSchoolHistory[i].school_year_withdrawn : null, {}),
              school_enroll_status: new FormControl(dataSchoolHistory[i] ? dataSchoolHistory[i].school_enroll_status : null, {}),
              place_of_student_sttb: new FormControl(dataSchoolHistory[i] ?
                dataSchoolHistory[i].place_of_student_sttb : null, {
                validators: Validators.required,
              }),
              date_of_student_sttb: new FormControl(dataSchoolHistory[i] ?
                new Date(dataSchoolHistory[i].end_date) : null, {
                validators: Validators.required,
              }),
              school_level_id: new FormControl(dataSchoolHistory[i] ? dataSchoolHistory[i].school_level_id : null, {}),
            }));
            this.lengthOfStudentSchoolHistoryForm = this.getSchoolHistoriesFormArray().length;
          }
        } else {
          this.error = response.message;
          this.toastr.danger(response.message);
        }
        this.loading.init = false;
        this.ref.detectChanges();
      }, error => {
        this.loading.init = false;
        this.error = code.error.internal_server_error;
        this.toastr.danger(code.error.internal_server_error, code.error.error);
      });
  }

  getSchoolHistoriesFormArray(): FormArray {
    return this.schoolHistoryFormGroup.controls['histories'] as FormArray;
  }

  popData(lastIndex) {
    if (this.getSchoolHistoriesFormArray().length > 0) {
      this.deletedSchoolHistories.push(this.getSchoolHistoriesFormArray().at(parseInt(lastIndex, 10) - 1).value);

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
      school_history_id:  new FormControl(null, {}),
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
    if (this.router.url === '/pages/student/student-data/' + this.id + '/school-history-edit') {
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

    const data = {
      deleted_school_histories: this.deletedSchoolHistories,
      created_school_histories: form.value.histories,
    };

    this.studentDataService.studentSchoolHistoryUpdate(
      this.id,
      data,
    )
      .subscribe(response => {
        if (response.status) {
          this.loading.save = false;
          this.translateService.get('student_data.menu')
            .subscribe(text => {
              this.toastr.success(text.edit_school_history, code.success.success, {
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
