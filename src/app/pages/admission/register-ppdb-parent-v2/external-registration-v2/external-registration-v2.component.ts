import { Component, OnInit, ChangeDetectionStrategy, ViewChild, ChangeDetectorRef } from '@angular/core';
import { NbStepperComponent, NbToastrService } from '@nebular/theme';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import 'sweetalert2/src/sweetalert2.scss';
import Swal from 'sweetalert2';
import { TranslateService } from '@ngx-translate/core';
import { AdmissionService } from '../../../../@core/api/admission.service';
import { AuthService } from '../../../../@core/api/auth.service';
import { code } from '../../../../@core/data/code';
import { PERMISSION_ADMISSION_REGISTRATION_SIBLING, PERMISSION_ADMISSION_REGISTRATION } from '../../../../@core/data/permissions';
import { LocalStorageService } from '../../../../@core/utils/local-storage.service';

@Component({
  selector: 'skr-external-registration-v2',
  templateUrl: './external-registration-v2.component.html',
  styleUrls: ['./external-registration-v2.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExternalRegistrationV2Component implements OnInit {
  @ViewChild('stepper') stepper: NbStepperComponent;

  localStorageName = 'client.admission_candidate_profile';

  options = ['Father', 'Mother'];

  permissions = {
    sibling: PERMISSION_ADMISSION_REGISTRATION_SIBLING,
    registration: PERMISSION_ADMISSION_REGISTRATION,
  };

  registrationForm: FormGroup;
  primaryContactForm: FormGroup;

  error: null;
  primaryData = null;
  option: any;
  totalChildren = null;
  modalRef: any;
  parentCandidateProfile = null;
  profile = null;

  subscription = {
    submit: null,
    parentCandidateMe: null,
    detail: null,
    me: null,
  };

  loading = {
    parent_candidate_detail: false,
    profile: false,
  };

  constructor(
    private ref: ChangeDetectorRef,
    private router: Router,
    private route: ActivatedRoute,
    private toastr: NbToastrService,
    private fb: FormBuilder,
    private translate: TranslateService,
    public authService: AuthService,
    private localStorageService: LocalStorageService,
    private admissionService: AdmissionService,
  ) {}

  ngOnInit(): void {
    this.initPrimaryContactForm();
    this.initRegistrationForm();
    this.parentCandidateMe();
    this.router.events.subscribe((res) => {
      if (res instanceof NavigationEnd && res.url !== '/pages/admission/registration/ppdb') {
        Swal.close();
      }
    });
  }

  initPrimaryContactForm(): void {
    this.primaryContactForm = new FormGroup({
      primary_contact: new FormControl(null, Validators.required),
    });
  }

  initRegistrationForm(): void {
    this.registrationForm = this.fb.group({
      parent_profile: this.fb.group({
        father: this.fb.group({
          parent_name: new FormControl(null),
          cellular_number: new FormControl(null),
          address: new FormControl(null),
          religion_id: new FormControl(null),
          place_of_birth: new FormControl(null),
          date_of_birth: new FormControl(null),
          nationality_id: new FormControl(null),
          identification_number: new FormControl(null),
          passport_number: new FormControl(null),
          passport_expiry_date: new FormControl(null),
          kitas_number: new FormControl(null),
          kitas_expiry_date: new FormControl(null),
          education: new FormControl(null),
          phone_number: new FormControl(null),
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
          gender: new FormControl('Male'),
          parent_type: new FormControl('Father'),
          parent_id: new FormControl(null),
          user_uuid: new FormControl(null),
        }),
        mother: this.fb.group({
          parent_name: new FormControl(null),
          cellular_number: new FormControl(null),
          address: new FormControl(null),
          religion_id: new FormControl(null),
          place_of_birth: new FormControl(null),
          date_of_birth: new FormControl(null),
          nationality_id: new FormControl(null),
          identification_number: new FormControl(null),
          passport_number: new FormControl(null),
          passport_expiry_date: new FormControl(null),
          kitas_number: new FormControl(null),
          kitas_expiry_date: new FormControl(null),
          education: new FormControl(null),
          phone_number: new FormControl(null),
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
          gender: new FormControl('Female'),
          parent_type: new FormControl('Mother'),
          parent_id: new FormControl(null),
          user_uuid: new FormControl(null),
        }),
        guardian: this.fb.group({
          parent_name: new FormControl(null),
          cellular_number: new FormControl(null),
          religion_id: new FormControl(null),
          address: new FormControl(null),
          religion: new FormControl(null),
          place_of_birth: new FormControl(null),
          date_of_birth: new FormControl(null),
          nationality_id: new FormControl(null),
          identification_number: new FormControl(null),
          passport_number: new FormControl(null),
          passport_expiry_date: new FormControl(null),
          kitas_number: new FormControl(null),
          kitas_expiry_date: new FormControl(null),
          education: new FormControl(null),
          phone_number: new FormControl(null),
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
          parent_type: new FormControl('Guardian'),
          parent_id: new FormControl(null),
          user_uuid: new FormControl(null),
        }),
      }),
      student_profile: this.fb.group({
        students: new FormControl([]),
      }),
      sibling_profile: this.fb.group({
        siblings: new FormControl([]),
      }),
    });

    if (!this.authService.userPermission[this.permissions.sibling]) {
      delete this.registrationForm.value.sibling_profile;
    }
  }

  parentCandidateMe(): void {
    if (this.subscription.parentCandidateMe) {
      this.subscription.parentCandidateMe.unsubscribe();
    }

    this.loading.parent_candidate_detail = true;

    this.subscription.detail = this.admissionService.parentCandidateMe().subscribe(
      (res) => {
        if (res.status) {
          this.parentCandidateProfile = res.data;

          // kalau belum ada data ortu, tampilin pop up primary contact
          if (this.parentCandidateProfile.father === null && this.parentCandidateProfile.mother === null) {
            this.initModal();
          } else if (this.parentCandidateProfile.father === null) {
            // kalau data ayah null, tampilin data ibu duluan
            // asumsinya data ibu ngga null
            this.primaryContactForm.controls['primary_contact'].setValue('Mother');
          } else if (this.parentCandidateProfile.mother === null) {
            // kalau data ibu null, tampilin data ayah duluan
            // asumsinya data ayah ngga null
            this.primaryContactForm.controls['primary_contact'].setValue('Father');
          } else {
            // kalau data ayah dan ibu ngga null, by default set ke father aja primary contaactnya
            this.primaryContactForm.controls['primary_contact'].setValue('Father');
          }
        } else {
          this.toastr.danger(res.message, code.error.error);
        }

        this.loading.parent_candidate_detail = false;
        this.ref.detectChanges();
      },
      (err) => {
        this.loading.parent_candidate_detail = false;
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.ref.detectChanges();
      },
    );
  }

  onGetTotalChildren(data: any): void {
    this.totalChildren = data.total_children;
    this.ref.detectChanges();
  }
  setPrimaryData(data): void {
    this.primaryData = data;
    this.ref.detectChanges();
  }
  initModal() {
    this.translate.get('other.menu_admission.candidate.add.external').subscribe((text) => {
      Swal.fire({
        title: text.primary_contact,
        input: 'radio',
        allowEscapeKey: false,
        allowOutsideClick: false,
        allowEnterKey: false,
        confirmButtonColor: '#3085d6',
        confirmButtonText: 'OK',
        inputOptions: this.options,
        inputValidator: (value) => {
          if (!value) {
            return text.choose_validation;
          }
        },
      }).then((btn) => {
        if (btn.isConfirmed) {
          this.primaryContactForm.controls['primary_contact'].setValue(btn.value === '0' ? 'Father' : 'Mother');
        }
        this.ref.detectChanges();
      });
    });
  }

  private scrollToTop(): void {
    const element = document.getElementById('formContainer');
    setTimeout(function () {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }, 10);
  }

  onClickNext(data: any, step: string): void {
    if (step === 'parent_profile') {
      this.registrationForm.get('parent_profile').patchValue(data);
    } else if (step === 'student_profile') {
      this.registrationForm.get('student_profile').patchValue(data);
    } else if (step === 'sibling_profile') {
      this.registrationForm.get('sibling_profile').patchValue(data);
    }

    this.scrollToTop();
    this.stepper.next();
  }

  onClickPrev(step: string): void {
    if (step === 'parent_profile') {
    } else if (step === 'student_profile') {
    } else if (step === 'sibling_profile') {
    }

    this.scrollToTop();
    this.stepper.previous();
  }
}
