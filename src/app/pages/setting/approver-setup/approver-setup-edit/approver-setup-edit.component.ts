import {ChangeDetectorRef, Component, OnInit} from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NbToastrService } from '@nebular/theme';
import {code} from '../../../../@core/data/code';
import {AuthService} from '../../../../@core/api/auth.service';
import {SettingService} from '../../../../@core/api/setting.service';

@Component({
  selector: 'skr-approver-setup-edit',
  templateUrl: './approver-setup-edit.component.html',
  styleUrls: ['./approver-setup-edit.component.scss'],
})
export class ApproverSetupEditComponent implements OnInit {

  approverSetupSettingId = null;
  error = null;
  form: FormGroup;
  period = ['Genap', 'Ganjil'];

  module = [];
  user = [];
  role = [];
  approver;
  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private toastr: NbToastrService,
    private authService: AuthService,
    private settingService: SettingService,
    private cd: ChangeDetectorRef,
  ) {
    this.form = new FormGroup({
      academic_year: new FormControl(null),
      period_name: new FormControl({value: null, disabled: true}),
      approver_setup_id: new FormControl({value: null, disabled: true}),
      school_level_id: new FormControl(null),
      school_location_id: new FormControl(null),
      year_level_id: new FormControl(null),
      pathway_id: new FormControl({value: null, disabled: true}),
      role_id: new FormControl(null),
      user_id: new FormControl(null),
    });

  }

  ngOnInit() {
    this.getApproverList();
    this.getRoleList();
    // this.getUserList();
    this.route.params
    .subscribe(params => {
      this.approverSetupSettingId = +params.approverSetupSettingId;
      this.getApproverSetupData();
    });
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
        this.cd.detectChanges();
      }
    }, () => {
      this.toastr.danger('Internal Server Error', code.error.error);
    });
  }
  getUserList() {
    this.authService.userList(this.form.controls['role_id'].value, this.form.controls['school_location_id'].value).subscribe((res) => {
      if (res.status) {
        this.user = res.data;
        this.cd.detectChanges();
      }
    }, () => {
      this.toastr.danger('Internal Server Error', code.error.error);
    });
  }

  getApproverSetupData() {
    this.settingService.approverSetupDetail(this.approverSetupSettingId).subscribe((res) => {
      if (res.status) {
        this.approver = res.data;
        // console.log(this.approver);
        this.form.patchValue({
          academic_year: this.approver.academic_year,
          period_name: this.approver.period_name,
          approver_setup_id: this.approver.approver_setup_id,
          school_level_id: this.approver.school_level_id,
          school_location_id: this.approver.school_location_id,
          year_level_id: this.approver.year_level_id,
          pathway_id: this.approver.pathway_id,
          role_id: this.approver.role_id,
          user_id: this.approver.user_id,
        });
        this.getUserList();
        // console.log(this.form.value, this.form.controls['pathway_id'].value)
        this.cd.detectChanges();
      }
    }, () => {
      this.toastr.danger('Delete Data Successfully', code.error.error);
    });
  }


  onChangeRole(item) {
    this.form.controls['role_id'].setValue(item ? item.role_id : null);
    this.form.controls['user_id'].setValue(null);
    this.getUserList();

  }
  onChangeUser(item) {
    this.form.controls['user_id'].setValue(item ? item.user_id : null);
  }

  onSubmit(): void {
    this.settingService.approverSetupEdit(this.form.value, this.approverSetupSettingId).subscribe((res) => {
      if (res.status) {
        this.toastr.success('Edit Data Saved', 'Success');
        this.router.navigate(['../'], {relativeTo: this.route});
      }
    }, () => {
      this.toastr.danger('Internal Server Error', code.error.error);
    });
  }


}
