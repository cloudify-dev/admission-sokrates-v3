import {
  Component,
  OnInit,
  ChangeDetectionStrategy,
  Output,
  EventEmitter,
  Input,
  ChangeDetectorRef,
} from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NbToastrService } from '@nebular/theme';
import * as moment from 'moment';
import { code } from '../../../../../../../../../@core/data/code';
import { GeneralService } from '../../../../../../../../../@core/api/general.service';

@Component({
  selector: 'skr-guardian-parent-form',
  templateUrl: './guardian-parent-form.component.html',
  styleUrls: ['./guardian-parent-form.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GuardianParentFormComponent implements OnInit {
  @Input()
  primaryContact: any = null;

  @Input()
  parentProfileForm: FormGroup = null;

  @Output()
  onNext = new EventEmitter();

  @Output()
  onPrev = new EventEmitter();

  loading = {
    page: false,
    nationality: false,
    religion: false,
  };

  saving = {
    page: false,
  };

  subscriber = {
    nationalities: null,
    religions: null,
  };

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

  salaryRanges = [
    { salary_range: '< Rp 1.000.000' },
    { salary_range: 'Rp 1.000.000 - Rp. 3.000.000' },
    { salary_range: 'Rp 3.000.000 - Rp. 5.000.000' },
    { salary_range: '> Rp. 5.000.000' },
  ];

  genders = [
    { label: 'Male', value: 'M' },
    { label: 'Female', value: 'F' },
  ];

  guardianForm: FormGroup;
  error = null;
  skipForm = false;

  constructor() {}

  ngOnInit(): void {
    this.initForm();
  }

  initForm(): void {
    this.guardianForm = new FormGroup({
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
      phone_number: new FormControl(null, [
        Validators.pattern(/^(?:\+62|\(0\d{2,3}\)|0)\s?(?:361|8[17]\s?\d?)?(?:[ -]?\d{3,4}){2,3}$/),
      ]),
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
      gender: new FormControl(null),
      passport_expiry_date_label: new FormControl(null),
      nationality_name: new FormControl(null),
    });
  }

  onChangeProvince(item: any): void {
    this.guardianForm.controls['province_id'].setValue(item ? +item.province_id : null);

    this.guardianForm.controls['regency_id'].setValue(null);
    this.guardianForm.controls['subdistrict_id'].setValue(null);
    this.guardianForm.controls['sub_district'].setValue(null);
    this.guardianForm.controls['village_id'].setValue(null);
    this.guardianForm.controls['urban_village'].setValue(null);
  }

  onChangeRegency(item: any): void {
    this.guardianForm.controls['regency_id'].setValue(item ? +item.regency_id : null);

    this.guardianForm.controls['subdistrict_id'].setValue(null);
    this.guardianForm.controls['sub_district'].setValue(null);
    this.guardianForm.controls['village_id'].setValue(null);
    this.guardianForm.controls['urban_village'].setValue(null);
  }

  onChangeSubdistrict(item: any): void {
    this.guardianForm.controls['subdistrict_id'].setValue(item ? +item.subdistrict_id : null);
    this.guardianForm.controls['sub_district'].setValue(item ? item.subdistrict_name : null);

    this.guardianForm.controls['village_id'].setValue(null);
    this.guardianForm.controls['urban_village'].setValue(null);
  }

  onChangeVillage(item: any): void {
    this.guardianForm.controls['village_id'].setValue(item ? +item.village_id : null);
    this.guardianForm.controls['urban_village'].setValue(item ? item.village_name : null);
  }

  onChangeNationality(item): void {
    this.guardianForm.controls['nationality_id'].setValue(item ? +item.nationality_id : null);
  }

  onChangeReligion(item): void {
    this.guardianForm.controls['religion_id'].setValue(item ? +item.religion_id : null);
  }

  onCheckDateChange(tag, item): void {
    if (tag === 'date-of-birth') {
      this.guardianForm.controls['date_of_birth'].markAsTouched();
      this.guardianForm.controls['date_of_birth'].setValue(moment(new Date(item)));
      this.guardianForm.controls['date_of_birth_label'].setValue(moment(new Date(item)).format('MMM DD, YYYY'));
    } else if (tag === 'passport-expiry-date') {
      this.guardianForm.controls['passport_expiry_date'].markAsTouched();
      this.guardianForm.controls['passport_expiry_date'].setValue(moment(new Date(item)));
      this.guardianForm.controls['passport_expiry_date_label'].setValue(moment(new Date(item)).format('MMM DD, YYYY'));
    }
  }

  checkSkipForm(checked: boolean) {
    this.skipForm = checked;
  }

  onClickNext(): void {
    this.onNext.emit(this.guardianForm.value);
  }

  onClickPrev(): void {
    this.onPrev.emit(null);
  }
}
