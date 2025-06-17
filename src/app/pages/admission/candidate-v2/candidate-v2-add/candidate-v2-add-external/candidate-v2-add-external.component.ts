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

@Component({
  selector: 'skr-candidate-v2-add-external',
  templateUrl: './candidate-v2-add-external.component.html',
  styleUrls: ['./candidate-v2-add-external.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CandidateV2AddExternalComponent implements OnInit {
  @ViewChild('stepper') stepper: NbStepperComponent;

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
  parentData = null;
  modalRef;
  primaryData = null;

  constructor(
    private ref: ChangeDetectorRef,
    private router: Router,
    private route: ActivatedRoute,
    private toastr: NbToastrService,
    private fb: FormBuilder,
    private translate: TranslateService,
    public authService: AuthService,
  ) { }

  ngOnInit(): void {
    this.initPrimaryContactForm();
    this.initRegistrationForm();
    this.initModal();
    this.router.events.subscribe((res) => {
      if (res instanceof NavigationEnd && res.url !== '/pages/admission/candidate/add-external') {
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
}
