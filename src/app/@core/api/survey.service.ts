import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, from } from 'rxjs';
import { switchMap } from 'rxjs/operators';
import { ConfigService } from '../utils/config.service';
import { ApiModel } from '../data/api';
import { ApiService } from './api.service';
import {SurveyModel} from '../data/survey';
import { AuthService } from './auth.service';

@Injectable()
export class SurveyService {
  // Eko 23 May 23, sejak lambda function untuk api survey yang diakses dari sokrates next
  // dipindah ke api-tenant, maka endpoint di bawah ini dirubah
  // yang sebelumnya private service = 'survey/api';
  // menjadi private service = 'survey/api-tenant';
  private service = 'survey/api-tenant';

  constructor(
    private http: HttpClient,
    private router: Router,
    private configService: ConfigService,
    private apiService: ApiService,
    private authService: AuthService,
  ) {}

  getYearLevel(schoolLevelId: number): Observable<ApiModel<Array<SurveyModel>>> {
    // return this.apiService.post(this.service, '/v1/survey-get-year-level', schoolLevelId);
    return this.apiService.post(this.service, '/v1/survey-get-year-level', schoolLevelId);
  }

  studentTable(params: any): Observable<ApiModel<Array<SurveyModel>>> {
    return this.apiService.post(this.service, '/v1/survey-get-student', params);
  }

  parentTable(params: any): Observable<ApiModel<Array<SurveyModel>>> {
    return this.apiService.post(this.service, '/v1/survey-get-parent', params);
  }

  staffTable(params: any): Observable<ApiModel<Array<SurveyModel>>> {
    return this.apiService.post(this.service, '/v1/survey-get-staff', params);
  }

  surveyDelete(surveyId: number): Observable<ApiModel<SurveyModel>> {
    return this.apiService.delete(this.service, `/v1/survey-delete/${surveyId}`);
  }

  surveyList(params: any, real: boolean = false): Observable<ApiModel<SurveyModel[]>> {
    return this.apiService.get(this.service, '/v1/survey-list', params, true, real);
  }

  surveyAdd(data): Observable<ApiModel<any>> {
    return this.apiService.put(this.service, '/v1/survey-add', data);
  }

  surveyDetail(survey_id: number, params: any = null): Observable<ApiModel<SurveyModel>> {
    return this.apiService.post(this.service, `/v1/survey-get/${survey_id}`, params);
  }

  studentDetail(survey_id: number, params: any): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, `/v1/survey-student-detail/${survey_id}`, params);
  }

  parentDetail(survey_id: number, params: any): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, `/v1/survey-parent-detail/${survey_id}`, params);
  }

  staffDetail(survey_id: number, params: any): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, `/v1/survey-staff-detail/${survey_id}`, params);
  }

  surveyEdit(survey_id: number, data): Observable<ApiModel<any>> {
    return this.apiService.patch(this.service, `/v1/survey-edit/${survey_id}`, data);
  }

  surveyDeleteUser(user_id: number): Observable<ApiModel<any>> {
    return this.apiService.delete(this.service, `/v1/survey-delete-user/${user_id}`);
  }

  checkSurvey(): Observable<any> {
    const requestUrl = this.configService.getConfig('client.url') + '/customer/survey/check';

    return from(this.authService.httpOptionWithToken())
      .pipe(
        switchMap(options => this.http.get<any>(requestUrl, options)),
      );
  }

  checkSurveyMicroService(productId?: number): Observable<any> {
    const requestUrl = this.configService.getConfig('api.url') + '/survey-http/api/v2/survey/monolit';

    let params = new HttpParams();
    if (productId !== undefined && productId !== null) {
      params = params.set('product_id', productId.toString());
    }

    return from(this.authService.httpOptionWithToken())
      .pipe(
        switchMap(options => {
          // Merge params dengan httpOptionWithToken
          const mergedOptions = {
            ...options,
            params: params.keys().length > 0 ? params : (options.params || new HttpParams()),
          };

          return this.http.get<any>(requestUrl, mergedOptions);
        }),
      );
  }

  surveySubmitAnswer(params: any): Observable<ApiModel<any>> {
    return this.apiService.put(this.service, `/v1/survey-answer`, params);
  }
}
