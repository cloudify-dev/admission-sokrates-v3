import { Component, OnInit, ChangeDetectionStrategy, ViewChild, ChangeDetectorRef } from '@angular/core';
import { AuthService } from '../../../../@core/api/auth.service';
import {
  PERMISSION_ADMISSION_REGISTRATION,
  PERMISSION_ADMISSION_REGISTRATION_SIBLING,
} from '../../../../@core/data/permissions';
import { FormControl, FormGroup } from '@angular/forms';
import { NbStepperComponent, NbToastrService } from '@nebular/theme';
import swal from 'sweetalert2';
import { code } from '../../../../@core/data/code';
import { ActivatedRoute, Router } from '@angular/router';
import { AdmissionService } from '../../../../@core/api/admission.service';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'skr-custom-registration-form-add',
  templateUrl: './custom-registration-form-add.component.html',
  styleUrls: ['./custom-registration-form-add.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CustomRegistrationFormAddComponent implements OnInit {

  @ViewChild('formStepper') stepper: NbStepperComponent;

  permissions = {
    sibling: PERMISSION_ADMISSION_REGISTRATION_SIBLING,
    registration: PERMISSION_ADMISSION_REGISTRATION,
  };

  loading = {
    save: false,
  };

  subscription = {
    save: null,
  };

  customFormName = null;
  selectedSchoolLocationIds: number[] = [];

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private admissionService: AdmissionService,
    public authService: AuthService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private translate: TranslateService,
  ) {
  }

  ngOnInit(): void {
  }

  formSettingParents = [];
  formSettingStudent = [];
  formSettingSibling = [];

  private scrollToTop(): void {
    const element = document.getElementById('formContainer');
    setTimeout(function() {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }, 10);
  }

  onSaveForm(form, item) {
    if (form === 'parents') {
      this.formSettingParents = item;
    } else if (form === 'student') {
      this.formSettingStudent = item;
    } else if (form === 'sibling') {
      this.formSettingSibling = item;
      this.onSubmit();
      return;
    }
    this.scrollToTop();
    this.stepper.next();
  }

  onClickPrev() {
    this.scrollToTop();
    this.stepper.previous();
  }

  onCancel(): void {
    this.router.navigate([`../`], { relativeTo: this.route });
  }

  onSubmit(): void {
    if (this.loading.save) {
      return;
    }

    if (!this.selectedSchoolLocationIds.length) {
      this.showSchoolLocationValidation();
      return;
    }

    if (this.customFormName) {
      this.loading.save = true;
      if (this.subscription.save) {
        this.subscription.save.unsubscribe();
      }

      this.subscription.save = this.admissionService
        .customFormCreate({
          custom_form_name: this.customFormName,
          school_location_ids: this.selectedSchoolLocationIds,
          data: [...this.formSettingParents, ...this.formSettingStudent, ...this.formSettingSibling],
        })
        .subscribe(
          (res) => {
            if (res.status) {
              this.toastr.success(code.success.data_saved, code.success.success);
              this.router.navigate([`../`], { relativeTo: this.route });
            } else {
              this.toastr.danger(res.message, code.error.error);
              if (res.data && res.data.pop_up) {
                swal.fire({
                  icon: 'error',
                  title: 'Oops...',
                  text: res.message,
                  // footer: '<a href>Why do I have this issue?</a>'
                });
              }
            }
            this.loading.save = false;
            this.ref.detectChanges();
          },
          (err) => {
            this.toastr.danger(code.error.internal_server_error, code.error.error);
            this.loading.save = false;
            this.ref.detectChanges();
          },
        );
    }
  }

  private showSchoolLocationValidation(): void {
    this.toastr.warning(
      this.translate.instant('other.menu_admission.custom_registration_form.required_school_location'),
      code.error.error,
    );
  }
}
