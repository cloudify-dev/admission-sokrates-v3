import { AfterViewInit, ChangeDetectionStrategy, ChangeDetectorRef, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { MENU_ITEMS } from './pages-menu';
import { LangChangeEvent, TranslateService } from '@ngx-translate/core';
import { MenuItem } from '../@theme/custom-nebular/menu-item';
import { ShepherdService } from 'angular-shepherd';
import { AuthService } from '../@core/api/auth.service';
import { IdleService } from '../@core/utils/idle.service';
// import {environment} from '../../environments/environment';
import { AdmissionService } from '../@core/api/admission.service';
import { NbToastrService } from '@nebular/theme';
import { code } from '../@core/data/code';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { SurveyService } from '../@core/api/survey.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { OneSignal } from 'onesignal-ngx';
import { ConfigService } from '../@core/utils/config.service';
import { NotificationService } from '../@core/api/notification.service';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { Subscription } from 'rxjs';
import { filter } from 'rxjs/operators';
import { environment } from '../../environments/environment';

@Component({
  selector: 'skr-pages',
  styleUrls: ['pages.component.scss'],
  template: `
    <skr-one-column-layout [hideSidebar]="hideSidebar">
      <!-- Keep nb-menu as a direct projected child (layout uses select="nb-menu").
           Do NOT put [nbSpinner] on nb-menu — it mutates the host and can leave the
           sidebar stuck on empty placeholders after deep-link navigations. -->
      <nb-menu *ngIf="menu?.length" [items]="menu" tag="menu-sidebar"></nb-menu>
      <router-outlet></router-outlet>
    </skr-one-column-layout>

    <!-- Survey Modal untuk survey lama -->
    <!-- <ng-template #surveydetail let-modal>
      <skr-survey-preview-answer [surveyId]="surveyId"></skr-survey-preview-answer>
    </ng-template> -->

    <!-- Survey Modal untuk microservice -->
    <ng-template #surveydetailMicroService let-modal>
      <div class="modal-header survey-modal-header">
        <h4 class="modal-title survey-modal-title"><i class="fa fa-clipboard-list"></i> Survey</h4>
        <button
          *ngIf="!surveyMandatory"
          type="button"
          class="close survey-modal-close"
          aria-label="Close"
          (click)="modal.dismiss('Cross click')"
        >
          <span aria-hidden="true">&times;</span>
        </button>
      </div>
      <div class="modal-body survey-modal-body">
        <div class="survey-iframe-wrapper">
          <iframe id="survey-iframe" name="survey-iframe" class="survey-iframe" frameborder="0"></iframe>
        </div>
      </div>
    </ng-template>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PagesComponent implements OnInit, AfterViewInit, OnDestroy {
  // @ViewChild('surveydetail') private content;
  @ViewChild('surveydetailMicroService') private survey;

  hideSidebar = false;

  loading = true;
  menu: MenuItem[] = [];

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
      link_old: string;
      link_new: string;
      status: 'old' | 'new';
    };
  } = {};

  // userId = null;
  // surveyId = null;
  openPreview = false;
  modalRef = null;

  oneSignalUserId = null;
  oneSignalUserInfo = null;

  // Survey properties
  surveyIdMicroService = [];
  currentSurveyIndex = 0;
  surveyUrl: SafeResourceUrl = null;
  surveyMandatory: boolean;
  productId = 4;
  private routerEventsSubscription: Subscription;
  private readonly messageHandler = this.handleMessage.bind(this);

  constructor(
    private translate: TranslateService,
    private shepherdService: ShepherdService,
    private authService: AuthService,
    private surveyService: SurveyService,
    private admissionService: AdmissionService,
    private ref: ChangeDetectorRef,
    private toastr: NbToastrService,
    private modal: NgbModal,
    private route: ActivatedRoute,
    private router: Router,
    private oneSignal: OneSignal,
    private configService: ConfigService,
    private notificationService: NotificationService,
    private sanitizer: DomSanitizer,
  ) {}

  async ngOnInit() {
    await this.notificationInit();

    // Setup message listener untuk survey microservice
    window.addEventListener('message', this.messageHandler);

    this.authService.getSokratesMultitenantData().subscribe((res) => {
      this.sokratesMultitenantData = res;
    });
    this.hideSidebar = false;
    this.authService.check('pages').subscribe(
      (res) => {
        if (res.status) {
          this.me = res.data;
          if (this.me.roles?.includes('CANDIDATE')) {
            this.hideSidebar = true;
            this.loading = false;
            this.router.navigate(['/pages/admission/information-v2'], { relativeTo: this.route });
          } else {
            // Load immediately — the old 1s delay left an empty/spinner sidebar on deep links
            // (e.g. candidate information-v2 profile) and raced with route NavigationEnd.
            this.getMenuList();
            // this.getUserId();
          }

          this.authService.handleForceChangeDefaultPassword();
        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.ref.detectChanges();
      },
      (err) => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.ref.detectChanges();
      },
    );

    this.translate.onLangChange.subscribe((event: LangChangeEvent) => {
      // Live reload
      this.translateMenu();
    });

    this.authService.getTokenExpiresIn().subscribe((expiresIn) => {
      if (expiresIn) {
        this.tokenExpiredIn = new Date(expiresIn);
      } else {
        this.tokenExpiredIn = new Date(new Date().setMinutes(new Date().getMinutes() + 60));
      }

      this.initializeClock();
      this.sessionTimeout();
    });

    this.routerEventsSubscription = this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe(() => {
        this.selectActiveMenu();
        this.ref.detectChanges();
      });
  }

  async notificationInit() {
    this.notificationService.getTenantNotificationSetting().subscribe((res) => {
      if (res.status) {
        const data = res.data;

        data.forEach(async (item) => {
          if (item.push_service === 'onesignal' && +item.product_id === 4) {
            // enable kalo mau dijalanin di local
            // if (item.push_service === 'onesignal_local' && +item.product_id === 4) {
            this.oneSignal
              .init({
                appId: item.api_key.appId,
                safari_web_id: item.api_key.safari_web_id,
                autoRegister: true,
                serviceWorkerPath: 'OneSignalSDKWorker.js',
                // enable kalo mau jalanin di local
                // allowLocalhostAsSecureOrigin: true,
                promptOptions: {
                  slidedown: {
                    prompts: [
                      {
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
                      },
                    ],
                  },
                },
              })
              .then(() => {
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
                  this.notificationService
                    .updateUserSubscription({
                      push_service: 'onesignal',
                      product_id: 4, // dihardcode dulu karena admission microservice pakai id 4
                      subscription_id: this.oneSignalUserId,
                    })
                    .subscribe((res2) => {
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

  async getMenuList() {
    this.loading = true;
    this.ref.detectChanges();

    try {
      const token = await this.authService.getToken().toPromise();
      if (environment.local && this.authService.isDummyLocalSession(token)) {
        this.isSuperAdmin = true;
        this.authService.userIsSuperAdmin = Promise.resolve(true);
        this.applyMenuItems(MENU_ITEMS.map(this.remapActiveMenu));
        return;
      }

      this.admissionService.menuList().subscribe(
        async (res) => {
          if (res.status) {
            const isSuperAdmin = await this.authService.userIsSuperAdmin;
            this.isSuperAdmin = isSuperAdmin;

            this.activeMenus = res.data;

            if (isSuperAdmin) {
              this.applyMenuItems(MENU_ITEMS.map(this.remapActiveMenu));
            } else {
              this.filterMenuByPermissions(this.authService.userPermission);
              this.applyMenuItems(this.menu);
            }
          } else {
            this.loading = false;
            this.toastr.danger(res.message, code.error.error);
            this.ref.detectChanges();
          }
        },
        (err) => {
          this.loading = false;
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.ref.detectChanges();
        },
      );
    } catch (err) {
      this.loading = false;
      this.ref.detectChanges();
    }
  }

  /** Assign menu then flip loading off so *ngIf remounts nb-menu with the final items. */
  private applyMenuItems(items: MenuItem[]): void {
    this.menu = items || [];
    this.translateMenu();
    this.selectActiveMenu();
    this.loading = false;
    this.ref.detectChanges();
  }

  sessionTimeout() {
    const idleCallback = (timeout) => {
      idle.clear();
      this.doLogout();
    };
    const idle = new IdleService(60 * 60, idleCallback, () => {});
  }

  initializeClock() {
    const getTimeRemaining = () => {
      const t = this.tokenExpiredIn - new Date().getTime();
      const hours = Math.floor((t / (1000 * 60 * 60)) % 24);
      return {
        total: t,
        hours: hours,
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
    this.authService.refresh().subscribe((response) => {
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
    this.menu = MENU_ITEMS.filter((menuItem) => {
      if (!menuItem.children) {
        if (!menuItem.task) {
          return false;
        }
        return permission[menuItem.task];
      }

      menuItem.children = menuItem.children.filter((child) => {
        return !child.task ? false : permission[child.task];
      });

      return menuItem.children.length !== 0;
    }).map(this.remapActiveMenu);
  }

  ngAfterViewInit() {
    // Check survey setelah view init
    // this.checkSurvey(); // Survey lama - di-comment
    this.checkSurveyMicroService();

    this.shepherdService.defaultStepOptions = {
      cancelIcon: {
        enabled: true,
      },
      scrollTo: { behavior: 'smooth', block: 'center' },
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
      key = prefix !== '' ? PagesComponent.getMenuItemKey(menuItem, prefix) : PagesComponent.getMenuItemKey(menuItem);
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
        menuItem.children = menuItem.children.filter((i) => i.title !== 'Register PPDB');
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
      pathMatch: menuItem.pathMatch || 'prefix',
      // url,
      // target: url ? '_self' : undefined,
    };
  }

  private selectActiveMenu(): void {
    if (!this.menu || this.menu.length === 0) {
      return;
    }

    const currentUrl = this.normalizeUrl(this.router.url);
    this.applySelectedState(this.menu, currentUrl);
    this.menu = [...this.menu];
  }

  private applySelectedState(items: MenuItem[], currentUrl: string): boolean {
    let anyChildSelected = false;

    items.forEach((item) => {
      const childSelected = item.children ? this.applySelectedState(item.children, currentUrl) : false;
      const itemSelected = this.isMenuItemActive(item, currentUrl);

      item.selected = itemSelected || childSelected;
      anyChildSelected = anyChildSelected || item.selected;
    });

    return anyChildSelected;
  }

  private isMenuItemActive(item: MenuItem, currentUrl: string): boolean {
    if (!item.link) {
      return false;
    }

    const link = this.normalizeUrl(item.link);
    if (!link) {
      return false;
    }

    return item.pathMatch === 'full' ? currentUrl === link : currentUrl === link || currentUrl.startsWith(`${link}/`);
  }

  private normalizeUrl(url: string): string {
    return (url || '').split('?')[0].split('#')[0].replace(/\/+$/, '');
  }

  ngOnDestroy(): void {
    if (this.routerEventsSubscription) {
      this.routerEventsSubscription.unsubscribe();
    }

    window.removeEventListener('message', this.messageHandler);
  }

  // Handle message dari iframe survey microservice
  handleMessage(event: MessageEvent) {
    const surveyUrl = this.configService.getConfig('survey.url');

    if (surveyUrl && event.origin === surveyUrl && event.data === 'survey-completed') {
      this.toastr.success('Survey Successfully Filled', 'Success');
      this.modal.dismissAll();

      // Setelah survey selesai, cek apakah masih ada survey berikutnya
      this.currentSurveyIndex++;
      if (this.currentSurveyIndex < this.surveyIdMicroService.length) {
        // Buka survey berikutnya setelah survey sebelumnya selesai
        setTimeout(() => {
          this.getSurveyDetail(this.surveyIdMicroService[this.currentSurveyIndex]);
        }, 500);
      } else {
        this.currentSurveyIndex = 0;
      }
    }
  }

  // Check survey microservice
  checkSurveyMicroService() {
    this.surveyService.checkSurveyMicroService(this.productId).subscribe(
      (response: any) => {
        if (response.status) {
          this.surveyIdMicroService = response.data || [];
        } else if (Array.isArray(response)) {
          this.surveyIdMicroService = response;
        } else if (response.data && Array.isArray(response.data)) {
          this.surveyIdMicroService = response.data;
        } else {
          this.surveyIdMicroService = [];
        }

        if (this.surveyIdMicroService.length > 0) {
          this.currentSurveyIndex = 0;
          this.getSurveyDetail(this.surveyIdMicroService[this.currentSurveyIndex]);
        }
      },
      (error) => {
        console.error('Error checking survey microservice:', error);
      },
    );
  }

  // Check survey lama - di-comment karena menggunakan survey microservice
  // checkSurvey() {
  //   this.authService.check()
  //     .subscribe(res => {
  //       if (res.status) {
  //         this.userId = res.data.user_id ? res.data.user_id : null;

  //         // Get Survey Id if Exist
  //         this.surveyService.checkSurvey().subscribe(
  //           (response: any) => {
  //             // Handle struktur response yang berbeda (error/result atau status/data)
  //             if (response['error'] === 0) {
  //               // Struktur response dengan error/result
  //               this.surveyId = response['result'] ? response['result'] : null;
  //               if (this.surveyId && this.userId) {
  //                 this.openSurvey();
  //               }
  //             } else if (response.status) {
  //               // Struktur response dengan status/data (ApiModel)
  //               this.surveyId = response.data ? response.data : null;
  //               if (this.surveyId && this.userId) {
  //                 this.openSurvey();
  //               }
  //             } else {
  //               this.toastr.danger('[' + 'Dashboard' + '] ' + (response.message || 'Invalid Response'), 'Invalid Response');
  //             }
  //           },
  //           (error) => {
  //             // Error handling jika diperlukan
  //           }
  //         );
  //       }
  //     });
  // }

  // Get survey detail untuk microservice
  getSurveyDetail(survey) {
    const surveyUrl = this.configService.getConfig('survey.url');

    if (!surveyUrl) {
      this.toastr.danger('Survey URL tidak dikonfigurasi', code.error.error);
      return;
    }

    this.surveyMandatory = survey.is_mandatory;

    this.authService.getToken().subscribe((token) => {
      if (!token) {
        this.toastr.danger('Token tidak ditemukan', code.error.error);
        return;
      }

      const tempUrl = `${surveyUrl}/auth/login?token_sis=${token}&redirect_to=/survey/${survey.survey_id}`;

      this.surveyUrl = this.sanitizer.bypassSecurityTrustResourceUrl(tempUrl);

      this.modal.open(this.survey, {
        size: 'xl',
        backdrop: 'static',
        keyboard: false,
        windowClass: 'modal-iframe-almost-full',
      });

      const method = 'POST';

      const form = document.createElement('form');
      form.action = tempUrl;
      form.method = method;
      form.enctype = 'application/x-www-form-urlencoded';
      form.target = 'survey-iframe';

      document.body.appendChild(form);
      form.submit();
    });
  }

  // Open survey modal untuk survey lama - di-comment karena menggunakan survey microservice
  // openSurvey() {
  //   this.modal.open(this.content, { size: 'lg', backdrop: 'static', keyboard: false });
  // }
}
