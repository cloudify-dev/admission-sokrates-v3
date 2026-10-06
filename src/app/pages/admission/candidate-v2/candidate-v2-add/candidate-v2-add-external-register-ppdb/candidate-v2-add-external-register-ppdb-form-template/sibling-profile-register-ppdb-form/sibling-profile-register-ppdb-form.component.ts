import {
  Component,
  EventEmitter,
  OnInit,
  ChangeDetectionStrategy,
  Input,
  Output,
  ChangeDetectorRef,
  OnDestroy,
} from '@angular/core';
import { FormArray, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, NavigationEnd, Router, RoutesRecognized } from '@angular/router';
import { NbToastrService } from '@nebular/theme';
import * as moment from 'moment';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { AdmissionService } from '../../../../../../../@core/api/admission.service';
import { code } from '../../../../../../../@core/data/code';
import { LocalStorageService } from '../../../../../../../@core/utils/local-storage.service';
import { AuthService } from '../../../../../../../@core/api/auth.service';

@Component({
  selector: 'skr-sibling-profile-register-ppdb-form',
  templateUrl: './sibling-profile-register-ppdb-form.component.html',
  styleUrls: ['./sibling-profile-register-ppdb-form.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SiblingProfileRegisterPpdbFormComponent implements OnInit, OnDestroy {
  private readonly STORAGE_KEY = 'sibling_profile_register_ppdb_form_draft';
  private formSubscription: any;

  @Input()
  registrationForm: FormGroup = null;

  @Input()
  candidateProfile: any = null;

  @Input()
  candidateId: any = null;

  @Input()
  formSettings: any = [];

  @Input()
  isAddCandidateMode = false;

  @Output()
  onNext = new EventEmitter();

  @Output()
  onPrev = new EventEmitter();

  formSetting = [
    { english: 'Student ID', indo: 'NIS Siswa', toggle: true, required: true, force: true },
    { english: 'Full Name', indo: 'Nama Lengkap', toggle: true, required: true, force: true },
    { english: 'Gender', indo: 'Jenis Kelamin', toggle: true, required: false, force: false },
    { english: 'Place of Birth', indo: 'Tempat Lahir', toggle: true, required: false, force: false },
    { english: 'Date of Birth', indo: 'Tanggal Lahir', toggle: true, required: false, force: false },
  ];

  private readonly fieldControlNames = ['student_id', 'full_name', 'gender', 'place_of_birth', 'date_of_birth'];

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

  localStorageName = 'client.admission_candidate_profile';

  loading = {
    page: false,
    searchStudent: false,
    submit: false,
  };

  subscription = {
    submit: null,
    me: null,
  };

  saving = {
    page: false,
  };

  genders = [
    { label: 'Male', value: 'M' },
    { label: 'Female', value: 'F' },
  ];

  siblingForm: FormGroup;
  error = null;
  skipForm = false;

  profile = null;

  totalSibling = 1;
  maxSibling = 5;
  currentSiblingIndex = 0;
  customQuestions = [];

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private toastr: NbToastrService,
    private admissionService: AdmissionService,
    private ref: ChangeDetectorRef,
    private localStorageService: LocalStorageService,
    public authService: AuthService,
  ) {}

  ngOnInit(): void {
    this.me();
    this.initSiblingForm();

    if (this.formSettings) {
      for (const [key, value] of this.formSettings.entries()) {
        if (!this.formSetting[key]) continue;
        // @ts-ignore
        if ('toggle' in value) this.formSetting[key].toggle = value.toggle;
        // @ts-ignore
        if ('required' in value) this.formSetting[key].required = value.required;
      }
      this.customQuestions = this.formSettings.slice(5, this.formSettings.length);
      for (const q of this.customQuestions) {
        const controlName = `question_${q.custom_question_registration_id}`;
        const sibblingArray = this.siblingForm.get('siblings') as FormArray;
        for (let t = 0; t < this.totalSibling; t++) {
          const sibblingGroup = sibblingArray.at(t) as FormGroup;
          sibblingGroup.addControl(controlName, new FormControl('', q.required ? Validators.required : null));
        }
      }
      this.addValidators();
      this.ref.detectChanges();
    }

    // Restore form data and setup autosave
    this.restoreFormData();
    this.setupAutoSave();
  }

  addValidators() {
    for (let i = 0; i < this.onGetSibling(this.siblingForm).length; i++) {
      const formGroup = this.onGetSibling(this.siblingForm).at(i) as FormGroup;

      for (const [key, value] of this.formSetting.entries()) {
        const controlName = this.fieldControlNames[key];
        if (controlName === 'student_id') {
          this.updateStudentIdValidator(formGroup);
          continue;
        }
        const control = formGroup.get(controlName);
        if (!control) continue;
        control.setValidators(value.toggle && value.required ? Validators.required : null);
        control.updateValueAndValidity({ emitEvent: false });
      }
    }
  }

  me(): void {
    if (this.subscription.me) {
      this.subscription.me.unsubscribe();
    }

    this.subscription.me = this.authService
      .check('candidate-v2-add-external-register-ppdb-sibling-profile-register-ppdb-form')
      .subscribe((res) => {
        if (res.status) {
          this.profile = res.data;
        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.ref.detectChanges();
      });
  }

  initSiblingForm(): void {
    this.siblingForm = new FormGroup({
      siblings: new FormArray([this.onNewSibling()]),
    });
  }

  onNewSibling(sibling: any = null): FormGroup {
    const siblingGroup = new FormGroup({
      student_id: new FormControl(sibling ? sibling.student_id : null),
      full_name: new FormControl(sibling ? sibling.full_name : null, Validators.required),
      gender: new FormControl(sibling ? sibling.gender : null),
      place_of_birth: new FormControl(sibling ? sibling.place_of_birth : null),
      date_of_birth: new FormControl(sibling ? sibling.date_of_birth : null),
      religion_id: new FormControl(sibling ? sibling.religion_id : null),
      enroll_school_level_id: new FormControl(sibling ? sibling.enroll_school_level_id : null),
      enroll_school_location_id: new FormControl(sibling ? sibling.enroll_school_location_id : null),
      nis: new FormControl(sibling ? sibling.nis : null),
      is_external_sibling: new FormControl(sibling ? sibling.is_external_sibling : false),
    });

    if (sibling && sibling.is_external_sibling) {
      siblingGroup.get('nis').disable();
    }

    return siblingGroup;
  }

  onGetSibling(form: FormGroup): FormArray {
    if (form === this.siblingForm) {
      return this.siblingForm.controls['siblings'] as FormArray;
    } else if (form === this.registrationForm) {
      return this.registrationForm.controls['sibling_profile'].get('siblings') as FormArray;
    }
  }

  onPushSibling(form: FormGroup, sibling: any = null): void {
    if (this.totalSibling >= this.maxSibling) {
      return;
    }
    this.totalSibling++;
    this.onGetSibling(form).push(this.onNewSibling(sibling));

    this.addValidators();
  }

  onPopSibling(form: FormGroup): void {
    if (this.totalSibling > 1) {
      this.totalSibling--;
      this.onGetSibling(form).removeAt(this.onGetSibling(form).length - 1);
    }
  }

  onAddSibling(): void {
    if (this.totalSibling >= this.maxSibling) {
      return;
    }
    this.onPushSibling(this.siblingForm);
    if (this.customQuestions?.length) {
      const siblings = this.onGetSibling(this.siblingForm);
      const newSiblingGroup = siblings.at(siblings.length - 1) as FormGroup;
      for (const q of this.customQuestions) {
        const controlName = `question_${q.custom_question_registration_id}`;
        newSiblingGroup.addControl(controlName, new FormControl('', q.required ? Validators.required : null));
      }
    }
    this.currentSiblingIndex = this.totalSibling - 1;
    this.ref.detectChanges();
  }

  onRemoveSibling(): void {
    if (this.totalSibling <= 1) {
      return;
    }
    const siblings = this.onGetSibling(this.siblingForm);
    siblings.removeAt(siblings.length - 1);
    this.totalSibling--;
    if (this.currentSiblingIndex >= this.totalSibling) {
      this.currentSiblingIndex = this.totalSibling - 1;
    }
    this.ref.detectChanges();
  }

  onDeleteSiblingAt(index: number): void {
    if (this.totalSibling <= 1) {
      return;
    }
    const siblings = this.onGetSibling(this.siblingForm);
    siblings.removeAt(index);
    this.totalSibling--;
    if (this.currentSiblingIndex >= this.totalSibling) {
      this.currentSiblingIndex = this.totalSibling - 1;
    } else if (this.currentSiblingIndex > index) {
      this.currentSiblingIndex--;
    }
    this.ref.detectChanges();
  }

  onNextSibling(): void {
    if (this.currentSiblingIndex < this.totalSibling - 1) {
      this.currentSiblingIndex++;
    }
  }

  onPrevSibling(): void {
    if (this.currentSiblingIndex > 0) {
      this.currentSiblingIndex--;
    }
  }

  onChangeStudent(item, index): void {
    if (!item) {
      this.clearSibling(index);
      return;
    }

    this.onGetSibling(this.siblingForm)
      .at(index)
      .get('student_id')
      .setValue(item.student_id);
    this.onGetSibling(this.siblingForm)
      .at(index)
      .get('full_name')
      .setValue(item.student_name);
    this.onGetSibling(this.siblingForm)
      .at(index)
      .get('gender')
      .setValue(item.gender);
    this.onGetSibling(this.siblingForm)
      .at(index)
      .get('place_of_birth')
      .setValue(item.place_of_birth);
    this.onGetSibling(this.siblingForm)
      .at(index)
      .get('date_of_birth')
      .setValue(item.date_of_birth ? new Date(item.date_of_birth) : null);
    this.onGetSibling(this.siblingForm)
      .at(index)
      .get('religion_id')
      .setValue(item.religion_id);
    this.onGetSibling(this.siblingForm)
      .at(index)
      .get('enroll_school_level_id')
      .setValue(item.enroll_school_level_id);
    this.onGetSibling(this.siblingForm)
      .at(index)
      .get('enroll_school_location_id')
      .setValue(item.enroll_school_location_id);
    this.onGetSibling(this.siblingForm)
      .at(index)
      .get('nis')
      .enable();
    this.onGetSibling(this.siblingForm)
      .at(index)
      .get('nis')
      .setValue(item.nis);
    this.onGetSibling(this.siblingForm)
      .at(index)
      .get('is_external_sibling')
      .setValue(false);
    this.updateStudentIdValidator(this.onGetSibling(this.siblingForm).at(index) as FormGroup);
  }

  onManualSiblingNameInput(index: number): void {
    const sibling = this.onGetSibling(this.siblingForm).at(index);
    if (sibling.get('student_id').value) {
      return;
    }

    sibling.get('is_external_sibling').setValue(!!sibling.get('full_name').value);
    sibling.get('nis').setValue(null);
    sibling.get('nis').disable();
    this.updateStudentIdValidator(sibling as FormGroup);
  }

  clearSibling(index: number): void {
    this.onGetSibling(this.siblingForm).at(index).reset({
      student_id: null,
      full_name: null,
      gender: null,
      place_of_birth: null,
      date_of_birth: null,
      religion_id: null,
      enroll_school_level_id: null,
      enroll_school_location_id: null,
      nis: null,
      is_external_sibling: false,
    });
    this.onGetSibling(this.siblingForm).at(index).get('nis').enable();
    this.updateStudentIdValidator(this.onGetSibling(this.siblingForm).at(index) as FormGroup);
  }

  isStudentSiblingSelected(index: number): boolean {
    return !!this.onGetSibling(this.siblingForm).at(index).get('student_id').value;
  }

  shouldShowStudentSelect(index: number): boolean {
    const sibling = this.onGetSibling(this.siblingForm).at(index);
    return !sibling.get('full_name').value || !!sibling.get('student_id').value;
  }

  getNisDisplay(index: number): string {
    const nis = this.onGetSibling(this.siblingForm).at(index).get('nis').value;
    return nis === null || nis === undefined || nis === '' ? '-' : nis;
  }

  shouldShowNis(index: number): boolean {
    return this.isStudentSiblingSelected(index);
  }

  private updateStudentIdValidator(sibling: FormGroup): void {
    const studentId = sibling.get('student_id');
    const isExternalSibling = sibling.get('is_external_sibling').value;
    const studentIdSetting = this.formSetting[0];

    if (studentIdSetting.toggle && studentIdSetting.required && !isExternalSibling) {
      studentId.setValidators(Validators.required);
    } else {
      studentId.clearValidators();
    }

    studentId.updateValueAndValidity({ emitEvent: false });
  }

  checkSkipForm(checked: boolean, skipSave: boolean = false) {
    this.skipForm = checked;
    if (!skipSave) {
      this.saveFormData(this.siblingForm.value);
    }
    if (this.skipForm) {
      while (this.onGetSibling(this.siblingForm).length > 0) {
        this.onGetSibling(this.siblingForm).removeAt(0);
      }
      this.totalSibling = 0;
      this.currentSiblingIndex = 0;
    } else {
      this.totalSibling = 0;
      this.currentSiblingIndex = 0;
      this.onPushSibling(this.siblingForm);
    }
    this.ref.detectChanges();
  }

  onCheckDateChange(index, form, tag, item): void {
    // if (tag === 'date-of-birth') {
    //   this.onGetSibling(form).at(index).get('date_of_birth').markAsTouched();
    //   this.onGetSibling(form).at(index).get('date_of_birth').setValue(moment(new Date(item)).format('MMM DD, YYYY'));
    // }
  }

  onClickPrev(): void {
    this.onPrev.emit(null);
  }

  onSubmit(): void {
    this.registrationForm.get('sibling_profile').setValue(this.siblingForm.value);

    if (this.subscription.submit) {
      this.subscription.submit.unsubscribe();
    }

    this.loading.submit = true;

    const data = {
      candidate_id: this.candidateId,
      candidate_status: this.candidateProfile.status,
      ...this.registrationForm.value,
    };

    const apiCall = this.isAddCandidateMode
      ? this.admissionService.candidateExternalRegisterCandidateRole(data)
      : this.admissionService.candidateExternalRegisterPpdbCreate(data);

    this.subscription.submit = apiCall.subscribe(
      (res) => {
        if (res.status) {
          // Clear localStorage setelah submit berhasil
          localStorage.removeItem('father_parent_register_ppdb_form_draft');
          localStorage.removeItem('mother_parent_register_ppdb_form_draft');
          localStorage.removeItem('guardian_parent_register_ppdb_form_draft');
          localStorage.removeItem('student_profile_register_ppdb_form_draft');
          localStorage.removeItem('sibling_profile_register_ppdb_form_draft');
          // tslint:disable-next-line:no-console
          console.log('[AutoSave PPDB] All form drafts cleared after successful submission');

          this.toastr.success('Success Add New External Candidate', 'Success');
          let path = '';
          if (this.profile.roles.includes('SUPERADMIN')) {
            path = `/pages/admission/candidate-v2/information-v2/${res.data.candidates[0].candidate_id}/profile`;
          } else {
            path = '/pages/admission/information-v2/profile';
          }
          this.router.navigate([path], { relativeTo: this.route });
        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading.submit = false;
        this.ref.detectChanges();
      },
      (err) => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.submit = false;
        this.ref.detectChanges();
      },
    );
  }

  ngOnDestroy(): void {
    if (this.formSubscription) {
      this.formSubscription.unsubscribe();
    }
  }

  private setupAutoSave(): void {
    this.formSubscription = this.siblingForm.valueChanges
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
      totalSibling: this.totalSibling,
      skipForm: this.skipForm,
      timestamp: new Date().toISOString(),
    };
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(dataToSave));
    // tslint:disable-next-line:no-console
    console.log('[AutoSave Sibling PPDB] Form data saved');
  }

  private restoreFormData(): void {
    try {
      const saved = localStorage.getItem(this.STORAGE_KEY);
      if (saved) {
        const savedData = JSON.parse(saved);
        if (savedData && savedData.formData) {
          // tslint:disable-next-line:no-console
          console.log('[AutoRestore Sibling PPDB] Restoring form data');

          if (savedData.skipForm !== undefined) {
            this.skipForm = savedData.skipForm;
          }

          const formData = savedData.formData;

          this.currentSiblingIndex = 0;

          if (this.skipForm) {
            while (this.onGetSibling(this.siblingForm).length > 0) {
              this.onGetSibling(this.siblingForm).removeAt(0);
            }
            this.totalSibling = 0;
          } else if (formData.siblings && Array.isArray(formData.siblings)) {
            while (this.onGetSibling(this.siblingForm).length > 0) {
              this.onGetSibling(this.siblingForm).removeAt(0);
            }
            this.totalSibling = 0;

            formData.siblings.forEach((sibling: any) => {
              const restoredSibling = { ...sibling };
              if (sibling.date_of_birth_label) {
                restoredSibling.date_of_birth_label = moment(new Date(sibling.date_of_birth_label)).format(
                  'MMM DD, YYYY',
                );
              }
              this.onPushSibling(this.siblingForm, restoredSibling);
            });

            if (this.customQuestions?.length) {
              const siblings = this.onGetSibling(this.siblingForm);
              for (let t = 0; t < siblings.length; t++) {
                const siblingGroup = siblings.at(t) as FormGroup;
                for (const q of this.customQuestions) {
                  const controlName = `question_${q.custom_question_registration_id}`;
                  if (!siblingGroup.get(controlName)) {
                    siblingGroup.addControl(controlName, new FormControl(''));
                  }
                }
              }
            }
          }

          this.ref.detectChanges();
        }
      }
    } catch (error) {
      console.error('[AutoRestore Sibling PPDB] Error:', error);
    }
  }
}
