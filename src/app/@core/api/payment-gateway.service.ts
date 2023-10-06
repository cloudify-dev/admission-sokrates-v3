import {Injectable, Inject} from '@angular/core';
import {Router} from '@angular/router';
import { DOCUMENT } from '@angular/common';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {ConfigService} from '../utils/config.service';
import {ApiModel} from '../data/api';
import {ApiService} from './api.service';
import {TeacherListAttendanceData} from '../data/teacher-list-attendance';
import { saveAs } from 'file-saver';
import { map } from 'rxjs/operators';

@Injectable(
  {
    providedIn: 'root',
  },
)

export class PaymentGatewayService {

  private service = 'finance';

  constructor(
    @Inject(DOCUMENT)
    private document: Document,
    private http: HttpClient,
    private router: Router,
    private configService: ConfigService,
    private apiService: ApiService,
  ) {
  }

  integrations() {
    return this.apiService.get(this.service,
      '/api/v1/integrations');
    // return this.http.get<any>('http://localhost:3000/finance/api/v1/integrations');
  }

  integrationDetail(code: string) {
    return this.apiService.get(this.service,
      `/api/v1/integrations/${code}`);
    // return this.http.get<any>(`http://localhost:3000/finance/api/v1/integrations/${code}`);
  }

  integrationEdit(code: string, schoolLocationId: string, categoryId: string) {
    return this.apiService.get(this.service,
      `/api/v1/integrations/${code}/${schoolLocationId}/${categoryId}`);
    // return this.http.get<any>(`http://localhost:3000/finance/api/v1/integrations/${code}/${schoolLocationId}/${categoryId}`);
  }

  integrationUpdate(code: string, data: any): Observable<any> {
    return this.apiService.post(this.service,
      `/api/v1/integrations/${code}`, data);
    // return this.http.post<any>(`http://localhost:3000/finance/api/v1/integrations/${code}`, data);
  }

  integrationSettingUpdate(code: string, schoolLocationId: string, categoryId: string, data: any): Observable<any> {
    return this.apiService.post(this.service,
      `/api/v1/integrations-setting/${code}/${schoolLocationId}/${categoryId}`, data);
    // return this.http.post<any>(`http://localhost:3000/finance/api/v1/integrations-setting/${code}/${schoolLocationId}/${categoryId}`, data);
  }

  integrationCreate(code: string, data: any): Observable<any> {
    return this.apiService.post(this.service,
      `/api/v1/integrations/${code}/create`, data);
    // return this.http.post<any>(`http://localhost:3000/finance/api/v1/integrations/${code}/create`, data);
  }

  integrationDelete(code: string, schoolLocationId: string, categoryId: string): Observable<any> {
    return this.apiService.delete(this.service,
      `/api/v1/integrations/${code}/delete/${schoolLocationId}/${categoryId}`);
    // return this.http.delete<any>(`http://localhost:3000/finance/api/v1/integrations/${code}/delete/${schoolLocationId}/${categoryId}`);
  }


}
