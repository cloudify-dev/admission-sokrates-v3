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
import {FormBuilder, FormControl, FormGroup, Validators} from '@angular/forms';

@Component({
  selector: 'skr-parent-form',
  templateUrl: './parent-form.component.html',
  styleUrls: ['./parent-form.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ParentFormComponent implements OnInit {
  @Input()
  studentParentFormGroup: FormGroup;

  @Output()
  studentParentFormGroupChange = new EventEmitter<FormGroup>();

  @Input()
  loading = false;

  @Output()
  onNext = new EventEmitter();

  @Output()
  onPrev = new EventEmitter();

  isLoading = true;
  salary = [];
  educations = [
    'None',
    'SD',
    'SMP',
    'SMA',
    'D3',
    'D4/S1',
    'S2',
    'S3',
  ];
  isFather = true;
  isMother = true;
  isGuardian = true;

  constructor(
    private ref: ChangeDetectorRef,
    private router: Router,
    private route: ActivatedRoute,
    private fb: FormBuilder,
  ) {
    this.salary = [
      '< Rp. 1.000.000',
      'Rp. 1.000.000 - Rp. 3.000.000',
      'Rp. 3.000.000 - Rp. 5.000.000',
      '> Rp. 5.000.000',
    ];
  }

  ngOnInit(): void {
    this.isLoading = true;
    this.initForm();

    this.studentParentFormGroup.statusChanges
      .subscribe(res => {
        this.studentParentFormGroupChange.emit(this.studentParentFormGroup);
      });
  }

  initForm() {
    this.studentParentFormGroup = new FormGroup({
      'student_parent_father': new FormGroup({
        parent_type: new FormControl('Father'),
        gender: new FormControl('M'),
        student_primary_contact: new FormControl(null),
        is_set_mailing_address: new FormControl(false),
        parent_name: new FormControl(null, Validators.required),
        place_of_birth: new FormControl(null),
        date_of_birth: new FormControl(null),
        passport_no: new FormControl(null),
        passport_expired_date: new FormControl(null),
        kitas_no: new FormControl(null),
        kitas_expired_date: new FormControl(null),
        phone_number: new FormControl(null),
        cellular_number: new FormControl(null),
        email: new FormControl(null),
        country_id: new FormControl(null),
        province_id: new FormControl(null),
        city: new FormControl(null),
        districts: new FormControl(null),
        sub_district: new FormControl(null),
        village: new FormControl(null),
        address_line1: new FormControl(null),
        postal_code: new FormControl(null),
        mailing_country_id: new FormControl(null),
        mailing_province_id: new FormControl(null),
        mailing_city: new FormControl(null),
        mailing_districts: new FormControl(null),
        mailing_sub_district: new FormControl(null),
        mailing_village: new FormControl(null),
        mailing_address_line1: new FormControl(null),
        mailing_postal_code: new FormControl(null),
        employment_company: new FormControl(null),
        job_title: new FormControl(null),
        salary_range: new FormControl(null),
        office_phone: new FormControl(null),
        office_fax: new FormControl(null),
        office_city: new FormControl(null),
        office_address_line1: new FormControl(null),
        office_postal_code: new FormControl(null),
        office_country_id: new FormControl(null),
        office_province_id: new FormControl(null),
        religion_id: new FormControl(null),
        nationality_id: new FormControl(109),
        last_education: new FormControl(null),
      }),
      'student_parent_mother': new FormGroup({
        parent_type: new FormControl('Mother'),
        gender: new FormControl('F'),
        student_primary_contact: new FormControl(null),
        is_set_mailing_address: new FormControl(false),
        parent_name: new FormControl(null, Validators.required),
        place_of_birth: new FormControl(null),
        date_of_birth: new FormControl(null),
        passport_no: new FormControl(null),
        passport_expired_date: new FormControl(null),
        kitas_no: new FormControl(null),
        kitas_expired_date: new FormControl(null),
        phone_number: new FormControl(null),
        cellular_number: new FormControl(null),
        email: new FormControl(null),
        country_id: new FormControl(null),
        province_id: new FormControl(null),
        city: new FormControl(null),
        districts: new FormControl(null),
        sub_district: new FormControl(null),
        village: new FormControl(null),
        address_line1: new FormControl(null),
        postal_code: new FormControl(null),
        mailing_country_id: new FormControl(null),
        mailing_province_id: new FormControl(null),
        mailing_city: new FormControl(null),
        mailing_districts: new FormControl(null),
        mailing_sub_district: new FormControl(null),
        mailing_village: new FormControl(null),
        mailing_address_line1: new FormControl(null),
        mailing_postal_code: new FormControl(null),
        employment_company: new FormControl(null),
        job_title: new FormControl(null),
        salary_range: new FormControl(null),
        office_phone: new FormControl(null),
        office_fax: new FormControl(null),
        office_city: new FormControl(null),
        office_address_line1: new FormControl(null),
        office_postal_code: new FormControl(null),
        office_country_id: new FormControl(null),
        office_province_id: new FormControl(null),
        religion_id: new FormControl(null),
        nationality_id: new FormControl(109),
        last_education: new FormControl(null),
      }),
      'student_parent_guardian': new FormGroup({
        parent_type: new FormControl('Guardian'),
        gender: new FormControl(null),
        student_primary_contact: new FormControl(null),
        is_set_mailing_address: new FormControl(false),
        parent_name: new FormControl(null),
        place_of_birth: new FormControl(null),
        date_of_birth: new FormControl(null),
        passport_no: new FormControl(null),
        passport_expired_date: new FormControl(null),
        kitas_no: new FormControl(null),
        kitas_expired_date: new FormControl(null),
        phone_number: new FormControl(null),
        cellular_number: new FormControl(null),
        email: new FormControl(null),
        country_id: new FormControl(null),
        province_id: new FormControl(null),
        city: new FormControl(null),
        districts: new FormControl(null),
        sub_district: new FormControl(null),
        village: new FormControl(null),
        address_line1: new FormControl(null),
        postal_code: new FormControl(null),
        mailing_country_id: new FormControl(null),
        mailing_province_id: new FormControl(null),
        mailing_city: new FormControl(null),
        mailing_districts: new FormControl(null),
        mailing_sub_district: new FormControl(null),
        mailing_village: new FormControl(null),
        mailing_address_line1: new FormControl(null),
        mailing_postal_code: new FormControl(null),
        employment_company: new FormControl(null),
        job_title: new FormControl(null),
        salary_range: new FormControl(null),
        office_phone: new FormControl(null),
        office_fax: new FormControl(null),
        office_city: new FormControl(null),
        office_address_line1: new FormControl(null),
        office_postal_code: new FormControl(null),
        office_country_id: new FormControl(null),
        office_province_id: new FormControl(null),
        religion_id: new FormControl(null),
        nationality_id: new FormControl(109),
        last_education: new FormControl(null),
      }),
    });
    this.isLoading = false;
  }

  getStudentParentFormGroup(formGroupName: 'student_parent_father' | 'student_parent_mother' | 'student_parent_guardian') {
    return this.studentParentFormGroup.controls[formGroupName] as FormGroup;
  }

  onChangeSetPrimaryContact(item, type: string) {
    if (type === 'father') {
      this.getStudentParentFormGroup('student_parent_father').controls['student_primary_contact'].markAsTouched();
      this.getStudentParentFormGroup('student_parent_father').controls['student_primary_contact'].setValue(item === true ? 'Y' : 'N');
      this.getStudentParentFormGroup('student_parent_mother').controls['student_primary_contact'].setValue('N');
      this.getStudentParentFormGroup('student_parent_guardian').controls['student_primary_contact'].setValue('N');
    } else  if (type === 'mother') {
      this.getStudentParentFormGroup('student_parent_mother').controls['student_primary_contact'].markAsTouched();
      this.getStudentParentFormGroup('student_parent_mother').controls['student_primary_contact'].setValue(item === true ? 'Y' : 'N');
      this.getStudentParentFormGroup('student_parent_father').controls['student_primary_contact'].setValue('N');
      this.getStudentParentFormGroup('student_parent_guardian').controls['student_primary_contact'].setValue('N');
    } else {
      this.getStudentParentFormGroup('student_parent_guardian').controls['student_primary_contact'].markAsTouched();
      this.getStudentParentFormGroup('student_parent_guardian').controls['student_primary_contact'].setValue(item === true ? 'Y' : 'N');
      this.getStudentParentFormGroup('student_parent_father').controls['student_primary_contact'].setValue('N');
      this.getStudentParentFormGroup('student_parent_mother').controls['student_primary_contact'].setValue('N');
    }

    const isMotherChecked = this.getStudentParentFormGroup('student_parent_mother').controls['student_primary_contact'].value;
    const isFatherChecked = this.getStudentParentFormGroup('student_parent_father').controls['student_primary_contact'].value;
    const isGuardianChecked = this.getStudentParentFormGroup('student_parent_guardian').controls['student_primary_contact'].value;

    if (isMotherChecked === 'Y' || isFatherChecked === 'Y' || isGuardianChecked === 'Y') {
      this.isFather = false;
      this.isMother = false;
      this.isGuardian = false;
    } else {
      this.isFather = true;
      this.isMother = true;
      this.isGuardian = true;
    }
  }

  onChangeSetMailingAddressFather(item) {
    this.getStudentParentFormGroup('student_parent_father').controls['is_set_mailing_address'].markAsTouched();
    this.getStudentParentFormGroup('student_parent_father').controls['is_set_mailing_address'].setValue(item === true ? true : false);

    if (item === true) {
      this.getStudentParentFormGroup('student_parent_father').controls['mailing_country_id'].setValue(this.getStudentParentFormGroup('student_parent_father').controls['country_id'].value);
      this.getStudentParentFormGroup('student_parent_father').controls['mailing_province_id'].setValue(this.getStudentParentFormGroup('student_parent_father').controls['province_id'].value);
      this.getStudentParentFormGroup('student_parent_father').controls['mailing_city'].setValue(this.getStudentParentFormGroup('student_parent_father').controls['city'].value);
      this.getStudentParentFormGroup('student_parent_father').controls['mailing_districts'].setValue(this.getStudentParentFormGroup('student_parent_father').controls['districts'].value);
      this.getStudentParentFormGroup('student_parent_father').controls['mailing_sub_district']
        .setValue(this.getStudentParentFormGroup('student_parent_father').controls['sub_district'].value);
      this.getStudentParentFormGroup('student_parent_father').controls['mailing_village'].setValue(this.getStudentParentFormGroup('student_parent_father').controls['village'].value);
      this.getStudentParentFormGroup('student_parent_father').controls['mailing_address_line1'].setValue(this.getStudentParentFormGroup('student_parent_father').controls['address_line1'].value);
      this.getStudentParentFormGroup('student_parent_father').controls['mailing_postal_code'].setValue(this.getStudentParentFormGroup('student_parent_father').controls['postal_code'].value);

      this.getStudentParentFormGroup('student_parent_father').controls['mailing_country_id'].disable();
      this.getStudentParentFormGroup('student_parent_father').controls['mailing_province_id'].disable();
      this.getStudentParentFormGroup('student_parent_father').controls['mailing_city'].disable();
      this.getStudentParentFormGroup('student_parent_father').controls['mailing_districts'].disable();
      this.getStudentParentFormGroup('student_parent_father').controls['mailing_sub_district'].disable();
      this.getStudentParentFormGroup('student_parent_father').controls['mailing_sub_district'].disable();
      this.getStudentParentFormGroup('student_parent_father').controls['mailing_village'].disable();
      this.getStudentParentFormGroup('student_parent_father').controls['mailing_address_line1'].disable();
      this.getStudentParentFormGroup('student_parent_father').controls['mailing_postal_code'].disable();
    } else {
      this.getStudentParentFormGroup('student_parent_father').controls['mailing_country_id'].enable();
      this.getStudentParentFormGroup('student_parent_father').controls['mailing_province_id'].enable();
      this.getStudentParentFormGroup('student_parent_father').controls['mailing_city'].enable();
      this.getStudentParentFormGroup('student_parent_father').controls['mailing_districts'].enable();
      this.getStudentParentFormGroup('student_parent_father').controls['mailing_sub_district'].enable();
      this.getStudentParentFormGroup('student_parent_father').controls['mailing_sub_district'].enable();
      this.getStudentParentFormGroup('student_parent_father').controls['mailing_village'].enable();
      this.getStudentParentFormGroup('student_parent_father').controls['mailing_address_line1'].enable();
      this.getStudentParentFormGroup('student_parent_father').controls['mailing_postal_code'].enable();
    }
  }

  onChangeSetMailingAddressGuardian(item) {
    this.getStudentParentFormGroup('student_parent_guardian').controls['is_set_mailing_address'].markAsTouched();
    this.getStudentParentFormGroup('student_parent_guardian').controls['is_set_mailing_address'].setValue(item === true ? true : false);

    if (item === true) {
      this.getStudentParentFormGroup('student_parent_guardian').controls['mailing_country_id'].setValue(this.getStudentParentFormGroup('student_parent_guardian').controls['country_id'].value);
      this.getStudentParentFormGroup('student_parent_guardian').controls['mailing_province_id'].setValue(this.getStudentParentFormGroup('student_parent_guardian').controls['province_id'].value);
      this.getStudentParentFormGroup('student_parent_guardian').controls['mailing_city'].setValue(this.getStudentParentFormGroup('student_parent_guardian').controls['city'].value);
      this.getStudentParentFormGroup('student_parent_guardian').controls['mailing_districts'].setValue(this.getStudentParentFormGroup('student_parent_guardian').controls['districts'].value);
      this.getStudentParentFormGroup('student_parent_guardian').controls['mailing_sub_district']
        .setValue(this.getStudentParentFormGroup('student_parent_guardian').controls['sub_district'].value);
      this.getStudentParentFormGroup('student_parent_guardian').controls['mailing_village'].setValue(this.getStudentParentFormGroup('student_parent_guardian').controls['village'].value);
      this.getStudentParentFormGroup('student_parent_guardian').controls['mailing_address_line1'].setValue(this.getStudentParentFormGroup('student_parent_guardian').controls['address_line1'].value);
      this.getStudentParentFormGroup('student_parent_guardian').controls['mailing_postal_code'].setValue(this.getStudentParentFormGroup('student_parent_guardian').controls['postal_code'].value);

      this.getStudentParentFormGroup('student_parent_guardian').controls['mailing_country_id'].disable();
      this.getStudentParentFormGroup('student_parent_guardian').controls['mailing_province_id'].disable();
      this.getStudentParentFormGroup('student_parent_guardian').controls['mailing_city'].disable();
      this.getStudentParentFormGroup('student_parent_guardian').controls['mailing_districts'].disable();
      this.getStudentParentFormGroup('student_parent_guardian').controls['mailing_sub_district'].disable();
      this.getStudentParentFormGroup('student_parent_guardian').controls['mailing_sub_district'].disable();
      this.getStudentParentFormGroup('student_parent_guardian').controls['mailing_village'].disable();
      this.getStudentParentFormGroup('student_parent_guardian').controls['mailing_address_line1'].disable();
      this.getStudentParentFormGroup('student_parent_guardian').controls['mailing_postal_code'].disable();
    } else {
      this.getStudentParentFormGroup('student_parent_guardian').controls['mailing_country_id'].enable();
      this.getStudentParentFormGroup('student_parent_guardian').controls['mailing_province_id'].enable();
      this.getStudentParentFormGroup('student_parent_guardian').controls['mailing_city'].enable();
      this.getStudentParentFormGroup('student_parent_guardian').controls['mailing_districts'].enable();
      this.getStudentParentFormGroup('student_parent_guardian').controls['mailing_sub_district'].enable();
      this.getStudentParentFormGroup('student_parent_guardian').controls['mailing_sub_district'].enable();
      this.getStudentParentFormGroup('student_parent_guardian').controls['mailing_village'].enable();
      this.getStudentParentFormGroup('student_parent_guardian').controls['mailing_address_line1'].enable();
      this.getStudentParentFormGroup('student_parent_guardian').controls['mailing_postal_code'].enable();
    }
  }

  onChangeSetMailingAddressMother(item) {
    this.getStudentParentFormGroup('student_parent_mother').controls['is_set_mailing_address'].markAsTouched();
    this.getStudentParentFormGroup('student_parent_mother').controls['is_set_mailing_address'].setValue(item === true ? true : false);

    if (item === true) {
      this.getStudentParentFormGroup('student_parent_mother').controls['mailing_country_id'].setValue(this.getStudentParentFormGroup('student_parent_mother').controls['country_id'].value);
      this.getStudentParentFormGroup('student_parent_mother').controls['mailing_province_id'].setValue(this.getStudentParentFormGroup('student_parent_mother').controls['province_id'].value);
      this.getStudentParentFormGroup('student_parent_mother').controls['mailing_city'].setValue(this.getStudentParentFormGroup('student_parent_mother').controls['city'].value);
      this.getStudentParentFormGroup('student_parent_mother').controls['mailing_districts'].setValue(this.getStudentParentFormGroup('student_parent_mother').controls['districts'].value);
      this.getStudentParentFormGroup('student_parent_mother').controls['mailing_sub_district']
        .setValue(this.getStudentParentFormGroup('student_parent_mother').controls['sub_district'].value);
      this.getStudentParentFormGroup('student_parent_mother').controls['mailing_village'].setValue(this.getStudentParentFormGroup('student_parent_mother').controls['village'].value);
      this.getStudentParentFormGroup('student_parent_mother').controls['mailing_address_line1'].setValue(this.getStudentParentFormGroup('student_parent_mother').controls['address_line1'].value);
      this.getStudentParentFormGroup('student_parent_mother').controls['mailing_postal_code'].setValue(this.getStudentParentFormGroup('student_parent_mother').controls['postal_code'].value);

      this.getStudentParentFormGroup('student_parent_mother').controls['mailing_country_id'].disable();
      this.getStudentParentFormGroup('student_parent_mother').controls['mailing_province_id'].disable();
      this.getStudentParentFormGroup('student_parent_mother').controls['mailing_city'].disable();
      this.getStudentParentFormGroup('student_parent_mother').controls['mailing_districts'].disable();
      this.getStudentParentFormGroup('student_parent_mother').controls['mailing_sub_district'].disable();
      this.getStudentParentFormGroup('student_parent_mother').controls['mailing_sub_district'].disable();
      this.getStudentParentFormGroup('student_parent_mother').controls['mailing_village'].disable();
      this.getStudentParentFormGroup('student_parent_mother').controls['mailing_address_line1'].disable();
      this.getStudentParentFormGroup('student_parent_mother').controls['mailing_postal_code'].disable();
    } else {
      this.getStudentParentFormGroup('student_parent_mother').controls['mailing_country_id'].enable();
      this.getStudentParentFormGroup('student_parent_mother').controls['mailing_province_id'].enable();
      this.getStudentParentFormGroup('student_parent_mother').controls['mailing_city'].enable();
      this.getStudentParentFormGroup('student_parent_mother').controls['mailing_districts'].enable();
      this.getStudentParentFormGroup('student_parent_mother').controls['mailing_sub_district'].enable();
      this.getStudentParentFormGroup('student_parent_mother').controls['mailing_sub_district'].enable();
      this.getStudentParentFormGroup('student_parent_mother').controls['mailing_village'].enable();
      this.getStudentParentFormGroup('student_parent_mother').controls['mailing_address_line1'].enable();
      this.getStudentParentFormGroup('student_parent_mother').controls['mailing_postal_code'].enable();
    }
  }

  onChangeReligion(item, type: string) {
    if (type === 'father') {
      this.getStudentParentFormGroup('student_parent_father').controls['religion_id'].markAsTouched();
      this.getStudentParentFormGroup('student_parent_father').controls['religion_id'].setValue(item ? item.religion_id : null);
    } else if (type === 'mother') {
      this.getStudentParentFormGroup('student_parent_mother').controls['religion_id'].markAsTouched();
      this.getStudentParentFormGroup('student_parent_mother').controls['religion_id'].setValue(item ? item.religion_id : null);
    } else {
      this.getStudentParentFormGroup('student_parent_guardian').controls['religion_id'].markAsTouched();
      this.getStudentParentFormGroup('student_parent_guardian').controls['religion_id'].setValue(item ? item.religion_id : null);
    }
  }

  onChangeNationality(item, type: string) {
    if (type === 'father') {
      this.getStudentParentFormGroup('student_parent_father').controls['nationality_id'].markAsTouched();
      this.getStudentParentFormGroup('student_parent_father').controls['nationality_id'].setValue(item ? item.nationality_id : null);

      if (this.getStudentParentFormGroup('student_parent_father').controls['nationality_id'].value === 109) {
        this.getStudentParentFormGroup('student_parent_father').controls['kitas_no'].disable();
        this.getStudentParentFormGroup('student_parent_father').controls['kitas_expired_date'].disable();
      } else {
        this.getStudentParentFormGroup('student_parent_father').controls['kitas_no'].enable();
        this.getStudentParentFormGroup('student_parent_father').controls['kitas_expired_date'].enable();
      }
    } else if (type === 'mother') {
      this.getStudentParentFormGroup('student_parent_mother').controls['nationality_id'].markAsTouched();
      this.getStudentParentFormGroup('student_parent_mother').controls['nationality_id'].setValue(item ? item.nationality_id : null);

      if (this.getStudentParentFormGroup('student_parent_mother').controls['nationality_id'].value === 109) {
        this.getStudentParentFormGroup('student_parent_mother').controls['kitas_no'].disable();
        this.getStudentParentFormGroup('student_parent_mother').controls['kitas_expired_date'].disable();
      } else {
        this.getStudentParentFormGroup('student_parent_mother').controls['kitas_no'].enable();
        this.getStudentParentFormGroup('student_parent_mother').controls['kitas_expired_date'].enable();
      }
    } else {
      this.getStudentParentFormGroup('student_parent_guardian').controls['nationality_id'].markAsTouched();
      this.getStudentParentFormGroup('student_parent_guardian').controls['nationality_id'].setValue(item ? item.nationality_id : null);

      if (this.getStudentParentFormGroup('student_parent_guardian').controls['nationality_id'].value === 109) {
        this.getStudentParentFormGroup('student_parent_guardian').controls['kitas_no'].disable();
        this.getStudentParentFormGroup('student_parent_guardian').controls['kitas_expired_date'].disable();
      } else {
        this.getStudentParentFormGroup('student_parent_guardian').controls['kitas_no'].enable();
        this.getStudentParentFormGroup('student_parent_guardian').controls['kitas_expired_date'].enable();
      }
    }
  }

  onChangeCountry(item, type: string) {
    if (type === 'father') {
      this.getStudentParentFormGroup('student_parent_father').controls['country_id'].markAsTouched();
      this.getStudentParentFormGroup('student_parent_father').controls['country_id'].setValue(item ? +item.country_id : null);
    } else if (type === 'mother') {
      this.getStudentParentFormGroup('student_parent_mother').controls['country_id'].markAsTouched();
      this.getStudentParentFormGroup('student_parent_mother').controls['country_id'].setValue(item ? +item.country_id : null);
    } else {
      this.getStudentParentFormGroup('student_parent_guardian').controls['country_id'].markAsTouched();
      this.getStudentParentFormGroup('student_parent_guardian').controls['country_id'].setValue(item ? +item.country_id : null);
    }
  }

  onChangeProvince(item, type: string) {
    if (type === 'father') {
      this.getStudentParentFormGroup('student_parent_father').controls['province_id'].markAsTouched();
      this.getStudentParentFormGroup('student_parent_father').controls['province_id'].setValue(item ? item.province_id : null);
    } else if (type === 'mother') {
      this.getStudentParentFormGroup('student_parent_mother').controls['province_id'].markAsTouched();
      this.getStudentParentFormGroup('student_parent_mother').controls['province_id'].setValue(item ? item.province_id : null);
    } else {
      this.getStudentParentFormGroup('student_parent_guardian').controls['province_id'].markAsTouched();
      this.getStudentParentFormGroup('student_parent_guardian').controls['province_id'].setValue(item ? item.province_id : null);
    }
  }

  onChangeMailingCountry(item, type: string) {
    if (type === 'father') {
      this.getStudentParentFormGroup('student_parent_father').controls['mailing_country_id'].markAsTouched();
      this.getStudentParentFormGroup('student_parent_father').controls['mailing_country_id'].setValue(item ? +item.country_id : null);
    } else if (type === 'mother') {
      this.getStudentParentFormGroup('student_parent_mother').controls['mailing_country_id'].markAsTouched();
      this.getStudentParentFormGroup('student_parent_mother').controls['mailing_country_id'].setValue(item ? +item.country_id : null);
    } else {
      this.getStudentParentFormGroup('student_parent_guardian').controls['mailing_country_id'].markAsTouched();
      this.getStudentParentFormGroup('student_parent_guardian').controls['mailing_country_id'].setValue(item ? +item.country_id : null);
    }
  }

  onChangeMailingProvince(item, type: string) {
    if (type === 'father') {
      this.getStudentParentFormGroup('student_parent_father').controls['mailing_province_id'].markAsTouched();
      this.getStudentParentFormGroup('student_parent_father').controls['mailing_province_id'].setValue(item ? item.province_id : null);
    } else if (type === 'mother') {
      this.getStudentParentFormGroup('student_parent_mother').controls['mailing_province_id'].markAsTouched();
      this.getStudentParentFormGroup('student_parent_mother').controls['mailing_province_id'].setValue(item ? item.province_id : null);
    } else {
      this.getStudentParentFormGroup('student_parent_guardian').controls['mailing_province_id'].markAsTouched();
      this.getStudentParentFormGroup('student_parent_guardian').controls['mailing_province_id'].setValue(item ? item.province_id : null);
    }
  }

  onChangeOfficeCountry(item, type: string) {
    if (type === 'father') {
      this.getStudentParentFormGroup('student_parent_father').controls['office_country_id'].markAsTouched();
      this.getStudentParentFormGroup('student_parent_father').controls['office_country_id'].setValue(item ? +item.country_id : null);
    } else if (type === 'mother') {
      this.getStudentParentFormGroup('student_parent_mother').controls['office_country_id'].markAsTouched();
      this.getStudentParentFormGroup('student_parent_mother').controls['office_country_id'].setValue(item ? +item.country_id : null);
    } else {
      this.getStudentParentFormGroup('student_parent_guardian').controls['office_country_id'].markAsTouched();
      this.getStudentParentFormGroup('student_parent_guardian').controls['office_country_id'].setValue(item ? +item.country_id : null);
    }
  }

  onChangeOfficeProvince(item, type: string) {
    if (type === 'father') {
      this.getStudentParentFormGroup('student_parent_father').controls['office_province_id'].markAsTouched();
      this.getStudentParentFormGroup('student_parent_father').controls['office_province_id'].setValue(item ? item.province_id : null);
    } else if (type === 'mother') {
      this.getStudentParentFormGroup('student_parent_mother').controls['office_province_id'].markAsTouched();
      this.getStudentParentFormGroup('student_parent_mother').controls['office_province_id'].setValue(item ? item.province_id : null);
    } else {
      this.getStudentParentFormGroup('student_parent_guardian').controls['office_province_id'].markAsTouched();
      this.getStudentParentFormGroup('student_parent_guardian').controls['office_province_id'].setValue(item ? item.province_id : null);
    }
  }

  onClickNext() {
    this.onNext.emit(true);
  }

  onClickPrev() {
    this.onPrev.emit(null);
  }
}
