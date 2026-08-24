// admission pakai one-column layout
import {ChangeDetectorRef, Component, Input, OnDestroy, OnInit} from '@angular/core';
import {TranslateService} from '@ngx-translate/core';
import {AuthService} from '../../../@core/api/auth.service';
import {NbMediaBreakpointsService, NbMenuService, NbSidebarService, NbThemeService} from '@nebular/theme';
import {Subject} from 'rxjs';
import {map, takeUntil} from 'rxjs/operators';

@Component({
  selector: 'skr-one-column-layout',
  styleUrls: ['./one-column.layout.scss'],
  template: `
    <nb-layout windowMode>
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

        <div class="d-flex flex-row justify-content-between py-3">
          <xng-breadcrumb [separator]="separator">
            <ng-container *xngBreadcrumbItem="let breadcrumb; let info = info; let first = first">
              <nb-icon *ngIf="info" [icon]="info"></nb-icon>&nbsp;
              <ng-container *ngIf="!first"> {{ breadcrumb | translate }}</ng-container>
            </ng-container>

            <ng-template #separator>
              <nb-icon icon="chevron-right" status="basic"></nb-icon>
            </ng-template>
          </xng-breadcrumb>

          <div class="d-none d-md-block">
            {{ now | date:'fullDate':'':lang }}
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
  private destroy$ = new Subject<void>();

  constructor(
    private translate: TranslateService,
    private authService: AuthService,
    private ref: ChangeDetectorRef,
    private sidebarService: NbSidebarService,
    private menuService: NbMenuService,
    private breakpointService: NbMediaBreakpointsService,
    private themeService: NbThemeService,
  ) {
  }

  ngOnInit() {
    this.lang = this.translate.currentLang;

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

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
