import {
  Component,
  OnInit,
  ChangeDetectionStrategy,
  ViewChild,
  Input,
  Output,
  EventEmitter,
  ChangeDetectorRef,
} from '@angular/core';
import {FormArray, FormControl, FormGroup, Validators} from '@angular/forms';
import {SurveyModel} from '../../../../../@core/data/survey';
import {SurveyService} from '../../../../../@core/api/survey.service';
import {NbToastrService} from '@nebular/theme';
import {ActivatedRoute, Router} from '@angular/router';
import {CkeditorService} from '../../../../../@core/utils/ckeditor.service';
import {code} from '../../../../../@core/data/code';

@Component({
  selector: 'skr-survey-edit-users-form',
  templateUrl: './survey-edit-users-form.component.html',
  styleUrls: ['./survey-edit-users-form.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SurveyEditUsersFormComponent implements OnInit {

  @ViewChild('selectRoles') selectRoles;

  @Input()
  userEditForm: FormGroup;

  @Output()
  userEditFormChange = new EventEmitter<FormGroup>();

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
  selectedStudent = [];
  selectedParent = [];
  selectedStaff = [];
  getRoles = [];
  selectAcademic = false;
  selectSchoolLevel = false;
  error = null;
  surveyId = null;
  data: SurveyModel;
  subscriber = {
    staff_table: null,
    student_list: null,
    parent_list: null,
    year_level_filter: null,
  };
  loading = {
    get_year_level: false,
    table_detail: false,
    student_table: false,
    parent_table: false,
    staff_table: false,
    get_detail: false,
    delete: false,
  };
  staffTable: Array<SurveyModel> = [];
  studentTable: Array<SurveyModel> = [];
  parentTable: Array<SurveyModel> = [];
  yearLevel: Array<SurveyModel> = [];
  params = {
    academic_year: null,
    school_level_id: null,
    school_location_id: null,
    student_year: null,
    parent_year: null,
  };
  index = [];
  roleStudent = null;
  roleParent = null;
  roleStaff = null;
  selectedRoles = [];
  studentDetail = [];
  parentDetail = [];
  staffDetail = [];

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
    this.initUserEditForm();
    this.getParams();

    this.userEditForm.statusChanges
      .subscribe(res => {
        this.userEditFormChange.emit(this.userEditForm);
      });
  }

  initUserEditForm() {
    this.userEditForm = new FormGroup({
      'academic_year': new FormControl(null),
      'period_id': new FormControl(null),
      'school_level_name': new FormControl(null),
      'roles': new FormControl([], Validators.required),
      'student': new FormControl([]),
      'parent': new FormControl([]),
      'staff': new FormControl([]),
    });
  }

  getParams(): void {
    this.route.params.subscribe(params => {
      this.surveyId = params.survey_id;
      this.getDetail();
    });
  }

  getDetail() {
    this.loading.get_detail = true;
    this.surveyService
      .surveyDetail(this.surveyId)
      .subscribe( res => {
          if (res.status) {
            this.data = res.data;

            this.params.academic_year = this.data.survey.academic_year;
            this.params.school_level_id = this.data.survey.school_level_id;
            this.params.school_location_id = this.data.survey.school_location_id;

            this.userEditForm.patchValue({
              academic_year: this.data.survey.academic_year,
              school_level_name: this.data.survey.school_short_name,
            });

            if (this.data.role.student === 'Student') {
              this.roleStudent = 'Student';
              this.selectedRoles.push('Student');
              this.studentDetail = this.data.user.student;
              this.params.school_level_id = +this.data.survey.school_level_id;
              this.params.school_location_id = this.data.survey.school_location_id;
              this.getStudent(this.params);
            }

            if (this.data.role.parent === 'Parent') {
              this.roleParent = 'Parent';
              this.selectedRoles.push('Parent');
              this.parentDetail = this.data.user.parent;
              this.params.school_level_id = +this.data.survey.school_level_id;
              this.params.school_location_id = this.data.survey.school_location_id;
              this.getParent(this.params);
            }

            if (this.data.role.staff === 'Staff') {
              this.roleStaff = 'Staff';
              this.selectedRoles.push('Staff');
              this.staffDetail = this.data.user.staff;
              this.params.school_level_id = +this.data.survey.school_level_id;
              this.params.school_location_id = this.data.survey.school_location_id;
              this.getStaff(this.params);
            }

            this.userEditForm.controls['roles'].setValue(this.selectedRoles);

            this.getYearLevel(this.params);

          } else {
            this.toastr.danger(res.message, 'Error');
          }
          this.loading.get_detail = false;
          this.ref.detectChanges();
        },
        (error) => {
          this.loading.get_detail = false;
          this.error = code.error.internal_server_error;
          this.toastr.danger(this.error, 'Error');
        });
  }

  onChangeAcademicYear(item) {
    this.userEditForm.controls['academic_year'].markAsTouched();
    this.userEditForm.controls['academic_year'].setValue(item ? item.academic_year : null);
    this.userEditForm.controls['period_id'].setValue(item ? item.period_id : null);
    this.selectedRoles = [];
    this.selectRoles.handleClearClick();
    this.selectAcademic = true;
  }

  onChangeRole(item) {
    if (item) {
      this.selectedRoles = item.map(c => c.value);
      this.userEditForm.controls['roles'].setValue(this.selectedRoles);
    }
  }

  getStaff(params: any) {
    this.loading.staff_table = true;

    if (this.subscriber.staff_table) {
      this.subscriber.staff_table.unsubscribe();
    }

    this.subscriber.staff_table = this.surveyService.staffTable(params)
      .subscribe(res => {
        if (res.status) {
          res.data = res.data.filter( x => ! this.staffDetail.filter( y => y.user_uuid === x.user_uuid).length);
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
    this.loading.table_detail = true;
    this.studentTable = [];

    if (this.subscriber.student_list) {
      this.subscriber.student_list.unsubscribe();
    }

    this.subscriber.student_list = this.surveyService.studentTable(params)
      .subscribe(res => {
        if (res.status) {
          res.data = res.data.filter( x => ! this.studentDetail.filter( y => y.user_uuid === x.user_uuid).length);
          this.studentTable.splice(0);
          this.studentTable.push(...res.data);
          this.loading.student_table = false;
          this.loading.table_detail = false;
        }
        this.ref.detectChanges();
      }, error => {
        this.loading.student_table = false;
        this.loading.table_detail = false;
        this.toastr.danger(code.error.internal_server_error, 'Error');
        this.ref.detectChanges();
      });

  }

  getParent(params: any) {
    this.loading.parent_table = true;
    this.loading.table_detail = true;
    this.parentTable = [];

    if (this.subscriber.parent_list) {
      this.subscriber.parent_list.unsubscribe();
    }

    this.subscriber.parent_list = this.surveyService.parentTable(params)
      .subscribe(res => {
        if (res.status) {
          res.data = res.data.filter( x => ! this.parentDetail.filter( y => y.user_uuid === x.user_uuid).length);
          this.parentTable.splice(0);
          this.parentTable.push(...res.data);
          this.loading.parent_table = false;
          this.loading.table_detail = false;
        }
        this.ref.detectChanges();
      }, error => {
        this.loading.parent_table = false;
        this.loading.table_detail = false;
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

  onChangeStudentYear(item) {
    this.params.student_year = null;
    this.params.student_year = item.year_level_id;

    this.getStudent(this.params);

    this.ref.detectChanges();
  }

  onChangeParentYear(item) {
    this.params.parent_year = null;
    this.params.parent_year = item.year_level_id;

    this.getParent(this.params);

    this.ref.detectChanges();
  }

  onSelectStudent(item) {
    for (const i in this.studentTable) {
      if (this.studentTable[i]) {
        let changed = false;
        for (const selected of item.selected) {
          if (selected.user_id === this.studentTable[i].user_id) {
            this.studentTable[i].checked = true;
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

    this.userEditForm.controls['student'].setValue(this.studentTable);
  }

  onSelectStaff(item) {
    for (const i in this.staffTable) {
      if (this.staffTable[i]) {
        let changed = false;
        for (const selected of item.selected) {
          if (selected.user_id === this.staffTable[i].user_id) {
            this.staffTable[i].checked = true;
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

    this.userEditForm.controls['staff'].setValue(this.staffTable);
  }

  onSelectParent(item) {
    for (const i in this.parentTable) {
      if (this.parentTable[i]) {
        let changed = false;
        for (const selected of item.selected) {
          if (selected.user_id === this.parentTable[i].user_id) {
            this.parentTable[i].checked = true;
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
    this.userEditForm.controls['parent'].setValue(this.parentTable);
  }

  onClickGetUser(event) {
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

  onRemoveUser(id, role: string): void {
    this.loading.delete = true;

    if (role === 'STUDENT') {
      this.surveyService.surveyDeleteUser(id)
        .subscribe(res => {
          if (res.status) {
            const index = this.studentDetail.findIndex(i => i.user_id === id);

            if (index !== -1) {
              this.studentDetail.splice(index, 1);
              this.toastr.success(code.success.data_deleted, 'Success');
            }

            this.getStudent(this.params);
          } else {
            this.toastr.danger(res.message, 'Error');
          }
          this.loading.delete = false;
        }, error => {
          this.toastr.danger(code.error.internal_server_error, 'Error');
          this.loading.delete = false;
        });
    } else if (role === 'PARENT') {
      this.surveyService.surveyDeleteUser(id)
        .subscribe(res => {
          if (res.status) {
            const index = this.parentDetail.findIndex(i => i.user_id === id);

            if (index !== -1) {
              this.parentDetail.splice(index, 1);
              this.toastr.success(code.success.data_deleted, 'Success');
            }

            this.getParent(this.params);
          } else {
            this.toastr.danger(res.message, 'Error');
          }
          this.loading.delete = false;
        }, error => {
          this.toastr.danger(code.error.internal_server_error, 'Error');
          this.loading.delete = false;
        });
    } else if (role === 'STAFF') {
      this.surveyService.surveyDeleteUser(id)
        .subscribe(res => {
          if (res.status) {
            const index = this.staffDetail.findIndex(i => i.user_id === id);

            if (index !== -1) {
              this.staffDetail.splice(index, 1);
              this.toastr.success(code.success.data_deleted, 'Success');
            }

            this.getStaff(this.params);
          } else {
            this.toastr.danger(res.message, 'Error');
          }
          this.loading.delete = false;
        }, error => {
          this.toastr.danger(code.error.internal_server_error, 'Error');
          this.loading.delete = false;
        });
    }
  }

  onClickPrev() {
    this.onPrev.emit(null);
  }

  onClickNext() {
    this.onNext.emit(true);
  }

}
