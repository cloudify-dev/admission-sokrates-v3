import {
  Component,
  OnInit,
  ChangeDetectionStrategy,
  Output,
  EventEmitter,
  Input,
  OnDestroy,
  ChangeDetectorRef,
} from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import moment from 'moment';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';

@Component({
  selector: 'skr-guardian-parent-form-v2',
  templateUrl: './guardian-parent-form-v2.component.html',
  styleUrls: ['./guardian-parent-form-v2.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GuardianParentFormV2Component implements OnInit, OnDestroy {
  private readonly STORAGE_KEY = 'guardian_parent_form_v2_draft';
  private formSubscription: any;
  @Input()
  primaryContact: any = null;

  @Input()
  parentProfileForm: FormGroup = null;

  @Input()
  parentCandidateProfile: any = null;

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

  constructor(private ref: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.initForm();

    if (this.parentCandidateProfile.guardian !== null) {
      this.patchGuardianDataValue();
    } else {
      this.skipForm = true;
    }

    this.restoreFormData();
    this.setupAutoSave();
  }

  ngOnDestroy(): void {
    if (this.formSubscription) {
      this.formSubscription.unsubscribe();
    }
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
      phone_number: new FormControl(null), // [Validators.pattern(/^(\+62|62|0)([2-7]|9)\d(\d)?[2-9](\d){6,7}$/)]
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
      parent_id: new FormControl(null),
      user_uuid: new FormControl(null),
      nationality_name: new FormControl(null),
      village_name: new FormControl(null),
      subdistrict_name: new FormControl(null),
    });
  }

  patchGuardianDataValue() {
    this.guardianForm.patchValue({
      parent_name: this.parentCandidateProfile.guardian.parent_name,
      cellular_number: this.parentCandidateProfile.guardian.cellular_number,
      address: this.parentCandidateProfile.guardian.address,
      religion_id: this.parentCandidateProfile.guardian.religion_id,
      place_of_birth: this.parentCandidateProfile.guardian.place_of_birth,
      date_of_birth: this.parentCandidateProfile.guardian.date_of_birth
        ? moment(new Date(this.parentCandidateProfile.guardian.date_of_birth))
        : null,
      date_of_birth_label: this.parentCandidateProfile.guardian.date_of_birth
        ? moment(new Date(this.parentCandidateProfile.guardian.date_of_birth)).format('MMM DD, YYYY')
        : null,
      nationality_id: this.parentCandidateProfile.guardian.nationality_id,
      identification_number: this.parentCandidateProfile.guardian.identification_number,
      passport_number: this.parentCandidateProfile.guardian.passport_number,
      passport_expiry_date: this.parentCandidateProfile.guardian.passport_expiry_date
        ? moment(new Date(this.parentCandidateProfile.guardian.passport_expiry_date))
        : null,
      passport_expiry_date_label: this.parentCandidateProfile.guardian.passport_expiry_date
        ? moment(new Date(this.parentCandidateProfile.guardian.passport_expiry_date)).format('MMM DD, YYYY')
        : null,
      kitas_number: this.parentCandidateProfile.guardian.kitas_number,
      kitas_expiry_date: this.parentCandidateProfile.guardian.kitas_expiry_date
        ? moment(new Date(this.parentCandidateProfile.guardian.kitas_expiry_date))
        : null,
      education: this.parentCandidateProfile.guardian.education,
      phone_number: this.parentCandidateProfile.guardian.phone_number,
      neighbourhood_number: this.parentCandidateProfile.guardian.neighbourhood_number,
      hamlet_number: this.parentCandidateProfile.guardian.hamlet_number,
      province_id: this.parentCandidateProfile.guardian.province_id,
      regency_id: this.parentCandidateProfile.guardian.regency_id,
      subdistrict_id: this.parentCandidateProfile.guardian.subdistrict_id,
      village_id: this.parentCandidateProfile.guardian.village_id,
      urban_village: this.parentCandidateProfile.guardian.urban_village,
      sub_district: this.parentCandidateProfile.guardian.sub_district,
      postal_code: this.parentCandidateProfile.guardian.postal_code,
      employment_company: this.parentCandidateProfile.guardian.employment_company,
      job_title: this.parentCandidateProfile.guardian.job_title,
      salary_range: this.parentCandidateProfile.guardian.salary_range,
      gender: this.parentCandidateProfile.guardian.gender === 'MALE' ? 'M' : 'F',
      parent_type: 'Guardian',
      parent_id: this.parentCandidateProfile.guardian.parent_id,
      user_uuid: this.parentCandidateProfile.guardian.user_uuid,
      nationality_name: this.parentCandidateProfile.guardian.nationality_name,
      village_name: this.parentCandidateProfile.guardian.village_name,
      subdistrict_name: this.parentCandidateProfile.guardian.subdistrict_name,
    });
  }

  onChangeProvince(item: any): void {
    this.guardianForm.controls['province_id'].setValue(item ? +item.province_id : null);
  }

  onChangeRegency(item: any): void {
    this.guardianForm.controls['regency_id'].setValue(item ? +item.regency_id : null);
  }

  onChangeSubdistrict(item: any): void {
    this.guardianForm.controls['subdistrict_id'].setValue(item ? +item.subdistrict_id : null);
    this.guardianForm.controls['subdistrict_name'].setValue(item ? item.subdistrict_name : null);
  }

  onChangeVillage(item: any): void {
    this.guardianForm.controls['village_id'].setValue(item ? +item.village_id : null);
    this.guardianForm.controls['village_name'].setValue(item ? +item.village_id : null);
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
    this.saveFormData(this.guardianForm.value);
  }

  onClickNext(): void {
    this.onNext.emit(this.guardianForm.value);
  }

  onClickPrev(): void {
    this.onPrev.emit(null);
  }

  private setupAutoSave(): void {
    this.formSubscription = this.guardianForm.valueChanges
      .pipe(debounceTime(1000), distinctUntilChanged())
      .subscribe((formValue) => {
        if (this.hasAnyValue(formValue)) {
          this.saveFormData(formValue);
        }
      });
  }

  private hasAnyValue(obj: any): boolean {
    if (!obj) return false;
    for (const key in obj) {
      if (obj.hasOwnProperty(key)) {
        const value = obj[key];
        if (value !== null && value !== undefined && value !== '') {
          return true;
        }
      }
    }
    return false;
  }

  private saveFormData(formValue: any): void {
    const dataToSave = {
      formData: formValue,
      skipForm: this.skipForm,
      timestamp: new Date().toISOString(),
    };
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(dataToSave));
    // tslint:disable-next-line:no-console
    console.log('[AutoSave Guardian V2] Form data saved');
  }

  private restoreFormData(): void {
    try {
      const saved = localStorage.getItem(this.STORAGE_KEY);
      if (saved) {
        const savedData = JSON.parse(saved);
        if (savedData && savedData.formData) {
          // tslint:disable-next-line:no-console
          console.log('[AutoRestore Guardian V2] Restoring form data');

          if (savedData.skipForm !== undefined) {
            // Force skipForm to false if this is the primary contact
            if (this.primaryContact === 'Guardian') {
              this.skipForm = false;
            } else {
              this.skipForm = savedData.skipForm;
            }
          }

          const formData = { ...savedData.formData };

          if (formData.date_of_birth_label) {
            formData.date_of_birth_label = moment(new Date(formData.date_of_birth_label)).format('MMM DD, YYYY');
          }

          if (formData.passport_expiry_date_label) {
            formData.passport_expiry_date_label = moment(new Date(formData.passport_expiry_date_label)).format(
              'MMM DD, YYYY',
            );
          }

          this.guardianForm.patchValue(formData, { emitEvent: false });
          this.ref.detectChanges();
        }
      }
    } catch (error) {
      console.error('[AutoRestore Guardian V2] Error:', error);
    }
  }
}
