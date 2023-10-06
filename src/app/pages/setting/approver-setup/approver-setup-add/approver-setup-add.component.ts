import { Component, OnInit } from '@angular/core';
import {FormControl, FormGroup, FormArray, Validators} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NbToastrService } from '@nebular/theme';
import {AuthService} from '../../../../@core/api/auth.service';
import {SettingService} from '../../../../@core/api/setting.service';
import {code} from '../../../../@core/data/code';

@Component({
  selector: 'skr-approver-setup-add',
  templateUrl: './approver-setup-add.component.html',
  styleUrls: ['./approver-setup-add.component.scss'],
})
export class ApproverSetupAddComponent implements OnInit {

  error = null;
  otherForm = {
    academic_year: null,
    angkatan: null,
    period_id: null,
    school_location_id: null,
    school_level: null,
    subject_name: null,
    year_level_name: null,
    kkm_type: null,
  };

  form: FormGroup;
  module = [];
  role = [];

  user = [];

  school_location_id = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private toastr: NbToastrService,
    private authService: AuthService,
    private settingService: SettingService,
  ) {
    this.form = new FormGroup({
      academic_year: new FormControl(null, Validators.required),
      period_id: new FormControl(null, Validators.required),
      period_name: new FormControl(null, Validators.required),
      approver_setup_id: new FormControl(null, Validators.required),
      school_level_id: new FormControl(null, Validators.required),
      school_location_id:  new FormControl(null, Validators.required),
      year_level_id: new FormArray([], Validators.required),
      pathway_id: new FormArray([], Validators.required),
      role_id: new FormControl({value: null, disabled: true}, Validators.required),
      user_id: new FormControl({value: null, disabled: true}, Validators.required),
    });
   }

  ngOnInit() {
    this.getApproverList();
    this.getRoleList();
  }
  
  getApproverList() {
    this.settingService.approverList().subscribe((res) => {
      if (res.status) {
        this.module = res.data;
      }
    }, () => {
      this.toastr.danger('Internal Server Error', code.error.error);
    });
  }
  getRoleList() {
    this.authService.roleList().subscribe((res) => {
      if (res.status) {
        this.role = res.data;
      }
    }, () => {
      this.toastr.danger('Internal Server Error', code.error.error);
    });
  }
  getUserList(roleId: number) {
    // console.log(this.form.controls['school_location_id'].value)
    this.authService.userList(roleId, this.form.controls['school_location_id'].value).subscribe((res) => {
      if (res.status) {
        this.user = res.data;
      }
    }, () => {
      this.toastr.danger('Internal Server Error', code.error.error);
    });
  }

  onChangeAcademicYear(item) {
    // console.log(item)
    this.form.controls['academic_year'].setValue(item ? item.academic_year : null);
    this.form.controls['period_id'].setValue(item ? item.period_id : null);

    this.otherForm.period_id = (item ? item.period_id : null);
    this.form.controls['period_name'].setValue(item ? item.period_name : null);

    this.otherForm.angkatan = (item ? item.angkatan : null);

    this.otherForm.school_location_id = null;
    this.form.controls['school_level_id'].setValue(null);
    this.form.controls['year_level_id'].setValue([]);
    this.form.controls['role_id'].setValue(null);
    this.form.controls['user_id'].setValue(null);

    this.form.controls['role_id'].disable();
    this.form.controls['user_id'].disable();

  }

  onChangeSchoolLevelAndLocation(item) {
    // console.log(item)
    this.otherForm.school_location_id = (item ? item.school_location_id : null);

    this.form.controls['school_level_id'].setValue(item ? item.school_level_id : null);
    this.form.controls['school_location_id'].setValue(item ? item.school_location_id : null);

    this.form.controls['year_level_id'].setValue([]);
    this.form.controls['role_id'].setValue(null);
    this.form.controls['user_id'].setValue(null);

    this.form.controls['role_id'].disable();
    this.form.controls['user_id'].disable();

  }

  onChangeYearLevel(item) {
    // console.log(item)
    const itemContainer = new FormArray([]);
    (<FormArray>this.form.controls['year_level_id']).clear();
    if (item)
    item.forEach(i => {
      (<FormArray>this.form.get('year_level_id')).push(new FormControl(i.year_level_id));
    });

    (<FormArray>this.form.controls['pathway_id']).clear();
    if (item)
      item.forEach(i => {
        (<FormArray>this.form.get('pathway_id')).push(new FormControl(i.pathway_id));
      });

    // console.log(this.form.value)

    this.form.controls['role_id'].setValue(null);
    this.form.controls['user_id'].setValue(null);

    if (this.form.controls['year_level_id'].value.length < 1) {
      this.form.controls['role_id'].disable();
    }  else {
      this.form.controls['role_id'].enable();
    }
    this.form.controls['user_id'].disable();

  }

  onChangeRole(item) {
    this.form.controls['role_id'].setValue(item ? item.role_id : null);
    this.getUserList(this.form.controls['role_id'].value);
    this.form.controls['user_id'].setValue(null);
    this.form.controls['user_id'].enable();

  }
  onChangeUser(item) {
    this.form.controls['user_id'].setValue(item ? item.user_id : null);
  }

  onSubmit(): void {
    // console.log(this.form.value)
    this.settingService.approverSetupAdd(this.form.value).subscribe((res) => {
      if (res.status) {
        // console.log(res.data)
        this.toastr.success('Add Data Saved', 'Success');
        this.router.navigate(['../'], {relativeTo: this.route});
      }
    }, () => {
      this.toastr.danger('Internal Server Error', code.error.error);
    });
  }

}
