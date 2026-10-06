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
import { Router } from '@angular/router';
import * as moment from 'moment';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';

@Component({
  selector: 'skr-mother-parent-register-ppdb-form',
  templateUrl: './mother-parent-register-ppdb-form.component.html',
  styleUrls: ['./mother-parent-register-ppdb-form.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MotherParentRegisterPpdbFormComponent implements OnInit, OnDestroy {
  private readonly STORAGE_KEY = 'mother_parent_register_ppdb_form_draft';
  private formSubscription: any;
  private requirementSubscription: any;
  @Input()
  primaryContact: any = null;

  @Input()
  candidateProfile: any = null;

  @Input()
  formSettings: any = null;

  @Output()
  onNext = new EventEmitter();

  @Output()
  onPrev = new EventEmitter();

  formSetting = [
    { english: 'Mother Name', indo: 'Nama Ibu', toggle: true, required: true, force: true },
    { english: 'Cellular Number', indo: 'Nomor Handphone', toggle: true, required: true, force: true },
    { english: 'Full Address', indo: 'Alamat Lengkap', toggle: true, required: true, force: true },
    { english: 'Religion', indo: 'Agama', toggle: true, required: false },
    { english: 'Place of Birth', indo: 'Tempat Lahir', toggle: true, required: false },
    { english: 'Date of Birth', indo: 'Tanggal Lahir', toggle: true, required: false },
    { english: 'Nationality', indo: 'Kebanggasan', toggle: true, required: false },
    { english: 'Nationality ID', indo: 'Nomor Induk Kependudukan', toggle: true, required: false },
    { english: 'Passport Number', indo: 'Nomor Passport', toggle: true, required: false },
    { english: 'Passport Expiry Date', indo: 'Tanggal Kadaluwarsa Passport', toggle: true, required: false },
    { english: 'Education', indo: 'Pendidikan', toggle: true, required: false },
    { english: 'Home Phone Number', indo: 'Nomor Telepon Rumah', toggle: true, required: false },
    { english: 'Province', indo: 'Provinsi', toggle: true, required: false },
    { english: 'Regency', indo: 'Kabupaten/Kota', toggle: true, required: false },
    { english: 'Sub District', indo: 'Kecamatan', toggle: true, required: false },
    { english: 'Village', indo: 'Kelurahan', toggle: true, required: false },
    { english: 'Postcode', indo: 'Kode Pos', toggle: true, required: false },
    { english: 'Company', indo: 'Perusahaan', toggle: true, required: false },
    { english: 'Job Title', indo: 'Pekerjaan', toggle: true, required: false },
    { english: 'Salary Range', indo: 'Kisaran Upah', toggle: true, required: false },
  ];

  isSectionVisible(from: number, to: number): boolean {
    for (let i = from; i <= to && i < this.formSetting.length; i++) {
      if (this.formSetting[i]['toggle']) return true;
    }
    return false;
  }

  isSectionRequired(from: number, to: number): boolean {
    for (let i = from; i <= to && i < this.formSetting.length; i++) {
      if (this.formSetting[i]['toggle'] && this.formSetting[i]['required']) return true;
    }
    return false;
  }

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
  clientUuid: string | null = null;
  clientName: string | null = null;
  customQuestions = [];

  constructor(private ref: ChangeDetectorRef, private router: Router) {}

  goBackHome(): void {
    this.router.navigate(['/pages/admission/information-v2/profile']);
  }

  ngOnInit(): void {
    this.initForm(this.primaryContact);
    this.loadClientData();

    if (this.formSettings) {
      for (const [key, value] of this.formSettings.entries()) {
        if (!this.formSetting[key]) continue;
        if (this.formSetting[key].force) {
          this.formSetting[key].toggle = true;
          this.formSetting[key].required = true;
          continue;
        }
        // @ts-ignore
        if ('toggle' in value) this.formSetting[key].toggle = value.toggle;
        // @ts-ignore
        if ('required' in value) this.formSetting[key].required = value.required;
      }
      this.customQuestions = this.formSettings.slice(20, this.formSettings.length);
      for (const q of this.customQuestions) {
        const controlName = `question_${q.custom_question_registration_id}`;
        this.motherForm.addControl(controlName, new FormControl(''));
      }
      this.ref.detectChanges();
    }

    if (this.candidateProfile.parents.mother !== null) {
      this.patchMotherDataValue();
    }
    this.restoreFormData();
    this.setupConditionalValidators();
    this.setupAutoSave();
  }

  addValidators(isPrimary: any = null) {
    const requirementsActive = this.requirementsActive;
    const controlKeys = Object.keys(this.motherForm.controls);
    for (const [key, value] of this.formSetting.entries()) {
      const controlName = controlKeys[key];
      const control = this.motherForm.get(controlName);
      if (!control) continue;
      const validators = [];
      if (controlName === 'cellular_number') {
        validators.push(Validators.pattern(/^(^\+62|62|^08)(\d{3,4}-?){2}\d{2,4}$/));
      }
      if (requirementsActive && value.toggle && value.required) validators.push(Validators.required);
      control.setValidators(validators);
      control.updateValueAndValidity({ emitEvent: false });
    }
    this.customQuestions.forEach((question) => {
      const control = this.motherForm.get(`question_${question.custom_question_registration_id}`);
      if (!control) return;
      control.setValidators(requirementsActive && question.toggle && question.required ? Validators.required : null);
      control.updateValueAndValidity({ emitEvent: false });
    });
  }

  get requirementsActive(): boolean {
    return !this.skipForm && (this.primaryContact === 'Mother' || !!this.motherForm.get('parent_name').value);
  }

  private setupConditionalValidators(): void {
    this.addValidators(this.primaryContact);
    this.requirementSubscription = this.motherForm.get('parent_name').valueChanges
      .pipe(distinctUntilChanged())
      .subscribe(() => this.addValidators(this.primaryContact));
  }

  loadClientData(): void {
    this.clientUuid = localStorage.getItem('client.uuid');
    this.clientName = localStorage.getItem('client.name');
    this.ref.detectChanges();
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
        education: new FormControl(null),
        phone_number: new FormControl(null, [
          // Validators.pattern(/^(?:\+62|\(0\d{2,3}\)|0)\s?(?:361|8[17]\s?\d?)?(?:[ -]?\d{3,4}){2,3}$/),
        ]),
        province_id: new FormControl(null),
        regency_id: new FormControl(null),
        subdistrict_id: new FormControl(null),
        village_id: new FormControl(null),
        postal_code: new FormControl(null),
        employment_company: new FormControl(null),
        job_title: new FormControl(null),
        salary_range: new FormControl(null),
        // SAMPAI SINI URUTANNYA HARUS GINI

        neighbourhood_number: new FormControl(null),
        hamlet_number: new FormControl(null),
        urban_village: new FormControl(null),
        sub_district: new FormControl(null),
        date_of_birth_label: new FormControl(null),
        passport_expiry_date_label: new FormControl(null),
        nationality_name: new FormControl(null),
        village_name: new FormControl(null),
        subdistrict_name: new FormControl(null),
        kitas_number: new FormControl(null),
        kitas_expiry_date: new FormControl(null),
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
        phone_number: new FormControl(null, [
          // Validators.pattern(/^(?:\+62|\(0\d{2,3}\)|0)\s?(?:361|8[17]\s?\d?)?(?:[ -]?\d{3,4}){2,3}$/),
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
        passport_expiry_date_label: new FormControl(null),
        nationality_name: new FormControl(null),
        village_name: new FormControl(null),
        subdistrict_name: new FormControl(null),
      });
    }
  }

  patchMotherDataValue() {
    const patchData: any = {
      parent_name: this.candidateProfile.parents.mother.parent_name,
      cellular_number: this.candidateProfile.parents.mother.cellular_number,
      address: this.candidateProfile.parents.mother.address,
      religion_id: this.candidateProfile.parents.mother.religion_id,
      place_of_birth: this.candidateProfile.parents.mother.place_of_birth,
      date_of_birth: this.candidateProfile.parents.mother.date_of_birth,
      nationality_id: this.candidateProfile.parents.mother.nationality_id,
      identification_number: this.candidateProfile.parents.mother.identification_number,
      passport_number: this.candidateProfile.parents.mother.passport_number,
      passport_expiry_date: this.candidateProfile.parents.mother.passport_expiry_date,
      kitas_number: this.candidateProfile.parents.mother.kitas_number,
      kitas_expiry_date: this.candidateProfile.parents.mother.kitas_expiry_date,
      education: this.candidateProfile.parents.mother.education,
      phone_number: this.candidateProfile.parents.mother.phone_number,
      neighbourhood_number: this.candidateProfile.parents.mother.neighbourhood_number,
      hamlet_number: this.candidateProfile.parents.mother.hamlet_number,
      province_id: this.candidateProfile.parents.mother.province_id,
      regency_id: this.candidateProfile.parents.mother.regency_id,
      subdistrict_id: this.candidateProfile.parents.mother.subdistrict_id,
      village_id: this.candidateProfile.parents.mother.village_id,
      urban_village: this.candidateProfile.parents.mother.urban_village,
      sub_district: this.candidateProfile.parents.mother.sub_district,
      postal_code: this.candidateProfile.parents.mother.postal_code,
      employment_company: this.candidateProfile.parents.mother.employment_company,
      job_title: this.candidateProfile.parents.mother.job_title,
      salary_range: this.candidateProfile.parents.mother.salary_range,
      gender: 'F',
      parent_type: 'Mother',
      nationality_name: this.candidateProfile.parents.mother.nationality_name,
      village_name: this.candidateProfile.parents.mother.village_name,
      subdistrict_name: this.candidateProfile.parents.mother.subdistrict_name,
    };

    if (this.candidateProfile.parents.mother.date_of_birth) {
      patchData.date_of_birth_label = moment(this.candidateProfile.parents.mother.date_of_birth).format('MMM DD, YYYY');
    }

    if (this.candidateProfile.parents.mother.passport_expiry_date) {
      patchData.passport_expiry_date_label = moment(this.candidateProfile.parents.mother.passport_expiry_date).format(
        'MMM DD, YYYY',
      );
    }

    // Add custom questions data if they exist
    if (this.customQuestions.length > 0) {
      for (const q of this.customQuestions) {
        const controlName = `question_${q.custom_question_registration_id}`;
        if (this.candidateProfile.parents.mother[controlName]) {
          patchData[controlName] = this.candidateProfile.parents.mother[controlName];
        }
      }
    }

    this.motherForm.patchValue(patchData);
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
    this.addValidators(this.primaryContact);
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

  checkForm(type) {
    if (type === 'address') {
      return this.formSetting.slice(12, 16).some((form) => form.toggle);
    } else if (type === 'employment') {
      return this.formSetting.slice(17, 19).some((form) => form.toggle);
    }
  }

  ngOnDestroy(): void {
    if (this.formSubscription) {
      this.formSubscription.unsubscribe();
    }
    if (this.requirementSubscription) {
      this.requirementSubscription.unsubscribe();
    }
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
        if (value === null || value === undefined || value === '') {
          continue;
        }
        if (typeof value === 'object') {
          if (Array.isArray(value) && value.length > 0) {
            return true;
          }
          if (this.hasAnyValue(value)) {
            return true;
          }
        } else {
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
    console.log('[AutoSave Mother PPDB] Form data saved');
  }

  private restoreFormData(): void {
    try {
      const saved = localStorage.getItem(this.STORAGE_KEY);
      if (saved) {
        const savedData = JSON.parse(saved);
        if (savedData && savedData.formData) {
          // tslint:disable-next-line:no-console
          console.log('[AutoRestore Mother PPDB] Restoring form data (deep merge overlay)');

          if (savedData.skipForm !== undefined) {
            if (this.primaryContact === 'Mother') {
              this.skipForm = false;
            } else {
              this.skipForm = savedData.skipForm;
            }
          }

          const formData = savedData.formData;
          if (formData.date_of_birth_label) {
            formData.date_of_birth_label = moment(new Date(formData.date_of_birth_label)).format('MMM DD, YYYY');
          }
          if (formData.passport_expiry_date_label) {
            formData.passport_expiry_date_label = moment(new Date(formData.passport_expiry_date_label)).format(
              'MMM DD, YYYY',
            );
          }

          const merged = this.deepMergeOverlay(this.motherForm.value, formData);
          this.motherForm.patchValue(merged, { emitEvent: false });
          this.ref.detectChanges();
        }
      }
    } catch (error) {
      console.error('[AutoRestore Mother PPDB] Error:', error);
    }
  }

  private deepMergeOverlay(base: any, overlay: any): any {
    if (!overlay) return base;
    if (!base) return overlay;
    const result = { ...base };
    for (const key of Object.keys(overlay)) {
      const overlayVal = overlay[key];
      if (overlayVal === null || overlayVal === undefined || overlayVal === '') {
        continue;
      }
      if (typeof overlayVal === 'object' && !Array.isArray(overlayVal) && !(overlayVal instanceof Date)) {
        result[key] = this.deepMergeOverlay(result[key] || {}, overlayVal);
      } else {
        result[key] = overlayVal;
      }
    }
    return result;
  }

  public clearSavedData(): void {
    localStorage.removeItem(this.STORAGE_KEY);
    // tslint:disable-next-line:no-console
    console.log('[AutoSave Mother PPDB] Cleared saved data');
  }
}
