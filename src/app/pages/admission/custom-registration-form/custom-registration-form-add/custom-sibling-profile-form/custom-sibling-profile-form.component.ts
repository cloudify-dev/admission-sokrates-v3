import {
  Component,
  EventEmitter,
  OnInit,
  ChangeDetectionStrategy,
  Input,
  Output,
  ChangeDetectorRef,
} from '@angular/core';
import { FormArray, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NbToastrService } from '@nebular/theme';
import { AdmissionService } from '../../../../../@core/api/admission.service';
import { code } from '../../../../../@core/data/code';
import { LocalStorageService } from '../../../../../@core/utils/local-storage.service';
import { AuthService } from '../../../../../@core/api/auth.service';
import swal from 'sweetalert2';

@Component({
  selector: 'skr-custom-sibling-profile-form',
  templateUrl: './custom-sibling-profile-form.component.html',
  styleUrls: ['./custom-sibling-profile-form.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CustomSiblingProfileFormComponent implements OnInit {
  @Input()
  registrationForm: FormGroup = null;

  @Input()
  customFormName = null;

  @Input()
  isSaving = false;

  @Input()
  siblingsForm: any = [];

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

  temp = null;
  isDisabled = true;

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

    if (this.siblingsForm) {
      for (const [key, value] of this.siblingsForm.entries()) {
        // @ts-ignore
        if ('toggle' in value) this.formSetting[key].toggle = value.toggle;
        // @ts-ignore
        if ('required' in value) this.formSetting[key].required = value.required;
        if ('custom_question_registration_id' in value) {
          this.customQuestion.push(value);
        }
      }
    }
  }

  formSetting = [
    { english: 'Student ID', indo: 'NIS Siswa', toggle: true, required: true, force: true },
    { english: 'Full Name', indo: 'Nama Lengkap', toggle: true, required: true, force: true },
    { english: 'Gender', indo: 'Jenis Kelamin', toggle: true, required: false, force: false },
    { english: 'Place of Birth', indo: 'Tempat Lahir', toggle: true, required: false, force: false },
    { english: 'Date of Birth', indo: 'Tanggal Lahir', toggle: true, required: false, force: false },
  ];

  customQuestion = [];

  isSectionAllHidden(from: number, to: number): boolean {
    for (let i = from; i <= to && i < this.formSetting.length; i++) {
      if (this.formSetting[i]['toggle']) return false;
    }
    return true;
  }

  onToggleFormArray(event, index, type) {
    this.formSetting[index][type] = event;
  }

  me(): void {
    if (this.subscription.me) {
      this.subscription.me.unsubscribe();
    }

    this.subscription.me = this.authService.check('custom-sibling-profile-form').subscribe((res) => {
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
    this.siblingForm.disable();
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
  }

  onManualSiblingNameInput(index: number): void {
    const sibling = this.onGetSibling(this.siblingForm).at(index);
    if (sibling.get('student_id').value) {
      return;
    }

    sibling.get('is_external_sibling').setValue(!!sibling.get('full_name').value);
    sibling.get('nis').setValue(null);
    sibling.get('nis').disable();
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

  checkSkipForm(checked: boolean) {
    this.skipForm = checked;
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

  onClickNext(): void {
    this.onNext.emit([{ formSetting: this.formSetting, customQuestion: this.customQuestion }]);
    // this.onNext.emit([this.formSetting]);
  }

  onClickAddCustomQuestion(): void {
    this.customQuestion.push({
      question: '',
      additional_category_id: null,
    });
  }

  onClickRemoveCustomQuestion(index: number): void {
    this.customQuestion.splice(index, 1);
  }

  onChangeCategory(event, index): void {
    if (event) {
      this.customQuestion[index] = {
        question: event.category_desc,
        additional_category_id: event.additional_category_id,
      };
    } else {
      this.customQuestion[index] = {
        question: '',
        additional_category_id: null,
      };
    }

    this.ref.detectChanges();
  }

  onSubmit(): void {
    this.registrationForm.get('sibling_profile').setValue(this.siblingForm.value);

    if (this.subscription.submit) {
      this.subscription.submit.unsubscribe();
    }

    this.subscription.submit = this.admissionService.candidateExternalCreate(this.registrationForm.value).subscribe(
      (res) => {
        if (res.status) {
          this.toastr.success('Success Add New External Candidate', 'Success');
          if (this.profile.roles.includes('SUPERADMIN') || this.profile.roles === 'SUPERADMIN') {
            this.router.navigate([`../candidate-v2/information-v2/${res.data.candidates[0].candidate_id}/profile`], {
              relativeTo: this.route,
            });
          } else {
            this.router.navigate(['../information-v2/profile'], { relativeTo: this.route });
          }
        } else {
          // this.toastr.danger(res.message, code.error.error);

          swal.fire({
            title: 'Error',
            html: `<div>${res.message}</div>`,
            icon: 'error',
            confirmButtonColor: '#3085d6',
            allowOutsideClick: false,
            allowEscapeKey: false,
          });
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
}
