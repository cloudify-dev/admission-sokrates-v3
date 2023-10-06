import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {StudentDataService} from '../../../../../../@core/api/student-data.service';
import {ReligionService} from '../../../../../../@core/api/religion.service';
import {NbToastrService} from '@nebular/theme';
import {TranslateService} from '@ngx-translate/core';
import {code} from '../../../../../../@core/data/code';

@Component({
  selector: 'skr-app-parent-edit',
  templateUrl: './parent-edit.component.html',
  styleUrls: ['./parent-edit.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StudentDataFormEditParentComponent implements OnInit {

  id: number;
  studentParentFather: FormGroup;
  studentParentMother: FormGroup;
  error: any;
  religions: any;

  salary = [
    '> 5.000.000',
    '< 5.000.000',
    '< 1.000.000',
  ];

  loading = {
    init: false,
    save: false,
  };

  fatherMailingAddress = false;
  motherMalingAddress = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private studentDataService: StudentDataService,
    private religionService: ReligionService,
    private ref: ChangeDetectorRef,
    private studentService: StudentDataService,
    private toastr: NbToastrService,
    private translateService: TranslateService,
  ) {
  }

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.getReligions();
    this.initForm();
    this.getParentDetails();
  }

  getReligions() {
    this.religionService.getReligions()
      .subscribe(res => {
        if (res.status) {
          this.religions = res.data;
        }
      }, error => {
        throw Error(error);
      });
  }

  initForm() {
    this.studentParentFather = new FormGroup({
      'parent_type': new FormControl('Father'),
      'parent_name': new FormControl(null, Validators.required),
      'student_parent_id': new FormControl(null),
      'place_of_birth': new FormControl(null),
      'date_of_birth': new FormControl(null),
      'passport_no': new FormControl(null),
      'passport_expired_date': new FormControl(null),
      'kitas_no': new FormControl(null),
      'kitas_expired_date': new FormControl(null),
      'phone_number': new FormControl(null),
      'cellular_number': new FormControl(null),
      'email': new FormControl(null),
      'last_education': new FormControl(null),
      'city': new FormControl(null),
      'address_line1': new FormControl(null),
      'postal_code': new FormControl(null),
      'mailing_city': new FormControl(null),
      'mailing_address_line1': new FormControl(null),
      'mailing_postal_code': new FormControl(null),
      'employment_company': new FormControl(null),
      'job_title': new FormControl(null),
      'salary_range': new FormControl(null),
      'office_phone': new FormControl(null),
      'office_fax': new FormControl(null),
      'office_city': new FormControl(null),
      'office_address_line1': new FormControl(null),
      'office_postal_code': new FormControl(null),
      'country_id': new FormControl(null),
      'mailing_country_id': new FormControl(null),
      'office_country_id': new FormControl(null),
      'religion_id': new FormControl(null),
      'nationality_id': new FormControl(null),
      'province_id': new FormControl(null),
      'mailing_province_id': new FormControl(null),
      'office_province_id': new FormControl(null),
      'is_set_mailing_address': new FormControl(null),
      'identification_number': new FormControl(null),
      'districts': new FormControl(null),
      'mailing_districts': new FormControl(null),
      'office_districts': new FormControl(null),
      'sub_district': new FormControl(null),
      'mailing_sub_district': new FormControl(null),
      'office_sub_district': new FormControl(null),
      'village': new FormControl(null),
      'mailing_village': new FormControl(null),
      'office_village': new FormControl(null),
    });
    this.studentParentMother = new FormGroup({
      'parent_type': new FormControl('Mother'),
      'parent_name': new FormControl(null, Validators.required),
      'student_parent_id': new FormControl(null),
      'place_of_birth': new FormControl(null),
      'date_of_birth': new FormControl(null),
      'passport_no': new FormControl(null),
      'passport_expired_date': new FormControl(null),
      'kitas_no': new FormControl(null),
      'kitas_expired_date': new FormControl(null),
      'phone_number': new FormControl(null),
      'cellular_number': new FormControl(null),
      'email': new FormControl(null),
      'last_education': new FormControl(null),
      'city': new FormControl(null),
      'address_line1': new FormControl(null),
      'postal_code': new FormControl(null),
      'mailing_city': new FormControl(null),
      'mailing_address_line1': new FormControl(null),
      'mailing_postal_code': new FormControl(null),
      'employment_company': new FormControl(null),
      'job_title': new FormControl(null),
      'salary_range': new FormControl(null),
      'office_phone': new FormControl(null),
      'office_fax': new FormControl(null),
      'office_city': new FormControl(null),
      'office_address_line1': new FormControl(null),
      'office_postal_code': new FormControl(null),
      'country_id': new FormControl(null),
      'mailing_country_id': new FormControl(null),
      'office_country_id': new FormControl(null),
      'religion_id': new FormControl(null),
      'nationality_id': new FormControl(null),
      'province_id': new FormControl(null),
      'mailing_province_id': new FormControl(null),
      'office_province_id': new FormControl(null),
      'identification_number': new FormControl(null),
      'districts': new FormControl(null),
      'mailing_districts': new FormControl(null),
      'office_districts': new FormControl(null),
      'sub_district': new FormControl(null),
      'mailing_sub_district': new FormControl(null),
      'office_sub_district': new FormControl(null),
      'village': new FormControl(null),
      'mailing_village': new FormControl(null),
      'office_village': new FormControl(null),
    });
  }

  getParentDetails() {
    this.loading.init = true;
    this.studentDataService.getStudentProfile(this.id)
      .subscribe((response: any) => {
          if (response.status) {
            const student_parents = response['data']['student_parents'];
            student_parents.forEach(element => {
              if (element.parent_type === 'Father') {
                this.studentParentFather.patchValue({
                  parent_type: 'Father',
                  religion_id: element.religion_id ? element.religion_id.toString() : null,
                  student_parent_id: element.student_parent_id,
                  parent_name: element.parent_name,
                  place_of_birth: element.place_of_birth,
                  date_of_birth: new Date(element.date_of_birth),
                  passport_no: element.passport_no,
                  passport_expired_date: new Date(element.passport_expired_date),
                  kitas_no: element.kitas_no,
                  kitas_expired_date: new Date(element.kitas_expired_date),
                  phone_number: element.phone_number,
                  cellular_number: element.cellular_number,
                  email: element.email,
                  last_education: element.last_education,
                  city: element.city,
                  address_line1: element.address_line1,
                  postal_code: element.postal_code,
                  districts: element.districts,
                  sub_district: element.sub_district,
                  village: element.village,
                  mailing_city: element.mailing_city,
                  mailing_address_line1: element.mailing_address_line1,
                  mailing_postal_code: element.mailing_postal_code,
                  mailing_country_id: element.mailing_country_id ? +element.mailing_country_id : null,
                  mailing_province_id: element.mailing_province_id ? element.mailing_province_id.toString() : null,
                  mailing_districts: element.mailing_districts,
                  mailing_sub_district: element.mailing_sub_district,
                  mailing_village: element.mailing_village,
                  employment_company: element.employment_company,
                  job_title: element.job_title,
                  salary_range: element.salary_range,
                  office_phone: element.office_phone,
                  office_fax: element.office_fax,
                  office_city: element.office_city,
                  office_address_line1: element.office_address_line1,
                  office_postal_code: element.office_postal_code,
                  office_country_id: element.office_country_id ? element.office_country_id.toString() : null,
                  office_province_id: element.office_province_id ? element.office_province_id.toString() : null,
                  country_id: element.country_id ? element.country_id.toString() : null,
                  nationality_id: element.nationality_id ? element.nationality_id.toString() : null,
                  province_id: element.province_id ? element.province_id.toString() : null,
                  identification_number: element.identification_number,
                });
              }
              if (element.parent_type === 'Mother') {
                this.studentParentMother.patchValue({
                  parent_type: 'Mother',
                  religion_id: element.religion_id ? element.religion_id.toString() : null,
                  student_parent_id: element.student_parent_id,
                  parent_name: element.parent_name,
                  place_of_birth: element.place_of_birth,
                  date_of_birth: new Date(element.date_of_birth),
                  passport_no: element.passport_no,
                  passport_expired_date: new Date(element.passport_expired_date),
                  kitas_no: element.kitas_no,
                  kitas_expired_date: new Date(element.kitas_expired_date),
                  phone_number: element.phone_number,
                  cellular_number: element.cellular_number,
                  email: element.email,
                  last_education: element.last_education,
                  city: element.city,
                  address_line1: element.address_line1,
                  postal_code: element.postal_code,
                  districts: element.districts,
                  sub_district: element.sub_district,
                  village: element.village,
                  mailing_city: element.mailing_city,
                  mailing_address_line1: element.mailing_address_line1,
                  mailing_postal_code: element.mailing_postal_code,
                  mailing_country_id: element.mailing_country_id ? +element.mailing_country_id : null,
                  mailing_province_id: element.mailing_province_id ? element.mailing_province_id.toString() : null,
                  mailing_districts: element.mailing_districts,
                  mailing_sub_district: element.mailing_sub_district,
                  mailing_village: element.mailing_village,
                  employment_company: element.employment_company,
                  job_title: element.job_title,
                  salary_range: element.salary_range,
                  office_phone: element.office_phone,
                  office_fax: element.office_fax,
                  office_city: element.office_city,
                  office_address_line1: element.office_address_line1,
                  office_postal_code: element.office_postal_code,
                  office_country_id: element.office_country_id ? element.office_country_id.toString() : null,
                  office_province_id: element.office_province_id ? element.office_province_id.toString() : null,
                  country_id: element.country_id ? element.country_id.toString() : null,
                  nationality_id: element.nationality_id ? element.nationality_id.toString() : null,
                  province_id: element.province_id ? element.province_id.toString() : null,
                  identification_number: element.identification_number,
                });
              }
            });
            this.loading.init = false;
            this.ref.detectChanges();
          }
        },
        error => {
          this.loading.init = false;
        });
  }

  onChangeReligionFather(item) {
    this.studentParentFather.controls['religion_id'].markAsTouched();
    this.studentParentFather.controls['religion_id'].setValue(item ? item.religion_id : null);
  }

  onChangeReligionMother(item) {
    this.studentParentMother.controls['religion_id'].markAsTouched();
    this.studentParentMother.controls['religion_id'].setValue(item ? item.religion_id : null);
  }

  onChangeNationalityFather(item) {
    this.studentParentFather.controls['nationality_id'].markAsTouched();
    this.studentParentFather.controls['nationality_id'].setValue(item ? item.nationality_id : null);
  }

  onChangeNationalityMother(item) {
    this.studentParentMother.controls['nationality_id'].markAsTouched();
    this.studentParentMother.controls['nationality_id'].setValue(item ? item.nationality_id : null);
  }

  onChangeCountryFather(item) {
    this.studentParentFather.controls['country_id'].markAsTouched();
    this.studentParentFather.controls['country_id'].setValue(item ? +item.country_id : null);
  }

  onChangeMailingCountryFather(item) {
    this.studentParentFather.controls['mailing_country_id'].markAsTouched();
    this.studentParentFather.controls['mailing_country_id'].setValue(item ? +item.country_id : null);
  }

  onChangeOfficeCountryFather(item) {
    this.studentParentFather.controls['office_country_id'].markAsTouched();
    this.studentParentFather.controls['office_country_id'].setValue(item ? +item.country_id : null);
  }

  onChangeMailingCountryMother(item) {
    this.studentParentMother.controls['mailing_country_id'].markAsTouched();
    this.studentParentMother.controls['mailing_country_id'].setValue(item ? +item.country_id : null);
  }

  onChangeOfficeCountryMother(item) {
    this.studentParentMother.controls['office_country_id'].markAsTouched();
    this.studentParentMother.controls['office_country_id'].setValue(item ? +item.country_id : null);
  }

  onChangeCountryMother(item) {
    this.studentParentMother.controls['country_id'].markAsTouched();
    this.studentParentMother.controls['country_id'].setValue(item ? +item.country_id : null);
  }

  onChangeProvinceFather(item) {
    this.studentParentFather.controls['province_id'].markAsTouched();
    this.studentParentFather.controls['province_id'].setValue(item ? item.province_id : null);
  }

  onChangeMailingProvinceFather(item) {
    this.studentParentFather.controls['mailing_province_id'].markAsTouched();
    this.studentParentFather.controls['mailing_province_id'].setValue(item ? item.province_id : null);
  }

  onChangeOfficeProvinceFather(item) {
    this.studentParentFather.controls['office_province_id'].markAsTouched();
    this.studentParentFather.controls['office_province_id'].setValue(item ? item.province_id : null);
  }

  onChangeMailingProvinceMother(item) {
    this.studentParentMother.controls['mailing_province_id'].markAsTouched();
    this.studentParentMother.controls['mailing_province_id'].setValue(item ? item.province_id : null);
  }

  onChangeOfficeProvinceMother(item) {
    this.studentParentMother.controls['office_province_id'].markAsTouched();
    this.studentParentMother.controls['office_province_id'].setValue(item ? item.province_id : null);
  }

  onChangeProvinceMother(item) {
    this.studentParentMother.controls['province_id'].markAsTouched();
    this.studentParentMother.controls['province_id'].setValue(item ? +item.province_id : null);
  }

  onChangeMailingAddressFather(item) {
    this.fatherMailingAddress = item;
    this.studentParentFather.controls['mailing_country_id'].setValue(item === true ? this.studentParentFather.controls['country_id'].value : null);
    this.studentParentFather.controls['mailing_province_id'].setValue(item === true ? this.studentParentFather.controls['province_id'].value : null);
    this.studentParentFather.controls['mailing_city'].setValue(item === true ? this.studentParentFather.controls['city'].value : null);
    this.studentParentFather.controls['mailing_address_line1'].setValue(item === true ? this.studentParentFather.controls['address_line1'].value : null);
    this.studentParentFather.controls['mailing_postal_code'].setValue(item === true ? this.studentParentFather.controls['postal_code'].value : null);
    this.studentParentFather.controls['mailing_districts'].setValue(item === true ? this.studentParentFather.controls['districts'].value : null);
    this.studentParentFather.controls['mailing_sub_district'].setValue(item === true ? this.studentParentFather.controls['sub_district'].value : null);
    this.studentParentFather.controls['mailing_village'].setValue(item === true ? this.studentParentFather.controls['village'].value : null);
  }

  onChangeMailingAddressMother(item) {
    this.motherMalingAddress = item;
    this.studentParentMother.controls['mailing_country_id'].setValue(item === true ? this.studentParentMother.controls['country_id'].value : null);
    this.studentParentMother.controls['mailing_province_id'].setValue(item === true ? this.studentParentMother.controls['province_id'].value : null);
    this.studentParentMother.controls['mailing_city'].setValue(item === true ? this.studentParentMother.controls['city'].value : null);
    this.studentParentMother.controls['mailing_address_line1'].setValue(item === true ? this.studentParentMother.controls['address_line1'].value : null);
    this.studentParentMother.controls['mailing_postal_code'].setValue(item === true ? this.studentParentMother.controls['postal_code'].value : null);
    this.studentParentMother.controls['mailing_districts'].setValue(item === true ? this.studentParentMother.controls['districts'].value : null);
    this.studentParentMother.controls['mailing_sub_district'].setValue(item === true ? this.studentParentMother.controls['sub_district'].value : null);
    this.studentParentMother.controls['mailing_village'].setValue(item === true ? this.studentParentMother.controls['village'].value : null);
  }

  onClickBack() {
    if (this.router.url === '/pages/student/student-data/' + this.id + '/parent-edit') {
      this.router.navigate(['pages/student/student-data', this.id, 'profile']);
    } else {
      this.router.navigate(['pages/student/my-profile']);
    }
  }

  onSubmit() {
    if (this.studentParentFather.invalid || this.studentParentMother.invalid) {
      return;
    }

    this.updateStudentParents();
  }

  updateStudentParents() {
    this.loading.save = true;

    this.ref.detectChanges();

    this.studentService
      .updateStudentParents(this.id, {
        father: this.studentParentFather.value,
        mother: this.studentParentMother.value,
      })
      .subscribe((response: any) => {

        if (response.status) {

          this.translateService.get('student_data.menu')
            .subscribe(text => {
              this.toastr.success(text.edit_parent_data, code.success.success, {
                destroyByClick: true,
                duration: 2000,
                icon: 'checkmark-circle-outline',
              });

              this.onClickBack();
            });

        } else {
          this.loading.save = false;
          this.toastr.danger(response.message, 'Edit Parent', {
            destroyByClick: true,
            duration: 2000,
            icon: 'close-circle-outline',
          });
          this.ref.detectChanges();
        }
      }, error => {
        this.toastr.danger('Invalid Response', 'Edit Parent', {
          destroyByClick: true,
          duration: 2000,
          icon: 'close-circle-outline',
        });

        this.ref.detectChanges();
      });
  }
}
