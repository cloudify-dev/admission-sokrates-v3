import {AfterViewInit, ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit, ViewChild} from '@angular/core';
import {MENU_ITEMS} from './pages-menu';
import {LangChangeEvent, TranslateService} from '@ngx-translate/core';
import {MenuItem} from '../@theme/custom-nebular/menu-item';
import {ShepherdService} from 'angular-shepherd';
import {AuthService} from '../@core/api/auth.service';
import {IdleService} from '../@core/utils/idle.service';
// import {environment} from '../../environments/environment';
import {AdmissionService} from '../@core/api/admission.service';
import {NbToastrService} from '@nebular/theme';
import {code} from '../@core/data/code';
import {ActivatedRoute, Router} from '@angular/router';
// import { SurveyService } from '../@core/api/survey.service';
import {NgbModal} from '@ng-bootstrap/ng-bootstrap';
import { OneSignal } from 'onesignal-ngx';
import { ConfigService } from '../@core/utils/config.service';
import { NotificationService } from '../@core/api/notification.service';

@Component({
  selector: 'skr-pages',
  styleUrls: ['pages.component.scss'],
  template: `
    <skr-one-column-layout [hideSidebar]="hideSidebar">
      <nb-menu [items]="menu" [nbSpinner]="loading"></nb-menu>
      <router-outlet></router-outlet>
    </skr-one-column-layout>

<!--    <ng-template #surveyPreview let-modal>-->
<!--      <skr-survey-preview-answer [surveyId]="this.surveyId">-->
<!--      </skr-survey-preview-answer>-->
<!--    </ng-template>-->
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PagesComponent implements OnInit, AfterViewInit {

  @ViewChild('surveyPreview') modalPreview;

  hideSidebar = false;

  loading = true;
  menu = [{title: ''}, {title: ''}];

  me = null;

  tokenExpiredIn = null;
  tokenIsRefreshing = false;

  sokratesMultitenantData: any | null = {
    api: null,
    url: 'https://ypii.sokrates.xyz',
    token: null,
  };

  isSuperAdmin = false;

  activeMenus: {
    [key: string]: {
      link_old: string,
      link_new: string,
      status: 'old' | 'new',
    },
  } = {};

  userId = null;
  surveyId = null;
  openPreview = false;
  modalRef = null;

  oneSignalUserId = null;
  oneSignalUserInfo = null;

  constructor(
    private translate: TranslateService,
    private shepherdService: ShepherdService,
    private authService: AuthService,
    // private surveyService: SurveyService,
    private admissionService: AdmissionService,
    private ref: ChangeDetectorRef,
    private toastr: NbToastrService,
    private modal: NgbModal,
    private route: ActivatedRoute,
    private router: Router,
    private oneSignal: OneSignal,
    private configService: ConfigService,
    private notificationService: NotificationService,
  ) {
  }

  async ngOnInit() {
    await this.notificationInit();

    this.authService.getSokratesMultitenantData()
      .subscribe(res => {
        this.sokratesMultitenantData = res;
      });
    this.hideSidebar = false;
    this.authService.check('pages')
      .subscribe(res => {
        if (res.status) {
          this.me = res.data;
          if (this.me.roles.includes('CANDIDATE')) {
            this.hideSidebar = true;
            this.router.navigate(['/pages/admission/information-v2'], {relativeTo: this.route});
          } else {
            setTimeout(() => {
              this.getMenuList();
            }, 1000);
            // this.getUserId();
          }
        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.ref.detectChanges();
      }, err => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.ref.detectChanges();
      });

    this.translate.onLangChange
      .subscribe((event: LangChangeEvent) => { // Live reload
        this.translateMenu();
      });


    this.authService.getTokenExpiresIn()
      .subscribe(expiresIn => {
        if (expiresIn) {
          this.tokenExpiredIn = new Date(expiresIn);
        } else {
          this.tokenExpiredIn = new Date((new Date).setMinutes((new Date()).getMinutes() + 60));
        }

        this.initializeClock();
        this.sessionTimeout();
      });
  }

  async notificationInit () {
    this.notificationService.getTenantNotificationSetting().subscribe(res => {
      if (res.status) {
        const data = res.data;

        data.forEach(async item => {
          if (item.push_service === 'onesignal' && +item.product_id === 4) {
            // enable kalo mau dijalanin di local
          // if (item.push_service === 'onesignal_local' && +item.product_id === 4) {
            this.oneSignal.init({
              appId: item.api_key.appId,
              safari_web_id: item.api_key.safari_web_id,
              autoRegister: true,
              serviceWorkerPath: 'OneSignalSDKWorker.js',
              // enable kalo mau jalanin di local
              // allowLocalhostAsSecureOrigin: true,
              promptOptions: {
                slidedown: {
                  prompts: [{
                    type: 'push',
                    autoPrompt: true,
                    delay: {
                      pageViews: 1,
                      timeDelay: 0,
                    },
                    categories: [],
                    text: {
                      actionMessage: 'Please Allow to get notification from Sokrates System',
                      acceptButton: 'Allow',
                      cancelButton: 'Reject',
                    },
                  }],
                },
              },
            }).then(() => {
              // // tslint:disable-next-line:no-console
              // console.log('onesignal ', this.oneSignal);

              // // tslint:disable-next-line:no-console
              // console.log('onesignal subs id', this.oneSignal.User.PushSubscription.id);

              this.oneSignalUserId = this.oneSignal.User.PushSubscription.id;

              this.ref.detectChanges();

              // tslint:disable-next-line:no-console
              // console.log('onesignal subs id param', this.oneSignalUserId);

              // kalo udah ada valuenya aja baru update ke db
              if (typeof this.oneSignalUserId !== 'undefined') {
                this.notificationService.updateUserSubscription({
                  push_service: 'onesignal',
                  product_id: 4, // dihardcode dulu karena admission microservice pakai id 4
                  subscription_id: this.oneSignalUserId,
                }).subscribe(res2 => {
                  if (res2.status) {
                    this.oneSignalUserInfo = res2.data;
                    this.ref.detectChanges();
                  } else {
                    this.toastr.danger(res2.message, code.error.error);
                  }
                });
              }
            });

            this.oneSignal.Notifications.addEventListener('permissionChange', this.oneSignalPermissionChangeListener);
          }
        });
      }
    });
  }

  oneSignalPermissionChangeListener(permission) {
    if (permission) {
      window.location.reload();
    }
  }

  getMenuList() {
    this.admissionService.menuList()
      .subscribe(async res => {
        if (res.status) {

          this.ref.detach();

          const isSuperAdmin = await this.authService.userIsSuperAdmin;
          this.isSuperAdmin = isSuperAdmin;

          this.activeMenus = res.data;

          if (isSuperAdmin) {
            this.menu = MENU_ITEMS.map(this.remapActiveMenu);
          } else {
            this.filterMenuByPermissions(this.authService.userPermission);
          }

          this.translateMenu();
          this.loading = false;

          this.ref.reattach();
          this.ref.detectChanges();

        } else {
          this.toastr.danger(res.message, code.error.error);
        }
      }, err => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
      });
  }

  sessionTimeout() {
    const idleCallback = timeout => {
      idle.clear();
      this.doLogout();
    };
    const idle = new IdleService(
      60 * 60,
      idleCallback,
      () => {
      },
    );
  }

  initializeClock() {
    const getTimeRemaining = () => {
      const t = this.tokenExpiredIn - new Date().getTime();
      const hours = Math.floor((t / (1000 * 60 * 60)) % 24);
      return {
        'total': t,
        'hours': hours,
      };
    };
    const updateClock = () => {
      const t = getTimeRemaining();

      if (t.hours < 1) {
        this.refreshToken();
      }

      if (t.total <= 0) {
        clearInterval(timeinterval);
      }
    };

    updateClock();
    const timeinterval = setInterval(updateClock, 1000);
  }

  refreshToken() {
    if (this.tokenIsRefreshing) {
      return;
    }

    this.tokenIsRefreshing = true;
    this.authService.refresh()
      .subscribe((response) => {
        if (response.status) {
          this.authService.setSokratesMultitenantData(response.data.sokrates_multitenant);
          this.authService.setToken(response.data.token);
          this.tokenIsRefreshing = false;
          this.tokenExpiredIn = new Date(response.data.token.expires_in);
        }
      });
  }

  doLogout() {
    this.authService.logout();
  }

  filterMenuByPermissions(permission: any) {
    this.menu = MENU_ITEMS
      .filter(menuItem => {

        if (!menuItem.children) {
          if (!menuItem.task) {
            return false;
          }
          return permission[menuItem.task];
        }

        menuItem.children = menuItem.children
          .filter(child => {
            return !child.task ? false : permission[child.task];
          });

        return menuItem.children.length !== 0;
      })
      .map(this.remapActiveMenu);
  }

  ngAfterViewInit() {
    this.shepherdService.defaultStepOptions = {
      cancelIcon: {
        enabled: true,
      },
      scrollTo: {behavior: 'smooth', block: 'center'},
    };
    this.shepherdService.modal = true;
    this.shepherdService.confirmCancel = false;
    this.shepherdService.addSteps([
      {
        title: 'Welcome',
        text: `Selamat datang di versi terbaru aplikasi sokrates!
        Versi ini mengutamakan pengalaman pengguna untuk lebih mudah dalam penggunaannya dan performa aplikasi yang ditingkatkan secara signifikan!.
        Tekan NEXT untuk melanjutkan tour aplikasi.`,
        buttons: [
          {
            action() {
              return this.cancel();
            },
            classes: 'shepherd-button-secondary',
            text: 'Close',
          },
          {
            action() {
              return this.next();
            },
            text: 'Next',
          },
        ],
        id: 'creating',
      },
      {
        title: 'Header',
        text: ``,
        attachTo: {
          element: '.header-right',
          on: 'bottom',
        },
        buttons: [
          {
            action() {
              return this.back();
            },
            classes: 'shepherd-button-secondary',
            text: 'Back',
          },
          {
            action() {
              return this.next();
            },
            text: 'Next',
          },
        ],
        id: 'creating',
      },
      {
        title: 'Sidebar',
        text: ``,
        attachTo: {
          element: '.menu-sidebar .main-container',
          on: 'right',
        },
        buttons: [
          {
            action() {
              return this.back();
            },
            classes: 'shepherd-button-secondary',
            text: 'Back',
          },
          {
            action() {
              return this.next();
            },
            text: 'Next',
          },
        ],
        id: 'creating',
      },
      {
        title: 'Tour finish',
        text: `Selamat! Anda telah menyelesaikan tour aplikasi sokrates next.`,
        buttons: [
          {
            action() {
              return this.back();
            },
            classes: 'shepherd-button-secondary',
            text: 'Cancel',
          },
          {
            action() {
              return this.next();
            },
            classes: 'shepherd-button-done',
            text: 'done',
          },
        ],
        id: 'creating',
      },
    ]);
    // this.shepherdService.start();
  }

  private translateMenu(): void {
    this.menu.forEach((menuItem: MenuItem) => {
      this.translateMenuTitle(menuItem);
    });
  }

  /**
   * Translates one root menu item and every nested children
   * @param menuItem
   * @param prefix
   */
  private translateMenuTitle(menuItem: MenuItem, prefix: string = ''): void {
    let key = '';
    try {
      key = (prefix !== '')
        ? PagesComponent.getMenuItemKey(menuItem, prefix)
        : PagesComponent.getMenuItemKey(menuItem);
    } catch (e) {
      // Key not found, don't change the menu item
      return;
    }

    this.translate.get(key).subscribe((translation: string) => {
      menuItem.title = translation;
    });
    if (menuItem.children != null) {
      // apply same on every child
      menuItem.children.forEach((childMenuItem: MenuItem) => {
        // We remove the nested key and then use it as prefix for every child
        this.translateMenuTitle(childMenuItem, PagesComponent.trimLastSelector(key));
      });
    }
  }

  /**
   * Resolves the translation key for a menu item. The prefix must be supplied for every child menu item
   * @param menuItem
   * @param prefix
   * @returns {string}
   */
  private static getMenuItemKey(menuItem: MenuItem, prefix: string = 'menu'): string {
    if (menuItem.key == null) {
      throw new Error('Key not found');
    }

    const key = menuItem.key.toLowerCase();
    if (menuItem.children != null) {
      return prefix + '.' + key + '.' + key; // Translation is nested
    }
    return prefix + '.' + key;
  }

  /**
   * Used to remove the nested key for translations
   * @param key
   * @returns {string}
   */
  private static trimLastSelector(key: string): string {
    const keyParts = key.split('.');
    keyParts.pop();
    return keyParts.join('.');
  }

  remapActiveMenu = (menuItem: MenuItem) => {
    // let url;

    if (menuItem.children && menuItem.children.length > 0) {
      menuItem.children = menuItem.children.map(this.remapActiveMenu);
      if (this.isSuperAdmin) {
        menuItem.children = menuItem.children.filter(i => i.title !== 'Register PPDB');
      }
    }
    // else {
    //   const activeMenu = this.activeMenus[menuItem.task] || null;
    //
    //   if (
    //     !environment.local
    //     && this.sokratesMultitenantData
    //     && activeMenu
    //     && activeMenu.status === 'old'
    //   ) {
    //     const params = new URLSearchParams({
    //       token: this.sokratesMultitenantData.token,
    //       redirect_to: activeMenu.link_old,
    //     });
    //     url = `https://${this.sokratesMultitenantData.url}/client/login?${params}`;
    //   }
    // }

    return {
      ...menuItem,
      link: menuItem.link,
      // url,
      // target: url ? '_self' : undefined,
    };
  }

  // getUserId() {
  //   this.authService.check()
  //     .subscribe(res => {
  //       if (res.status) {
  //         this.userId = +res.data.user_id;
  //         this.getSurveyId();
  //       }
  //     }, error => {
  //       throw Error(error);
  //     });
  // }

  // getSurveyId() {
  //   this.surveyService.checkSurvey(this.userId)
  //     .subscribe(res => {
  //     if (res.status) {
  //       // Eko : Menghindari error di console front end untuk meningkatkan kecepatan load page
  //       if (res.data !== null) {
  //         this.surveyId = +res.data[0].survey_id;
  //         this.openPreview = true;
  //
  //         this.modalRef = this.modal.open(this.modalPreview, {
  //           size: 'lg',
  //           backdrop: 'static',
  //           keyboard: false,
  //           centered: true,
  //         });
  //       }
  //     }
  //   }, error => {
  //     throw Error(error);
  //   });
  // }
}
