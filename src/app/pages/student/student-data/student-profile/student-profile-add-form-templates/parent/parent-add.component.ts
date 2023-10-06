import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {StudentDataService} from '../../../../../../@core/api/student-data.service';
import {TranslateService} from '@ngx-translate/core';
import {code} from '../../../../../../@core/data/code';
import {NbToastrService} from '@nebular/theme';

@Component({
  selector: 'skr-parent-add',
  templateUrl: './parent-add.component.html',
  styleUrls: ['./parent-add.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StudentDataFormAddParentComponent implements OnInit {

  id: number;
  studentParent: FormGroup;
  error: any;

  salary = [
    '> 5.000.000',
    '< 5.000.000',
    '< 1.000.000',
  ];

  loading = {
    init: false,
    save: false,
    types: false,
  };

  parentTypes = ['Father', 'Mother', 'Guardian'];

  types = [];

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
    this.getParentProfile();
    this.initForm();
  }

  getParentProfile(): void {
    this.loading.types = true;
    this
      .studentDataService
      .getStudentProfile(this.id)
      .subscribe(res => {
        if (res.data) {
          this.types = res.data.student_parents.map(i => i.parent_type);
          for (let i = 0; i < this.types.length; i++) {
            const index = this.parentTypes.findIndex(j => j === this.types[i]);
            if (index !== -1) {
              this.parentTypes.splice(index, 1);
            }
            this.parentTypes = [...this.parentTypes];
          }
        } else {
          this.error = res.message;
          this.toastr.danger(this.toastr, code.error.error);
        }
        this.loading.types = false;
        this.ref.detectChanges();
      }, err => {
        this.error = code.error.internal_server_error;
        this.toastr.danger(this.error, code.error.error);
        this.loading.types = false;
        this.ref.detectChanges();
      });
  }

  initForm() {
    this.studentParent = new FormGroup({
      'student_parent_id': new FormControl(null),
      'parent_type': new FormControl(null, Validators.required),
      'parent_name': new FormControl(null, Validators.required),
      'gender': new FormControl(null, Validators.required),
      'nationality_id': new FormControl(null, Validators.required),
      'place_of_birth': new FormControl(null),
      'date_of_birth': new FormControl(null),
      'passport_no': new FormControl(null),
      'passport_expired_date': new FormControl(null),
      'kitas_no': new FormControl(null),
      'kitas_expired_date': new FormControl(null),
      'phone_number': new FormControl(null),
      'cellular_number': new FormControl(null),
      'email': new FormControl(null),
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
      'province_id': new FormControl(null),
      'mailing_province_id': new FormControl(null),
      'office_province_id': new FormControl(null),
      'identification_number': new FormControl(null),
    });
  }

  onChangeReligion(item) {
    this.studentParent.controls['religion_id'].markAsTouched();
    this.studentParent.controls['religion_id'].setValue(item ? item.religion_id : null);
  }

  onChangeNationality(item) {
    this.studentParent.controls['nationality_id'].markAsTouched();
    this.studentParent.controls['nationality_id'].setValue(item ? item.nationality_id : null);
  }

  onChangeCountry(item) {
    this.studentParent.controls['country_id'].markAsTouched();
    this.studentParent.controls['country_id'].setValue(item ? +item.country_id : null);
  }

  onChangeMailingCountry(item) {
    this.studentParent.controls['mailing_country_id'].markAsTouched();
    this.studentParent.controls['mailing_country_id'].setValue(item ? +item.country_id : null);
  }

  onChangeOfficeCountry(item) {
    this.studentParent.controls['office_country_id'].markAsTouched();
    this.studentParent.controls['office_country_id'].setValue(item ? +item.country_id : null);
  }

  onChangeProvince(item) {
    this.studentParent.controls['province_id'].markAsTouched();
    this.studentParent.controls['province_id'].setValue(item ? item.province_id : null);
  }

  onChangeMailingProvince(item) {
    this.studentParent.controls['mailing_province_id'].markAsTouched();
    this.studentParent.controls['mailing_province_id'].setValue(item ? item.province_id : null);
  }

  onChangeOfficeProvince(item) {
    this.studentParent.controls['office_province_id'].markAsTouched();
    this.studentParent.controls['office_province_id'].setValue(item ? item.province_id : null);
  }

  onChangeMailingAddress(item) {
    if (item === true) {
      this.studentParent.controls['mailing_country_id'].setValue(this.studentParent.controls['country_id'].value);
      this.studentParent.controls['mailing_province_id'].setValue(this.studentParent.controls['province_id'].value);
      this.studentParent.controls['mailing_city'].setValue(this.studentParent.controls['city'].value);
      this.studentParent.controls['mailing_address_line1'].setValue(this.studentParent.controls['address_line1'].value);
      this.studentParent.controls['mailing_postal_code'].setValue(this.studentParent.controls['postal_code'].value);
    }
  }

  onClickBack() {
    if (this.router.url === '/pages/student/student-data/' + this.id + '/parent-add') {
      this.router.navigate(['pages/student/student-data', this.id, 'profile']);
    } else {
      this.router.navigate(['pages/student/my-profile']);
    }
  }

  onSubmit() {
    this.loading.save = true;
    const value = this.studentParent.value;
    this.studentDataService.createStudentParents(this.id, value)
      .subscribe(response => {
        if (response.status) {
          this.loading.save = false;
          this.translateService.get('student_data.menu')
            .subscribe(text => {
              this.toastr.success(text.add_parent_data, code.success.success, {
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
