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
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NbToastrService } from '@nebular/theme';
import * as moment from 'moment';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { code } from '../../../../../../../../../@core/data/code';
import { GeneralService } from '../../../../../../../../../@core/api/general.service';

@Component({
  selector: 'skr-guardian-parent-form-v2',
  templateUrl: './guardian-parent-form.component.html',
  styleUrls: ['./guardian-parent-form.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GuardianParentFormV2Component implements OnInit, OnDestroy {
  private readonly STORAGE_KEY = 'guardian_parent_form_draft';
  private formSubscription: any;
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

  constructor(private ref: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.initForm();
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
      nationality_name: new FormControl(null),
      village_name: new FormControl(null),
      subdistrict_name: new FormControl(null),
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
    this.guardianForm.controls['village_name'].setValue(item ? item.village_name : null);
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
    console.log('[AutoSave Guardian] Form data saved');
  }

  private restoreFormData(): void {
    try {
      const saved = localStorage.getItem(this.STORAGE_KEY);
      if (saved) {
        const savedData = JSON.parse(saved);
        if (savedData && savedData.formData) {
          // tslint:disable-next-line:no-console
          console.log('[AutoRestore Guardian] Restoring form data');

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
      console.error('[AutoRestore Guardian] Error:', error);
    }
  }

  public clearSavedData(): void {
    localStorage.removeItem(this.STORAGE_KEY);
    // tslint:disable-next-line:no-console
    console.log('[AutoSave Guardian] Data cleared');
  }
}
