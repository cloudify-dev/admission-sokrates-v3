import {Injectable} from '@angular/core';
import {Router} from '@angular/router';
import {HttpClient, HttpHeaders} from '@angular/common/http';
import {Observable} from 'rxjs';
import {ConfigService} from '../utils/config.service';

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
    origin = encodeURIComponent(origin);
    const url = this.configService.getApiUrl(this.service, `${this.urlTenantHostnameV1}/lookup/${origin}`);
    return this.http.get<any>(url);
  }

  check(fqdn: string): Observable<any> {
    origin = encodeURIComponent(origin);
    const url = this.configService.getApiUrl(this.service, `${this.urlTenantHostnameV1}/${fqdn}`);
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
