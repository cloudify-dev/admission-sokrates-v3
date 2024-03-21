import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {DomSanitizer, Title} from '@angular/platform-browser';
import {ActivatedRoute, Router} from '@angular/router';
import {TenantService} from '../../@core/api/tenant.service';
import {AuthService} from '../../@core/api/auth.service';
import {ConfigService} from '../../@core/utils/config.service';
import {environment} from '../../../environments/environment';
import {code} from '../../@core/data/code';
import {AcademicService} from '../../@core/api/academic.service';
import {AdmissionService} from '../../@core/api/admission.service';
import {NbDialogService, NbToastrService} from '@nebular/theme';
import swal from 'sweetalert2';
import {NgbModal, NgbModalRef} from '@ng-bootstrap/ng-bootstrap';
import {TranslateService} from '@ngx-translate/core';

@Component({
  selector: 'skr-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginComponent implements OnInit, OnDestroy {

  @ViewChild('accountBlocked') modalPreview;

  @ViewChild('templateVerifyMFA', {static: true}) public modalTemplateVerifyMFA: NgbModalRef;


  logoUrl = 'https://files.sokrates.co.id/sokrates.png';

  hostname = {
    tenant_uuid: null,
    name: null,
    fqdn: null,
    custom_url_name: null,
    setting: {
      logo: null,
    },
    is_deleted: false,
  };

  loading = {
    full: false,
    init: true,
    hostname_check: false,
    captcha: false,
    login: false,
    register: false,
    school: false,
    batch: false,
  };

  page = {
    hostname: true,
    login: false,
  };

  pageHostname = {
    show_fqdn: false,
    fqdn: null,
    message: null,
  };

  pageLogin = {
    message: null,
    password_shown: false,
  };

  pageRegister = {
    message: null,
    password_shown: false,
  };

  formLogin: FormGroup;
  formRegister: FormGroup;

  captcha = {
    svg: null,
    key: null,
  };

  subscription = {
    loading_full: null,
    schools: null,
    batches: null,
    register: null,
  };

  isFlipped: boolean = false;
  subscriber;

  itemsLocation: [];
  batchesList: any;
  itemsBatchesFiltered: [] = null;

  isDisabled = true;

  modalRef = null;
  registerPPDB: string;
  interval: any;

  token;
  mfa;
  username;

  popUpMessage = null;

  constructor(
    private ref: ChangeDetectorRef,
    private sanitizer: DomSanitizer,
    private router: Router,
    private route: ActivatedRoute,
    private tenantService: TenantService,
    private authService: AuthService,
    private configService: ConfigService,
    private academicService: AcademicService,
    private admissionService: AdmissionService,
    private toastr: NbToastrService,
    private modal: NgbModal,
    private translate: TranslateService,
    private title: Title,
  ) {
  }

  ngOnInit(): void {
    this.title.setTitle('Sokrates | Admission');
    this.initFormLogin();
    this.initFormRegister();

    this.configService.initTheme();
    this.hostnameLookup();

    this.captchaRefresh();
    this.interval = setInterval(() => {
      this.captchaRefresh();
    }, 120000);

    this.subscription.loading_full = this.authService.loadingFull
      .subscribe(res => {
        this.loading.full = res;
        if (!this.loading.full) {
          this.router.navigate(['/']);
        }

        this.ref.markForCheck();
      });

    this.authService.interceptAutoLogin();
  }

  ngOnDestroy() {
    if (this.subscription.loading_full) {
      this.subscription.loading_full.unsubscribe();
    }
  }

  selectPage(page: string) {
    for (const page_ in this.page) {
      if (page !== page_) {
        this.page[page_] = false;
      }
    }
    this.page[page] = true;

    if (this.page.login) {
      this.captchaRefresh();
    }
  }

  hostnameLookup() {
    const origin = location.origin;
    this.tenantService.lookup(origin)
      .subscribe(res => {
        if (res.status) {
          this.hostname = res.data;
          if (this.hostname.is_deleted) {
            this.router.navigate(['/inactive-tenant'], {relativeTo: this.route});
          }

          if (this.hostname.custom_url_name) {
            this.registerPPDB = this.hostname.custom_url_name;
          }

          this.logoUrl = this.configService.initLogo(this.hostname.tenant_uuid, this.hostname?.setting?.logo);

          this.getLocation(this.hostname.tenant_uuid);
          this.configService.initTenant(res.data);
          this.configService.initTheme();
          this.selectPage('login');
          this.title.setTitle(`${this.hostname.name} | Admission`);
        }
        this.loading.init = false;

        this.ref.detectChanges();
      }, err => {
        this.loading.init = false;

        this.ref.detectChanges();
      });
  }

  hostnameCheck() {
    this.pageHostname.message = null;
    this.loading.hostname_check = true;

    this.tenantService.check(this.pageHostname.fqdn)
      .subscribe(res => {
        if (res.status) {

          this.hostname = res.data;

          this.logoUrl = this.configService.initLogo(this.hostname.tenant_uuid, this.hostname?.setting?.logo);

          if (this.hostname.custom_url_name) {
            this.registerPPDB = this.hostname.custom_url_name;
          }

          this.getLocation(this.hostname.tenant_uuid);

          this.configService.initTenant(res.data);
          this.configService.initTheme();
          this.selectPage('login');
          this.title.setTitle(`${this.hostname.name} | Admission`);
        } else {
          this.pageHostname.message = res.message;
        }
        this.loading.hostname_check = false;

        this.ref.detectChanges();
      }, err => {
        this.loading.hostname_check = false;

        this.ref.detectChanges();
      });
  }

  captchaRefresh() {
    this.loading.captcha = true;

    this.captcha.key = null;
    this.captcha.svg = null;

    this.formLogin.get('captcha').reset(null);
    this.formLogin.get('captcha').markAsUntouched();

    this.formRegister.get('captcha').reset(null);
    this.formRegister.get('captcha').markAsUntouched();

    this.authService.captcha()
      .subscribe(res => {
        if (res.status && !!res.data) {
          this.captcha.key = res.data.key;
          this.captcha.svg = this.sanitizer.bypassSecurityTrustHtml(res.data.svg);
        } else {
          this.captcha.svg = null;
        }
        this.loading.captcha = false;
        this.ref.detectChanges();
      }, err => {
        this.loading.captcha = false;
        this.captcha.svg = null;
        this.ref.detectChanges();
      });
  }

  login() {
    if (this.formLogin.invalid
      || this.loading.login) {
      return;
    }

    if (!environment.local && !this.captcha.key) {
      this.captchaRefresh();
      return;
    }

    this.loading.login = true;

    this.username = this.formLogin.get('username').value;

    const data = {
      username: this.formLogin.get('username').value,
      password: this.formLogin.get('password').value,
      captcha: this.formLogin.get('captcha').value.toUpperCase(),
      tenantUuid: this.hostname.tenant_uuid,
      key: this.captcha.key,
    };

    this.authService.login(data)
      .subscribe(res => {
        if (res.status) {
          if (res.data.mfa && res.data.mfa !== 'none') {
            res.data.mfa = res.data.mfa.toUpperCase();
            this.mfa = res.data.mfa;
            this.modal.open(this.modalTemplateVerifyMFA, {
              ariaLabelledBy: 'modal-basic-title',
              keyboard: false,
              backdrop: 'static',
              size: 'lg',
            }).result.then((result) => {
              // this.closeResult = `Closed with: ${result}`;
            }, (reason) => {
              // this.closeResult = `Dismissed ${this.getDismissReason(reason)}`;
            });
          } else {
            const user = res.data.user;
            if (this.hostname.tenant_uuid !== user.tenant_uuid) {
              this.pageLogin.message = 'User Not Authorized !';
              this.formLogin.markAsUntouched();
            } else if (user.blocked === true || user.canceled === true ) {
            this.popUpMessage = user.blocked ? 'Account is Blocked' : 'Candidate Registration is Canceled';
              this.accountBlockedPopUp();
            } else {
              this.getTenantProducts(res.data);
            }
          }
        } else {
          this.pageLogin.message = res.message;

          this.formLogin.markAsUntouched();
          this.captchaRefresh();
        }
        this.loading.login = false;
        this.ref.detectChanges();
      }, err => {
        this.loading.login = false;
        this.ref.detectChanges();

        this.formLogin.markAsUntouched();
        this.captchaRefresh();
      });
  }

  accountBlockedPopUp(): void {
    this.modalRef = this.modal.open(this.modalPreview, {
      size: 'lg',
      backdrop: 'static',
      keyboard: false,
      centered: true,
    });
  }

  closePopUp() {
    this.modal.dismissAll();
  }

  getTenantProducts(data: any) {
    this.loading.login = true;

    this.tenantService.getTenantProducts(this.hostname.tenant_uuid)
      .subscribe(res => {
        if (res.status) {
          data.products = res.data;
          this.translate.use(data.setting?.lang ? data.setting.lang : 'id');
          // this.translate.setDefaultLang(data.setting?.lang ? data.setting.lang : 'id');
          this.authService.loginSelect(data, true)
            .subscribe(() => {
              this.router.navigate([data.roles.includes('CANDIDATE') ? '/pages/admission/information/' : '/pages'], {relativeTo: this.route});
            });

        } else {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
        }
        this.loading.login = false;
        this.ref.detectChanges();
        this.formLogin.markAsUntouched();
      }, err => {
        this.loading.login = false;
        this.ref.detectChanges();

        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.formLogin.markAsUntouched();
      });
  }

  onClickPPDB(): void {
    if (this.isFlipped === false) {
      this.isFlipped = true;
    } else if (this.isFlipped === true) {
      this.isFlipped = false;
    }
  }

  onChangeSchoolLevel(item) {
    this.formRegister.get('enroll_school_level_id').setValue(item ? item.school_level_id : null);
    this.formRegister.get('enroll_school_location_id').setValue(item ? item.school_location_id : null);
    if (item) {
      this.formRegister.get('batch_id').enable();
      this.getBatches();
    } else {
      this.formRegister.get('batch_id').disable();
    }
  }

  onChangeBatch(item) {
    if (item.batch_full === true) {
      swal.fire({
        title: 'Batch is Full',
        text: 'Please Select Another Batch',
        icon: 'warning',
        confirmButtonColor: '#3085d6',
        confirmButtonText: 'OK',
      });
    } else {
      this.formRegister.get('batch_id').setValue(item ? item.batch_id : null);
    }
  }

  getLocation(tenantUuid: string) {
    if (this.subscription.schools) {
      this.subscription.schools.unsubscribe();
    }

    this.loading.school = true;
    this.subscription.schools =
      this
        .admissionService
        .getAdmissionAuthlessFilteredSchoolLevelAndLocations({
          tenant_uuid: tenantUuid,
        }).subscribe( res => {
        if (res.status) {
          this.itemsLocation = res.data;
        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading.school = false;
        this.ref.detectChanges();
      }, err => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.school = false;
        this.ref.detectChanges();
      });
  }

  getBatches(): void {
    if (this.subscription.batches) {
      this.subscription.batches.unsubscribe();
    }

    this.loading.batch = true;
    this.subscription.batches =
      this
        .admissionService
        .batchAuthlessFiltered({
          tenant_uuid: this.hostname.tenant_uuid,
          school_level_id: this.formRegister.controls['enroll_school_level_id'].value,
          school_location_id: this.formRegister.controls['enroll_school_location_id'].value,
        })
        .subscribe(res => {
          if (res.status) {
            this.batchesList = res.data;
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.batch = false;
          this.ref.detectChanges();
        }, err => {
          this.loading.batch = false;
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.ref.detectChanges();
        });
  }

  initFormLogin(): void {
    this.formLogin = new FormGroup({
      username: new FormControl(null, [Validators.required]),
      password: new FormControl(null, [Validators.required]),
      captcha: new FormControl(null, [Validators.required]),
    });
  }

  initFormRegister(): void {
    this.formRegister = new FormGroup({
      candidate_name: new FormControl(null, Validators.required),
      phone_number: new FormControl(null, [Validators.required, Validators.pattern(/^(^\+62|62|^08)(\d{3,4}-?){2}\d{2,4}$/)]),
      email: new FormControl(null, [Validators.required, Validators.email]),
      password: new FormControl(null, [Validators.required, Validators.minLength(7)]),
      confirm_password: new FormControl(null, [Validators.required, Validators.minLength(7)]),
      enroll_school_level_id: new FormControl(null, Validators.required),
      enroll_school_location_id: new FormControl(null, Validators.required),
      batch_id: new FormControl({value: null, disabled: false}, Validators.required),
      captcha: new FormControl(null, [Validators.required]),
    });
  }

  clearFormRegister(): void {
    this.formRegister.controls['candidate_name'].markAsUntouched();
    this.formRegister.controls['candidate_name'].setValue(null);

    this.formRegister.controls['phone_number'].markAsUntouched();
    this.formRegister.controls['phone_number'].setValue(null);

    this.formRegister.controls['email'].markAsUntouched();
    this.formRegister.controls['email'].setValue(null);

    this.formRegister.controls['password'].markAsUntouched();
    this.formRegister.controls['password'].setValue(null);

    this.formRegister.controls['confirm_password'].markAsUntouched();
    this.formRegister.controls['confirm_password'].setValue(null);

    this.formRegister.controls['enroll_school_level_id'].markAsUntouched();
    this.formRegister.controls['enroll_school_level_id'].setValue(null);

    this.formRegister.controls['enroll_school_location_id'].markAsUntouched();
    this.formRegister.controls['enroll_school_location_id'].setValue(null);

    this.formRegister.controls['batch_id'].markAsUntouched();
    this.formRegister.controls['batch_id'].setValue(null);

    this.formRegister.controls['captcha'].markAsUntouched();
    this.formRegister.controls['captcha'].setValue(null);
  }

  clearFormLogin(): void {
    this.formRegister.controls['username'].markAsUntouched();
    this.formLogin.controls['username'].setValue(null);

    this.formRegister.controls['password'].markAsUntouched();
    this.formLogin.controls['password'].setValue(null);

    this.formRegister.controls['captcha'].markAsUntouched();
    this.formLogin.controls['captcha'].setValue(null);
  }

  onSubmitRegister(): void {
    if (this.subscription.register) {
      this.subscription.register.unsubscribe();
    }
    this.loading.register = true;
    this.subscription.register =
      this
        .authService
        .registerPpdb({
          key: this.captcha.key,
          tenant_uuid: this.hostname.tenant_uuid,
          ...this.formRegister.value,
          captcha: this.formRegister.get('captcha').value.toUpperCase(),
        })
        .subscribe(async res => {
          if (res.status) {
            swal.fire({
              title: 'Success',
              html:
                '<table style="width: 100%;text-align: left;">' +
                '<tr><td>Username</td><td>:<b> ' + res.data.username + ' </b></td></tr>' +
                '<tr><td>Phone number</td><td>:<b> ' + res.data.phone_number + ' </b></td></tr>' +
                '<tr><td>Email</td><td>:<b> ' + res.data.email + ' </b></td></tr>' +
                '</table>' +
                '<br>' +
                '<br>' +
                '<p>Please keep your Email or Form Number for login into registration temporary account</p>' +
                '<p class="font-weight-bold"><i>Harap menyimpan Email atau Nomor Formulir untuk masuk ke akun pendaftaran sementara</i></p>',
              icon: 'success',
              confirmButtonColor: '#3085d6',
            }).then((resp: any) => {
              if (resp.value) {
                window.location.reload();
              }
            });
          } else {
            this.pageRegister.message = res.message;

            // this.toastr.danger(res.message, code.error.error);
            this.formRegister.markAsUntouched();
            this.captchaRefresh();
          }

          this.loading.register = false;
          this.ref.detectChanges();
        }, err => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.register = false;
          this.ref.detectChanges();

          this.formRegister.markAsUntouched();
          this.captchaRefresh();
        });
  }

  onVerifySecret() {
    this.authService.verifyMFA(this.token, this.mfa, this.username, this.hostname.fqdn)
      .subscribe(res => {
        if (res.status) {
          const user = res.result.data.user;
          if (this.hostname.tenant_uuid !== user.tenant_uuid) {
            this.pageLogin.message = 'User Not Authorized !';
            this.modal.dismissAll();
            this.formLogin.markAsUntouched();
          } else if (user.blocked === true) {
            this.accountBlockedPopUp();
            this.modal.dismissAll();
          } else {
            this.getTenantProducts(res.result.data);
            this.modal.dismissAll();
          }
        } else {
          this.pageLogin.message = res.message;

          this.formLogin.markAsUntouched();
          this.captchaRefresh();
        }
        this.loading.login = false;
        this.ref.detectChanges();
      }, err => {
        this.loading.login = false;
        this.ref.detectChanges();

        this.formLogin.markAsUntouched();
        this.captchaRefresh();
      });
  }

}
