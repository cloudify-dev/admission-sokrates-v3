import { notifyAnalyticsIdentityChanged } from '../../analytics/analytics-identity';
import { Injectable, Injector } from '@angular/core';
import { environment } from '../../../environments/environment';
import { NbThemeService } from '@nebular/theme';
import { HttpHeaders } from '@angular/common/http';
import { AuthService } from '../api/auth.service';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class  ConfigService {
  public static localStorage = {
    token: 'auth.token',
    token_real: 'auth.token_real',
    token_monolith: 'auth.token_monolith',
    token_expires_in: 'auth.token_expires_in',
  };

  config;

  private userStatus = new BehaviorSubject<string>('offline');

  themes = ['ff0000', 'ffa500', 'ffff00', '0064ff', '3a61d0', '4b0082', '0000ff', '230610', '120308'];

  private static injector: Injector;

  constructor(injector: Injector) {
    ConfigService.injector = injector;
    this.initConfig();
  }

  initConfig() {
    this.config = environment;

    this.setApiUrl(this.config.api.url, this.config.api.secure);
    this.setNotificationConfig('notification.onesignal.appId', this.config.notification.onesignal.appId);
    this.setNotificationConfig(
      'notification.onesignal.safari_web_id',
      this.config.notification.onesignal.safari_web_id,
    );
    this.setPayportalConfig('payportal.url', this.config.payportal.url);
    this.setExportConfig('export.url', this.config.export.url);
    this.setExportConfig('export.secure', this.config.export.secure);
    this.setUploadUrl(this.config.upload.url, this.config.upload.secure);
    this.setExportUrl(this.config.export.url, this.config.export.secure);
    this.setWebSocketUrl(this.config.webSocket.url, this.config.webSocket.secure);
    this.setSystemUrl(this.config.system.url, this.config.system.secure);
    this.setSurveyUrl(this.config.survey.url, this.config.survey.secure);
    this.setSupportConfig(this.config.support);
  }

  setConfig(key: string, value: string | null) {
    notifyAnalyticsIdentityChanged();
    localStorage.setItem(key, value);
  }

  unsetConfig(key: string) {
    notifyAnalyticsIdentityChanged();
    localStorage.removeItem(key);
  }

  getConfig(key: string) {
    return localStorage.getItem(key);
  }

  setExportConfig(key: string, value: string | null) {
    notifyAnalyticsIdentityChanged();
    localStorage.setItem(key, value);
  }

  setNotificationConfig(key: string, value: string | null) {
    notifyAnalyticsIdentityChanged();
    localStorage.setItem(key, value);
  }

  setPayportalConfig(key: string, value: string | null) {
    notifyAnalyticsIdentityChanged();
    localStorage.setItem(key, value);
  }

  getOneSignalAppId(): string {
    return this.getConfig('notification.onesignal.appId');
  }

  getOneSignalSafariWebId(): string {
    return this.getConfig('notification.onesignal.safari_web_id');
  }

  setUrl(url: string, secure: boolean = false): string {
    const protocol = secure ? 'https://' : 'http://';

    return protocol + url;
  }

  setApiUrl(url: string, secure: boolean = false) {
    this.setConfig('api.url', this.setUrl(url, secure));
    this.setConfig('api.secure', secure ? 'true' : 'false');
    this.setConfig('api.hostname', url);
  }

  setUploadUrl(url: string, secure: boolean = false) {
    this.setConfig('upload.url', this.setUrl(url, secure));
    this.setConfig('upload.secure', secure ? 'true' : 'false');
    this.setConfig('upload.hostname', url);
  }

  setExportUrl(url: string, secure: boolean = false) {
    this.setConfig('export.url', this.setUrl(url, secure));
    this.setConfig('export.secure', secure ? 'true' : 'false');
  }

  setWebSocketUrl(url: string, secure: boolean = false) {
    this.setConfig('web_socket.url', (secure ? 'wss://' : 'ws://') + url);
  }

  setSystemUrl(url: string, secure: boolean = false) {
    this.setConfig('system.hostname', url);

    if (url.includes('sokrates.xyz')) {
      url += ':4430';
    }

    this.setConfig('system.url', this.setUrl(url, secure));
    this.setConfig('system.secure', secure ? 'true' : 'false');
  }

  setSurveyUrl(url: string, secure: boolean = false) {
    const protocol = secure ? 'https://' : 'http://';
    this.setConfig('survey.url', protocol + url);
    this.setConfig('survey.secure', secure ? 'true' : 'false');
    this.setConfig('survey.hostname', url);
  }

  setClientUrl(url: string, secure: boolean = false) {
    this.setConfig('client.url', this.setUrl(url, secure));
    this.setConfig('client.secure', secure ? 'true' : 'false');
  }

  setClientHostname(hostname: string) {
    this.setConfig('client.hostname', hostname);
  }

  /**
   * Monolith (PHP) host for this tenant, derived from the admission origin:
   * strada.admission.sokrates.co.id -> strada.api.sokrates.co.id (+ :4430 on sokrates.xyz).
   */
  deriveClientHost(origin: string): string {
    let host = origin.replace(/^https?:\/\//, '');

    if (host.includes('admission')) {
      host = host.replace('admission', 'api');
    }

    // sebelum set config client url, pastikan untuk tambahin port 4430
    if (host.includes('sokrates.xyz')) {
      host += ':4430';
    }

    return host;
  }

  /**
   * Returns client.url, rebuilding it from location.origin if it has been wiped from localStorage
   * (e.g. by LocalStorageService.clear() when a route guard fails right after login).
   */
  getClientUrl(): string {
    const clientUrl = this.getConfig('client.url');
    if (clientUrl) {
      return clientUrl;
    }

    const origin = location.origin;
    if (!this.getConfig('client.hostname')) {
      this.setClientHostname(origin.replace(/^https?:\/\//, ''));
    }
    this.setClientUrl(this.deriveClientHost(origin), true);

    return this.getConfig('client.url');
  }

  getUploadUrl(product: string = null, url: string) {
    return `${this.getConfig('upload.url')}/${product}${url}`;
  }

  getExportUrl(url: string) {
    return `${this.getConfig('export.url')}${url}`;
  }

  getApiUrl(service: string = null, url: string) {
    // if (service.includes('admission-http')) {
    //   return `http://localhost:3000/${service}${url}`;
    // }

    return `${this.getConfig('api.url')}/${service}${url}`;
  }

  initTenant(tenant: { name: string; tenant_uuid: string }): void {
    if (!tenant) {
      return;
    }

    this.setConfig('client.name', tenant.name);
    this.setConfig('client.uuid', tenant.tenant_uuid);
  }

  initLogo(tenantUuid: string, logo: string): string {
    if (!logo) {
      logo = `https://files.sokrates.co.id/pri/image/tenant/logo/${tenantUuid}.png`;
    }

    this.setConfig('client.logo', logo);

    return logo;
  }

  initTheme(themes: Array<string> = null): void {
    if (typeof themes === 'string') {
      themes = JSON.parse(themes);
    }

    if (!themes) {
      // themes = JSON.parse(this.getConfig('client.themes')) ?? this.themes;
      themes = this.themes;
    }

    // // validate theme exists
    // const theme = this.themes.find(i => i === name) ?? 'default';
    this.setConfig('client.themes', JSON.stringify(themes));

    const colorLevel = 9; // 9 warna, warna ke 5 itu primary
    for (let i = 1; i <= colorLevel; i++) {
      document.documentElement.style.setProperty(`--color-primary-${i}00`, `#${themes[i - 1]}`);
    }
  }

  getCurrentStatus(): string {
    return this.userStatus.getValue();
  }

  setUserStatus(status: string) {
    this.userStatus.next(status);
  }

  setSupportConfig(support: any) {
    if (!support) {
      return;
    }

    this.setConfig('support.src', this.setUrl(support.src, support.secure));
    this.setConfig('support.jwtKey', support.jwtKey);
    this.setConfig('support.product', support.product);
    this.setConfig('support.apiUrl', this.setUrl(support.apiUrl, support.secure));
    this.setConfig('support.wsUrl', (support.secure ? 'wss://' : 'ws://') + support.wsUrl);
    this.setConfig('support.requiredTask', support.requiredTask);
  }
}
