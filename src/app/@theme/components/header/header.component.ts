import {
  ChangeDetectorRef,
  Component,
  ElementRef,
  HostListener,
  OnDestroy,
  OnInit,
  TemplateRef,
  ViewChild,
} from '@angular/core';
import {
  NbDialogService,
  NbMediaBreakpointsService,
  NbMenuService,
  NbSidebarService,
  NbThemeService,
} from '@nebular/theme';

import { map, takeUntil } from 'rxjs/operators';
import { Subject, Subscription } from 'rxjs';
import { AuthService } from '../../../@core/api/auth.service';
import { NotificationService } from '../../../@core/api/notification.service';
import { UserService } from '../../../@core/mock/users.service';
import { UserModel } from '../../../@core/data/users';
import { LocalStorageService } from '../../../@core/utils/local-storage.service';
import { LangChangeEvent, TranslateService } from '@ngx-translate/core';
import { Router } from '@angular/router';
import { ROLE, RoleModel } from '../../../@core/data/roles';
import { code } from '../../../@core/data/code';
import { ConfigService } from '../../../@core/utils/config.service';
import { environment } from '../../../../environments/environment';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { WebSocketService } from '../../../@core/api/web-socket.service';

interface SwitchAccountData {
  error: string | null;
  loading: boolean;
  roles: Array<RoleModel>;
  role_id: number;
  search: string;
  users: Array<UserModel>;
}

@Component({
  selector: 'skr-header',
  styleUrls: ['./header.component.scss'],
  templateUrl: './header.component.html',
})
export class HeaderComponent implements OnInit, OnDestroy {
  private destroy$: Subject<void> = new Subject<void>();
  private menuSubs$: Subscription;
  private statusCheckInterval: any;

  tenantName = 'Sokrates';
  logoUrl = 'https://files.sokrates.co.id/sokrates.png';

  dialogRef;

  isSuperAdmin = false;
  @ViewChild('modalSwitchAccount', { static: true }) modalSwitchAccount: TemplateRef<any>;
  switchAccountData: SwitchAccountData = this.switchAccountDataReset();

  @ViewChild('accountBlocked') modalPreview;

  userPictureOnly: boolean = false;
  picture = null;
  user: UserModel;
  userReal: UserModel;

  // NEW: melacak apakah ada popover / context-menu yang sedang terbuka,
  // dipakai untuk menonaktifkan efek hover-lift pada tombol trigger
  // supaya panel yang sudah kebuka tidak ikut "naik" saat di-hover ulang.
  isPopoverOpen = false;

  modalRef = null;

  lang;
  langs;
  langsName = {
    id: 'Indonesia',
    en: 'English',
  };

  unreadCount = 0;
  private unreadInterval: any;

  userMenu = [
    { key: 'account', icon: 'person-outline' },
    { key: 'logout', icon: 'log-out-outline' },
  ];

  products;

  userStatusSubscription: Subscription;
  status = 'offline';

  constructor(
    private ref: ChangeDetectorRef,
    private sidebarService: NbSidebarService,
    private menuService: NbMenuService,
    private themeService: NbThemeService,
    private userService: UserService,
    private breakpointService: NbMediaBreakpointsService,
    private authService: AuthService,
    private localStorageService: LocalStorageService,
    private translate: TranslateService,
    private router: Router,
    private dialogService: NbDialogService,
    private configService: ConfigService,
    private modal: NgbModal,
    private websocketService: WebSocketService,
    private notificationService: NotificationService,
    private eRef: ElementRef,
  ) {
    const tenantUuid = configService.getConfig('client.uuid');
    const tenantName = configService.getConfig('client.name');
    const logoUrl = configService.getConfig('client.logo');

    if (logoUrl) {
      this.logoUrl = logoUrl;
    }
    if (tenantName) {
      this.tenantName = tenantName;
    }

    this.authService._checkRole(ROLE.superadmin, true).subscribe((res) => {
      this.isSuperAdmin = res;

      if (this.isSuperAdmin) {
        this.userMenu.splice(1, 0, { key: 'switch_account', icon: 'eye-outline' });
        this.translateMenu();
      }
    });
  }

