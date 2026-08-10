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
import { ActivatedRoute, NavigationEnd, Router, RoutesRecognized } from '@angular/router';
import { NbToastrService } from '@nebular/theme';
import * as moment from 'moment';
import { AdmissionService } from '../../../../../../../@core/api/admission.service';
import { code } from '../../../../../../../@core/data/code';
import { LocalStorageService } from '../../../../../../../@core/utils/local-storage.service';
import { AuthService } from '../../../../../../../@core/api/auth.service';
import swal from 'sweetalert2';
import { PERMISSION_ADMISSION_ADMIN_REGISTRATION } from '../../../../../../../@core/data/permissions';

@Component({
  selector: 'skr-sibling-profile-form',
  templateUrl: './sibling-profile-form.component.html',
  styleUrls: ['./sibling-profile-form.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SiblingProfileFormComponent implements OnInit {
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

  candidateId = null;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private toastr: NbToastrService,
    private admissionService: AdmissionService,
    private ref: ChangeDetectorRef,
    private localStorageService: LocalStorageService,
    public authService: AuthService,
  ) { }

  ngOnInit(): void {
    this.localStorageService.getItem(this.localStorageName).subscribe((item) => {
      this.candidateId = item;
    });
    this.me();
    this.initSiblingForm();
  }

  me(): void {
    if (this.subscription.me) {
      this.subscription.me.unsubscribe();
    }

    this.subscription.me = this.authService.check('sibling-profile-form').subscribe((res) => {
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
    this.totalSibling++;
    this.onGetSibling(form).push(this.onNewSibling(sibling));
  }

  onPopSibling(form: FormGroup): void {
    if (this.totalSibling > 1) {
      this.totalSibling--;
      this.onGetSibling(form).removeAt(this.onGetSibling(form).length - 1);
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
      for (let i = 0; this.onGetSibling(this.siblingForm).length; i++) {
        this.onGetSibling(this.siblingForm).removeAt(i);
      }
    } else {
      this.onPushSibling(this.siblingForm);
    }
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
            this.toastr.success('Success Add New External Candidate', 'Success');
            if (this.profile.roles.includes('SUPERADMIN') || this.profile.roles === 'SUPERADMIN' || this.authService.userPermission[PERMISSION_ADMISSION_ADMIN_REGISTRATION]) {
              this.router.navigate([`../candidate/information/${result.data.candidates[0].candidate_id}/profile`], {
                relativeTo: this.route,
              });
            } else {
              this.router.navigate(['../information/profile'], { relativeTo: this.route });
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
}
