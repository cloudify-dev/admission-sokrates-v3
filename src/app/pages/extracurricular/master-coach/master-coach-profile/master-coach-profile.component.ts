import {ExtracurricularService} from '../../../../@core/api/extracurricular.service';
import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit, ViewChild} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {code} from '../../../../@core/data/code';
import {MasterCoachModel} from '../../../../@core/data/master-coach';
import {DatePipe} from '@angular/common';
import {PageInfo, PageParam} from '../../../../@core/data/page';
import {SortDirection} from '@swimlane/ngx-datatable';
import {map} from 'rxjs/internal/operators';


@Component({
  selector: 'skr-master-coach-profile',
  templateUrl: './master-coach-profile.component.html',
  styleUrls: ['./master-coach-profile.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MasterCoachProfileComponent implements OnInit {
  error = null;
  coachId = null;

  formCoachInformation: FormGroup;
  formCoachHistory: FormGroup;

  isLoading = false;

  profileData = <MasterCoachModel>[];
  historyData = [];
  count = 1;
  coachImage = 'https://ypii.sokrates.xyz/assets/img/default_avatar.png';

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private toastr: NbToastrService,
    private extracurricularService: ExtracurricularService,
    private ref: ChangeDetectorRef,
  ) {
  }

  ngOnInit(): void {
    this.initFormCoachInformation();
    this.initFormCoachHistory();
    this.route.params
      .subscribe(params => {
        this.coachId = +params.id;
        this.getCoachData();
      });
  }

  initFormCoachInformation(): void {
    this.formCoachInformation = new FormGroup({
      id: new FormControl(null, Validators.required),
      name: new FormControl(null, Validators.required),
      personnel_id: new FormControl(null, Validators.required),
      position: new FormControl(null, Validators.required),
      gender: new FormControl(null, Validators.required),
      religion: new FormControl(null, Validators.required),
      place_of_birth: new FormControl(null, Validators.required),
      marital_status: new FormControl(null, Validators.required),
      nationality: new FormControl(null, Validators.required),
      nationality_id: new FormControl(null),
      nationality_id_number: new FormControl(null),
      npwp: new FormControl(null),
      phone_number: new FormControl(null, Validators.required),
      cellular_number: new FormControl(null),
      email_address: new FormControl(null),
      alternative_email_address: new FormControl(null),
      country: new FormControl(null, Validators.required),
      province: new FormControl(null),
      city: new FormControl(null),
      full_address: new FormControl(null, Validators.required),
      postal_code: new FormControl(null),
      coach_fee: new FormControl(null, Validators.required),
      bank_account: new FormControl(null),
      account_number: new FormControl(null),
      account_holder: new FormControl(null),
      coach_remarks: new FormControl(null),
    });
  }

  initFormCoachHistory(): void {
    this.formCoachHistory = new FormGroup({
      id: new FormControl(null, Validators.required),
      school: new FormControl(null, Validators.required),
      teaching_as: new FormControl(null),
      position: new FormControl(null, Validators.required),
      extracurricular: new FormControl(null, Validators.required),
      school_level: new FormControl(null, Validators.required),
      join_date: new FormControl(null, Validators.required),
      end_date: new FormControl(null, Validators.required),
    });
  }


  getCoachData(): void {
    const datePipe = new DatePipe('en-US');
    this.isLoading = true;
    this.extracurricularService.masterCoachDetail(this.coachId).subscribe(response => {
      if (response.status) {
        this.profileData = response.data;
        if (response.data.coach_history) {
          for (const data of response.data.coach_history) {
            const historyData = {
              school: data.school,
              teaching_as: data.category_name,
              extracurricular: data.extracurricular_name,
              school_level: data.school_level_name,
              join_date: datePipe.transform(data.join_date, 'dd MMM YYYY'),
              end_date: datePipe.transform(data.end_date, 'dd MMM YYYY'),
            };
            this.historyData.push(historyData);
          }
        }


        this.formCoachInformation.patchValue({
          id: this.profileData.coach_profile.coach_id,
          name: this.profileData.coach_profile.name,
          personnel_id: this.profileData.coach_profile.coach_id_number,
          position: this.profileData.coach_profile.position,
          gender: this.profileData.coach_profile.gender,
          religion: this.profileData.coach_profile.religion_name,
          place_of_birth: this.profileData.coach_profile.place_of_birth,
          marital_status: this.profileData.coach_profile.marital_status,
          nationality: this.profileData.coach_profile.nationality_name,
          nationality_id: this.profileData.coach_profile.nationality_id_type,
          nationality_id_number: this.profileData.coach_profile.nationality_id_number,
          npwp: this.profileData.coach_profile.npwp,
          phone_number: this.profileData.coach_profile.phone_number,
          cellular_number: this.profileData.coach_profile.cellular_number,
          email_address: this.profileData.coach_profile.email_address,
          alternative_email_address: this.profileData.coach_profile.alternative_email_address,
          country: this.profileData.coach_profile.country_name,
          province: this.profileData.coach_profile.province_name,
          city: this.profileData.coach_profile.city,
          full_address: this.profileData.coach_profile.full_address,
          postal_code: this.profileData.coach_profile.postal_code,
          coach_fee: this.profileData.coach_profile.coach_fee,
          bank_account: this.profileData.coach_profile.bank_account,
          account_holder: this.profileData.coach_profile.account_holder_name,
          account_number: this.profileData.coach_profile.account_number,
          coach_photo_pathfile: this.profileData.coach_profile.coach_photo_pathfile,
          coach_remarks: this.profileData.coach_profile.coach_remarks,
        });

        this.coachImage = this.profileData.coach_profile.coach_photo_pathfile
          ? this.profileData.coach_profile.coach_photo_pathfile : 'https://ypii.sokrates.xyz/assets/img/default_avatar.png';

        this.isLoading = false;
        this.ref.detectChanges();
      } else {
        this.error = response.message;
        this.toastr.danger(response.message, code.error.error);
        this.isLoading = false;
        this.ref.detectChanges();
      }
    }, error => {
      this.error = code.error.internal_server_error;
      this.toastr.danger(code.error.internal_server_error, code.error.error);
      this.isLoading = false;
      this.ref.detectChanges();
    });
  }

  onEditCoachProfile(value): void {
    this.router.navigate([`../edit-profile`], {relativeTo: this.route});
  }
  onDeleteCoachHistory(CoachId: any, index: number) {
    const datePipe = new DatePipe('en-US');
    this.isLoading = true;
    this.ref.detectChanges();
    this.extracurricularService.masterCoachHistoryDelete(CoachId)
      .subscribe(response => {
        if (response.status) {
          this.historyData.splice(index, 1);
          this.toastr.success('Successfully Deleted', 'Success');
        } else {
          this.error = response.message;
          this.toastr.danger(response.message);
        }
        this.isLoading = false;
        this.ref.detectChanges();
      }, error => {
        this.error = code.error.internal_server_error;
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.isLoading = false;
        this.ref.detectChanges();
      });
  }
}