  async ngOnInit() {
    // Local dummy session has no websocket backend — don't flash OFFLINE / retry spam
    const token = this.configService.getConfig('auth.token');
    if (environment.local && this.authService.isDummyLocalSession(token)) {
      this.status = 'online';
      this.ref.detectChanges();
    } else {
      let retryCount = 0;
      const maxRetries = 5;
      const baseDelay = 1000; // 1 second

      const connectWithRetry = async () => {
        try {
          await this.websocketService.connect();
          retryCount = 0; // Reset retry counter on success
        } catch (error) {
          retryCount++;
          if (retryCount <= maxRetries) {
            const delay = baseDelay * Math.pow(2, retryCount);
            console.warn(`WebSocket connection failed, retrying in ${delay}ms...`);
            await new Promise((resolve) => setTimeout(resolve, delay));
            await connectWithRetry();
          } else {
            console.error('Maximum WebSocket connection retries reached');
            this.status = 'offline';
            this.ref.detectChanges();
          }
        }
      };

      await connectWithRetry();

      // Mulai interval check setiap 1 detik
      this.statusCheckInterval = setInterval(() => {
        const wsState = this.websocketService.readyState();

        if (wsState === 1 && this.status !== 'online') {
          this.status = 'online';
          this.ref.detectChanges();
        } else if (wsState !== 1 && this.status !== 'offline') {
          this.status = 'offline';
          this.ref.detectChanges();
        }
      }, 1000);

      // Tetap pertahankan subscription untuk events
      this.websocketService.openSubject.subscribe((e) => {
        this.status = 'online';
        this.ref.detectChanges();
      });

      this.websocketService.closeSubject.subscribe(() => {
        this.status = 'offline';
        this.ref.detectChanges();
      });
    }

    this.authService.getLanguage().subscribe((res) => {
      this.lang = res;
      this.translate.use(res);
      this.updateLangs();
    });

    this.updateLangs();

    this.authService.getProducts().subscribe((res) => {
      if (res.length < 1) {
        this.products = [
          {
            url: null,
            title: 'No Products',
          },
        ];
      } else {
        this.products = res.map((p) => {
          return {
            url: p.url,
            title: p.name,
          };
        });
      }
    });

    this.authService.getUser(true).subscribe((res) => {
      this.userReal = res;
    });
    this.authService.getUser().subscribe((res) => {
      this.user = res;

      this.imageExists(this.user.photo_url, (exists) => {
        if (exists) {
          this.picture = this.user.photo_url;
          this.ref.detectChanges();
        }
      });

      this.ref.detectChanges();
    });

    const { xl } = this.breakpointService.getBreakpointsMap();
    this.themeService
      .onMediaQueryChange()
      .pipe(
        map(([, currentBreakpoint]) => currentBreakpoint.width < xl),
        takeUntil(this.destroy$),
      )
      .subscribe((isLessThanXl: boolean) => (this.userPictureOnly = isLessThanXl));

    this.menuSubs$ = this.menuService.onItemClick().subscribe((event: any) => {
      this.onContextItemSelection(event.tag, event.item);
    });

    // Auto-close submenu yang lagi terbuka saat sidebar di-compact
    this.sidebarService.onToggle()
      .pipe(takeUntil(this.destroy$))
      .subscribe(({ tag, compact }) => {
        if (tag === 'menu-sidebar' && compact) {
          this.menuService.collapseAll('menu-sidebar');
        }
      });

    this.translateMenu();
    this.translate.onLangChange.subscribe((event: LangChangeEvent) => {
      // Live reload
      this.translateMenu();
    });

    this.fetchUnreadCount();
    this.unreadInterval = setInterval(() => {
      this.fetchUnreadCount();
    }, 30000);
  }

  private translateMenu(): void {
    this.userMenu.forEach((menuItem: any) => {
      this.translateMenuTitle(menuItem);
    });
  }

  private translateMenuTitle(menuItem: any, prefix: string = 'menu'): void {
    const key = `${prefix}.user.${menuItem.key}`;

    this.translate.get(key).subscribe((translation: string) => {
      menuItem.title = translation;
    });
  }

  private updateLangs(): void {
    this.langs = this.translate.langs.map((lang) => {
      return {
        lang: lang,
        title: this.langsName[lang],
        icon: lang === this.lang ? 'checkmark-outline' : null,
      };
    });
  }

  onContextItemSelection(tag, item) {
    // Item context-menu dipilih -> anggap popover/menu sudah selesai dipakai
    this.isPopoverOpen = false;

    if (tag === 'product') {
      if (item.url) {
        window.open(item.url, '_blank');
      }
    }

    if (tag === 'lang') {
      this.switchLang(item.lang);
      return;
    }

    if (item.key === 'account') {
      this.router.navigate(['/pages/setting/account']);
      return;
    }

    if (item.key === 'logout') {
      this.authService.logout();
      return;
    }

    if (item.key === 'switch_account') {
      if (!this.isSuperAdmin) {
        return;
      }

      this.switchAccountData = this.switchAccountDataReset();
      this.switchAccountGetRoles();
      this.dialogRef = this.dialogService.open(this.modalSwitchAccount, {
        hasScroll: true,
        closeOnBackdropClick: false,
      });
      return;
    }
  }

  // Dipanggil saat user klik trigger (bell / globe / user).
  // Menandai popover/context-menu sebagai "terbuka" sehingga hover-lift
  // pada tombol trigger dinonaktifkan (lihat .popover-open di SCSS).
  onPopoverTriggerClick(): void {
    this.isPopoverOpen = true;
  }

