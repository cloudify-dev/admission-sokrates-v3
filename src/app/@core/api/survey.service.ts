import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ConfigService } from '../utils/config.service';
import { ApiModel } from '../data/api';
import { ApiService } from './api.service';
import {SurveyModel} from '../data/survey';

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

  checkSurvey(params: any): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, `/v1/survey`, params);
  }

  surveySubmitAnswer(params: any): Observable<ApiModel<any>> {
    return this.apiService.put(this.service, `/v1/survey-answer`, params);
  }
}
