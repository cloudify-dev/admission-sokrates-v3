import { GoogleAnalyticsService } from './analytics/google-analytics.service';
/**
 * @license
 * Copyright Akveo. All Rights Reserved.
 * Licensed under the MIT License. See License.txt in the project root for license information.
 */
import { ChangeDetectionStrategy, Component, Inject, OnInit } from '@angular/core';
import { AnalyticsService, SeoService } from './@core/utils';
import { ConfigService } from './@core/utils/config.service';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { DOCUMENT, registerLocaleData } from '@angular/common';
import localeId from '@angular/common/locales/id';
import localeEn from '@angular/common/locales/en';
import { AuthService } from './@core/api/auth.service';

@Component({
  selector: 'skr-app',
  // template: '`<router-outlet></router-outlet>`',
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent implements OnInit {
  constructor(
    private ga: GoogleAnalyticsService,
    private analytics: AnalyticsService,
    private seoService: SeoService,
    private configService: ConfigService,
    private route: ActivatedRoute,
    private router: Router,
    private translate: TranslateService,
    private authService: AuthService,
    @Inject(DOCUMENT) private document: Document,
  ) {
    this.ga.start();
    this.translate.addLangs(['id']);
    this.translate.addLangs(['en']);
    // this.translate.setDefaultLang('id');
    this.authService.getLanguage().subscribe((res) => {
      this.translate.use(res);
    });

    this.supportWidget();
  }

  ngOnInit() {
    registerLocaleData(localeEn, 'en');
    registerLocaleData(localeId, 'id');

    this.configService.initTheme();

    // this.configService.initConfig();
    this.analytics.trackPageViews();
    this.seoService.trackCanonicalChanges();
  }

  supportWidget() {
    const src = this.configService.getConfig('support.src');
    if (!src) {
      return;
    }

    const script = this.document.createElement('script');

    script.async = true;
    script.src = src;
    script.setAttribute('data-jwt-key', this.configService.getConfig('support.jwtKey'));
    script.setAttribute('data-product', this.configService.getConfig('support.product'));
    script.setAttribute('data-api-url', this.configService.getConfig('support.apiUrl'));
    script.setAttribute('data-ws-url', this.configService.getConfig('support.wsUrl'));
    script.setAttribute('data-required-task', this.configService.getConfig('support.requiredTask'));

    script.onerror = () => {
      console.warn('Sokrates Support Widget failed to load.');
    };

    this.document.head.appendChild(script);
  }
}
