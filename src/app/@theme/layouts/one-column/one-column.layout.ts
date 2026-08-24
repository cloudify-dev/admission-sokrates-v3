// admission pakai one-column layout
import {ChangeDetectionStrategy, ChangeDetectorRef, Component, Input, OnInit} from '@angular/core';
import {TranslateService} from '@ngx-translate/core';
import {AuthService} from '../../../@core/api/auth.service';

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
        class="menu-sidebar" tag="menu-sidebar" responsive start>
        <ng-content select="nb-menu"></ng-content>
      </nb-sidebar>

      <nb-layout-column class="pt-0">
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
export class OneColumnLayoutComponent implements OnInit {

  @Input() hideSidebar = false;

  now: number = Date.now();
  lang;

  constructor(
    private translate: TranslateService,
    private authService: AuthService,
    private ref: ChangeDetectorRef,
  ) {
  }

  ngOnInit() {
    this.lang = this.translate.currentLang;
    this.translate.onLangChange
      .subscribe((_) => {
        this.lang = this.translate.currentLang;
      });
  }
}
