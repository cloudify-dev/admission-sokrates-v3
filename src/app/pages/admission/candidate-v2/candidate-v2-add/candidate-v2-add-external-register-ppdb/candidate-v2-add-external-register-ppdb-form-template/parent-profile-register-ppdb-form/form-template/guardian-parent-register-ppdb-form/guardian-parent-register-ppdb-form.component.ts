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
  selector: 'skr-guardian-parent-register-ppdb-form',
  templateUrl: './guardian-parent-register-ppdb-form.component.html',
  styleUrls: ['./guardian-parent-register-ppdb-form.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GuardianParentRegisterPpdbFormComponent implements OnInit, OnDestroy {
  private readonly STORAGE_KEY = 'guardian_parent_register_ppdb_form_draft';
  private formSubscription: any;
  private requirementSubscription: any;
  @Input()
  primaryContact: any = null;

  @Input()
  parentProfileForm: FormGroup = null;

  @Input()
  candidateProfile: any = null;

  @Input()
  formSettings: any = null;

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

  formSetting = [
    { english: 'Guardian Name', indo: 'Nama Wali', toggle: true, required: true, force: true },
    { english: 'Gender', indo: 'Jenis Kelamin', toggle: true, required: true, force: true },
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

  private readonly fieldControlNames = [
    'parent_name',
    'gender',
    'cellular_number',
    'address',
    'religion_id',
    'place_of_birth',
    'date_of_birth',
    'nationality_id',
    'identification_number',
    'passport_number',
    'passport_expiry_date',
    'education',
    'phone_number',
    'province_id',
    'regency_id',
    'subdistrict_id',
    'village_id',
    'postal_code',
    'employment_company',
    'job_title',
    'salary_range',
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
  customQuestions = [];

  constructor(private ref: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.initForm();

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

      this.customQuestions = this.formSettings.slice(21, this.formSettings.length);
      for (const q of this.customQuestions) {
        const controlName = `question_${q.custom_question_registration_id}`;
        this.guardianForm.addControl(controlName, new FormControl(''));
      }
      this.ref.detectChanges();
    }

    if (this.candidateProfile.parents.guardian !== null) {
      this.patchGuardianDataValue();
    }
    this.restoreFormData();
    this.setupConditionalValidators();
    this.setupAutoSave();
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
      gender: new FormControl(null),
      passport_expiry_date_label: new FormControl(null),
      nationality_name: new FormControl(null),
      village_name: new FormControl(null),
      subdistrict_name: new FormControl(null),
      kitas_number: new FormControl(null),
      kitas_expiry_date: new FormControl(null),
    });
  }

  addValidators(): void {
    const requirementsActive = this.requirementsActive;
    for (const [key, value] of this.formSetting.entries()) {
      const controlName = this.fieldControlNames[key];
      const control = this.guardianForm.get(controlName);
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
      const control = this.guardianForm.get(`question_${question.custom_question_registration_id}`);
      if (!control) return;
      control.setValidators(requirementsActive && question.toggle && question.required ? Validators.required : null);
      control.updateValueAndValidity({ emitEvent: false });
    });
  }

  get requirementsActive(): boolean {
    return !this.skipForm && (this.primaryContact === 'Guardian' || !!this.guardianForm.get('parent_name').value);
  }

  private setupConditionalValidators(): void {
    this.addValidators();
    this.requirementSubscription = this.guardianForm.get('parent_name').valueChanges
      .pipe(distinctUntilChanged())
      .subscribe(() => this.addValidators());
  }

  patchGuardianDataValue() {
    const patchData: any = {
      parent_name: this.candidateProfile.parents.guardian.parent_name,
      cellular_number: this.candidateProfile.parents.guardian.cellular_number,
      address: this.candidateProfile.parents.guardian.address,
      religion_id: this.candidateProfile.parents.guardian.religion_id,
      place_of_birth: this.candidateProfile.parents.guardian.place_of_birth,
      date_of_birth: this.candidateProfile.parents.guardian.date_of_birth,
      nationality_id: this.candidateProfile.parents.guardian.nationality_id,
      identification_number: this.candidateProfile.parents.guardian.identification_number,
      passport_number: this.candidateProfile.parents.guardian.passport_number,
      passport_expiry_date: this.candidateProfile.parents.guardian.passport_expiry_date,
      kitas_number: this.candidateProfile.parents.guardian.kitas_number,
      kitas_expiry_date: this.candidateProfile.parents.guardian.kitas_expiry_date,
      education: this.candidateProfile.parents.guardian.education,
      phone_number: this.candidateProfile.parents.guardian.phone_number,
      neighbourhood_number: this.candidateProfile.parents.guardian.neighbourhood_number,
      hamlet_number: this.candidateProfile.parents.guardian.hamlet_number,
      province_id: this.candidateProfile.parents.guardian.province_id,
      regency_id: this.candidateProfile.parents.guardian.regency_id,
      subdistrict_id: this.candidateProfile.parents.guardian.subdistrict_id,
      village_id: this.candidateProfile.parents.guardian.village_id,
      urban_village: this.candidateProfile.parents.guardian.urban_village,
      sub_district: this.candidateProfile.parents.guardian.sub_district,
      postal_code: this.candidateProfile.parents.guardian.postal_code,
      employment_company: this.candidateProfile.parents.guardian.employment_company,
      job_title: this.candidateProfile.parents.guardian.job_title,
      salary_range: this.candidateProfile.parents.guardian.salary_range,
      gender: this.candidateProfile.parents.guardian.gender === 'MALE' ? 'M' : 'F',
      parent_type: 'Guardian',
      nationality_name: this.candidateProfile.parents.guardian.nationality_name,
      village_name: this.candidateProfile.parents.guardian.village_name,
      subdistrict_name: this.candidateProfile.parents.guardian.subdistrict_name,
    };

    if (this.candidateProfile.parents.guardian.date_of_birth) {
      patchData.date_of_birth_label = moment(this.candidateProfile.parents.guardian.date_of_birth).format(
        'MMM DD, YYYY',
      );
    }

    if (this.candidateProfile.parents.guardian.passport_expiry_date) {
      patchData.passport_expiry_date_label = moment(this.candidateProfile.parents.guardian.passport_expiry_date).format(
        'MMM DD, YYYY',
      );
    }

    // Add custom questions data if they exist
    if (this.customQuestions.length > 0) {
      for (const q of this.customQuestions) {
        const controlName = `question_${q.custom_question_registration_id}`;
        if (this.candidateProfile.parents.guardian[controlName]) {
          patchData[controlName] = this.candidateProfile.parents.guardian[controlName];
        }
      }
    }

    this.guardianForm.patchValue(patchData);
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
    this.addValidators();
    this.saveFormData(this.guardianForm.value);
  }

  onClickNext(): void {
    this.onNext.emit(this.guardianForm.value);
  }

  onClickPrev(): void {
    this.onPrev.emit(null);
  }

  checkForm(type) {
    if (type === 'address') {
      return this.formSetting.slice(13, 17).some((form) => form.toggle);
    } else if (type === 'employment') {
      return this.formSetting.slice(18, 20).some((form) => form.toggle);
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
    console.log('[AutoSave Guardian PPDB] Form data saved');
  }

  private restoreFormData(): void {
    try {
      const saved = localStorage.getItem(this.STORAGE_KEY);
      if (saved) {
        const savedData = JSON.parse(saved);
        if (savedData && savedData.formData) {
          // tslint:disable-next-line:no-console
          console.log('[AutoRestore Guardian PPDB] Restoring form data (deep merge overlay)');

          if (savedData.skipForm !== undefined) {
            if (this.primaryContact === 'Guardian') {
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

          const merged = this.deepMergeOverlay(this.guardianForm.value, formData);
          this.guardianForm.patchValue(merged, { emitEvent: false });
          this.ref.detectChanges();
        }
      }
    } catch (error) {
      console.error('[AutoRestore Guardian PPDB] Error:', error);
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
    console.log('[AutoSave Guardian PPDB] Cleared saved data');
  }
}
