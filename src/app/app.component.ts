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


@Component({
  selector: 'skr-app',
  template: `<router-outlet></router-outlet>`,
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
  ) {

    this.translate.addLangs(['id']);
    this.translate.setDefaultLang('id');
    this.translate.use('id');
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
