import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ConfigService } from '../utils/config.service';

@Injectable()
export class TenantService {

  private service = 'tenant-http';
  private urlTenantHostnameV1 = '/v1/hostnames';

  constructor(
    private http: HttpClient,
    private router: Router,
    private configService: ConfigService,
  ) {
  }

  lookup(origin: string): Observable<any> {
    // setup monolith
    if (origin !== '') {
      let cleanOrigin = origin.replace(/^https?:\/\//, '');
      this.configService.setClientHostname(cleanOrigin);

      if (cleanOrigin.includes('admission')) {
        cleanOrigin = cleanOrigin.replace('admission', 'api');
      }

      // sebelum set config client url, pastikan untuk tambahin port 4430
      if (cleanOrigin.includes('sokrates.xyz')) {
        cleanOrigin += ':4430';
      }

      this.configService.setClientUrl(cleanOrigin, true);
    }

    origin = encodeURIComponent(origin);
    const url = this.configService.getApiUrl(this.service, `${this.urlTenantHostnameV1}/lookup/${origin}`);
    return this.http.get<any>(url);
  }

  check(fqdn: string): Observable<any> {
    origin = encodeURIComponent(origin);
    const url = this.configService.getApiUrl(this.service, `${this.urlTenantHostnameV1}/${fqdn}`);

    // setup monolith
    if (fqdn !== '') {
      // di microservice, fqdn gk bisa pakai local, jadinya harus set sendiri.
      // yang ada kata-kata client itu buat ke monolith.

      // contoh di local:
      // const splitFqdn = fqdn.split('.');
      // this.configService.setClientUrl(`${splitFqdn[0]}.sokrates.local`, false);
      // this.configService.setClientHostname(`${splitFqdn[0]}.sokrates.local`);

      // aslinya gini (kalau ngepush, ini yang diuncomment):
      this.configService.setClientHostname(fqdn);

      // sebelum set config client url, pastikan untuk tambahin port 4430
      if (fqdn.includes('sokrates.xyz')) {
        fqdn += ':4430';
      }

      this.configService.setClientUrl(fqdn, true);
    }

    return this.http.get<any>(url);
  }

  getTenantSettings(data: any): Observable<any> {
    const url = this.configService.getApiUrl(this.service, '/v1/tenant-settings');
    return this.http.post<any>(url, data);
  }

  getTenantProducts(tenantUuid: string): Observable<any> {
    const url = this.configService.getApiUrl(this.service, '/v1/tenant-products');
    return this.http.get<any>(url, {
      params: {
        tenant_uuid: tenantUuid,
      },
    });
  }

  getSokratesTenantProducts(tenantUuid: string): Observable<any> {
    const url = this.configService.getApiUrl(this.service, '/v1/sokrates-tenant-products');
    return this.http.get<any>(url, {
      params: {
        tenant_uuid: tenantUuid,
      },
    });
  }
}