  // Tutup state saat klik terjadi di luar trigger & di luar panel
  // popover/context-menu yang sedang terbuka.
  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    const target = event.target as HTMLElement;
    const clickedTrigger = target.closest('.control-item, .user-action');
    const clickedPanel = target.closest(
      '.notif-popover-card, nb-menu.context-menu, .cdk-overlay-container, nb-popover',
    );

    if (!clickedTrigger && !clickedPanel && this.isPopoverOpen) {
      this.isPopoverOpen = false;
      this.ref.detectChanges();
    }
  }

  private fetchUnreadCount(): void {
    this.notificationService.getList(4).subscribe(
      (res) => {
        if (res.status) {
          const data: any[] = res.data || [];
          this.unreadCount = data.filter((n) => !n.is_read).length;
          this.ref.detectChanges();
        }
      },
    );
  }

  ngOnDestroy() {
    // Clear interval dan batalkan semua pending operations
    if (this.unreadInterval) {
      clearInterval(this.unreadInterval);
    }
    if (this.statusCheckInterval) {
      clearInterval(this.statusCheckInterval);
    }

    this.destroy$.next();
    this.destroy$.complete();
    this.menuSubs$.unsubscribe();

    if (this.userStatusSubscription) {
      this.userStatusSubscription.unsubscribe();
    }
  }

  dialogClose() {
    this.dialogRef.close();
  }

  changeTheme(themeName: string) {
    this.themeService.changeTheme(themeName);
  }

  toggleSidebar(): boolean {
    this.sidebarService.toggle(true, 'menu-sidebar');

    return false;
  }

  navigateHome() {
    this.menuService.navigateHome();
    return false;
  }

  imageExists(url, callback) {
    const img = new Image();
    img.onload = function () {
      callback(true);
    };
    img.onerror = function () {
      callback(false);
    };
    img.src = url;
  }

  switchLang(lang) {
    this.lang = lang;
    this.authService
      .userLanguageSetting({
        setting_key: 'lang',
        setting_value: lang,
      })
      .subscribe(
        (res) => {
          if (res.status) {
            this.translate.use(lang);
            this.authService.setLanguage(lang);
            // this.translate.setDefaultLang(lang);
            window.location.reload();
            this.ref.detectChanges();
          }
          this.ref.detectChanges();
        },
        (err) => {
          this.ref.detectChanges();
        },
      );
  }

  switchAccount(user: UserModel) {
    this.switchAccountData.loading = true;
    this.ref.detectChanges();

    this.authService
      .switchAccount({
        user_id: user.user_id,
      })
      .subscribe(
        (res) => {
          if (res.status) {
            if (res.data.user.blocked === true) {
              this.accountBlockedPopUp();
            } else {
              this.authService.loginSelect(res.data, false).subscribe(() => {
                window.location.reload();
              });
            }
          } else {
            this.switchAccountData.error = res.message;
            this.switchAccountData.loading = false;
            this.ref.detectChanges();
          }
        },
        (err) => {
          this.switchAccountData.error = code.error.internal_server_error;
          this.switchAccountData.loading = false;
          this.ref.detectChanges();
        },
      );
  }

  switchAccountDataReset(): SwitchAccountData {
    return {
      error: null,
      loading: false,
      roles: [],
      role_id: null,
      search: null,
      users: [],
    };
  }

  switchAccountGetRoles() {
    this.switchAccountData.error = null;
    this.switchAccountData.loading = true;
    this.authService
      .getRoles(
        {
          size: 100,
          offset: 0,
        },
        true,
      )
      .subscribe(
        (res) => {
          if (res.status) {
            this.switchAccountData.roles = res.data;
          } else {
            this.switchAccountData.error = res.message;
          }
          this.switchAccountData.loading = false;
          this.ref.detectChanges();
        },
        (err) => {
          this.switchAccountData.error = code.error.internal_server_error;
          this.switchAccountData.loading = false;
          this.ref.detectChanges();
        },
      );
  }

  switchAccountGetUsers() {
    this.switchAccountData.error = null;
    this.switchAccountData.loading = true;
    this.authService
      .getUsers(
        {
          size: 10,
          offset: 0,
          search: this.switchAccountData.search,
          role_id: this.switchAccountData.role_id,
        },
        true,
      )
      .subscribe(
        (res) => {
          if (res.status) {
            this.switchAccountData.users = res.data;
          } else {
            this.switchAccountData.error = res.message;
          }
          this.switchAccountData.loading = false;
          this.ref.detectChanges();
        },
        (err) => {
          this.switchAccountData.error = code.error.internal_server_error;
          this.switchAccountData.loading = false;
          this.ref.detectChanges();
        },
      );
  }

  switchAccountOnChangeRole() {
    this.switchAccountGetUsers();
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
}
