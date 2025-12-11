import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnDestroy, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute, Router } from '@angular/router';
import { TenantService } from '../../@core/api/tenant.service';
import { AuthService } from '../../@core/api/auth.service';
import { ConfigService } from '../../@core/utils/config.service';
import { code } from '../../@core/data/code';
import { NbToastrService } from '@nebular/theme';
import { AdmissionService } from '../../@core/api/admission.service';
import { ApiModel } from '../../@core/data/api';
import swal from 'sweetalert2';

@Component({
  selector: 'skr-reset-password',
  templateUrl: './reset-password.component.html',
  styleUrls: ['./reset-password.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ResetPasswordComponent implements OnInit, OnDestroy {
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
    reset_password: false,
  };

  page = {
    hostname: true,
    reset_password: false,
  };

  pageHostname = {
    show_fqdn: false,
    fqdn: null,
    message: null,
  };

  pageResetPassword = {
    message: null,
    password_shown: false,
    confirm_password_shown: false,
  };

  formResetPassword: FormGroup;

  token = null;

  subscription = {
    loading_full: null,
    reset_password: null,
  };

  isFlipped = false;

  constructor(
    private ref: ChangeDetectorRef,
    private router: Router,
    private route: ActivatedRoute,
    private tenantService: TenantService,
    private authService: AuthService,
    private configService: ConfigService,
    private toastr: NbToastrService,
    private title: Title,
    private admissionService: AdmissionService,
  ) {}

  async ngOnInit(): Promise<void> {
    // Get query reset token
    const query = new URLSearchParams(window.location.search);
    const token = query.get('token');
    // console.log('token', token);
    // const lang = query.get('lang');

    this.title.setTitle('Sokrates | Admission');
    this.initFormResetPassword(token);

    this.configService.initTheme();
    this.hostnameLookup();

    this.subscription.loading_full = this.authService.loadingFull.subscribe((res) => {
      this.loading.full = res;
      if (!this.loading.full) {
        this.router.navigate(['/']);
      }

      this.ref.markForCheck();
    });
  }

  ngOnDestroy() {}

  selectPage(page: string) {
    for (const page_ in this.page) {
      if (page !== page_) {
        this.page[page_] = false;
      }
    }

    this.page[page] = true;
  }

  hostnameLookup() {
    this.loading.init = true;
    const origin = location.origin;
    this.tenantService.lookup(origin).subscribe(
      (res) => {
        if (res.status) {
          this.hostname = res.data;
          if (this.hostname.is_deleted) {
            this.router.navigate(['/inactive-tenant'], { relativeTo: this.route });
          }

          // cek di config apakah client.url itu null atau tidak
          const clientUrl = this.configService.getConfig('client.url');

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

          this.configService.initTenant(res.data);
          this.configService.initTheme();
          this.selectPage('reset_password');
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
    this.tenantService.check(this.pageHostname.fqdn).subscribe(
      (res) => {
        if (res.status) {
          this.hostname = res.data;

          this.logoUrl = this.configService.initLogo(this.hostname.tenant_uuid, this.hostname?.setting?.logo);

          this.configService.initTenant(res.data);
          this.configService.initTheme();
          this.selectPage('reset_password');
          this.title.setTitle(`${this.hostname.name} | Admission`);
        }

        this.ref.detectChanges();
      },
      (err) => {
        this.ref.detectChanges();
      },
    );
  }

  initFormResetPassword(token: string): void {
    this.formResetPassword = new FormGroup({
      reset_token: new FormControl(token, [Validators.required]),
      password: new FormControl(null, {
        validators: [Validators.required, Validators.minLength(7)],
        updateOn: 'change',
      }),
      confirm_password: new FormControl(null, {
        validators: [Validators.required, Validators.minLength(7)],
        updateOn: 'change',
      }),
    });
  }

  onClickResetPassword() {
    this.formResetPassword.markAllAsTouched();

    const error = [];

    for (const key of Object.keys(this.formResetPassword.controls)) {
      this.formResetPassword.controls[key].markAsDirty();

      if (this.formResetPassword.controls[key].errors) {
        error.push(key);
      }
    }

    if (error.length > 0) {
      return;
    }

    if (this.subscription.reset_password) {
      this.subscription.reset_password.unsubscribe();
    }

    this.formResetPassword.disable();
    this.loading.reset_password = true;

    this.subscription.reset_password = this.admissionService
      .resetPassword({
        ...this.formResetPassword.value,
        tenant_uuid: this.hostname.tenant_uuid,
      })
      .subscribe({
        next: (res: ApiModel<any>) => {
          this.loading.reset_password = false;

          if (res.status) {
            this.isFlipped = true;
          } else if (res.status === false && res.message === 'Error: Token has expired! Please request a new one.') {
            swal
              .fire({
                title: 'Link Expired!',
                html: '<div>Link has expired! Please request a new one.</div>',
                icon: 'error',
                confirmButtonColor: '#3085d6',
                confirmButtonText: 'Back to Login Page',
                allowOutsideClick: false,
                allowEscapeKey: false,
              })
              .then((result) => {
                if (result.isConfirmed) {
                  this.onClickBackToLogin();
                }
              });
          }

          this.ref.detectChanges();
        },
        error: (err: any) => {
          this.loading.reset_password = false;
          this.formResetPassword.enable();
          this.toastr.danger(code.error.internal_server_error, code.error.error);
        },
      });
  }

  onClickBackToLogin() {
    this.router.navigate(['/auth/login']);
  }
}
