import {Injectable} from '@angular/core';
import {Router} from '@angular/router';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {ConfigService} from '../utils/config.service';
import {ApiModel} from '../data/api';
import {LocalStorageService} from '../utils/local-storage.service';
import {ApiService} from './api.service';

@Injectable({
  providedIn: 'root',
})
export class ScheduleService {

  private service = 'schedule-http';
  private urlVersion = '/v2';

  constructor(
    private http: HttpClient,
    private router: Router,
    private configService: ConfigService,
    private localStorageService: LocalStorageService,
    private apiService: ApiService,
  ) {
  }

  getSchedulesPaged(params: any, real: boolean = false): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, `/api${this.urlVersion}/schedules/paged`, params, true, real);
  }

  getSchedules(params: any): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, `/api${this.urlVersion}/schedules`, params);
  }

  getWeeklyScheduleDetail(params: any): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, `/api${this.urlVersion}/schedules/weekly`, params);
  }

  exportToExcelSchedule(params: any) {
    return this.apiService.get(this.service, `/api${this.urlVersion}/schedules/export-excel`, params, true, false, {
      responseType: 'blob',
    });
  }

  createWeeklySchedule(params: any): Observable<ApiModel<any>> {
    return this.apiService.put(this.service, `/api${this.urlVersion}/schedules/weekly`, params);
  }

  updateWeeklySchedule(params: any): Observable<ApiModel<any>> {
    return this.apiService.patch(this.service, `/api${this.urlVersion}/schedules/weekly`, params);
  }

  getScheduleDetail(id: string, params: any): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, `/api${this.urlVersion}/schedules/${id}`, params);
  }

  createSchedule(params: any): Observable<ApiModel<any>> {
    return this.apiService.put(this.service, `/api${this.urlVersion}/schedules`, params);
  }

  updateSchedule(params: any): Observable<ApiModel<any>> {
    return this.apiService.patch(this.service, `/api${this.urlVersion}/schedules`, params);
  }

  deleteSchedule(sk: any): Observable<ApiModel<any>> {
    return this.apiService.delete(this.service, `/api${this.urlVersion}/schedules/${sk}`);
  }

}
