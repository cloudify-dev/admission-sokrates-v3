import {Injectable} from '@angular/core';
import {Router} from '@angular/router';
import {HttpClient, HttpParams} from '@angular/common/http';
import {Observable} from 'rxjs';
import {ConfigService} from '../utils/config.service';
import {ApiModel} from '../data/api';
import {ApiService} from './api.service';
import {TeacherListAttendanceData} from '../data/teacher-list-attendance';
import { saveAs } from 'file-saver';
import { map } from 'rxjs/operators';

@Injectable()
export class PaymentCategoryService {

  private service = 'finance';

  constructor(
    private http: HttpClient,
    private router: Router,
    private configService: ConfigService,
    private apiService: ApiService,
  ) {
  }

  getDataPaymentCategorySettingMaster(params: any): any {
    return this.apiService.get(this.service,
        '/api/v1/payment-category-setting/master/list', params);
    // return this.http.get<any>('http://localhost:3000/finance/api/v1/payment-category-setting/master/list', {params});
  }

  createDataPaymentCategorySetting(params: any) {
    return this.apiService.post(this.service,
        '/api/v1/payment-category-setting/create', params);
    // return this.http.post<any>('http://localhost:3000/finance/api/v1/payment-category-setting/create', params);
  }

  getDataPaymentCategorySetting(academicYear: number, periodId: number, schoolLevelId, schoolLocationId, paymentCategory: string): any {
    return this.apiService.get(
        this.service,
        '/v1/payment-category-setting/list/' +
        academicYear + '/' + periodId + '/' + schoolLevelId + '/' + schoolLocationId + '/' + paymentCategory);
    // return this.http.get<any>(
    // 'http://localhost:3000/payment-category/v1/payment-category-setting/list/'
    // + academicCalendarId + '/' + schoolLevelRelationId + '/' + paymentCategory);
  }

  getSchoolFeePaymentCategorySetting(): any {
    return this.apiService.get(this.service,
        '/api/v1/payment-category-setting/school-fee/list');
    // return this.http.get<any>('http://localhost:3000/finance/api/v1/payment-category-setting/school-fee/list');
  }

  getAdmissionPaymentCategorySetting(): any {
    return this.apiService.get(this.service,
        '/api/v1/payment-category-setting/admission/list');
    // return this.http.get<any>('http://localhost:3000/finance/api/v1/payment-category-setting/admission/list');
  }

  getDataPaymentCategorySettingById(paymentCategorySettingId: number): any {
    return this.apiService.get(this.service,
        '/api/v1/payment-category-setting/detail/' + paymentCategorySettingId);
    // return this.http.get<any>('http://localhost:3000/finance/api/v1/payment-category-setting/detail/' + paymentCategorySettingId);
  }

  updateDataPaymentCategorySetting(params: any) {
    return this.apiService.patch(this.service,
        '/api/v1/payment-category-setting/update', params);
    // return this.http.patch<any>('http://localhost:3000/finance/api/v1/payment-category-setting/update', params);
  }

  deleteDataPaymentCategorySetting(id: number): any {
    return this.apiService.delete(this.service,
        '/api/v1/payment-category-setting/delete/' + id);
    // return this.http.delete<any>('http://localhost:3000/finance/api/v1/payment-category-setting/delete/' + id);
  }

  getPaymentSourceList(): any {
    return this.apiService.get(this.service,
      '/api/v1/payment-source/master/list');
  }
}
