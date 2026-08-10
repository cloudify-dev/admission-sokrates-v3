import { Component, OnInit, ChangeDetectionStrategy, ViewChild, ChangeDetectorRef } from '@angular/core';
import { NbStepperComponent, NbToastrService } from '@nebular/theme';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import 'sweetalert2/src/sweetalert2.scss';
import Swal from 'sweetalert2';
import { TranslateService } from '@ngx-translate/core';
import {
  PERMISSION_ADMISSION_REGISTRATION,
  PERMISSION_ADMISSION_REGISTRATION_SIBLING,
} from '../../../../../@core/data/permissions';
import { AuthService } from '../../../../../@core/api/auth.service';
import { LocalStorageService } from '../../../../../@core/utils/local-storage.service';
import { AdmissionService } from '../../../../../@core/api/admission.service';
import { code } from '../../../../../@core/data/code';

@Component({
  selector: 'skr-candidate-add-external-register-ppdb',
  templateUrl: './candidate-add-external-register-ppdb.component.html',
  styleUrls: ['./candidate-add-external-register-ppdb.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CandidateAddExternalRegisterPpdbComponent implements OnInit {
  /*
  PERHATIAN!!!
  candidate-add-external-register-ppdb SUDAH PINDAH KE candidate-v2. FILE INI TIDAK DIGUNAKAN LAGI.
  */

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
  option;
  totalChildren = null;
  modalRef;
  candidateId = null;
  candidateProfile = null;
  profile = null;
  primaryData = null;

  subscription = {
    submit: null,
    candidateMe: null,
    detail: null,
    me: null,
  };

  loading = {
    candidate_detail: false,
    form_detail: false,
    profile: false,
  };

  openModal = false;

  formSettingParents = [];
  formSettingStudent = [];
  formSettingSibling = [];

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

    this.localStorageService.getItem(this.localStorageName).subscribe((item) => {
      this.candidateId = item;
      this.candidateMe();
      this.me();
    });

    this.router.events.subscribe((res) => {
      if (res instanceof NavigationEnd && res.url !== '/pages/admission/candidate/add-external') {
        Swal.close();
      }
    });
  }

  getFormData(): void {
    if (this.candidateProfile.candidate.custom_form_id) {
      this.loading.form_detail = true;
      this.admissionService.customFormDetail(this.candidateProfile.candidate.custom_form_id).subscribe(
        (res) => {
          if (res.status) {
            // this.customFormName = res.data.form_name;
            this.formSettingParents = [res.data.form_setting[0], res.data.form_setting[1], res.data.form_setting[2]];
            this.formSettingStudent = res.data.form_setting[3];
            this.formSettingSibling = res.data.form_setting[4];
            if (this.openModal) {
              this.initModal();
            }
            let customQuestions = this.formSettingParents[0].slice(20, this.formSettingParents[0].length);
            for (const q of customQuestions) {
              const controlName = `question_${q.custom_question_registration_id}`;
              ((this.registrationForm.get('parent_profile') as FormGroup).get('father') as FormGroup).addControl(
                controlName,
                new FormControl(''),
              );
            }

            customQuestions = this.formSettingParents[1].slice(20, this.formSettingParents[1].length);
            for (const q of customQuestions) {
              const controlName = `question_${q.custom_question_registration_id}`;
              ((this.registrationForm.get('parent_profile') as FormGroup).get('mother') as FormGroup).addControl(
                controlName,
                new FormControl(''),
              );
            }

            customQuestions = this.formSettingParents[2].slice(21, this.formSettingParents[2].length);
            for (const q of customQuestions) {
              const controlName = `question_${q.custom_question_registration_id}`;
              ((this.registrationForm.get('parent_profile') as FormGroup).get('guardian') as FormGroup).addControl(
                controlName,
                new FormControl(''),
              );
            }
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.form_detail = false;
          this.ref.detectChanges();
        },
        (err) => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.form_detail = false;
          this.ref.detectChanges();
        },
      );
    } else {
      if (this.openModal) {
        this.initModal();
      }
    }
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
          nationality_name: new FormControl(null),
          village_name: new FormControl(null),
          subdistrict_name: new FormControl(null),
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
          nationality_name: new FormControl(null),
          village_name: new FormControl(null),
          subdistrict_name: new FormControl(null),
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
          nationality_name: new FormControl(null),
          village_name: new FormControl(null),
          subdistrict_name: new FormControl(null),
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

  candidateMe(): void {
    if (this.subscription.candidateMe) {
      this.subscription.candidateMe.unsubscribe();
    }

    this.loading.candidate_detail = true;

    if (this.candidateId !== null) {
      this.subscription.detail = this.admissionService.candidateDetail(this.candidateId).subscribe(
        (res) => {
          if (res.status) {
            this.candidateProfile = res.data;

            // kalau belum ada data ortu, tampilin pop up primary contact
            if (this.candidateProfile.parents.father === null && this.candidateProfile.parents.mother === null) {
              this.openModal = true;
            } else if (this.candidateProfile.parents.father === null) {
              // kalau data ayah null, tampilin data ibu duluan
              // asumsinya data ibu ngga null
              this.primaryContactForm.controls['primary_contact'].setValue('Mother');
            } else if (this.candidateProfile.parents.mother === null) {
              // kalau data ibu null, tampilin data ayah duluan
              // asumsinya data ayah ngga null
              this.primaryContactForm.controls['primary_contact'].setValue('Father');
            } else {
              // kalau data ayah dan ibu ngga null, validasi apakah mandatory field dari ibu/ayah itu terpenuhi semua.
              // kalau mandatory ibu terpenuhi, maka ibu jadi kontak utama, dan begitu sebaliknya.
              // kalau dua-duanya ada, tampilin ayah duluan
              const mandatoryFieldFather = {
                parent_name: this.candidateProfile.parents.father.parent_name !== null,
                cellular_number: this.candidateProfile.parents.father.cellular_number !== null,
                address: this.candidateProfile.parents.father.address !== null,
              };

              const mandatoryFieldMother = {
                parent_name: this.candidateProfile.parents.mother.parent_name !== null,
                cellular_number: this.candidateProfile.parents.mother.cellular_number !== null,
                address: this.candidateProfile.parents.mother.address !== null,
              };

              if (
                mandatoryFieldFather.parent_name &&
                mandatoryFieldFather.cellular_number &&
                mandatoryFieldFather.address &&
                mandatoryFieldMother.parent_name &&
                mandatoryFieldMother.cellular_number &&
                mandatoryFieldMother.address
              ) {
                this.primaryContactForm.controls['primary_contact'].setValue('Father');
              } else if (
                mandatoryFieldFather.parent_name &&
                mandatoryFieldFather.cellular_number &&
                mandatoryFieldFather.address
              ) {
                this.primaryContactForm.controls['primary_contact'].setValue('Father');
              } else if (
                mandatoryFieldMother.parent_name &&
                mandatoryFieldMother.cellular_number &&
                mandatoryFieldMother.address
              ) {
                this.primaryContactForm.controls['primary_contact'].setValue('Mother');
              }
            }
            this.getFormData();
          } else {
            this.toastr.danger(res.message, code.error.error);
          }

          this.loading.candidate_detail = false;
          this.ref.detectChanges();
        },
        (err) => {
          this.loading.candidate_detail = false;
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.ref.detectChanges();
        },
      );
    } else {
      this.subscription.candidateMe = this.admissionService.candidateMe().subscribe(
        (res) => {
          if (res.status) {
            this.candidateProfile = res.data;

            // kalau belum ada data ortu, tampilin pop up primary contact
            if (this.candidateProfile.parents.father === null && this.candidateProfile.parents.mother === null) {
              this.openModal = true;
            } else if (this.candidateProfile.parents.father === null) {
              // kalau data ayah null, tampilin data ibu duluan
              // asumsinya data ibu ngga null
              this.primaryContactForm.controls['primary_contact'].setValue('Mother');
            } else if (this.candidateProfile.parents.mother === null) {
              // kalau data ibu null, tampilin data ayah duluan
              // asumsinya data ayah ngga null
              this.primaryContactForm.controls['primary_contact'].setValue('Father');
            } else {
              // kalau data ayah dan ibu ngga null, validasi apakah mandatory field dari ibu/ayah itu terpenuhi semua.
              // kalau mandatory ibu terpenuhi, maka ibu jadi kontak utama, dan begitu sebaliknya.
              // kalau dua-duanya ada, tampilin ayah duluan
              const mandatoryFieldFather = {
                parent_name: this.candidateProfile.parents.father.parent_name !== null,
                cellular_number: this.candidateProfile.parents.father.cellular_number !== null,
                address: this.candidateProfile.parents.father.address !== null,
              };

              const mandatoryFieldMother = {
                parent_name: this.candidateProfile.parents.mother.parent_name !== null,
                cellular_number: this.candidateProfile.parents.mother.cellular_number !== null,
                address: this.candidateProfile.parents.mother.address !== null,
              };

              if (
                mandatoryFieldFather.parent_name &&
                mandatoryFieldFather.cellular_number &&
                mandatoryFieldFather.address &&
                mandatoryFieldMother.parent_name &&
                mandatoryFieldMother.cellular_number &&
                mandatoryFieldMother.address
              ) {
                this.primaryContactForm.controls['primary_contact'].setValue('Father');
              } else if (
                mandatoryFieldFather.parent_name &&
                mandatoryFieldFather.cellular_number &&
                mandatoryFieldFather.address
              ) {
                this.primaryContactForm.controls['primary_contact'].setValue('Father');
              } else if (
                mandatoryFieldMother.parent_name &&
                mandatoryFieldMother.cellular_number &&
                mandatoryFieldMother.address
              ) {
                this.primaryContactForm.controls['primary_contact'].setValue('Mother');
              }
            }
            this.getFormData();
          } else {
            this.toastr.danger(res.message, code.error.error);
          }

          this.loading.candidate_detail = false;
          this.ref.detectChanges();
        },
        (err) => {
          this.loading.candidate_detail = false;
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.ref.detectChanges();
        },
      );
    }
  }

  me(): void {
    if (this.subscription.me) {
      this.subscription.me.unsubscribe();
    }

    this.subscription.me = this.authService.check('candidate-add-external-register-ppdb').subscribe((res) => {
      if (res.status) {
        this.profile = res.data;
      } else {
        this.toastr.danger(res.message, code.error.error);
      }
      this.ref.detectChanges();
    });
  }

  onGetTotalChildren(data): void {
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

  onClickNext(data, step): void {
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

  onClickPrev(step): void {
    if (step === 'parent_profile') {
    } else if (step === 'student_profile') {
    } else if (step === 'sibling_profile') {
    }

    this.scrollToTop();
    this.stepper.previous();
  }

  // private addCustomQuestionsToForm(): void {
  //   // console.log('addCustomQuestionsToForm called');
  //   // console.log('formSetting:', this.formSetting);
  //   // console.log('parentProfileForm:', this.parentProfileForm);

  //   if (this.formSetting && this.formSetting.length > 20 && this.parentProfileForm) {
  //     const customQuestions = this.formSetting.slice(20, this.formSetting.length);
  //     console.log('customQuestions:', customQuestions);

  //     // Add custom questions to father form
  //     for (const q of customQuestions) {
  //       const controlName = `question_${q.custom_question_registration_id}`;
  //       if (!this.parentProfileForm.get('father').get(controlName)) {
  //         (this.parentProfileForm.get('father') as FormGroup).addControl(controlName, new FormControl(''));
  //         console.log('Added custom question to father form:', controlName);
  //       }
  //     }

  //     // Add custom questions to mother form
  //     for (const q of customQuestions) {
  //       const controlName = `question_${q.custom_question_registration_id}`;
  //       if (!this.parentProfileForm.get('mother').get(controlName)) {
  //         (this.parentProfileForm.get('mother') as FormGroup).addControl(controlName, new FormControl(''));
  //         console.log('Added custom question to mother form:', controlName);
  //       }
  //     }

  //     // Add custom questions to guardian form
  //     for (const q of customQuestions) {
  //       const controlName = `question_${q.custom_question_registration_id}`;
  //       if (!this.parentProfileForm.get('guardian').get(controlName)) {
  //         (this.parentProfileForm.get('guardian') as FormGroup).addControl(controlName, new FormControl(''));
  //         console.log('Added custom question to guardian form:', controlName);
  //       }
  //     }

  //     // Log the final form structure
  //     console.log('Father form controls:', Object.keys(this.parentProfileForm.get('father').value));
  //     console.log('Mother form controls:', Object.keys(this.parentProfileForm.get('mother').value));
  //     console.log('Guardian form controls:', Object.keys(this.parentProfileForm.get('guardian').value));

  //     // Force change detection
  //     this.ref.detectChanges();

  //     // Verify that custom questions were added
  //     const fatherControls = Object.keys(this.parentProfileForm.get('father').value);
  //     const motherControls = Object.keys(this.parentProfileForm.get('mother').value);
  //     const guardianControls = Object.keys(this.parentProfileForm.get('guardian').value);

  //     const customQuestionsInFather = fatherControls.filter(control => control.startsWith('question_'));
  //     const customQuestionsInMother = motherControls.filter(control => control.startsWith('question_'));
  //     const customQuestionsInGuardian = guardianControls.filter(control => control.startsWith('question_'));

  //     console.log('Custom questions in father after adding:', customQuestionsInFather);
  //     console.log('Custom questions in mother after adding:', customQuestionsInMother);
  //     console.log('Custom questions in guardian after adding:', customQuestionsInGuardian);
  //   } else {
  //     // console.log('Conditions not met:');
  //     // console.log('- formSetting exists:', !!this.formSetting);
  //     // console.log('- formSetting length > 20:', this.formSetting ? this.formSetting.length > 20 : false);
  //     // console.log('- parentProfileForm exists:', !!this.parentProfileForm);

  //     // Try again after a delay if conditions are not met
  //     // if (!this.formSetting || this.formSetting.length <= 20) {
  //     //   console.log('Retrying addCustomQuestionsToForm in 500ms...');
  //     //   setTimeout(() => {
  //     //     this.addCustomQuestionsToForm();
  //     //   }, 500);
  //     // }
  //   }
  // }
}
