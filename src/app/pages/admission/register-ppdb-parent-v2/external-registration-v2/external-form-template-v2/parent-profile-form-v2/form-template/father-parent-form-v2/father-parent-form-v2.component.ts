import {
  Component,
  OnInit,
  ChangeDetectionStrategy,
  Output,
  EventEmitter,
  Input,
  ChangeDetectorRef,
} from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { NbToastrService } from '@nebular/theme';
import * as moment from 'moment';
import { GeneralService } from '../../../../../../../../@core/api/general.service';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'skr-father-parent-form-v2',
  templateUrl: './father-parent-form-v2.component.html',
  styleUrls: ['./father-parent-form-v2.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FatherParentFormV2Component implements OnInit {
  @Input()
  primaryContact: any = null;

  @Input()
  parentCandidateProfile: any = null;

  @Output()
  onNext = new EventEmitter();

  @Output()
  onPrev = new EventEmitter();

  salaryRanges = [
    { salary_range: '< Rp 1.000.000' },
    { salary_range: 'Rp 1.000.000 - Rp. 3.000.000' },
    { salary_range: 'Rp 3.000.000 - Rp. 5.000.000' },
    { salary_range: '> Rp. 5.000.000' },
  ];

  educations = [
    { education: 'None' },
    { education: 'SD' },
    { education: 'SMP' },
    { education: 'SMA' },
    { education: 'D3' },
    { education: 'D4/S1' },
    { education: 'S2' },
    { education: 'S3' },
  ];

  loading = {
    page: false,
    provinces: false,
  };

  saving = {
    page: false,
  };

  fatherForm: FormGroup;
  error = null;
  skipForm = false;
  provinces = [];
  subscriber = null;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
  ) { }

  ngOnInit(): void {
    this.initForm(this.primaryContact);

    if (this.parentCandidateProfile.father !== null) {
      // kalau data mother ngga null, patch datanya
      this.patchFatherDataValue();
    } else {
      this.skipForm = true;
    }
  }

  initForm(isPrimary: any = null) {
    if (isPrimary === 'Father') {
      this.fatherForm = new FormGroup({
        parent_name: new FormControl(null, Validators.required),
        cellular_number: new FormControl(null, [
          Validators.required,
          Validators.pattern(/^(^\+62|62|^08)(\d{3,4}-?){2}\d{2,4}$/),
        ]),
        address: new FormControl(null, Validators.required),
        religion_id: new FormControl(null),
        place_of_birth: new FormControl(null),
        date_of_birth: new FormControl(null),
        nationality_id: new FormControl(109),
        identification_number: new FormControl(null),
        passport_number: new FormControl(null),
        passport_expiry_date: new FormControl(null),
        kitas_number: new FormControl(null),
        kitas_expiry_date: new FormControl(null),
        education: new FormControl(null),
        phone_number: new FormControl(null, []),
        neighbourhood_number: new FormControl(null),
        hamlet_number: new FormControl(null),
        province_id: new FormControl(null),
        regency_id: new FormControl(null),
        subdistrict_id: new FormControl(null),
        village_id: new FormControl(null),
        urban_village: new FormControl(null),
        sub_district: new FormControl(null),
        postal_code: new FormControl(null),
        employment_company: new FormControl(null),
        job_title: new FormControl(null),
        salary_range: new FormControl(null),
        date_of_birth_label: new FormControl(null),
        passport_expiry_date_label: new FormControl(null),
        parent_id: new FormControl(null),
        user_uuid: new FormControl(null),
        nationality_name: new FormControl(null),
        village_name: new FormControl(null),
        subdistrict_name: new FormControl(null),
      });
    } else {
      this.fatherForm = new FormGroup({
        parent_name: new FormControl(null),
        cellular_number: new FormControl(null, [Validators.pattern(/^(^\+62|62|^08)(\d{3,4}-?){2}\d{2,4}$/)]),
        address: new FormControl(null),
        religion_id: new FormControl(null),
        place_of_birth: new FormControl(null),
        date_of_birth: new FormControl(null),
        nationality_id: new FormControl(109),
        identification_number: new FormControl(null),
        passport_number: new FormControl(null),
        passport_expiry_date: new FormControl(null),
        kitas_number: new FormControl(null),
        kitas_expiry_date: new FormControl(null),
        education: new FormControl(null),
        phone_number: new FormControl(null, []),
        neighbourhood_number: new FormControl(null),
        hamlet_number: new FormControl(null),
        province_id: new FormControl(null),
        regency_id: new FormControl(null),
        subdistrict_id: new FormControl(null),
        village_id: new FormControl(null),
        urban_village: new FormControl(null),
        sub_district: new FormControl(null),
        postal_code: new FormControl(null),
        employment_company: new FormControl(null),
        job_title: new FormControl(null),
        salary_range: new FormControl(null),
        date_of_birth_label: new FormControl(null),
        passport_expiry_date_label: new FormControl(null),
        parent_id: new FormControl(null),
        user_uuid: new FormControl(null),
        nationality_name: new FormControl(null),
        village_name: new FormControl(null),
        subdistrict_name: new FormControl(null),
      });
    }
  }

  patchFatherDataValue() {
    this.fatherForm.patchValue({
      parent_name: this.parentCandidateProfile.father.parent_name,
      cellular_number: this.parentCandidateProfile.father.cellular_number,
      address: this.parentCandidateProfile.father.address,
      religion_id: this.parentCandidateProfile.father.religion_id,
      place_of_birth: this.parentCandidateProfile.father.place_of_birth,
      date_of_birth: this.parentCandidateProfile.father.date_of_birth ? moment(new Date(this.parentCandidateProfile.father.date_of_birth)) : null,
      date_of_birth_label: this.parentCandidateProfile.father.date_of_birth ? moment(new Date(this.parentCandidateProfile.father.date_of_birth)).format('MMM DD, YYYY') : null,
      nationality_id: this.parentCandidateProfile.father.nationality_id,
      identification_number: this.parentCandidateProfile.father.identification_number,
      passport_number: this.parentCandidateProfile.father.passport_number,
      passport_expiry_date: this.parentCandidateProfile.father.passport_expiry_date ? moment(new Date(this.parentCandidateProfile.father.passport_expiry_date)) : null,
      passport_expiry_date_label: this.parentCandidateProfile.father.passport_expiry_date ? moment(new Date(this.parentCandidateProfile.father.passport_expiry_date)).format('MMM DD, YYYY') : null,
      kitas_number: this.parentCandidateProfile.father.kitas_number,
      kitas_expiry_date: this.parentCandidateProfile.father.kitas_expiry_date ? moment(new Date(this.parentCandidateProfile.father.kitas_expiry_date)) : null,
      education: this.parentCandidateProfile.father.education,
      phone_number: this.parentCandidateProfile.father.phone_number,
      neighbourhood_number: this.parentCandidateProfile.father.neighbourhood_number,
      hamlet_number: this.parentCandidateProfile.father.hamlet_number,
      province_id: this.parentCandidateProfile.father.province_id,
      regency_id: this.parentCandidateProfile.father.regency_id,
      subdistrict_id: this.parentCandidateProfile.father.subdistrict_id,
      village_id: this.parentCandidateProfile.father.village_id,
      urban_village: this.parentCandidateProfile.father.urban_village,
      sub_district: this.parentCandidateProfile.father.sub_district,
      postal_code: this.parentCandidateProfile.father.postal_code,
      employment_company: this.parentCandidateProfile.father.employment_company,
      job_title: this.parentCandidateProfile.father.job_title,
      salary_range: this.parentCandidateProfile.father.salary_range,
      gender: 'M',
      parent_type: 'Father',
      parent_id: this.parentCandidateProfile.father.parent_id,
      user_uuid: this.parentCandidateProfile.father.user_uuid,
      nationality_name: this.parentCandidateProfile.father.nationality_name,
      village_name: this.parentCandidateProfile.father.village_name,
      subdistrict_name: this.parentCandidateProfile.father.subdistrict_name,
    });

    console.log('this.fatherForm.value v2', this.fatherForm.value);

    const invalidControls = Object.keys(this.fatherForm.controls).filter(key => {
      return this.fatherForm.get(key)?.invalid;
    });

    console.log('Invalid Controls and Their Values:');
    invalidControls.forEach(key => {
      const control = this.fatherForm.get(key);
      console.log(`Control: ${key}, Value: ${control?.value}`);
    });
  }

  onChangeProvince(item: any): void {
    this.fatherForm.controls['province_id'].setValue(item ? +item.province_id : null);
  }

  onChangeRegency(item: any): void {
    this.fatherForm.controls['regency_id'].setValue(item ? +item.regency_id : null);
  }

  onChangeSubdistrict(item: any): void {
    this.fatherForm.controls['subdistrict_id'].setValue(item ? +item.subdistrict_id : null);
    this.fatherForm.controls['subdistrict_name'].setValue(item ? item.subdistrict_name : null);
  }

  onChangeVillage(item: any): void {
    this.fatherForm.controls['village_id'].setValue(item ? +item.village_id : null);
    this.fatherForm.controls['village_name'].setValue(item ? item.village_name : null);
  }

  onChangeNationality(item): void {
    this.fatherForm.controls['nationality_id'].setValue(item ? +item.nationality_id : null);
  }

  onChangeReligion(item): void {
    this.fatherForm.controls['religion_id'].setValue(item ? +item.religion_id : null);
  }

  checkSkipForm(checked: boolean) {
    this.skipForm = checked;
  }

  onCheckDateChange(tag, item): void {
    if (tag === 'date-of-birth') {
      this.fatherForm.controls['date_of_birth'].markAsTouched();
      this.fatherForm.controls['date_of_birth'].setValue(moment(new Date(item)));
      this.fatherForm.controls['date_of_birth_label'].setValue(moment(new Date(item)).format('MMM DD, YYYY'));
    } else if (tag === 'passport-expiry-date') {
      this.fatherForm.controls['passport_expiry_date'].markAsTouched();
      this.fatherForm.controls['passport_expiry_date'].setValue(moment(new Date(item)));
      this.fatherForm.controls['passport_expiry_date_label'].setValue(moment(new Date(item)).format('MMM DD, YYYY'));
    }
  }

  onClickNext(): void {
    this.onNext.emit(this.fatherForm.value);
  }

  onClickPrev(): void {
    this.onPrev.emit(null);
  }

  onCancel(): void {
    this.router.navigate(['/pages/admission/registration/ppdb/parent'], { relativeTo: this.route });
  }
}
