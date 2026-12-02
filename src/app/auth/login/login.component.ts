import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  OnDestroy,
  OnInit,
  TemplateRef,
  ViewChild,
} from '@angular/core';
import { FormArray, FormControl, FormGroup, Validators } from '@angular/forms';
import { DomSanitizer, Title } from '@angular/platform-browser';
import { ActivatedRoute, Router } from '@angular/router';
import { TenantService } from '../../@core/api/tenant.service';
import { AuthService } from '../../@core/api/auth.service';
import { ConfigService } from '../../@core/utils/config.service';
import { environment } from '../../../environments/environment';
import { code } from '../../@core/data/code';
import { NbToastrService } from '@nebular/theme';
import swal from 'sweetalert2';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { TranslateService } from '@ngx-translate/core';
import { LocalStorageService } from './../../../app/@core/utils/local-storage.service';
import { AdmissionService } from '../../@core/api/admission.service';
import { debounceTime, switchMap } from 'rxjs/operators';
// import { WebSocketService } from '../../@core/api/web-socket.service';
import { Subscription } from 'rxjs';
import { NULL_EXPR } from '@angular/compiler/src/output/output_ast';
import { ApiModel } from '../../@core/data/api';
import { ROLE } from '../../@core/data/roles';

@Component({
  selector: 'skr-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginComponent implements OnInit, OnDestroy {
  private readonly accountNotVerifiedMessage = 'Account not verified yet, please check and verify your email!';
  private readonly publicLoginFailureMessages = new Set([
    'User Not Found',
    'User Not Authorized',
    'User Expired',
    this.accountNotVerifiedMessage,
    'Password Invalid',
    'Captcha Invalid',
    'Captcha Timeout',
    'Invalid Credential!',
    'Password doesn\'t match!',
  ]);

  /** Exposed for template — local dummy login mode */
  readonly isLocalDummy = !!environment.local;
  readonly dummyUsername = environment.dummyAuth?.username || 'admin';
  readonly dummyPassword = environment.dummyAuth?.password || 'admin';

  @ViewChild('accountBlocked') modalPreview: TemplateRef<any>;
  @ViewChild('accountNotVerified') modalAccountNotVerified: TemplateRef<any>;
  @ViewChild('inputCandidates') inputCandidates: TemplateRef<any>;
  @ViewChild('templateVerifyMFA') modalTemplateVerifyMFA: TemplateRef<any>;
  @ViewChild('resetPasswordRequest') resetPasswordRequest: TemplateRef<any>;

  logoUrl = 'https://files.sokrates.co.id/sokrates.png';

  enableRegisterPpdb = false;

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
    mfa: false,
    validate_captcha: false,
    reset_password_request: false,
    resend_verification: false,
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
  formResetPasswordRequest: FormGroup;

  captcha = {
    svg: null,
    key: null,
  };

  mfa = null;
  type = 'password';
  token = null;

  subscription = {
    loading_full: null,
    schools: null,
    batches: null,
    register: null,
    validate_captcha: null,
    reset_password_request: null,
    resend_verification: null,
  };

  isFlipped: boolean = false;
  subscriber;

  itemsLocation: [];
  batchesList: any;
  itemsBatchesFiltered: [] = null;

  isDisabled = true;
  isRegistrationPaymentFirstStep = false;

  modalRef = null;
  registerPPDB: string;
  interval: any;
  resendVerificationInterval: any;

  popUpMessage = null;
  studentForm: FormGroup;
  delayTime = 0;
  resendVerificationCooldown = 0;
  resendVerificationMessage = null;
  resendVerificationError = null;
  resendVerificationPayload = null;

  yearLevels = [];
  yearLevelsFiltered = [];
  yearLevelsLoading = [];
  selectedYearLevel = null;

  batches = [];

  emailExists: boolean = false;
  successResetPasswordRequest: boolean = false;

  // wsMessages: Subscription;
  // webSocketServiceOnOpen: Subscription;

  constructor(
    private ref: ChangeDetectorRef,
    private sanitizer: DomSanitizer,
    private router: Router,
    private route: ActivatedRoute,
    private tenantService: TenantService,
    private authService: AuthService,
    private configService: ConfigService,
    private toastr: NbToastrService,
    private modal: NgbModal,
    private translate: TranslateService,
    private title: Title,
    private localStorageService: LocalStorageService,
    private admissionService: AdmissionService, // private webSocketService: WebSocketService,
  ) {}

  async ngOnInit(): Promise<void> {
    this.title.setTitle('Sokrates | Admission');
    this.initFormLogin();
    this.initFormRegister();
    this.initStudentForm();
    this.initFormResetPasswordRequest();

    this.setupRegistrationNormalization();

    this.configService.initTheme();
    this.hostnameLookup();

    this.captchaRefresh();
    this.interval = setInterval(() => {
      this.captchaRefresh();
    }, 300000); // dalam milisecond: ke menit jadinya 300000/60000 = 5 menit

    // await this.startWebSocket();

    this.subscription.loading_full = this.authService.loadingFull.subscribe((res) => {
      this.loading.full = res;
      if (!this.loading.full) {
        this.router.navigate(['/']);
      }

      this.ref.markForCheck();
    });

    this.authService.interceptAutoLogin();

    // Validasi kalau keluar dari login dan websocket masih aktif,
    // Segera di disconnect biar ga nyangkut
    // console.log('lewatin subscription loading full');
    // console.log('this.webSocketService', this.webSocketService);
    // console.log('this.webSocketService.readyState()', this.webSocketService.readyState());

    // if (this.webSocketService && this.webSocketService.readyState() === 1) {
    //   console.log('Disconnect and reconnect');
    //   this.webSocketService.close();
    // }
  }

  // async startWebSocket() {
  //   console.log('this.webSocketService.readyState()', this.webSocketService.readyState());

  //   if (this.webSocketService.readyState() === WebSocket.OPEN) {
  //     this.webSocketService.close();
  //   }

  //   await this.webSocketService.connect();

  //   this.webSocketServiceOnOpen = this.webSocketService.onOpen
  //     .subscribe(async _ => {
  //       if (this.webSocketService.readyState() === WebSocket.OPEN) {
  //         console.log('CONNECTED OPEN');
  //         await this.sendWSMessage('CONNECTED OPEN');
  //         setTimeout(async () => {
  //           await this.sendWSMessage('CONNECTED TIMEOUT OPEN');
  //         }, 1500);

  //         // await this.lmsDestroyOtherConnection();
  //       }
  //     });

  //   this.webSocketService.onMessage
  //     .subscribe(data => {
  //       console.log('data', data);
  //     });
  // }

  // sendWSMessage(message: any) {
  //   return new Promise<void>(async (resolve, reject) => {
  //     try {
  //       const response = await this.webSocketService.send(message);

  //       // if (response && response === 3) {
  //       //   // Jika status disconnected, selalu atur untuk coba connect ulang ke websocket
  //       //   // in case kalo websocketnya udah nyala
  //       //   await this.startWebSocket();
  //       // }

  //       console.log('Data sent successfully:', message);
  //       resolve(); // Mengembalikan promise dengan status berhasil
  //     } catch (error) {
  //       console.error('Error sending data:', error);
  //       reject(error); // Mengembalikan promise dengan status error
  //     }
  //   });

  // }

  checkEmailExists() {
    const emailControl = this.formRegister.get('email');

    // Hanya jalankan pengecekan jika email valid
    if (emailControl.valid) {
      this.authService.checkEmailExists(emailControl.value).subscribe((res) => {
        if (res.status) {
          this.emailExists = res.data;
          this.ref.detectChanges();
        } else {
          this.emailExists = false;
          this.toastr.danger(res.message);
          this.ref.detectChanges();
        }
      });
    } else {
      this.emailExists = false;
      this.ref.detectChanges();
    }
  }

  ngOnDestroy() {
    if (this.subscription.loading_full) {
      this.subscription.loading_full.unsubscribe();
    }

    if (this.subscription.resend_verification) {
      this.subscription.resend_verification.unsubscribe();
    }

    if (this.resendVerificationInterval) {
      clearInterval(this.resendVerificationInterval);
    }

    // if (this.wsMessages) {
    //   this.wsMessages.unsubscribe();
    // }

    // if (this.webSocketServiceOnOpen) {
    //   this.webSocketServiceOnOpen.unsubscribe();
    // }

    // this.webSocketService.close();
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

  private fillDummyLoginForm(): void {
    if (!this.formLogin) {
      return;
    }
    this.formLogin.setValue({
      username: this.dummyUsername,
      password: this.dummyPassword,
      captcha: 'DUMY',
    });
    this.formLogin.markAsPristine();
    this.formLogin.markAsUntouched();
    this.captcha.key = 'local-dummy-captcha';
    this.captcha.svg = this.sanitizer.bypassSecurityTrustHtml(
      '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="40"><text x="10" y="28" font-size="20">DUMY</text></svg>',
    );
  }

  private applyDummyTenant(): void {
    const dummy = environment.dummyAuth;
    this.hostname = {
      tenant_uuid: dummy.tenantUuid,
      name: dummy.tenantName,
      fqdn: 'localhost',
      custom_url_name: 'local-dummy',
      setting: { logo: null },
      is_deleted: false,
    };
    this.enableRegisterPpdb = true;
    this.configService.initTenant(this.hostname);
    this.configService.initTheme();
    this.configService.setClientHostname('localhost');
    this.selectPage('login');
    this.fillDummyLoginForm();
    this.title.setTitle(`${this.hostname.name} | Admission`);
    this.pageLogin.message = `Dummy login: ${dummy.username} / ${dummy.password}`;
  }

  hostnameLookup() {
    if (environment.local) {
      this.applyDummyTenant();
      this.loading.init = false;
      this.ref.detectChanges();
      return;
    }

    const origin = location.origin;
    this.tenantService.lookup(origin).subscribe(
      (res) => {
        if (res.status) {
          this.hostname = res.data;
          if (this.hostname.is_deleted) {
            this.router.navigate(['/inactive-tenant'], { relativeTo: this.route });
          }

          if (this.hostname.custom_url_name) {
            this.registerPPDB = this.hostname.custom_url_name;
          }

          // cek di config apakah client.url itu null atau tidak
          const clientUrl = this.configService.getConfig('client.url');

          // tslint:disable-next-line:no-console
          // console.log('this.hostname', this.hostname);

          // tslint:disable-next-line:no-console
          // console.log('clientUrl', clientUrl);

          if (!clientUrl) {
            let cleanHostname = this.hostname.fqdn.replace(/^https?:\/\//, '');

            // validasi khusus tenant pnk yang prod
            if (
              this.hostname.fqdn.includes('pelita') &&
              this.hostname.fqdn.includes('nusantara') &&
              this.hostname.fqdn.includes('kasih') &&
              this.hostname.fqdn.includes('sokrates.co.id')
            ) {
              let splitFqdn = this.hostname.fqdn.split('.');
              splitFqdn.splice(0, 1);
              splitFqdn = splitFqdn.join('.');
              cleanHostname = `pelita-nusantara-kasih.${splitFqdn}`;
            }

            this.configService.setClientHostname(cleanHostname);

            if (cleanHostname.includes('admission')) {
              cleanHostname = cleanHostname.replace('admission', 'api');
            }

            // sebelum set config client url, pastikan untuk tambahin port 4430
            if (cleanHostname.includes('sokrates.xyz')) {
              cleanHostname += ':4430';
            }

            if (
              (cleanHostname.includes('sokrates.xyz') || cleanHostname.includes('sokrates.co.id')) &&
              !cleanHostname.includes('https')
            ) {
              cleanHostname = 'https:://'.concat(cleanHostname);
            }

            this.configService.setClientUrl(cleanHostname, true);
          }

          this.logoUrl = this.configService.initLogo(this.hostname.tenant_uuid, this.hostname?.setting?.logo);

          this.enableRegisterPpdb = true;
          this.configService.initTenant(res.data);
          this.configService.initTheme();
          this.selectPage('login');
          this.title.setTitle(`${this.hostname.name} | Admission`);
        }
        this.loading.init = false;

        this.ref.detectChanges();
      },
      (err) => {
        this.loading.init = false;

        this.ref.detectChanges();
      },
    );
  }

  hostnameCheck() {
    this.pageHostname.message = null;
    this.loading.hostname_check = true;

    if (environment.local) {
      const fqdn = (this.pageHostname.fqdn || '').toLowerCase().trim();
      if (!fqdn || fqdn === 'local' || fqdn === 'dummy' || fqdn === 'localhost') {
        this.applyDummyTenant();
        this.loading.hostname_check = false;
        this.ref.detectChanges();
        return;
      }
    }

    this.tenantService.check(this.pageHostname.fqdn).subscribe(
      (res) => {
        if (res.status) {
          this.hostname = res.data;

          this.logoUrl = this.configService.initLogo(this.hostname.tenant_uuid, this.hostname?.setting?.logo);

          if (this.hostname.custom_url_name) {
            this.registerPPDB = this.hostname.custom_url_name;
          }

          this.enableRegisterPpdb = true;
          this.configService.initTenant(res.data);
          this.configService.initTheme();
          this.selectPage('login');
          this.title.setTitle(`${this.hostname.name} | Admission`);
        } else {
          this.pageHostname.message = res.message;
        }
        this.loading.hostname_check = false;

        this.ref.detectChanges();
      },
      (err) => {
        this.loading.hostname_check = false;

        this.ref.detectChanges();
      },
    );
  }

  captchaRefresh() {
    if (environment.local) {
      this.fillDummyLoginForm();
      this.loading.captcha = false;
      this.ref.detectChanges();
      return;
    }

    this.loading.captcha = true;

    this.captcha.key = null;
    this.captcha.svg = null;

    this.formLogin.get('captcha').reset(null);
    this.formLogin.get('captcha').markAsUntouched();

    this.formRegister.get('captcha').reset(null);
    this.formRegister.get('captcha').markAsUntouched();

    this.authService.captcha().subscribe(
      (res) => {
        if (res.status && !!res.data) {
          this.captcha.key = res.data.key;
          this.captcha.svg = this.sanitizer.bypassSecurityTrustHtml(res.data.svg);
        } else {
          this.captcha.svg = null;
        }
        this.loading.captcha = false;
        this.ref.detectChanges();
      },
      (err) => {
        this.loading.captcha = false;
        this.captcha.svg = null;
        this.ref.detectChanges();
      },
    );
  }

  async saveLoginInfoToLocalStorage(data: any) {
    this.localStorageService.setItem('auth.user.access', data.access).subscribe(
      (response) => {},
      (error) => {
        this.toastr.danger(error);
      },
    );
    this.localStorageService.setItem('auth.user.permissions', data.permissions).subscribe(
      (response) => {},
      (error) => {
        this.toastr.danger(error);
      },
    );
    this.localStorageService.setItem('auth.user.permission_roles', data.permissions_roles).subscribe(
      (response) => {},
      (error) => {
        this.toastr.danger(error);
      },
    );
    this.localStorageService.setItem('auth.user.roles', data.roles).subscribe(
      (response) => {},
      (error) => {
        this.toastr.danger(error);
      },
    );
    this.localStorageService.setItem('auth.user.token', data.token).subscribe(
      (response) => {},
      (error) => {
        this.toastr.danger(error);
      },
    );
    this.localStorageService.setItem('auth.user.token_next', data.token_next).subscribe(
      (response) => {},
      (error) => {
        this.toastr.danger(error);
      },
    );
    this.localStorageService.setItem('auth.user.info', data.user).subscribe(
      (response) => {},
      (error) => {
        this.toastr.danger(error);
      },
    );
  }

  private buildDummyLoginData() {
    const dummy = environment.dummyAuth;
    const expiresIn = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();
    return {
      access: [],
      permissions: ['*'],
      permissions_roles: [],
      roles: [ROLE.admin, ROLE.superadmin],
      token: {
        token: dummy.token,
        access_token: dummy.token,
        expires_in: expiresIn,
      },
      token_next: dummy.token,
      user: {
        user_id: 1,
        username: dummy.username,
        email: 'admin@local.dev',
        name: 'Local Admin',
        tenant_uuid: dummy.tenantUuid,
        blocked: false,
        canceled: false,
        student_ids: [],
      },
      setting: { lang: 'id' },
      products: [],
      sokrates_multitenant: {
        url: 'localhost',
        tenant_uuid: dummy.tenantUuid,
        name: dummy.tenantName,
      },
    };
  }

  private loginWithDummy(): void {
    this.loading.login = true;
    const data = this.buildDummyLoginData();
    // Mirror token to browser localStorage so DummyApiInterceptor can detect session
    // without injecting AuthService (avoids circular HTTP_INTERCEPTORS DI).
    try {
      localStorage.setItem('auth.token', environment.dummyAuth.token);
    } catch (e) {}
    this.saveLoginInfoToLocalStorage(data);
    this.authService.loginSelect(data, true).subscribe({
      next: () => {
        this.loading.login = false;
        this.ref.detectChanges();
        this.router.navigateByUrl('/pages').catch((err) => {
          console.error('dummy login navigate failed', err);
          this.pageLogin.message = 'Dummy login failed to open /pages';
          this.ref.detectChanges();
        });
      },
      error: (err) => {
        console.error('dummy loginSelect failed', err);
        this.loading.login = false;
        this.pageLogin.message = 'Dummy login failed';
        this.ref.detectChanges();
      },
    });
  }

  login() {
    if (this.formLogin.invalid || this.loading.login) {
      return;
    }

    if (!environment.local && !this.captcha.key) {
      this.captchaRefresh();
      return;
    }

    const username = (this.formLogin.get('username').value || '').trim();
    const password = this.formLogin.get('password').value;

    if (
      environment.local &&
      username === environment.dummyAuth.username &&
      password === environment.dummyAuth.password
    ) {
      this.loginWithDummy();
      return;
    }

    this.loading.login = true;

    const data = {
      username,
      password,
      captcha: (this.formLogin.get('captcha').value || '').toUpperCase(),
      tenantUuid: this.hostname.tenant_uuid,
      key: this.captcha.key,
    };
    this.resendVerificationPayload = {
      username: data.username,
      password: data.password,
      tenantUuid: data.tenantUuid,
    };

    this.authService.login(data).subscribe(
      async (res) => {
        if (res.status) {
          if (res.data?.data?.mfa && res.data?.data?.mfa !== 'none') {
            this.mfa = res.data.data.mfa.toUpperCase();
            this.loading.mfa = false;
            this.modalRef = this.modal
              .open(this.modalTemplateVerifyMFA, {
                ariaLabelledBy: 'modal-basic-title',
                keyboard: false,
                backdrop: 'static',
                size: 'lg',
              })
              .result.then(
                (result) => {
                  // this.closeResult = `Closed with: ${result}`;
                },
                (reason) => {
                  // this.closeResult = `Dismissed ${this.getDismissReason(reason)}`;
                },
              );
          } else {
            const user = res.data.user;
            if (this.hostname.tenant_uuid !== user.tenant_uuid) {
              this.pageLogin.message = 'User Not Authorized !';
              this.formLogin.markAsUntouched();
            } else if (user.blocked === true || user.canceled === true) {
              this.popUpMessage = user.blocked ? 'Account is Blocked' : 'Candidate Registration is Canceled';
              this.accountBlockedPopUp();
            } else {
              this.getTenantProducts(res.data);
            }
          }
        } else {
          const message = this.getLoginFailureMessage(res);
          this.pageLogin.message = message;

          this.formLogin.markAsUntouched();
          this.loading.login = false;

          if (this.isAccountNotVerifiedResponse(message)) {
            this.accountNotVerifiedPopUp();
          } else {
            this.captchaRefresh();
          }
        }

        if (res.status && res.data) {
          await this.saveLoginInfoToLocalStorage(res.data);
        }

        this.loading.login = false;
        this.ref.detectChanges();
      },
      (err) => {
        this.loading.login = false;
        this.pageLogin.message = this.getLoginFailureMessage(err);
        this.ref.detectChanges();

        this.formLogin.markAsUntouched();
        this.captchaRefresh();
      },
    );
  }

  private getLoginFailureMessage(response: any): string {
    const message = response?.message || response?.error?.message || response?.data?.message;
    return this.publicLoginFailureMessages.has(message) ? message : 'Something went wrong';
  }

  private isAccountNotVerifiedResponse(message: string): boolean {
    return message === this.accountNotVerifiedMessage;
  }

  accountNotVerifiedPopUp(): void {
    this.resendVerificationMessage = null;
    this.resendVerificationError = null;
    this.modalRef = this.modal.open(this.modalAccountNotVerified, {
      size: 'md',
      // backdrop: 'static',
      keyboard: false,
      centered: true,
    });
  }

  resendVerificationEmail(): void {
    if (this.loading.resend_verification || this.resendVerificationCooldown > 0 || !this.resendVerificationPayload) {
      return;
    }

    if (this.subscription.resend_verification) {
      this.subscription.resend_verification.unsubscribe();
    }

    this.loading.resend_verification = true;
    this.resendVerificationMessage = null;
    this.resendVerificationError = null;

    this.subscription.resend_verification = this.authService
      .resendAdmissionVerificationEmail(this.resendVerificationPayload)
      .subscribe(
        (res) => {
          this.loading.resend_verification = false;

          if (res.status) {
            this.resendVerificationMessage = 'Verification email sent. Please check your inbox.';
            this.startResendVerificationCooldown();
          } else {
            this.resendVerificationError = this.getResendVerificationErrorMessage(res.message);
          }

          this.ref.detectChanges();
        },
        (err) => {
          this.loading.resend_verification = false;
          this.resendVerificationError = this.getResendVerificationErrorMessage(err?.error?.message || err?.message);
          this.ref.detectChanges();
        },
      );
  }

  private startResendVerificationCooldown(): void {
    this.resendVerificationCooldown = 60;

    if (this.resendVerificationInterval) {
      clearInterval(this.resendVerificationInterval);
    }

    this.resendVerificationInterval = setInterval(() => {
      this.resendVerificationCooldown -= 1;

      if (this.resendVerificationCooldown <= 0) {
        this.resendVerificationCooldown = 0;
        clearInterval(this.resendVerificationInterval);
        this.resendVerificationInterval = null;
      }

      this.ref.detectChanges();
    }, 1000);
  }

  private getResendVerificationErrorMessage(message: string): string {
    if (!message || message.toLowerCase().includes('captcha')) {
      return 'Unable to resend verification email. Please try again.';
    }

    return message;
  }

  accountBlockedPopUp(): void {
    this.modalRef = this.modal.open(this.modalPreview, {
      size: 'lg',
      backdrop: 'static',
      keyboard: false,
      centered: true,
    });
  }

  closePopUp(modal: string) {
    this.modal.dismissAll();

    if (modal === 'reset_password_request') {
      // kasih setTimeout biar pas animasi fade out ke atas itu smooth, ngga langsung berubah
      setTimeout(() => {
        this.isFlipped = false;
        this.successResetPasswordRequest = false;
      }, 500);
    }
  }

  getTenantProducts(data: any) {
    this.loading.login = true;

    this.tenantService.getTenantProducts(this.hostname.tenant_uuid).subscribe(
      (res) => {
        if (res.status) {
          data.products = res.data;
          this.translate.use(data.setting?.lang ? data.setting.lang : 'id');
          // this.translate.setDefaultLang(data.setting?.lang ? data.setting.lang : 'id');
          this.authService.loginSelect(data, true).subscribe(() => {
            // this.router.navigate([data.roles.includes('CANDIDATE') ? '/pages/admission/information/' : '/pages'], {
            //   relativeTo: this.route,
            // });
            this.router.navigate([data.roles.includes('CANDIDATE') ? '/pages/admission/information-v2/' : '/pages'], {
              relativeTo: this.route,
            });
          });
        } else {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
        }
        this.loading.login = false;
        this.ref.detectChanges();
        this.formLogin.markAsUntouched();
      },
      (err) => {
        this.loading.login = false;
        this.ref.detectChanges();

        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.formLogin.markAsUntouched();
      },
    );
  }

  onClickPPDB(): void {
    if (this.isFlipped === false) {
      this.isFlipped = true;
    } else if (this.isFlipped === true) {
      this.isFlipped = false;
    }
  }

  // onChangeSchoolLevelAndLocation(item: any) {
  //   this.formRegister.get('enroll_school_level_id').setValue(item ? item.school_level_id : null);
  //   this.formRegister.get('enroll_school_location_id').setValue(item ? item.school_location_id : null);

  //   if (item) {
  //     this.formRegister.get('batch_id').enable();
  //   } else {
  //     this.formRegister.get('batch_id').disable();
  //   }
  // }

  onChangeStudentSchoolLevelAndLocation(index: number, item: any): void {
    this.onGetStudent().at(index).get('enroll_school_level_id').markAsTouched();
    this.onGetStudent()
      .at(index)
      .get('enroll_school_level_id')
      .setValue(item ? item.school_level_id : null);

    this.onGetStudent().at(index).get('enroll_school_location_id').markAsTouched();
    this.onGetStudent()
      .at(index)
      .get('enroll_school_location_id')
      .setValue(item ? item.school_location_id : null);

    // jangan lupa yang di formRegister itu diubah batchnya kalau yang diganti itu anak pertama
    // if (+index === 0) {
    //   this.formRegister.get('enroll_school_level_id').setValue(item ? item.school_level_id : null);
    //   this.formRegister.get('enroll_school_location_id').setValue(item ? item.school_location_id : null);
    // }

    if (item) {
      this.onGetStudent().at(index).get('batch_id').enable();
      this.onGetStudent().at(index).get('batch_id').setValue(null);
    } else {
      this.onGetStudent().at(index).get('batch_id').disable();
    }
  }

  async onChangeStudentBatch(index: number, item: any) {
    this.onGetStudent().at(index).get('batch_id').markAsTouched();

    this.onGetStudent()
      .at(index)
      .get('batch_id')
      .setValue(item ? +item.batch_id : null);

    if (item) {
      const data = {
        school_level_id: this.onGetStudent().at(index).get('enroll_school_level_id').value,
        school_location_id: this.onGetStudent().at(index).get('enroll_school_location_id').value,
        tenant_uuid: this.hostname.tenant_uuid,
        batch_id: this.onGetStudent().at(index).get('batch_id').value,
      };

      try {
        await this.getFilteredYearLevels(data, index);
      } catch (error) {
        console.error(error);
        this.toastr.danger(error);
      }

      if (this.batches[index] && this.batches[index].length > 0) {
        this.batches[index].forEach(async (batch: any) => {
          if (+batch.batch_id === +item.batch_id) {
            if (batch.year_levels.length > 0) {
              // kalo ada year levelnya, maka filter this.yearLevels[index] dengan batch.year_levels
              // dimana hanya year_level_id yang sama dan status is_closed false
              const filteredYearLevels = this.yearLevels[index].filter((yearLevel: any) => {
                return batch.year_levels.some(
                  (batchYearLevel: any) =>
                    +batchYearLevel.year_level_id === +yearLevel.year_level_id && batchYearLevel.is_closed === false,
                );
              });
              this.yearLevelsFiltered[index] = filteredYearLevels;
            } else {
              this.yearLevelsFiltered[index] = this.yearLevels[index];
            }

            // await this.startWebSocket();
          }
        });
      }

      if (item.year_levels.length > 0) {
        this.onGetStudent().at(index).get('enable_year_level_batch_quota').setValue(true);
        this.onGetStudent().at(index).get('enroll_year_level_id').enable();
        // selalu buat year levelnya jadi null
        this.onGetStudent().at(index).get('enroll_year_level_id').setValue(null);
      } else {
        this.onGetStudent().at(index).get('enable_year_level_batch_quota').setValue(false);
        // this.onGetStudent().at(index).get('enroll_year_level_id').disable();
      }
    } else {
      this.onGetStudent().at(index).get('enable_year_level_batch_quota').setValue(false);
      this.onGetStudent().at(index).get('enroll_year_level_id').setValue(null);
    }

    this.ref.detectChanges();
  }

  onYearLevelChange(index: number, event: any) {
    const studentForm = this.onGetStudent().at(index) as FormGroup;
    this.onGetStudent().at(index).get('enroll_year_level_id').markAsTouched();

    if (event && event.year_level_batch_full) {
      swal
        .fire({
          title: 'Year Level is Full',
          text: 'Please Select Another Year Level',
          icon: 'warning',
          confirmButtonColor: '#3085d6',
          confirmButtonText: 'OK',
          allowOutsideClick: false,
        })
        .then(() => {
          this.onGetStudent().at(index).get('enroll_year_level_id').setValue(null);
          this.ref.detectChanges();
        });
      return;
    }

    if (typeof event === 'undefined') {
      if (!studentForm.contains('selected_year_level_id')) {
        studentForm.addControl('selected_year_level_id', new FormControl(null));
      }
      studentForm.get('selected_year_level_id').setValue(null);
      studentForm.get('selected_year_level_id').disable();

      this.onGetStudent().at(index).get('enroll_year_level_id').setValue(null);
      this.onGetStudent().at(index).get('enroll_year_level_id').disable();
      this.ref.detectChanges();
    } else {
      if (studentForm) {
        if (!studentForm.contains('selected_year_level_id')) {
          studentForm.addControl('selected_year_level_id', new FormControl(null));
        }
        studentForm.get('selected_year_level_id').enable();
        studentForm.get('selected_year_level_id').setValue(event.year_level_id);

        this.onGetStudent().at(index).get('enroll_year_level_id').enable();

        this.onGetStudent().at(index).get('enroll_year_level_id').setValue(event.year_level_id);

        this.ref.detectChanges();
      } else {
        console.error('Form siswa tidak ditemukan pada indeks:', index);
      }
    }
  }

  getFilteredYearLevels(data: any, index: number): Promise<void> {
    this.yearLevelsLoading[index] = true;
    return new Promise((resolve, reject) => {
      this.admissionService.getFilteredYearLevelsAuthless(data).subscribe(
        (res) => {
          if (res.status) {
            this.yearLevels[index] = res.data;
            this.yearLevelsFiltered[index] = res.data;
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.yearLevelsLoading[index] = false;
          this.ref.detectChanges();
          resolve();
        },
        (err) => {
          console.error(err);
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.yearLevelsLoading[index] = false;
          this.ref.detectChanges();
          reject(err);
        },
      );
    });
  }

  // onChangeBatch(item: any) {
  //   if (item) {
  //     if (item.batch_full === true) {
  //       swal.fire({
  //         title: 'Batch is Full',
  //         text: 'Please Select Another Batch',
  //         icon: 'warning',
  //         confirmButtonColor: '#3085d6',
  //         confirmButtonText: 'OK',
  //       });
  //     } else {
  //       this.formRegister.get('batch_id').setValue(item ? item.batch_id : null);

  //       // coba cek apakah batchnya punya step registration payment
  //       const registrationPaymentStepFound = item.registration_steps.find((registrationStep: any) => registrationStep.step_name === 'Registration Payment');

  //       if (registrationPaymentStepFound !== undefined) {
  //         if (+registrationPaymentStepFound.step_order === 1) {
  //           this.isRegistrationPaymentFirstStep = true;
  //           this.formRegister.get('total_child').enable();
  //         } else {
  //           this.isRegistrationPaymentFirstStep = false;
  //           this.formRegister.get('total_child').disable();

  //           // dikosongin aja
  //           this.onRemoveAllStudent();
  //         }
  //       } else {
  //         this.isRegistrationPaymentFirstStep = false;
  //         this.formRegister.get('total_child').disable();

  //         // dikosongin aja
  //         this.onRemoveAllStudent();
  //       }
  //     }
  //   } else {
  //     this.formRegister.get('batch_id').setValue(item ? item.batch_id : null);
  //     this.isRegistrationPaymentFirstStep = false;
  //     this.formRegister.get('total_child').disable();

  //     // dikosongin aja
  //     this.onRemoveAllStudent();
  //   }
  // }

  onGetBatches(index: number, item: any) {
    if (this.batches.length === 0) {
      this.batches.push(item);
    } else {
      // cek apakah batches pada index tersebut sudah ada atau belum
      if (!this.batches[index]) {
        this.batches.push(item);
      } else {
        this.batches[index] = item;
      }
    }
    this.ref.detectChanges();
  }

  onInputCandidateName(candidateName: string) {
    if (this.studentForm !== undefined && this.onGetStudent().length !== 0) {
      this.onGetStudent().at(0).get('candidate_name').setValue(candidateName);
    }
  }

  onInputStudentCandidateName(index: number, candidateName: string) {
    if (index === 0) {
      if (this.onGetStudent().length !== 0) {
        this.formRegister.get('candidate_name').setValue(candidateName);
      }
    }
  }

  initFormLogin(): void {
    const captchaValidators = environment.local ? [] : [Validators.required];
    this.formLogin = new FormGroup({
      username: new FormControl(environment.local ? this.dummyUsername : null, [Validators.required]),
      password: new FormControl(environment.local ? this.dummyPassword : null, [Validators.required]),
      captcha: new FormControl(environment.local ? 'DUMY' : null, captchaValidators),
    });
  }

  initFormResetPasswordRequest(): void {
    this.formResetPasswordRequest = new FormGroup({
      email: new FormControl(null, {
        validators: [Validators.required, Validators.email],
        updateOn: 'change',
      }),
    });
  }

  initFormRegister(): void {
    this.formRegister = new FormGroup({
      candidate_name: new FormControl(null, [
        Validators.required,
        Validators.pattern(/^[A-Z][a-z]+(?: [A-Z][a-z]+)+$/),
      ]),
      phone_number: new FormControl(null, [
        Validators.required,
        Validators.pattern(/^(?:\+62|62|08)(\d{3,4}-?){2}\d{2,4}$/),
      ]),
      email: new FormControl(null, {
        validators: [Validators.required, Validators.pattern(/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/)],
        updateOn: 'change',
      }),
      password: new FormControl(null, [Validators.required, Validators.minLength(7)]),
      confirm_password: new FormControl(null, [Validators.required, Validators.minLength(7)]),
      // enroll_school_level_id: new FormControl(null, Validators.required),
      // enroll_school_location_id: new FormControl(null, Validators.required),
      // batch_id: new FormControl({ value: null, disabled: true }, Validators.required),
      total_child: new FormControl(null, [Validators.required, Validators.max(5), Validators.min(1)]),
      captcha: new FormControl(null),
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

    // this.formRegister.controls['enroll_school_level_id'].markAsUntouched();
    // this.formRegister.controls['enroll_school_level_id'].setValue(null);

    // this.formRegister.controls['enroll_school_location_id'].markAsUntouched();
    // this.formRegister.controls['enroll_school_location_id'].setValue(null);

    // this.formRegister.controls['batch_id'].markAsUntouched();
    // this.formRegister.controls['batch_id'].setValue(null);

    this.formRegister.controls['total_child'].markAsUntouched();
    this.formRegister.controls['total_child'].setValue(null);

    this.formRegister.controls['captcha'].markAsUntouched();
    this.formRegister.controls['captcha'].setValue(null);

    this.emailExists = false;
  }

  private setupRegistrationNormalization(): void {
    // Email: always lowercase
    const emailCtrl = this.formRegister?.get('email');
    if (emailCtrl) {
      emailCtrl.valueChanges.subscribe((value: string) => {
        if (value && typeof value === 'string') {
          const lowered = value.toLowerCase();
          if (value !== lowered) {
            emailCtrl.setValue(lowered, { emitEvent: false });
            this.ref.detectChanges();
          }
        }
      });
    }

    // Name: if user types all lowercase or all uppercase, convert to Proper (title case).
    const nameCtrl = this.formRegister?.get('candidate_name');
    if (nameCtrl) {
      nameCtrl.valueChanges.subscribe((value: string) => {
        if (value && typeof value === 'string') {
          const trimmed = value.trim();
          const lettersOnly = trimmed.replace(/\s+/g, ' ');
          const isAllLower = lettersOnly === lettersOnly.toLowerCase() && /[a-z]/.test(lettersOnly);
          const isAllUpper = lettersOnly === lettersOnly.toUpperCase() && /[A-Z]/.test(lettersOnly);

          if (isAllLower || isAllUpper) {
            const proper = lettersOnly
              .split(' ')
              .filter(Boolean)
              .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
              .join(' ');
            if (proper !== value) {
              nameCtrl.setValue(proper, { emitEvent: false });
              this.ref.detectChanges();
            }
          }
        }
      });
    }
  }

  clearFormLogin(): void {
    this.formLogin.controls['username'].markAsUntouched();
    this.formLogin.controls['username'].setValue(null);

    this.formLogin.controls['password'].markAsUntouched();
    this.formLogin.controls['password'].setValue(null);

    this.formLogin.controls['captcha'].markAsUntouched();
    this.formLogin.controls['captcha'].setValue(null);
  }

  onOpenResetPasswordRequestPopUp(): void {
    this.modalRef = this.modal.open(this.resetPasswordRequest, {
      size: 'md',
      backdrop: 'static',
      keyboard: false,
      centered: true,
    });
  }

  // kebutuhan input candidate
  onOpenCandidatesPopUp(): void {
    this.initTotalStudent();
    this.modalRef = this.modal.open(this.inputCandidates, {
      size: 'xl',
      backdrop: 'static',
      keyboard: false,
      centered: true,
    });
  }

  initStudentForm(): void {
    this.studentForm = new FormGroup({
      students: new FormArray([]),
    });
  }

  initTotalStudent(): void {
    this.onRemoveAllStudent();
    const remainingIndex = +this.formRegister.get('total_child').value;
    if (+this.formRegister.get('total_child').value !== null) {
      if (remainingIndex > 0) {
        for (let idx = 0; idx < +remainingIndex; idx++) {
          this.onPushStudent();

          // set supaya nama anak untuk anak pertama itu sama dengan yang sudha diinput sebelumnya
          if (+idx === 0) {
            this.onGetStudent().at(0).get('candidate_name').setValue(this.formRegister.get('candidate_name').value);
            // this.onGetStudent().at(0).get('enroll_school_level_id').setValue(this.formRegister.get('enroll_school_level_id').value);
            // this.onGetStudent().at(0).get('enroll_school_location_id').setValue(this.formRegister.get('enroll_school_location_id').value);
            // this.onGetStudent().at(0).get('batch_id').setValue(this.formRegister.get('batch_id').value);
          }
        }
      } else if (remainingIndex < 0) {
        this.onGetStudent().removeAt(+this.onGetStudent().length - 1);
      }
    }
  }

  onGetStudent(): FormArray {
    return this.studentForm.get('students') as FormArray;
  }

  onPushStudent(student: any = null): void {
    this.onGetStudent().push(this.onNewStudent(student));
  }

  onRemoveAllStudent() {
    while (this.onGetStudent().length !== 0) {
      this.onGetStudent().removeAt(0);
    }
  }

  onNewStudent(student: any = null): FormGroup {
    return new FormGroup({
      enroll_school_level_id: new FormControl(null, Validators.required),
      enroll_school_location_id: new FormControl(
        student ? student.enroll_school_location_id : null,
        Validators.required,
      ),
      batch_id: new FormControl(null, Validators.required),
      enroll_year_level_id: new FormControl(null, Validators.required),
      enable_year_level_batch_quota: new FormControl(false),
      candidate_name: new FormControl(null, Validators.required),
      timer: new FormControl(100),
    });
  }

  onSubmitRegister(): void {
    if (this.subscription.validate_captcha) {
      this.subscription.validate_captcha.unsubscribe();
    }

    const value = {
      ...this.formRegister.value,
      ...this.studentForm.value,
    };

    this.loading.validate_captcha = true;
    this.subscription.validate_captcha = this.authService
      // .registerPpdb({
      .validateCaptcha({
        key: this.captcha.key,
        tenant_uuid: this.hostname.tenant_uuid,
        captcha: this.formRegister.get('captcha').value.toUpperCase(),
      })
      .subscribe(
        async (res) => {
          if (res.status === true) {
            this.loading.validate_captcha = false;
            this.ref.detectChanges();

            // jalanin proses registrasinya
            this.registrationProcess(value);
          } else {
            swal.fire({
              title: code.error.error,
              html: `<div>${res.message}</div>`,
              icon: 'error',
              confirmButtonColor: '#3085d6',
              allowOutsideClick: false,
              allowEscapeKey: false,
            });

            this.loading.validate_captcha = false;
            this.ref.detectChanges();

            this.formRegister.markAsUntouched();
            this.captchaRefresh();
          }
        },
        (err) => {
          // tslint:disable-next-line:no-console
          // console.log('err', err);

          swal.fire({
            title: code.error.error,
            html: `<div>${code.error.internal_server_error}</div>`,
            icon: 'error',
            confirmButtonColor: '#3085d6',
            allowOutsideClick: false,
            allowEscapeKey: false,
          });

          this.loading.validate_captcha = false;
          this.ref.detectChanges();

          this.formRegister.markAsUntouched();
          this.captchaRefresh();
        },
      );
  }

  registrationProcess(value: any): void {
    if (this.subscription.register) {
      this.subscription.register.unsubscribe();
    }

    this.loading.register = true;
    this.subscription.register = this.authService
      // .registerPpdb({
      .registerPpdbMonolith({
        tenant_uuid: this.hostname.tenant_uuid,
        batch_participant_category: 'external',
        ...value,
        // registration_payment_is_first: this.isRegistrationPaymentFirstStep,
      })
      .subscribe(
        async (res) => {
          // monolit itu berdasarkan error === 0
          // tslint:disable-next-line:no-console
          // console.log('res', res);

          if (res.error === 0) {
            const result = res.result;

            if (result.status === true) {
              const registeredUsers = result.data.registered_users;
              let htmlContent = '';
              if (registeredUsers.length > 1) {
                const users = registeredUsers;
                htmlContent += '<table style="width: 100%;text-align: left;">';
                users.forEach((user: any) => {
                  htmlContent +=
                    '<tr><td>Name</td><td>:<b> ' +
                    user.name +
                    ' </b></td></tr>' +
                    '<tr><td>Username</td><td>:<b> ' +
                    user.username +
                    ' </b></td></tr>' +
                    '<tr><td>Email</td><td>:<b> ' +
                    user.email +
                    ' </b></td></tr>' +
                    '<tr><td colspan="2">&nbsp;</td></tr>';
                });

                htmlContent += '</table>';

                htmlContent +=
                  '<br>' +
                  '<br>' +
                  '<p>Please keep your Email or Form Number for login into registration temporary account</p>' +
                  '<p class="font-weight-bold"><i>Harap menyimpan Email atau Nomor Formulir untuk masuk ke akun pendaftaran sementara</i></p>';
              } else {
                htmlContent =
                  '<table style="width: 100%;text-align: left;">' +
                  '<tr><td>Username</td><td>:<b> ' +
                  result.data.username +
                  ' </b></td></tr>' +
                  '<tr><td>Phone number</td><td>:<b> ' +
                  result.data.phone_number +
                  ' </b></td></tr>' +
                  '<tr><td>Email</td><td>:<b> ' +
                  result.data.email +
                  ' </b></td></tr>' +
                  '</table>' +
                  '<br>' +
                  '<br>' +
                  '<p>Please keep your Email or Form Number for login into registration temporary account</p>' +
                  '<p class="font-weight-bold"><i>Harap menyimpan Email atau Nomor Formulir untuk masuk ke akun pendaftaran sementara</i></p>';
              }
              swal
                .fire({
                  title: 'Success',
                  html: htmlContent,
                  icon: 'success',
                  confirmButtonColor: '#3085d6',
                  allowOutsideClick: false,
                  allowEscapeKey: false,
                })
                .then((resp: any) => {
                  if (resp.value) {
                    window.location.reload();
                  }
                });
            } else {
              swal.fire({
                title: 'Registration Failed!',
                text: this.getRegistrationFailureMessage(result),
                icon: 'error',
                confirmButtonColor: '#3085d6',
                allowOutsideClick: false,
                allowEscapeKey: false,
              });

              // this.toastr.danger(result.message, code.error.error);
              this.formRegister.markAsUntouched();
              this.captchaRefresh();
            }
          } else {
            this.pageRegister.message = this.getRegistrationFailureMessage(res);

            swal.fire({
              title: 'Error',
              text: this.pageRegister.message,
              icon: 'error',
              confirmButtonColor: '#3085d6',
              allowOutsideClick: false,
              allowEscapeKey: false,
            });

            // this.toastr.danger(result.message, code.error.error);
            this.formRegister.markAsUntouched();
            this.captchaRefresh();
          }

          this.loading.register = false;
          this.ref.detectChanges();
        },
        (err) => {
          swal.fire({
            title: code.error.error,
            text: this.getRegistrationFailureMessage(err?.error),
            icon: 'error',
            confirmButtonColor: '#3085d6',
            allowOutsideClick: false,
            allowEscapeKey: false,
          });

          this.loading.register = false;
          this.ref.detectChanges();

          this.formRegister.markAsUntouched();
          this.captchaRefresh();
        },
      );
  }

  private getRegistrationFailureMessage(response: any): string {
    const errorId = response?.error_id || response?.result?.error_id;
    if (typeof errorId === 'string' && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(errorId)) {
      return 'Something went wrong';
    }
    if (typeof response?.message === 'string' && /^Something went wrong\s*-\s*ID:/i.test(response.message)) {
      return 'Something went wrong';
    }
    return typeof response?.message === 'string' ? response.message : 'Something went wrong';
  }

  onHideOrShowPin() {
    this.type = this.type === 'password' ? 'text' : 'password';
  }

  onOtpChange(item) {
    this.token = item;
  }

  onVerifySecret() {
    this.loading.mfa = true;
    this.authService
      .verifyMFA(this.token, this.mfa, this.formLogin.value.username, this.formLogin.value.password)
      .subscribe(
        (response: any) => {
          if (response.status) {
            const user = response.result.data.user;
            if (this.hostname.tenant_uuid !== user.tenant_uuid) {
              this.pageLogin.message = 'User Not Authorized !';
              this.formLogin.markAsUntouched();
            } else if (user.blocked === true || user.canceled === true) {
              this.popUpMessage = user.blocked ? 'Account is Blocked' : 'Candidate Registration is Canceled';
              this.accountBlockedPopUp();
            } else {
              this.getTenantProducts(response.result.data);
              this.loading.mfa = false;
              this.modal.dismissAll();
            }
          } else {
            this.loading.mfa = false;
            this.modal.dismissAll();
            this.pageLogin.message = 'Invalid Credential';
            this.captchaRefresh();
          }
        },
        (err) => {
          // this.toastr.error('[Social detail] Cannot access server endpoint!', 'Connection Error');
        },
      );
  }

  onClickResetPasswordRequest() {
    this.formResetPasswordRequest.markAllAsTouched();

    const error = [];

    for (const key of Object.keys(this.formResetPasswordRequest.controls)) {
      this.formResetPasswordRequest.controls[key].markAsDirty();

      if (this.formResetPasswordRequest.controls[key].errors) {
        error.push(key);
      }
    }

    if (error.length > 0) {
      return;
    }

    if (this.subscription.reset_password_request) {
      this.subscription.reset_password_request.unsubscribe();
    }

    this.formResetPasswordRequest.disable();
    this.loading.reset_password_request = true;

    this.subscription.reset_password_request = this.admissionService
      .resetPasswordRequest({
        email: this.formResetPasswordRequest.value.email,
        tenant_uuid: this.hostname.tenant_uuid,
      })
      .subscribe({
        next: (res: ApiModel<any>) => {
          this.loading.reset_password_request = false;
          this.formResetPasswordRequest.enable();

          if (res.status === false && res.message === 'Too many requests are sent, please try again later!') {
            swal.fire({
              title: 'Too Many Requests!',
              html: '<div>Too many requests are sent for this email, please try again later!</div>',
              icon: 'error',
              confirmButtonColor: '#3085d6',
              allowOutsideClick: false,
              allowEscapeKey: false,
            });
          } else {
            this.formResetPasswordRequest.reset();
            this.successResetPasswordRequest = true;
          }
        },
        error: (err: any) => {
          this.successResetPasswordRequest = false;
          this.loading.reset_password_request = false;
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.formResetPasswordRequest.enable();
        },
      });
  }
}
