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
import * as moment from 'moment';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { GeneralService } from '../../../../../../../../../@core/api/general.service';
import { NbToastrService } from '@nebular/theme';
import { code } from '../../../../../../../../../@core/data/code';

@Component({
  selector: 'skr-father-parent-form-v2',
  templateUrl: './father-parent-form.component.html',
  styleUrls: ['./father-parent-form.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FatherParentFormV2Component implements OnInit, OnDestroy {
  private readonly STORAGE_KEY = 'father_parent_form_draft';
  private formSubscription: any;
  @Input()
  primaryContact: any = null;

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
  clientUuid: string | null = null;
  clientName: string | null = null;

  constructor(
    private generalService: GeneralService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.initForm(this.primaryContact);
    this.loadClientData();
    this.restoreFormData();
    this.setupAutoSave();
  }

  ngOnDestroy(): void {
    if (this.formSubscription) {
      this.formSubscription.unsubscribe();
    }
  }

  loadClientData(): void {
    this.clientUuid = localStorage.getItem('client.uuid');
    this.clientName = localStorage.getItem('client.name');
    this.ref.detectChanges();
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
        nationality_name: new FormControl(null),
        village_name: new FormControl(null),
        subdistrict_name: new FormControl(null),
      });
    }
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
    this.saveFormData(this.fatherForm.value);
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

  private setupAutoSave(): void {
    this.formSubscription = this.fatherForm.valueChanges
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
    console.log('[AutoSave Father] Form data saved');
  }

  private restoreFormData(): void {
    try {
      const saved = localStorage.getItem(this.STORAGE_KEY);
      if (saved) {
        const savedData = JSON.parse(saved);
        if (savedData && savedData.formData) {
          // tslint:disable-next-line:no-console
          console.log('[AutoRestore Father] Restoring form data');

          if (savedData.skipForm !== undefined) {
            // Force skipForm to false if this is the primary contact
            if (this.primaryContact === 'Father') {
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

          this.fatherForm.patchValue(formData, { emitEvent: false });
          this.ref.detectChanges();
        }
      }
    } catch (error) {
      console.error('[AutoRestore Father] Error:', error);
    }
  }

  public clearSavedData(): void {
    localStorage.removeItem(this.STORAGE_KEY);
    // tslint:disable-next-line:no-console
    console.log('[AutoSave Father] Data cleared');
  }
}
