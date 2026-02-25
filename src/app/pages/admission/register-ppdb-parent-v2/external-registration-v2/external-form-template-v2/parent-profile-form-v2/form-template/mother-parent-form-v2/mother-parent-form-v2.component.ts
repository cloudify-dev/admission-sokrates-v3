import {
  Component,
  OnInit,
  ChangeDetectionStrategy,
  Output,
  EventEmitter,
  Input,
  ChangeDetectorRef,
  OnDestroy,
} from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import * as moment from 'moment';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';

@Component({
  selector: 'skr-mother-parent-form-v2',
  templateUrl: './mother-parent-form-v2.component.html',
  styleUrls: ['./mother-parent-form-v2.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MotherParentFormV2Component implements OnInit, OnDestroy {
  private readonly STORAGE_KEY = 'mother_parent_form_v2_draft';
  private formSubscription: any;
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
  };

  saving = {
    page: false,
  };

  motherForm: FormGroup;
  error = null;
  skipForm = false;

  constructor(private router: Router, private route: ActivatedRoute, private ref: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.initForm(this.primaryContact);

    if (this.parentCandidateProfile.mother !== null) {
      // kalau data mother ngga null, patch datanya
      this.patchMotherDataValue();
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

  initForm(isPrimary: any = null) {
    if (isPrimary === 'Mother') {
      this.motherForm = new FormGroup({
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
        passport_expiry_date_label: new FormControl(null),
        parent_id: new FormControl(null),
        user_uuid: new FormControl(null),
        nationality_name: new FormControl(null),
        village_name: new FormControl(null),
        subdistrict_name: new FormControl(null),
      });
    } else {
      this.motherForm = new FormGroup({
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
        passport_expiry_date_label: new FormControl(null),
        parent_id: new FormControl(null),
        user_uuid: new FormControl(null),
        nationality_name: new FormControl(null),
        village_name: new FormControl(null),
        subdistrict_name: new FormControl(null),
      });
    }
  }

  patchMotherDataValue() {
    this.motherForm.patchValue({
      parent_name: this.parentCandidateProfile.mother.parent_name,
      cellular_number: this.parentCandidateProfile.mother.cellular_number,
      address: this.parentCandidateProfile.mother.address,
      religion_id: this.parentCandidateProfile.mother.religion_id,
      place_of_birth: this.parentCandidateProfile.mother.place_of_birth,
      date_of_birth: this.parentCandidateProfile.mother.date_of_birth
        ? moment(new Date(this.parentCandidateProfile.mother.date_of_birth))
        : null,
      date_of_birth_label: this.parentCandidateProfile.mother.date_of_birth
        ? moment(new Date(this.parentCandidateProfile.mother.date_of_birth)).format('MMM DD, YYYY')
        : null,
      nationality_id: this.parentCandidateProfile.mother.nationality_id,
      identification_number: this.parentCandidateProfile.mother.identification_number,
      passport_number: this.parentCandidateProfile.mother.passport_number,
      passport_expiry_date: this.parentCandidateProfile.mother.passport_expiry_date
        ? moment(new Date(this.parentCandidateProfile.mother.passport_expiry_date))
        : null,
      passport_expiry_date_label: this.parentCandidateProfile.mother.passport_expiry_date
        ? moment(new Date(this.parentCandidateProfile.mother.passport_expiry_date)).format('MMM DD, YYYY')
        : null,
      kitas_number: this.parentCandidateProfile.mother.kitas_number,
      kitas_expiry_date: this.parentCandidateProfile.mother.kitas_expiry_date
        ? moment(new Date(this.parentCandidateProfile.mother.kitas_expiry_date))
        : null,
      education: this.parentCandidateProfile.mother.education,
      phone_number: this.parentCandidateProfile.mother.phone_number,
      neighbourhood_number: this.parentCandidateProfile.mother.neighbourhood_number,
      hamlet_number: this.parentCandidateProfile.mother.hamlet_number,
      province_id: this.parentCandidateProfile.mother.province_id,
      regency_id: this.parentCandidateProfile.mother.regency_id,
      subdistrict_id: this.parentCandidateProfile.mother.subdistrict_id,
      village_id: this.parentCandidateProfile.mother.village_id,
      urban_village: this.parentCandidateProfile.mother.urban_village,
      sub_district: this.parentCandidateProfile.mother.sub_district,
      postal_code: this.parentCandidateProfile.mother.postal_code,
      employment_company: this.parentCandidateProfile.mother.employment_company,
      job_title: this.parentCandidateProfile.mother.job_title,
      salary_range: this.parentCandidateProfile.mother.salary_range,
      gender: 'F',
      parent_type: 'Mother',
      parent_id: this.parentCandidateProfile.mother.parent_id,
      user_uuid: this.parentCandidateProfile.mother.user_uuid,
      nationality_name: this.parentCandidateProfile.mother.nationality_name,
      village_name: this.parentCandidateProfile.mother.village_name,
      subdistrict_name: this.parentCandidateProfile.mother.subdistrict_name,
    });
  }

  onChangeProvince(item: any): void {
    this.motherForm.controls['province_id'].setValue(item ? +item.province_id : null);
  }

  onChangeRegency(item: any): void {
    this.motherForm.controls['regency_id'].setValue(item ? +item.regency_id : null);
  }

  onChangeSubdistrict(item: any): void {
    this.motherForm.controls['subdistrict_id'].setValue(item ? +item.subdistrict_id : null);
    this.motherForm.controls['subdistrict_name'].setValue(item ? item.subdistrict_name : null);
  }

  onChangeVillage(item: any): void {
    this.motherForm.controls['village_id'].setValue(item ? +item.village_id : null);
    this.motherForm.controls['village_name'].setValue(item ? item.village_name : null);
  }

  onChangeNationality(item): void {
    this.motherForm.controls['nationality_id'].setValue(item ? +item.nationality_id : null);
  }

  onChangeReligion(item): void {
    this.motherForm.controls['religion_id'].setValue(item ? +item.religion_id : null);
  }

  checkSkipForm(checked: boolean): void {
    this.skipForm = checked;
    this.saveFormData(this.motherForm.value);
  }

  onCheckDateChange(tag, item): void {
    if (tag === 'date-of-birth') {
      this.motherForm.controls['date_of_birth'].markAsTouched();
      this.motherForm.controls['date_of_birth'].setValue(moment(new Date(item)));
      this.motherForm.controls['date_of_birth_label'].setValue(moment(new Date(item)).format('MMM DD, YYYY'));
    } else if (tag === 'passport-expiry-date') {
      this.motherForm.controls['passport_expiry_date'].markAsTouched();
      this.motherForm.controls['passport_expiry_date'].setValue(moment(new Date(item)));
      this.motherForm.controls['passport_expiry_date_label'].setValue(moment(new Date(item)).format('MMM DD, YYYY'));
    }
  }

  onClickNext(): void {
    this.onNext.emit(this.motherForm.value);
  }

  onClickPrev(): void {
    this.onPrev.emit(null);
  }

  onCancel(): void {
    this.router.navigate(['/pages/admission/registration/ppdb/parent-v2'], { relativeTo: this.route });
  }

  private setupAutoSave(): void {
    this.formSubscription = this.motherForm.valueChanges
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
    console.log('[AutoSave Mother V2] Form data saved');
  }

  private restoreFormData(): void {
    try {
      const saved = localStorage.getItem(this.STORAGE_KEY);
      if (saved) {
        const savedData = JSON.parse(saved);
        if (savedData && savedData.formData) {
          // tslint:disable-next-line:no-console
          console.log('[AutoRestore Mother V2] Restoring form data');

          if (savedData.skipForm !== undefined) {
            // Force skipForm to false if this is the primary contact
            if (this.primaryContact === 'Mother') {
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

          this.motherForm.patchValue(formData, { emitEvent: false });
          this.ref.detectChanges();
        }
      }
    } catch (error) {
      console.error('[AutoRestore Mother V2] Error:', error);
    }
  }
}
