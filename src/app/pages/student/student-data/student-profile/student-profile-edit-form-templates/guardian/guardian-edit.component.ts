import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {StudentDataService} from '../../../../../../@core/api/student-data.service';
import {code} from '../../../../../../@core/data/code';
import {NbToastrService} from '@nebular/theme';
import {TranslateService} from '@ngx-translate/core';

@Component({
  selector: 'skr-student-data-form-edit-guardian',
  templateUrl: './guardian-edit.component.html',
  styleUrls: ['./guardian-edit.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StudentDataFormEditGuardianComponent implements OnInit {

  id: number;
  disabled_current: boolean;
  studentGuardian: FormGroup;
  error: any;

  salary = [
    '> 5.000.000',
    '< 5.000.000',
    '< 1.000.000',
  ];

  loading = {
    init: false,
    save: false,
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private toastr: NbToastrService,
    private studentDataService: StudentDataService,
    private ref: ChangeDetectorRef,
    private translateService: TranslateService,
  ) {
  }

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.initForm();
    this.getStudentDetails();
  }

  initForm() {
    this.studentGuardian = new FormGroup({
      'student_parent_id': new FormControl(null),
      'parent_type': new FormControl('Guardian', Validators.required),
      'parent_name': new FormControl(null, Validators.required),
      'gender': new FormControl(null, Validators.required),
      'religion_id': new FormControl(null, Validators.required),
      'place_of_birth': new FormControl(null, Validators.required),
      'date_of_birth': new FormControl(null, Validators.required),
      'nationality_id': new FormControl(null, Validators.required),
      'passport_no': new FormControl(null, Validators.required),
      'passport_expired_date': new FormControl(null, Validators.required),
      'kitas_no': new FormControl(null, Validators.required),
      'kitas_expired_date': new FormControl(null, Validators.required),
      'phone_number': new FormControl(null, Validators.required),
      'cellular_number': new FormControl(null, Validators.required),
      'email': new FormControl(null, Validators.required),
      'country_id': new FormControl(null, Validators.required),
      'province_id': new FormControl(null, Validators.required),
      'city': new FormControl(null, Validators.required),
      'districts': new FormControl(null, Validators.required),
      'sub_district': new FormControl(null, Validators.required),
      'village': new FormControl(null, Validators.required),
      'address_line1': new FormControl(null, Validators.required),
      'postal_code': new FormControl(null, Validators.required),
      'mailing_country_id': new FormControl(null, Validators.required),
      'mailing_province_id': new FormControl(null, Validators.required),
      'mailing_city': new FormControl(null, Validators.required),
      'mailing_districts': new FormControl(null, Validators.required),
      'mailing_sub_district': new FormControl(null, Validators.required),
      'mailing_village': new FormControl(null, Validators.required),
      'mailing_address_line1': new FormControl(null, Validators.required),
      'mailing_postal_code': new FormControl(null, Validators.required),
      'employment_company': new FormControl(null, Validators.required),
      'job_title': new FormControl(null, Validators.required),
      'salary_range': new FormControl(null, Validators.required),
      'office_phone': new FormControl(null, Validators.required),
      'office_fax': new FormControl(null, Validators.required),
      'office_country_id': new FormControl(null, Validators.required),
      'office_province_id': new FormControl(null, Validators.required),
      'office_city': new FormControl(null, Validators.required),
      'office_districts': new FormControl(null, Validators.required),
      'office_sub_district': new FormControl(null, Validators.required),
      'office_village': new FormControl(null, Validators.required),
      'office_address_line1': new FormControl(null, Validators.required),
      'office_postal_code': new FormControl(null, Validators.required),
    });
  }

  getStudentDetails() {
    this.loading.init = true;
    this.studentDataService.studentGuardianDetail(this.id)
      .subscribe(response => {
        if (response.status) {
          const guardianData = response.data;
          this.studentGuardian.patchValue({
            student_parent_id: guardianData.student_parent_id,
            parent_type: guardianData.parent_type,
            parent_name: guardianData.parent_name,
            gender: guardianData.gender,
            religion_id: guardianData.religion_id,
            place_of_birth: guardianData.place_of_birth,
            date_of_birth: new Date(guardianData.date_of_birth),
            nationality_id: guardianData.nationality_id,
            passport_no: guardianData.passport_no,
            passport_expired_date: new Date(guardianData.passport_expired_date),
            kitas_no: guardianData.kitas_no,
            kitas_expired_date: new Date(guardianData.kitas_expired_date),
            phone_number: guardianData.phone_number,
            cellular_number: guardianData.cellular_number,
            email: guardianData.email,
            country_id: guardianData.country_id,
            province_id: guardianData.province_id,
            city: guardianData.city,
            districts: guardianData.districts,
            sub_district: guardianData.sub_district,
            village: guardianData.village,
            address_line1: guardianData.address_line1,
            postal_code: guardianData.postal_code,
            mailing_country_id: guardianData.mailing_country_id,
            mailing_province_id: guardianData.mailing_province_id,
            mailing_city: guardianData.mailing_city,
            mailing_districts: guardianData.mailing_districts,
            mailing_sub_district: guardianData.mailing_sub_district,
            mailing_village: guardianData.mailing_village,
            mailing_address_line1: guardianData.mailing_address_line1,
            mailing_postal_code: guardianData.mailing_postal_code,
            employment_company: guardianData.employment_company,
            job_title: guardianData.job_title,
            salary_range: guardianData.salary_range,
            office_phone: guardianData.office_phone,
            office_fax: guardianData.office_fax,
            office_country_id: guardianData.office_country_id,
            office_province_id: guardianData.office_province_id,
            office_city: guardianData.office_city,
            office_districts: guardianData.office_districts,
            office_sub_district: guardianData.office_sub_district,
            office_village: guardianData.office_village,
            office_address_line1: guardianData.office_address_line1,
            office_postal_code: guardianData.office_postal_code,
          });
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

  onChangeReligion(item) {
    this.studentGuardian.controls['religion_id'].markAsTouched();
    this.studentGuardian.controls['religion_id'].setValue(item ? item.religion_id : null);
  }

  onChangeNationality(item) {
    this.studentGuardian.controls['nationality_id'].markAsTouched();
    this.studentGuardian.get('nationality_id').setValue(item ? item.nationality_id : null);
  }

  onChangeCountry(item, type: string) {
    if (type === 'address') {
      this.studentGuardian.controls['country_id'].markAsTouched();
      this.studentGuardian.controls['country_id'].setValue(item ? +item.country_id : null);
    } else if (type === 'mailing') {
      this.studentGuardian.controls['mailing_country_id'].markAsTouched();
      this.studentGuardian.controls['mailing_country_id'].setValue(item ? +item.country_id : null);
    } else {
      this.studentGuardian.controls['office_country_id'].markAsTouched();
      this.studentGuardian.controls['office_country_id'].setValue(item ? +item.country_id : null);
    }
  }

  onChangeProvince(item, type: string) {
    if (type === 'address') {
      this.studentGuardian.controls['province_id'].markAsTouched();
      this.studentGuardian.controls['province_id'].setValue(item ? item.province_id : null);
    } else if (type === 'mailing') {
      this.studentGuardian.controls['mailing_province_id'].markAsTouched();
      this.studentGuardian.controls['mailing_province_id'].setValue(item ? item.province_id : null);
    } else {
      this.studentGuardian.controls['office_province_id'].markAsTouched();
      this.studentGuardian.controls['office_province_id'].setValue(item ? item.province_id : null);
    }
  }

  onChangeAddressInformationMailingAddress(item) {
    this.disabled_current = item;
    this.studentGuardian.get('mailing_country_id').setValue(this.studentGuardian.get('country_id').value);
    this.studentGuardian.get('mailing_province_id').setValue(this.studentGuardian.get('province_id').value);
    this.studentGuardian.get('mailing_city').setValue(this.studentGuardian.controls['city'].value);
    this.studentGuardian.get('mailing_address_line1').setValue(this.studentGuardian.controls['address_line1'].value);
    this.studentGuardian.get('mailing_postal_code').setValue(this.studentGuardian.controls['postal_code'].value);
    if (item) {
      this.studentGuardian.get('mailing_city').disable();
      this.studentGuardian.get('mailing_address_line1').disable();
      this.studentGuardian.get('mailing_postal_code').disable();
    } else {
      this.studentGuardian.get('mailing_city').enable();
      this.studentGuardian.get('mailing_address_line1').enable();
      this.studentGuardian.get('mailing_postal_code').enable();
    }
  }

  onClickBack() {
    if (this.router.url === '/pages/student/student-data/' + this.id + '/guardian-edit') {
      this.router.navigate(['pages/student/student-data', this.id, 'profile']);
    } else {
      this.router.navigate(['pages/student/my-profile']);
    }
  }

  onSubmit() {
    this.loading.save = true;
    const value = this.studentGuardian.value;
    if (this.disabled_current) {
      value.mailing_city = value.city;
      value.mailing_address_line1 = value.address_line1;
      value.mailing_postal_code = value.postal_code;
      this.studentGuardian.get('mailing_city').disable();
      this.studentGuardian.get('mailing_address_line1').disable();
      this.studentGuardian.get('mailing_postal_code').disable();
    }

    this.studentDataService.studentGuardianUpdate(
      this.id,
      value,
    )
      .subscribe(response => {
        if (response.status) {
          this.loading.save = false;
          this.translateService.get('student_data.menu')
            .subscribe(text => {
              this.toastr.success(text.edit_guardian_data, code.success.success, {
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
