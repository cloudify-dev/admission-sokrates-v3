import {EventEmitter, Injectable} from '@angular/core';
import {Router} from '@angular/router';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {ConfigService} from '../utils/config.service';
import {ApiModel} from '../data/api';
import {ApiService} from './api.service';
import {LocalStorageService} from '../utils/local-storage.service';

@Injectable()
export class SettingService {

  private service = 'setting';

  constructor(
    private http: HttpClient,
    private router: Router,
    private configService: ConfigService,
    private apiService: ApiService,
  ) {}

  approverAdd(data): Observable<ApiModel<any>> {
    return this.apiService.put(this.service, '/v1/approveSetups', data);
  }

  approverDetail(approverId: number) {
    return this.apiService.get(this.service, `/v1/approverSetups/${approverId}`);
  }

  approverEdit(data, approverId: number) {
    return this.apiService.patch(this.service, `/v1/approverSetups/${approverId}`, data);
  }

  periodList(): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, `/api/v1/period-setup`);
  }
  periodSetupList(params: any, real: boolean = false): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, `/api/v1/period-setup-settings`,  params, true, real);
  }
  periodSetupAdd(body): Observable<ApiModel<any>> {
    return this.apiService.put(this.service, `/api/v1/period-setup-settings`, body);
  }
  periodSetupDelete(id: number): Observable<ApiModel<any>> {
    return this.apiService.delete(this.service, `/api/v1/period-setup-settings/${id}`);
  }
  periodSetupDetail(id: number): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, `/api/v1/period-setup-settings/${id}`);
  }
  periodSetupEdit(id: number, body): Observable<ApiModel<any>> {
    return this.apiService.patch(this.service, `/api/v1/period-setup-settings/${id}`, body);
  }
  approverSetupList(body): Observable<ApiModel<any[]>> {
    let apiString = '/api/v1/approver-setup?';
    for (const keys of Object.keys(body)) {
      if (body[keys] === null || body[keys] === undefined || body[keys] === '' ) continue;
      apiString = apiString + `${keys}=${body[keys]}&`;
    }
    return this.apiService.get(this.service, apiString);
  }

  approverSetupDelete(approver_setup_setting_id: number):  Observable<ApiModel<any>> {
    return this.apiService.delete(this.service, `/api/v1/approver-setup/${approver_setup_setting_id}`);
  }

  approverList(): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, '/api/v1/approver-list');
  }
  approverSetupAdd(body: any): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, '/api/v1/approver-setup', body);
  }
  approverSetupDetail(approver_setup_setting_id: number):  Observable<ApiModel<any>> {
    return this.apiService.get(this.service, `/api/v1/approver-setup/${approver_setup_setting_id}`);
  }
  approverSetupEdit(body: any, approver_setup_setting_id: number): Observable<ApiModel<any>> {
    return this.apiService.patch(this.service, `/api/v1/approver-setup/${approver_setup_setting_id}`, body);
  }
}
