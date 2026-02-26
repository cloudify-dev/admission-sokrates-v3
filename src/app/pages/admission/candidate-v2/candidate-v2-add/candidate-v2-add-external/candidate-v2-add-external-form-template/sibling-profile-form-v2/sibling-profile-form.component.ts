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
import swal from 'sweetalert2';
import { PERMISSION_ADMISSION_ADMIN_REGISTRATION } from '../../../../../../../@core/data/permissions';

@Component({
  selector: 'skr-sibling-profile-form-v2',
  templateUrl: './sibling-profile-form.component.html',
  styleUrls: ['./sibling-profile-form.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SiblingProfileFormV2Component implements OnInit, OnDestroy {
  private readonly STORAGE_KEY = 'sibling_profile_form_draft';
  private formSubscription: any;
  @Input()
  registrationForm: FormGroup = null;

  @Output()
  onNext = new EventEmitter();

  @Output()
  onPrev = new EventEmitter();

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

  candidateId = null;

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
    this.localStorageService.getItem(this.localStorageName).subscribe((item) => {
      this.candidateId = item;
    });
    this.me();
    this.initSiblingForm();
    this.restoreFormData();
    this.setupAutoSave();
  }

  ngOnDestroy(): void {
    if (this.formSubscription) {
      this.formSubscription.unsubscribe();
    }
  }

  me(): void {
    if (this.subscription.me) {
      this.subscription.me.unsubscribe();
    }

    this.subscription.me = this.authService.check('sibling-profile-form-v2').subscribe((res) => {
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
    return new FormGroup({
      student_id: new FormControl(sibling ? sibling.student_id : null),
      full_name: new FormControl(sibling ? sibling.full_name : null, Validators.required),
      gender: new FormControl(sibling ? sibling.gender : null),
      place_of_birth: new FormControl(sibling ? sibling.place_of_birth : null),
      date_of_birth: new FormControl(sibling ? sibling.date_of_birth : null),
      religion_id: new FormControl(sibling ? sibling.religion_id : null),
      enroll_school_level_id: new FormControl(sibling ? sibling.enroll_school_level_id : null),
      enroll_school_location_id: new FormControl(sibling ? sibling.enroll_school_location_id : null),
      nis: new FormControl(sibling ? sibling.nis : null),
    });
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
    this.onGetSibling(this.siblingForm)
      .at(index)
      .get('student_id')
      .setValue(item ? item.student_id : null);
    this.onGetSibling(this.siblingForm)
      .at(index)
      .get('full_name')
      .setValue(item ? item.student_name : null);
    this.onGetSibling(this.siblingForm)
      .at(index)
      .get('gender')
      .setValue(item ? item.gender : null);
    this.onGetSibling(this.siblingForm)
      .at(index)
      .get('place_of_birth')
      .setValue(item ? item.place_of_birth : null);
    this.onGetSibling(this.siblingForm)
      .at(index)
      .get('date_of_birth')
      .setValue(item ? new Date(item.date_of_birth) : null);
    this.onGetSibling(this.siblingForm)
      .at(index)
      .get('religion_id')
      .setValue(item ? item.religion_id : null);
    this.onGetSibling(this.siblingForm)
      .at(index)
      .get('enroll_school_level_id')
      .setValue(item ? item.enroll_school_level_id : null);
    this.onGetSibling(this.siblingForm)
      .at(index)
      .get('enroll_school_location_id')
      .setValue(item ? item.enroll_school_location_id : null);
    this.onGetSibling(this.siblingForm)
      .at(index)
      .get('nis')
      .setValue(item ? item.nis : null);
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

  async onSubmit(): Promise<void> {
    this.registrationForm.get('sibling_profile').setValue(this.siblingForm.value);

    if (this.subscription.submit) {
      this.subscription.submit.unsubscribe();
    }

    this.loading.submit = true;

    const data = {
      ...this.registrationForm.value,
      permission_admission_admin_registration: this.authService.userPermission[PERMISSION_ADMISSION_ADMIN_REGISTRATION],
    };

    this.subscription.submit = (await this.admissionService.candidateExternalCreateMonolith(data)).subscribe(
      // this.subscription.submit = (await this.admissionService.candidateExternalCreate(data)).subscribe(
      (res) => {
        if (res.error === 0) {
          const result = res.result;

          if (result.status === true) {
            // Clear localStorage setelah submit berhasil
            localStorage.removeItem('candidate_v2_external_form_draft');
            localStorage.removeItem('father_parent_form_draft');
            localStorage.removeItem('mother_parent_form_draft');
            localStorage.removeItem('guardian_parent_form_draft');
            localStorage.removeItem('student_profile_form_draft');
            localStorage.removeItem('sibling_profile_form_draft');
            // tslint:disable-next-line:no-console
            console.log('[AutoSave] All form drafts cleared after successful submission');

            this.toastr.success('Success Add New External Candidate', 'Success');
            if (
              this.profile.roles.includes('SUPERADMIN') ||
              this.authService.userPermission[PERMISSION_ADMISSION_ADMIN_REGISTRATION]
            ) {
              this.router.navigate(
                [`../candidate-v2/information-v2/${result.data.candidates[0].candidate_id}/profile`],
                {
                  relativeTo: this.route,
                },
              );
            } else {
              this.router.navigate(['../information-v2/profile'], { relativeTo: this.route });
            }
          } else {
            // this.toastr.danger(result.message, code.error.error);

            swal.fire({
              title: 'Error',
              html: `<div>${result.message}</div>`,
              icon: 'error',
              confirmButtonColor: '#3085d6',
              allowOutsideClick: false,
              allowEscapeKey: false,
            });
          }
        }

        this.loading.submit = false;
        this.ref.detectChanges();
      },
      (err) => {
        // this.toastr.danger(code.error.internal_server_error, code.error.error);

        swal.fire({
          title: code.error.error,
          html: `<div>${code.error.internal_server_error}</div>`,
          icon: 'error',
          confirmButtonColor: '#3085d6',
          allowOutsideClick: false,
          allowEscapeKey: false,
        });

        this.loading.submit = false;
        this.ref.detectChanges();
      },
    );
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
    console.log('[AutoSave Sibling] Form data saved');
  }

  private restoreFormData(): void {
    try {
      const saved = localStorage.getItem(this.STORAGE_KEY);
      if (saved) {
        const savedData = JSON.parse(saved);
        if (savedData && savedData.formData) {
          // tslint:disable-next-line:no-console
          console.log('[AutoRestore Sibling] Restoring form data');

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
          }

          this.ref.detectChanges();
        }
      }
    } catch (error) {
      console.error('[AutoRestore Sibling] Error:', error);
    }
  }
}
