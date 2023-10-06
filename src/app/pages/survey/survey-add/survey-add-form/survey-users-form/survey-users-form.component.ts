import {
  Component,
  OnInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  ViewChild,
  Input,
  Output,
  EventEmitter,
} from '@angular/core';
import {SurveyService} from '../../../../../@core/api/survey.service';
import {NbToastrService} from '@nebular/theme';
import {ActivatedRoute, Router} from '@angular/router';
import {CkeditorService} from '../../../../../@core/utils/ckeditor.service';
import {FormArray, FormControl, FormGroup, Validators} from '@angular/forms';
import {SurveyModel} from '../../../../../@core/data/survey';
import {code} from '../../../../../@core/data/code';
import {PageParam} from '../../../../../@core/data/page';
import {SortDirection} from '@swimlane/ngx-datatable';

@Component({
  selector: 'skr-survey-users-form',
  templateUrl: './survey-users-form.component.html',
  styleUrls: ['./survey-users-form.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SurveyUsersFormComponent implements OnInit {

  @ViewChild('usersStudentTable') tableStudent;
  @ViewChild('usersParentTable') tableParent;
  @ViewChild('selectRoles') selectRoles;

  @Input()
  userForm: FormGroup;

  @Output()
  userFormChange = new EventEmitter<FormGroup>();

  @Output()
  onNext = new EventEmitter();

  @Output()
  onPrev = new EventEmitter();

  roles = [
    {
      label: 'Student',
      value: 'Student',
    },
    {
      label: 'Parent',
      value: 'Parent',
    },
    {
      label: 'Staff',
      value: 'Staff',
    },
  ];
  students = [];
  selectedStudent = [];
  parents = [];
  selectedParent = [];
  staff = [];
  selectedStaff = [];
  paramForm: FormGroup;
  selectedRoles = [];
  selectedLevel = [];
  selectedLocation = [];
  getUser = false;
  selectAcademic = false;
  selectSchoolLevel = false;
  selectRole = false;
  error = null;
  subscriber = {
    staff_table: null,
    student_list: null,
    parent_list: null,
    year_level_filter: null,
  };
  loading = {
    get_year_level: false,
    student_table: false,
    parent_table: false,
    staff_table: false,
  };
  staffTable: Array<SurveyModel> = [];
  studentTable: Array<SurveyModel> = [];
  parentTable: Array<SurveyModel> = [];
  yearLevel: Array<SurveyModel> = [];
  params = {
    academic_year: null,
    school_level_id: [],
    school_location_id: [],
    student_year: null,
    parent_year: null,
  };
  index = [];

  constructor(
    private surveyService: SurveyService,
    private ref: ChangeDetectorRef,
    private toastr: NbToastrService,
    private router: Router,
    private route: ActivatedRoute,
    public ckeditorService: CkeditorService,
  ) { }

  displayCheckStudent(row) {
    return null;
  }

  displayCheckParent(row) {
    return null;
  }

  displayCheckStaff(row) {
    return null;
  }

  ngOnInit(): void {
    this.initUserForm();

    this.userForm.statusChanges
      .subscribe(res => {
        this.userFormChange.emit(this.userForm);
      });
  }

  initUserForm() {
    this.userForm = new FormGroup({
      'academic_year': new FormControl(null, Validators.required),
      'period_id': new FormControl(null),
      'school_level_id': new FormControl([], Validators.required),
      'school_location_id': new FormControl([], Validators.required),
      'students': new FormControl([]),
      'parents': new FormControl([]),
      'staffs': new FormControl([]),
    });
  }

  onChangeAcademicYear(item) {
    this.userForm.controls['academic_year'].markAsTouched();
    this.userForm.controls['academic_year'].setValue(item ? item.academic_year : null);
    this.userForm.controls['period_id'].setValue(item ? item.period_id : null);
    this.params.academic_year = this.userForm.get('academic_year').value;
    this.selectedRoles = [];
    this.selectRoles.handleClearClick();
    this.selectAcademic = true;
  }

  onChangeSchoolLevelAndLocation(item) {
    this.userForm.controls['school_level_id'].markAsTouched();
    this.userForm.controls['school_level_id'].setValue(item ? item.map(i => i.school_level_id) : []);
    this.userForm.controls['school_location_id'].setValue(item ? item.map(i => i.school_location_id) : []);
    this.params.school_level_id = this.userForm.get('school_level_id').value;
    this.params.school_location_id = this.userForm.get('school_location_id').value;
    this.selectSchoolLevel = true;
    this.getUser = false;
  }

  onChangeRole(item) {
    this.ref.detectChanges();
    if (item) {
      this.selectedRoles = item.map(c => c.value);
    }
    this.getUser = false;
  }

  getStaff(params: any) {
    this.loading.staff_table = true;

    if (this.subscriber.staff_table) {
      this.subscriber.staff_table.unsubscribe();
    }

    this.subscriber.staff_table = this.surveyService.staffTable(params)
      .subscribe(res => {
        if (res.status) {
          this.staffTable.push(...res.data);
          this.loading.staff_table = false;
        }
        this.ref.detectChanges();
      }, error => {
        this.loading.staff_table = false;
        this.toastr.danger(code.error.internal_server_error, 'Error');
        this.ref.detectChanges();
      });

  }

  getStudent(params: any) {
    this.loading.student_table = true;
    this.studentTable = [];

    if (this.subscriber.student_list) {
      this.subscriber.student_list.unsubscribe();
    }

    this.subscriber.student_list = this.surveyService.studentTable(params)
      .subscribe(res => {
        if (res.status) {
          this.studentTable.splice(0);
          this.studentTable.push(...res.data);
          this.loading.student_table = false;
        }
        this.ref.detectChanges();
      }, error => {
        this.loading.student_table = false;
        this.toastr.danger(code.error.internal_server_error, 'Error');
        this.ref.detectChanges();
      });

  }

  getParent(params: any) {
    this.loading.parent_table = true;
    this.parentTable = [];

    if (this.subscriber.parent_list) {
      this.subscriber.parent_list.unsubscribe();
    }

    this.subscriber.parent_list = this.surveyService.parentTable(params)
      .subscribe(res => {
        if (res.status) {
          this.parentTable.splice(0);
          this.parentTable.push(...res.data);
          this.loading.parent_table = false;
        }
        this.ref.detectChanges();
      }, error => {
        this.loading.parent_table = false;
        this.toastr.danger(code.error.internal_server_error, 'Error');
        this.ref.detectChanges();
      });
  }

  getYearLevel(params: any) {
    this.loading.get_year_level = true;

    if (this.subscriber.year_level_filter) {
      this.subscriber.year_level_filter.unsubscribe();
    }

    this.subscriber.year_level_filter = this.surveyService.getYearLevel(params)
      .subscribe(res => {
        if (res.status) {
          this.yearLevel = res.data;
        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading.get_year_level = false;
      }, error => {
        this.loading.get_year_level = false;
      });
  }

  onSelectStudent(item) {
    this.selectedStudent = [];
    for (const i in this.studentTable) {
      if (this.studentTable[i]) {
        let changed = false;
        for (const selected of item.selected) {
          if (selected.user_id === this.studentTable[i].user_id) {
            this.studentTable[i].checked = true;
            this.selectedStudent.push(this.studentTable[i]);
            changed = true;
          }
        }
        if (changed === false) {
          this.studentTable[i].checked = false;
        }
      }
    }


    for (const i in this.studentTable) {
      if (this.studentTable[i].checked !== true) {
        this.studentTable[i].checked = false;
      }
    }

    this.userForm.controls['students'].setValue(this.studentTable);
  }

  onSelectStaff(item) {
    this.selectedStaff = [];
    for (const i in this.staffTable) {
      if (this.staffTable[i]) {
        let changed = false;
        for (const selected of item.selected) {
          if (selected.user_id === this.staffTable[i].user_id) {
            this.staffTable[i].checked = true;
            this.selectedStaff.push(this.staffTable[i]);
            changed = true;
          }
        }
        if (changed === false) {
          this.staffTable[i].checked = false;
        }
      }
    }

    for (const i in this.staffTable) {
      if (this.staffTable[i].checked !== true) {
        this.staffTable[i].checked = false;
      }
    }

    this.userForm.controls['staffs'].setValue(this.staffTable);
  }

  onSelectParent(item) {
    this.selectedParent = [];
    for (const i in this.parentTable) {
      if (this.parentTable[i]) {
        let changed = false;
        for (const selected of item.selected) {
          if (selected.user_id === this.parentTable[i].user_id) {
            this.parentTable[i].checked = true;
            this.selectedParent.push(this.parentTable[i]);
            changed = true;
          }
        }
        if (changed === false) {
          this.parentTable[i].checked = false;
        }
      }
    }

    for (const i in this.parentTable) {
      if (this.parentTable[i].checked !== true) {
        this.parentTable[i].checked = false;
      }
    }
    this.userForm.controls['parents'].setValue(this.parentTable);
  }

  onClickGetUser(event) {
    if (event) {
      this.getUser = true;
    }

    this.getYearLevel(this.params);
    this.selectedStudent = [];
    this.selectedStaff = [];
    this.selectedParent = [];

    for (const role of this.selectedRoles) {
      if (role === 'Staff') {
        this.staffTable.splice(0, this.staffTable.length);
        this.getStaff(this.params);
      }

      if (role === 'Student') {
        this.studentTable.splice(0, this.studentTable.length);
        this.getStudent(this.params);
      }

      if (role === 'Parent') {
        this.parentTable.splice(0, this.parentTable.length);
        this.getParent(this.params);
      }
    }
  }

  onChangeStudentYear(item) {
    this.params.student_year = null;
    this.params.student_year = item.year_level_id;

    this.getStudent(this.params);
  }

  onChangeParentYear(item) {
    this.params.parent_year = null;
    this.params.parent_year = item.year_level_id;

    this.getParent(this.params);

  }

  onClickPrev() {
    this.onPrev.emit(null);
  }

  onClickNext() {
    this.onNext.emit(true);
  }
}
