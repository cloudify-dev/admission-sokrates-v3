// admission pakai one-column layout
import {ChangeDetectorRef, Component, Input, OnDestroy, OnInit} from '@angular/core';
import {Router} from '@angular/router';
import {TranslateService} from '@ngx-translate/core';
import {AuthService} from '../../../@core/api/auth.service';
import {StepTipDockService} from '../../../@core/utils/step-tip-dock.service';
import {NbMediaBreakpointsService, NbMenuService, NbSidebarService, NbThemeService} from '@nebular/theme';
import {BreadcrumbService} from 'xng-breadcrumb';
import {Subject} from 'rxjs';
import {map, takeUntil} from 'rxjs/operators';

@Component({
  selector: 'skr-one-column-layout',
  styleUrls: ['./one-column.layout.scss'],
  template: `
    <nb-layout>
      <nb-layout-header fixed>
        <skr-header></skr-header>
      </nb-layout-header>

      <nb-sidebar
        *ngIf="!hideSidebar"
        class="menu-sidebar" tag="menu-sidebar" responsive start
        (stateChange)="onSidebarStateChange($event)">
        <ng-content select="nb-menu"></ng-content>
      </nb-sidebar>

      <nb-layout-column class="pt-0">
        <!-- Mobile drawer backdrop. Fixed position, jadi posisinya di sini
             (di dalam projected column) nggak ngaruh ke layout. Cuma keliatan
             di mobile (lewat media query CSS) saat drawer kebuka. -->
        <div
          *ngIf="!hideSidebar"
          class="sidebar-backdrop"
          [class.show]="isSidebarOpen"
          (click)="closeSidebarOnMobile()">
        </div>

        <div class="skr-page-bar">
          <xng-breadcrumb [separator]="separator">
            <ng-container *xngBreadcrumbItem="let breadcrumb; let info = info; let first = first">
              <nb-icon *ngIf="info" class="skr-page-bar__icon" [icon]="info"></nb-icon>
              <ng-container *ngIf="!first"><span class="skr-page-bar__label">{{ breadcrumb | translate }}</span></ng-container>
            </ng-container>

            <ng-template #separator>
              <nb-icon class="skr-page-bar__sep" icon="chevron-right-outline"></nb-icon>
            </ng-template>
          </xng-breadcrumb>

          <div class="skr-page-bar__trailing">
            <button
              *ngIf="tipDocked"
              type="button"
              class="skr-page-bar__tip-dock"
              [attr.aria-label]="'other.menu_admission.candidate.list.step_tip.title' | translate"
              (click)="onTipDockClick()"
            >
              <img
                class="skr-page-bar__tip-dock-img"
                src="assets/images/tips/tahukah-kamu.png"
                alt=""
                width="36"
                height="36"
              />
            </button>
            <div class="skr-page-bar__date d-none d-md-flex">
              <nb-icon class="skr-page-bar__date-icon" icon="calendar-outline"></nb-icon>
              <span>{{ now | date:'fullDate':'':lang }}</span>
            </div>
          </div>
        </div>

        <ng-content select="router-outlet"></ng-content>
      </nb-layout-column>

      <nb-layout-footer fixed>
        <skr-footer></skr-footer>
      </nb-layout-footer>
    </nb-layout>
  `,
})
export class OneColumnLayoutComponent implements OnInit, OnDestroy {

  @Input() hideSidebar = false;

  now: number = Date.now();
  lang;

  isSidebarOpen = false;
  isMobile = false;
  tipDocked = false;
  private destroy$ = new Subject<void>();

  constructor(
    private translate: TranslateService,
    private authService: AuthService,
    private ref: ChangeDetectorRef,
    private sidebarService: NbSidebarService,
    private menuService: NbMenuService,
    private breakpointService: NbMediaBreakpointsService,
    private themeService: NbThemeService,
    private router: Router,
    private breadcrumbService: BreadcrumbService,
    private stepTipDock: StepTipDockService,
  ) {
  }

  ngOnInit() {
    this.lang = this.translate.currentLang;
    this.refreshBreadcrumbs();

    this.stepTipDock.docked$
      .pipe(takeUntil(this.destroy$))
      .subscribe((docked) => {
        this.tipDocked = docked;
        this.ref.detectChanges();
      });

    this.translate.onLangChange
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => {
        this.lang = this.translate.currentLang;
        this.ref.detectChanges();
      });

    const { md } = this.breakpointService.getBreakpointsMap();

    this.themeService
      .onMediaQueryChange()
      .pipe(
        map(([, currentBreakpoint]) => currentBreakpoint.width < md),
        takeUntil(this.destroy$),
      )
      .subscribe((isMobile: boolean) => {
        this.isMobile = isMobile;
        this.ref.detectChanges();
      });

    // Tutup sidebar setelah menu dipilih
    this.menuService
      .onItemClick()
      .pipe(takeUntil(this.destroy$))
      .subscribe(({ item }) => {
        const isMobileNow = window.innerWidth < this.breakpointService.getBreakpointsMap().md;
        const isLeafItem = !!item.link || !item.children?.length;

        if (isMobileNow && isLeafItem) {
          this.sidebarService.collapse('menu-sidebar');
          this.isSidebarOpen = false;
          this.ref.detectChanges();
        }
      });
  }

  onSidebarStateChange(state: string): void {
    this.isSidebarOpen = state === 'expanded';
    this.ref.detectChanges();
  }

  closeSidebarOnMobile(): void {
    this.sidebarService.collapse('menu-sidebar');
    this.isSidebarOpen = false;
    this.ref.detectChanges();
  }

  onTipDockClick(): void {
    this.stepTipDock.requestOpen();
  }

  /** xng-breadcrumb can miss the first emit when layout mounts after navigation (HMR / late init). */
  private refreshBreadcrumbs(): void {
    if (!this.router.navigated) {
      return;
    }
    const svc = this.breadcrumbService as any;
    if (typeof svc.setupBreadcrumbs === 'function') {
      svc.setupBreadcrumbs(this.router.routerState.snapshot.root);
    }
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
