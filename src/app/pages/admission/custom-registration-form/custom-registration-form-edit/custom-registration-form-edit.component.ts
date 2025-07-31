import {Component, OnInit, ChangeDetectionStrategy, ViewChild, ChangeDetectorRef} from '@angular/core';
import {AuthService} from '../../../../@core/api/auth.service';
import {
  PERMISSION_ADMISSION_REGISTRATION,
  PERMISSION_ADMISSION_REGISTRATION_SIBLING,
} from '../../../../@core/data/permissions';
import {FormControl, FormGroup} from '@angular/forms';
import {NbStepperComponent, NbToastrService} from '@nebular/theme';
import swal from 'sweetalert2';
import {code} from '../../../../@core/data/code';
import {ActivatedRoute, Router} from '@angular/router';
import {AdmissionService} from '../../../../@core/api/admission.service';

@Component({
  selector: 'skr-custom-registration-form-edit',
  templateUrl: './custom-registration-form-edit.component.html',
  styleUrls: ['./custom-registration-form-edit.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CustomRegistrationFormEditComponent implements OnInit {

  @ViewChild('stepper') stepper: NbStepperComponent;

  permissions = {
    sibling: PERMISSION_ADMISSION_REGISTRATION_SIBLING,
    registration: PERMISSION_ADMISSION_REGISTRATION,
  };

  loading = {
    save: false,
    detail: false,
  };

  subscription = {
    save: null,
  };

  customFormName = null;
  customFormId = null;

  formSettingParents = [];
  formSettingStudent = [];
  formSettingSibling = [];

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private admissionService: AdmissionService,
    public authService: AuthService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
  ) {
  }

  ngOnInit(): void {
    this.route.params.subscribe((params) => {
      this.customFormId = params.form_id;
    });
    this.getData();
  }

  getData(): void {
    this.loading.detail = true;
    this.admissionService
      .customFormDetail(
        this.customFormId,
      ).subscribe(
      (res) => {
        if (res.status) {
          this.customFormName = res.data.form_name;
          this.formSettingParents = [res.data.form_setting[0], res.data.form_setting[1], res.data.form_setting[2]];
          this.formSettingStudent = res.data.form_setting[3];
          this.formSettingSibling = res.data.form_setting[4];
        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading.detail = false;
        this.ref.detectChanges();
      },
      (err) => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.detail = false;
        this.ref.detectChanges();
      },
    );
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

  onSaveForm(form, item) {
    // console.log('form', form);
    // console.log('item', item);
    if (form === 'parents') {
      this.formSettingParents = item;
    } else if (form === 'student') {
      this.formSettingStudent = item;
    } else if (form === 'sibling') {
      this.formSettingSibling = item;
      this.onSubmit();
    }
    this.scrollToTop();
    this.stepper.next();
  }

  onClickPrev() {
    this.scrollToTop();
    this.stepper.previous();
  }

  onSubmit(): void {
    if (this.customFormName) {
      this.loading.save = true;
      if (this.subscription.save) {
        this.subscription.save.unsubscribe();
      }
      // console.log('this.formSettingParents', this.formSettingParents);
      // console.log('this.formSettingStudent', this.formSettingStudent);
      // console.log('this.formSettingSibling', this.formSettingSibling);
      this.subscription.save = this.admissionService
        .customFormUpdate(
          this.customFormId,
          {
            custom_form_name: this.customFormName,
            data:
              [...this.formSettingParents, ...this.formSettingStudent, ...this.formSettingSibling],
          },
        )
        .subscribe(
          (res) => {
            if (res.status) {
              this.toastr.success(code.success.data_saved, code.success.success);
              this.router.navigate([`../../`], {relativeTo: this.route});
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
}
