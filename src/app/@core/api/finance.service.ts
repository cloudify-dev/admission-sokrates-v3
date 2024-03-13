import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Router} from '@angular/router';
import {ConfigService} from '../utils/config.service';
import {ApiService} from './api.service';
import {SettingSchoolFee, SettingSchoolFeeDataBase} from '../data/settingSchoolFee';
import {Observable} from 'rxjs';
import {ApiModel} from '../data/api';

@Injectable()
export class FinanceService {
  private service = 'finance';
  private urlTenantHostnameV1 = '/v1';

  constructor(
    private http: HttpClient,
    private router: Router,
    private configService: ConfigService,
    private apiService: ApiService,
  ) {
  }

  categoryList(): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, `/api/v1/setting-school-fee/category-list`);
  }
  statusList(): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, `/api/v1/setting-school-fee/status-list`);
  }
  addSettingSchoolFee(params: SettingSchoolFee): Observable<ApiModel<SettingSchoolFeeDataBase[]>> {
    return this.apiService.put(this.service, `/api/v1/setting-school-fees`, params);
  }

  listSettingSchoolFee(body): Observable<ApiModel<any[]>> {
    let apiString = '/api/v1/setting-school-fees?';
    for (const keys of Object.keys(body)) {
      if (body[keys] === null || body[keys] === undefined || body[keys] === '' ) continue;
      apiString = apiString + `${keys}=${body[keys]}&`;
    }
    return this.apiService.get(this.service, apiString);
  }

  deleteAll(body): Observable<ApiModel<any[]>> {
    return this.apiService.post(this.service, `/api/v1/setting-school-fees/delete-all`, body);
  }

  deleteSettingSchoolFee(ID: number): Observable<ApiModel<any>> {
    return this.apiService.delete(this.service, `/api/v1/setting-school-fees/${ID}`);
  }

  detailSettingSchoolFee(ID: number): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, `/api/v1/setting-school-fees/${ID}`);
  }

  editSettingSchoolFee(ID: number, body: any): Observable<ApiModel<any>> {
    return this.apiService.patch(this.service, `/api/v1/setting-school-fees/${ID}`, body);
  }

  editAll(body: any): Observable<ApiModel<any>> {
    return this.apiService.patch(this.service, `/api/v1/setting-school-fees/edit-all/`, body);
  }

  approveAll(body: any): Observable<ApiModel<any>> {
    return this.apiService.patch(this.service, '/api/v1/school-fee-approval', body);
  }

  listSchoolFeeApproval(body): Observable<ApiModel<any[]>> {
    let apiString = '/api/v1/school-fee-approvals?';
    for (const keys of Object.keys(body)) {
      if (body[keys] === null || body[keys] === undefined || body[keys] === '' ) continue;
      apiString = apiString + `${keys}=${body[keys]}&`;
    }
    return this.apiService.get(this.service, apiString);
  }

  approve(body: any): Observable<ApiModel<any>> {
    return this.apiService.patch(this.service, '/api/v1/school-fee-approvals/approve', body);
  }

  reject(body: any): Observable<ApiModel<any>> {
    return this.apiService.patch(this.service, '/api/v1/school-fee-approvals/reject', body);
  }

  listSchoolFeeTransaction(body): Observable<ApiModel<any[]>> {
    let apiString = '/api/v1/school-fee-transactions?';
    for (const keys of Object.keys(body)) {
      if (body[keys] === null || body[keys] === undefined || body[keys] === '' ) continue;
      apiString = apiString + `${keys}=${body[keys]}&`;
    }
    return this.apiService.get(this.service, apiString);
  }

  addSchoolFeeTransaction(body: any): Observable<ApiModel<any>> {
    return this.apiService.put(this.service, '/api/v1/school-fee-transactions', body);
  }

  schoolFeeTransactionExportExcel(body: any) {
    let apiString = '/api/v1/excel-school-fee-transaction?';
    for (const keys of Object.keys(body)) {
      if (body[keys] === null || body[keys] === undefined || body[keys] === '' ) continue;
      apiString = apiString + `${keys}=${body[keys]}&`;
    }
    return this.apiService.get(this.service, apiString, null, true, false, {responseType: 'blob'});
  }

  detailSchoolFeeTransaction(ID: number): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, `/api/v1/school-fee-transactions/${ID}`);
  }

  addReceipt(body: any): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, '/api/v1/HALO', body);
  }

  editSchoolFeeTransaction(body: any): Observable<ApiModel<any>> {
    return this.apiService.patch(this.service, '/api/v1/school-fee-transactions', body);
  }

  listSchoolFeeReportByRange(body): Observable<ApiModel<any[]>> {
    let apiString = '/api/v1/school-fee-report/by-range?';
    for (const keys of Object.keys(body)) {
      if (body[keys] === null || body[keys] === undefined || body[keys] === '' ) continue;
      apiString = apiString + `${keys}=${body[keys]}&`;
    }
    return this.apiService.get(this.service, apiString);
  }

  schoolFeeReportByRangeExportExcel(body: any) {
    let apiString = '/api/v1/school-fee-report/by-range/excel?';
    for (const keys of Object.keys(body)) {
      if (body[keys] === null || body[keys] === undefined || body[keys] === '' ) continue;
      apiString = apiString + `${keys}=${body[keys]}&`;
    }
    return this.apiService.get(this.service, apiString, null, true, false, {responseType: 'blob'});
  }

  listSchoolFeeReport(body): Observable<ApiModel<any[]>> {
    let apiString = '/api/v1/school-fee-reports?';
    for (const keys of Object.keys(body)) {
      if (body[keys] === null || body[keys] === undefined || body[keys] === '' ) continue;
      apiString = apiString + `${keys}=${body[keys]}&`;
    }
    return this.apiService.get(this.service, apiString);
  }

  detailSchoolFeeReport(body): Observable<ApiModel<any[]>> {
    let apiString = '/api/v1/school-fee-report?';
    for (const keys of Object.keys(body)) {
      if (body[keys] === null || body[keys] === undefined || body[keys] === '' ) continue;
      apiString = apiString + `${keys}=${body[keys]}&`;
    }
    return this.apiService.get(this.service, apiString);
  }

  schoolFeeReportExcel(body: any) {
    let apiString = '/api/v1/school-fee-report/excel?';
    for (const keys of Object.keys(body)) {
      if (body[keys] === null || body[keys] === undefined || body[keys] === '' ) continue;
      apiString = apiString + `${keys}=${body[keys]}&`;
    }
    return this.apiService.get(this.service, apiString, null, true, false, {responseType: 'blob'});
  }

  // EXPORT SERVICE
  getHTMLtemplate(ID: number): Observable<ApiModel<any>> {
    this.service = 'export-http';
    return this.apiService.get(this.service, `/v2/school-fee-transaction/export-pdf/${ID}`);
  }

  getHTMLDetail(ID: number, body): Observable<ApiModel<any[]>> {
    this.service = 'export-http';
    // const apiString = `/api/v1/school-fee-transaction/html/${ID}`;
    const apiString = `/v2/school-fee-transaction/export-pdf/${ID}`;
    // for (const keys of Object.keys(body)) {
    //   if (body[keys] === null || body[keys] === undefined || body[keys] === '' ) continue;
    //   apiString = apiString + `${keys}=${body[keys]}&`;
    // }
    return this.apiService.post(this.service, apiString, body);
  }

  paymentVirtualAccountSync(body: any): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, '/api/v1/school-fee-transaction/payment/va-sync', body);
    // return this.http.post<any>('http://localhost:3000/finance/api/v1/school-fee-transaction/payment/va-sync', body);
  }

  addMasterDiscount(body: any): Observable<ApiModel<any>> {
    return this.apiService.put(this.service, '/api/v1/admissions/master-discount', body);
    // return this.http.post<any>('http://localhost:3000/finance/api/v1/school-fee-transaction/payment/va-sync', body);
  }
  listMasterDiscount(params: any, real: boolean = false): Observable<ApiModel<Array<any>>> {
    return this.apiService.get(this.service, '/api/v1/admissions/master-discount', params, true, real);
  }

  MasterDiscountDetail(discountId): Observable<ApiModel<Array<any>>> {
    return this.apiService.get(this.service, `/api/v1/admissions/master-discount/${discountId}`);
  }

  MasterDiscountDelete(discountId): Observable<ApiModel<Array<any>>> {
    return this.apiService.delete(this.service, `/api/v1/admissions/master-discount/${discountId}`);
  }

  MasterDiscountUpdate(discountId, data): Observable<ApiModel<Array<any>>> {
    return this.apiService.patch(this.service, `/api/v1/admissions/master-discount/${discountId}`, data);
  }

  admissionDiscountSelectList(): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, '/api/v1/admissions/discounts');
  }
}
