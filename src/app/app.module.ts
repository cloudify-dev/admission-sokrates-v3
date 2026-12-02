import { NbDateFnsDateModule } from '@nebular/date-fns';
/**
 * @license
 * Copyright Akveo. All Rights Reserved.
 * Licensed under the MIT License. See License.txt in the project root for license information.
 */
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { NgModule } from '@angular/core';
import { HttpClient, HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { SequentialApiInterceptor } from './@core/interceptors/sequential-api.interceptor';
import { SessionExpiredInterceptor } from './@core/interceptors/session-expired.interceptor';
import { DummyApiInterceptor } from './@core/interceptors/dummy-api.interceptor';
import { CoreModule } from './@core/core.module';
import { ThemeModule } from './@theme/theme.module';
import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module';
import {
  NbCardModule,
  NbChatModule,
  NbDatepickerModule,
  NbDialogModule,
  NbIconLibraries,
  NbLayoutModule,
  NbMenuModule,
  NbSidebarModule,
  NbTimepickerModule,
  NbToastrModule,
  NbWindowModule,
} from '@nebular/theme';
import { DEFAULT_CONFIG, Driver, NgForageOptions } from 'ngforage';
import { TranslateLoader, TranslateModule } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import localeId from '@angular/common/locales/id';
import { ScrollbarHelper } from '@swimlane/ngx-datatable';
import { NgSelectConfig } from '@ng-select/ng-select';
import { SweetAlert2Module } from '@sweetalert2/ngx-sweetalert2';
import { CalendarModule, DateAdapter } from 'angular-calendar';
import { adapterFactory } from 'angular-calendar/date-adapters/date-fns';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { InactiveTenantComponent } from './inactive-tenant/inactive-tenant.component';
import { ServiceWorkerModule } from '@angular/service-worker';
import { NewVersionCheckerComponent } from './@core/components/updater/updater.component';
import { environment } from '../environments/environment';

export function createTranslateLoader(http: HttpClient) {
  return new TranslateHttpLoader(http, './assets/i18n/', '.json');
}

@NgModule({
  declarations: [AppComponent, InactiveTenantComponent, NewVersionCheckerComponent],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    HttpClientModule,
    AppRoutingModule,
    NbSidebarModule.forRoot(),
    NbMenuModule.forRoot(),
    NbDatepickerModule.forRoot(),
    NbTimepickerModule.forRoot(),
    NbDateFnsDateModule.forRoot({
      parseOptions: { useAdditionalWeekYearTokens: true, useAdditionalDayOfYearTokens: true },
      formatOptions: { useAdditionalWeekYearTokens: true, useAdditionalDayOfYearTokens: true },
    }),
    NbDialogModule.forRoot(),
    NbWindowModule.forRoot(),
    NbToastrModule.forRoot(),
    NbChatModule.forRoot({
      messageGoogleMapKey: 'AIzaSyA_wNuCzia92MAmdLRzmqitRGvCF7wCZPY',
    }),
    SweetAlert2Module.forRoot({}),
    CoreModule.forRoot(),
    ThemeModule.forRoot(),
    TranslateModule.forRoot({
      defaultLanguage: 'en',
      loader: {
        provide: TranslateLoader,
        useFactory: createTranslateLoader,
        deps: [HttpClient],
      },
    }),
    CalendarModule.forRoot({
      provide: DateAdapter,
      useFactory: adapterFactory,
    }),
    NgbModule,
    NbLayoutModule,
    NbCardModule,
    // ServiceWorkerModule.register('/ngsw-worker.js', { enabled: true, registrationStrategy: 'registerImmediately' }),
    ServiceWorkerModule.register('/ngsw-worker.js', {
      enabled: environment.production,
      registrationStrategy: 'registerWhenStable:3000',
    }),
  ],
  bootstrap: [AppComponent],
  providers: [
    ScrollbarHelper,
    {
      provide: DEFAULT_CONFIG,
      useValue: {
        name: 'sokrates',
        driver: [
          // defaults to indexedDB -> webSQL -> localStorage
          Driver.INDEXED_DB,
          Driver.LOCAL_STORAGE,
        ],
      } as NgForageOptions,
    },
    { provide: localeId, useValue: 'id' },
    // Local dummy API responses (admin/admin) — must run before Sequential
    {
      provide: HTTP_INTERCEPTORS,
      useClass: DummyApiInterceptor,
      multi: true,
    },
    // Sequential API Interceptor - ensures ALL HTTP requests run sequentially
    {
      provide: HTTP_INTERCEPTORS,
      useClass: SequentialApiInterceptor,
      multi: true,
    },
    // Session Expired Interceptor - forces logout when the admission or monolith token expires (401)
    {
      provide: HTTP_INTERCEPTORS,
      useClass: SessionExpiredInterceptor,
      multi: true,
    },
  ],
})
export class AppModule {
  constructor(private iconLibraries: NbIconLibraries, private ngSelectConfig: NgSelectConfig) {
    this.iconLibraries.registerFontPack('loader', { iconClassPrefix: 'ldr' });

    this.ngSelectConfig.appendTo = 'body';
  }
}
