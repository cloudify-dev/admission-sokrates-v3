import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NbToastrService } from '@nebular/theme';
import {SettingService} from '../../../../@core/api/setting.service';
import {code} from '../../../../@core/data/code';

@Component({
  selector: 'skr-approver-setup-list',
  templateUrl: './approver-setup-list.component.html',
  styleUrls: ['./approver-setup-list.component.scss'],
})
export class ApproverSetupListComponent implements OnInit {

  paramForm: FormGroup;
  datas = [
    {
      academic_year: '2020-2021',
      approver_setup_id: 1,
      approver_setup_setting_id: 14,
      fullname: 'Ivan Kristiawan',
      module_name: 'Graduate Status Approval',
      pathway_id: 1,
      pathway_name: 'NONE',
      period_name: 'Genap',
      role_id: 3,
      role_name: 'ADMINUNIT',
      school_level_id: 1,
      school_level_name: 'KB-TK',
      school_location_id: 8,
      user_id: 9542,
      username: 'p_bryan_',
      year_level_id: 1,
      year_level_name: 'KB',
      },
      {
      academic_year: '2020-2021',
      approver_setup_id: 1,
      approver_setup_setting_id: 16,
      fullname: 'Aaron Fritzie Rafael',
      module_name: 'Graduate Status Approval',
      pathway_id: 1,
      pathway_name: 'NONE',
      period_name: 'Genap',
      role_id: 3,
      role_name: 'ADMINUNIT',
      school_level_id: 1,
      school_level_name: 'KB-TK',
      school_location_id: 8,
      user_id: 1719,
      username: 'aaron_fritzie',
      year_level_id: 1,
      year_level_name: 'KB',
      },
  ];
  module = [];
  // module = [
  //   {
  //     approver_setup_id: 1,
  //     module_name: 'Graduate Status Approval',
  //   },
  //   {
  //     approver_setup_id: 2,
  //     module_name: 'Score Approval',
  //   },
  //   {
  //     approver_setup_id: 3,
  //     module_name: 'RSVP',
  //   },
  //   {
  //     approver_setup_id: 4,
  //     module_name: 'Other Fee Approval 1',
  //   },
  //   {
  //     approver_setup_id: 5,
  //     module_name: 'Other Fee Approval 2',
  //   },
  //   {
  //     approver_setup_id: 6,
  //     module_name: 'School Fee Approval 1',
  //   },
  //   {
  //     approver_setup_id: 7,
  //     module_name: 'School Fee Approval 2',
  //   },
  //   {
  //     approver_setup_id: 8,
  //     module_name: 'Override School Approval',
  //   },
  // ];
  list = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private ref: ChangeDetectorRef,
    private settingService: SettingService,
    private toastr: NbToastrService,
    private cd: ChangeDetectorRef,
  ) {
    this.paramForm = new FormGroup({
      academic_year: new FormControl(null),
      period_id: new FormControl(null),
      angkatan: new FormControl(null),
      school_level_id: new FormControl(null),
      school_location_id: new FormControl(null),
      year_level_id: new FormControl(null),
      approver_setup_id: new FormControl({value: null, disabled: true}),
    });
  }

  ngOnInit() {
    this.getApproverList();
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

  onChangeAcademicYear(item) {
    this.paramForm.controls['academic_year'].setValue(item ? item.academic_year : null);

    this.paramForm.controls['period_id'].setValue(item ? item.period_id : null);

    this.paramForm.controls['angkatan'].setValue(item ? item.angkatan : null);

    this.paramForm.controls['school_location_id'].setValue(null);
    this.paramForm.controls['school_level_id'].setValue(null);
    this.paramForm.controls['year_level_id'].setValue(null);
    this.paramForm.controls['approver_setup_id'].setValue(null);

    this.paramForm.controls['approver_setup_id'].disable();
  }

  onChangeSchoolLevelAndLocation(item) {
    // console.log(item)
    this.paramForm.controls['school_location_id'].setValue(item ? item.school_location_id : null);

    this.paramForm.controls['school_level_id'].setValue(item ? item.school_level_id : null);

    this.paramForm.controls['year_level_id'].setValue(null);
    this.paramForm.controls['approver_setup_id'].setValue(null);

    this.paramForm.controls['approver_setup_id'].disable();

  }

  onChangeYearLevel(item) {
    // console.log(item)
    this.paramForm.controls['year_level_id'].setValue(item ? item.year_level_id : null);

    this.paramForm.controls['approver_setup_id'].setValue(null);

    this.paramForm.controls['approver_setup_id'].enable();
    this.getList();

  }

  onChangeModule(item) {
    this.paramForm.controls['approver_setup_id'].setValue(item ? item.approver_setup_id : null);
    this.getList();
  }

  getList(): void {
    this.settingService.approverSetupList(this.paramForm.value).subscribe((res) => {
      if (res.status) {
        this.list = res.data;
        this.cd.detectChanges();
      }
    }, () => {
      this.toastr.danger('Internal Server Error', code.error.error);
    });
  }


  onClickEdit(approverSetupSettingId) {
    this.router.navigate([`../${approverSetupSettingId}/edit`], {relativeTo: this.route});
  }

  onClickDelete(approverSetupSettingId) {
    this.settingService.approverSetupDelete(approverSetupSettingId).subscribe((res) => {
      if (res.status) {
        this.list = res.data;
        this.cd.detectChanges();
      }
    }, () => {
      this.toastr.danger('Delete Data Successfully', code.error.error);
    });
  }
}
