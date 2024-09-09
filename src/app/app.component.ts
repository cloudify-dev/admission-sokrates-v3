/**
 * @license
 * Copyright Akveo. All Rights Reserved.
 * Licensed under the MIT License. See License.txt in the project root for license information.
 */
import {ChangeDetectionStrategy, Component, OnInit} from '@angular/core';
import {AnalyticsService, SeoService} from './@core/utils';
import {ConfigService} from './@core/utils/config.service';
import {ActivatedRoute, Router} from '@angular/router';
import {TranslateService} from '@ngx-translate/core';
import {registerLocaleData} from '@angular/common';
import localeId from '@angular/common/locales/id';
import localeEn from '@angular/common/locales/en';
import {AuthService} from './@core/api/auth.service';


@Component({
  selector: 'skr-app',
  // template: '`<router-outlet></router-outlet>`',
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent implements OnInit {

  constructor(
    private analytics: AnalyticsService,
    private seoService: SeoService,
    private configService: ConfigService,
    private route: ActivatedRoute,
    private router: Router,
    private translate: TranslateService,
    private authService: AuthService,
  ) {
    this.translate.addLangs(['id']);
    this.translate.addLangs(['en']);
    // this.translate.setDefaultLang('id');
    this.authService.getLanguage()
      .subscribe(res => {
        this.translate.use(res);
      });
  }

  ngOnInit() {
    registerLocaleData(localeEn, 'en');
    registerLocaleData(localeId, 'id');

    this.configService.initTheme();

    // this.configService.initConfig();
    this.analytics.trackPageViews();
    this.seoService.trackCanonicalChanges();
  }
}
