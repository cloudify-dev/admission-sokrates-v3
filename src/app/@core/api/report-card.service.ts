import {Injectable} from '@angular/core';
import {Router} from '@angular/router';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {ConfigService} from '../utils/config.service';
import {ApiModel} from '../data/api';
import {ApiService} from './api.service';
import {TeacherListAttendanceData} from '../data/teacher-list-attendance';
import { saveAs } from 'file-saver';
import { map } from 'rxjs/operators';

@Injectable()
export class ReportCardService {

  private service = 'report-card';

  constructor(
    private http: HttpClient,
    private router: Router,
    private configService: ConfigService,
    private apiService: ApiService,
  ) {
  }

  getDataReportCardSettingMaster(): any {
    return this.apiService.get(this.service,
        '/v1/report-card-setting/master/list');
    // return this.http.get<any>('http://localhost:3000/report-card/v1/report-card-setting/master/list');
  }

  createDataReportCardSetting(params: any) {
    return this.apiService.post(this.service,
        '/v1/report-card-setting/create', params);
    // return this.http.post<any>('http://localhost:3000/report-card/v1/report-card-setting/create', params);
  }

  getDataReportCardSetting(academicYear: number, periodId: number, schoolLevelId, schoolLocationId, reportCard: string): any {
    return this.apiService.get(
        this.service,
        '/v1/report-card-setting/list/' +
        academicYear + '/' + periodId + '/' + schoolLevelId + '/' + schoolLocationId + '/' + reportCard);
    // return this.http.get<any>(
    // 'http://localhost:3000/report-card/v1/report-card-setting/list/'
    // + academicCalendarId + '/' + schoolLevelRelationId + '/' + reportCard);
  }

  getDataReportCardSettingById(reportCardSettingId: number, type: string): any {
    return this.apiService.get(this.service,
        '/v1/report-card-setting/detail/' + reportCardSettingId + '/' + type);
    // return this.http.get<any>('http://localhost:3000/report-card//v1/report-card-setting/detail/' + reportCardSettingId + '/' + type);
  }

  updateDataReportCardSetting(params: any) {
    return this.apiService.put(this.service,
        '/v1/report-card-setting/update', params);
    // return this.http.post<any>('http://localhost:3000/report-card/v1/report-card-setting/update', params);
  }

  deleteDataReportCardSetting(id: number): any {
    return this.apiService.delete(this.service,
        '/v1/report-card-setting/delete/' + id);
    // return this.http.delete<any>('http://localhost:3000/report-card/v1/report-card-setting/delete/' + id);
  }

  generate(classId: any, studentId: any, status: any): any {
    return this.apiService.get(this.service,
        '/v1/generate/' + classId + '/' + studentId + '/' + status);
    // return this.http.get<any>('http://localhost:3000/report-card/v1/generate/single');
  }

  reportAdditionalCategoryList(params: any, real: boolean = false): Observable<ApiModel<any[]>> {
    return this.apiService.get(this.service, '/v1/additional/report-additional-categories', params, true, real);
  }

  reportAdditionalCategorySelect(params: any): Observable<ApiModel<any[]>> {
    return this.apiService.get(this.service, '/v1/additional/report-additional-categories/select', params);
  }

  reportAdditionalCategoryDetail(id: number): Observable<any> {
    return this.apiService.get(this.service, `/v1/additional/report-additional-categories/${id}`);
  }

  reportAdditionalCategorySave(data: any): Observable<any> {
    return this.apiService.put(this.service, '/v1/additional/report-additional-categories', data);
  }

  reportAdditionalCategoryAddExisting(data: any): Observable<any> {
    return this.apiService.put(this.service, '/v1/additional/report-additional-categories/add-existing', data);
  }

  reportAdditionalCategoryUpdate(id: number, data: any): Observable<any> {
    return this.apiService.patch(this.service, `/v1/additional/report-additional-categories/${id}`, data);
  }

  reportAdditionalCategoryDelete(id: number): Observable<any> {
    return this.apiService.delete(this.service, `/v1/additional/report-additional-categories/${id}`);
  }

  reportAdditionalDetailList(params: any, real: boolean = false): Observable<ApiModel<any[]>> {
    return this.apiService.get(this.service, '/v1/additional/report-additional-details', params, true, real);
  }

  reportAdditionalDetailDetail(id: number): Observable<any> {
    return this.apiService.get(this.service, `/v1/additional/report-additional-details/${id}`);
  }

  reportAdditionalDetailSave(data: any): Observable<any> {
    return this.apiService.put(this.service, '/v1/additional/report-additional-details', data);
  }

  reportAdditionalDetailUpdate(id: number, data: any): Observable<any> {
    return this.apiService.patch(this.service, `/v1/additional/report-additional-details/${id}`, data);
  }

  reportAdditionalDetailDelete(id: number): Observable<any> {
    return this.apiService.delete(this.service, `/v1/additional/report-additional-details/${id}`);
  }

  reportAdditionalDataList(id: number, data: any): Observable<any> {
    return this.apiService.get(this.service, `/v1/additional/report-additional-datas/${id}`, data);
  }

  reportAdditionalDataUpdate(id: number, data: any): Observable<any> {
    return this.apiService.patch(this.service, `/v1/additional/report-additional-datas/${id}`, data);
  }

  reportAdditionalDetailSelect(params: any): Observable<ApiModel<Array<any>>> {
    return this.apiService.get(this.service, '/v1/additional/report-additional-details/select', params);
  }
}
