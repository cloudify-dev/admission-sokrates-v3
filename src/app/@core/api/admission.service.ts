import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';
import { ConfigService } from '../utils/config.service';
import { ApiService } from './api.service';
import { Observable, of, throwError } from 'rxjs';
import { ApiModel } from '../data/api';
import { AdmissionBatchModel } from '../data/admission-batch';
import { AdmissionCandidateModel } from '../data/admission-candidate';
import { AdmissionBatchStepModel } from '../data/admission-batch-step';
import { LocalStorageService } from '../utils/local-storage.service';
import { YearLevelModel } from '../data/year-level';
import { YearLevelGroupModel } from '../data/year-level-group';
import { Student } from '../data/student';
import { ReligionModel } from '../data/religion';
import { CountryModel } from '../data/country';
import { NationalityModel } from '../data/nationality';
import { ProvinceModel } from '../data/province';
import { AdmissionAgreementModel } from '../data/admission-agreement';
import { catchError, finalize, shareReplay, tap } from 'rxjs/operators';
import { AuthService } from './auth.service';
import { StudentAdditionalCategoryModel } from '../data/student-addtional-category';
import { MasterDataCacheService } from './master-data-cache.service';

@Injectable({
  providedIn: 'root',
})
export class AdmissionService {
  private service = 'admission-http';
  private urlTenantHostnameV1 = '/v1';
  private batchCopySourcesCache: ApiModel<any[]> = null;
  private batchCopySourcesRequest$: Observable<ApiModel<any[]>> = null;

  constructor(
    private http: HttpClient,
    private router: Router,
    private configService: ConfigService,
    private authService: AuthService,
    private apiService: ApiService,
    private localStorageService: LocalStorageService,
    private masterDataCacheService: MasterDataCacheService,
  ) {}

  /**
   * BATCH [START]
   * @param params
   * @param real
   */

  batchList(params: any, real: boolean = false): Observable<ApiModel<AdmissionBatchModel[]>> {
    return this.apiService.get(this.service, '/v1/batches', params, true, real);
  }

  batchCreate(data: any): Observable<ApiModel<any>> {
    return this.apiService.put(this.service, '/v1/batches', data);
  }

  batchBulkCreate(data: any): Observable<ApiModel<any>> {
    return this.apiService.put(this.service, '/v1/batches/bulk', data);
  }

  batchCopySources(data: any = {}, useCache: boolean = false): Observable<ApiModel<any[]>> {
    if (useCache && this.batchCopySourcesCache) {
      return of(this.batchCopySourcesCache);
    }

    if (useCache && this.batchCopySourcesRequest$) {
      return this.batchCopySourcesRequest$;
    }

    const request$ = this.apiService.post(this.service, '/v1/batches/copy-sources', data).pipe(
      tap((response: ApiModel<any[]>) => {
        if (useCache && response && response.status) {
          this.batchCopySourcesCache = response;
        }
      }),
      finalize(() => {
        if (useCache) {
          this.batchCopySourcesRequest$ = null;
        }
      }),
      shareReplay(1),
    );

    if (useCache) {
      this.batchCopySourcesRequest$ = request$;
    }

    return request$;
  }

  clearBatchCopySourcesCache(): void {
    this.batchCopySourcesCache = null;
    this.batchCopySourcesRequest$ = null;
  }

  batchDetail(batchId: number): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, `/v1/batches/${batchId}`);
  }

  batchUpdate(batchId: number, data: AdmissionBatchModel): Observable<ApiModel<any>> {
    return this.apiService.patch(this.service, `/v1/batches/${batchId}`, data);
  }

  batchFiltered(params: any): Observable<ApiModel<AdmissionBatchModel[]>> {
    return this.apiService.post(this.service, '/v1/batches/filtered', params);
  }

  batchAuthlessFiltered(params: any): Observable<ApiModel<AdmissionBatchModel[]>> {
    const url = this.configService.getApiUrl(this.service, '/authless/v1/batches/filtered');
    return this.http.post<any>(url, params);
  }

  batchDelete(batchId: number): Observable<ApiModel<AdmissionBatchModel>> {
    return this.apiService.delete(this.service, `/v1/batches/${batchId}`);
  }

  batchSteps(params: any, real: boolean = false): Observable<ApiModel<AdmissionBatchStepModel[]>> {
    return this.apiService.get(this.service, '/v1/batches/step', params, true, real);
  }

  batchInternal(params: any): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, '/v1/batches/internal', params);
  }

  batchesFeeRelations(params: { ids: number[] }): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, '/v1/fee-relations/by-batch', params);
  }

  studentInternal(params: any): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, '/v1/students/internal', params);
  }

  getAvailableBatchInternalParent(body: any): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, '/v1/batches/student-internal/parent/available-batch', body);
  }

  /**
   * BATCH [END]
   * @param params
   * @param real
   */

  /**
   * CANDIDATE [START]
   */

  candidateCheckSiblings(candidateId: number): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, `/v1/candidates/${candidateId}/check-siblings`);
  }

  candidateList(params: any, real: boolean = false): Observable<ApiModel<AdmissionCandidateModel[]>> {
    return this.apiService.get(this.service, '/v1/candidates', params, true, real);
  }

  candidateListV2(params: any, real: boolean = false): Observable<ApiModel<AdmissionCandidateModel[]>> {
    return this.apiService.get(this.service, '/v1/candidates-v2', params, true, real);
  }

  candidateDetail(candidateId: number): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, `/v1/candidates/${candidateId}`);
  }

  candidateDiscountDetails(candidateId: number): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, `/v1/candidates/${candidateId}/discounts`);
  }

  candidateDiscountCreate(body: any): Observable<ApiModel<any>> {
    return this.apiService.put(this.service, `/v1/candidates/discounts`, body);
  }

  candidateFeeDiscountCreate(body: any): Observable<ApiModel<any>> {
    return this.apiService.put(this.service, `/v1/candidates/fee-discounts`, body);
  }

  candidateFeeDiscountCreateV2(body: any): Observable<ApiModel<any>> {
    return this.apiService.put(this.service, `/v1/candidates/fee-discounts-v2`, body);
  }

  candidateFeeDiscountApproval(body: any): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, `/v1/candidates/fee-discounts-approval`, body);
  }

  candidateFeeDiscountApprovalV2(body: any): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, `/v1/candidates/fee-discounts-approval-v2`, body);
  }

  candidateMe(): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, '/v1/candidates/me');
  }

  parentCandidateMe(): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, '/v1/candidates/parent/me');
  }

  getCandidateChildren(data: any): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, '/v1/candidates/check-children', data);
  }

  candidateInternalCreate(data: any): Observable<ApiModel<any>> {
    return this.apiService.put(this.service, '/v1/candidates/registration/internal', data);
  }

  async candidateInternalCreateMonolith(data: any): Promise<Observable<any>> {
    const url = this.configService.getClientUrl().concat(`/customer/admission/registration/internal`);
    return this.postMonolith(url, data);
  }

  candidateExternalCreate(data: AdmissionCandidateModel): Observable<ApiModel<any>> {
    return this.apiService.put(this.service, '/v1/candidates/registration/external', data);
  }

  async candidateExternalCreateMonolith(data: any): Promise<Observable<any>> {
    const url = this.configService.getClientUrl().concat(`/customer/admission/registration/external`);
    return this.postMonolith(url, data);
  }

  candidateExternalParentCreate(data: AdmissionCandidateModel): Observable<ApiModel<any>> {
    return this.apiService.put(this.service, '/v1/candidates/registration/external/parent', data);
  }

  async candidateExternalParentCreateMonolith(data: any): Promise<Observable<any>> {
    const url = this.configService.getClientUrl().concat(`/customer/admission/registration/external/parent`);
    return this.postMonolith(url, data);
  }

  /** Upload external candidates: same endpoint the Luckysheet upload (candidate-new.html) posts to. */
  async candidateExternalUploadMonolith(data: any): Promise<Observable<any>> {
    const url = this.configService.getClientUrl().concat(`/customer/admission/registration/external/upload`);
    return this.postMonolith(url, data);
  }

  candidateExternalRegisterPpdbCreate(data: any): Observable<ApiModel<any>> {
    return this.apiService.put(this.service, '/v1/candidates/registration/external/register-ppdb', data);
  }

  candidateExternalRegisterCandidateRole(data: any): Observable<ApiModel<any>> {
    return this.apiService.put(this.service, '/v1/candidates/registration/external/register-candidate-role', data);
  }

  checkParticipant(batchId: number): Observable<ApiModel<any[]>> {
    return this.apiService.get(this.service, `/v1/candidates/check-participant/${batchId}`);
  }

  candidateUpdate(candidateId: number, data): Observable<ApiModel<any>> {
    return this.apiService.patch(this.service, `/v1/candidates/${candidateId}`, data);
  }

  candidateParentUpdate(candidateId: number, data): Observable<ApiModel<any>> {
    return this.apiService.patch(this.service, `/v1/candidates/${candidateId}/parents`, data);
  }

  candidateSiblingUpdate(candidateId: number, data): Observable<ApiModel<any>> {
    return this.apiService.patch(this.service, `/v1/candidates/${candidateId}/siblings`, data);
  }

  candidateAchievementUpdate(candidateId: number, data): Observable<ApiModel<any>> {
    return this.apiService.patch(this.service, `/v1/candidates/${candidateId}/achievements`, data);
  }

  candidateExportExcel(params: any): any {
    return this.apiService.get(this.service, '/export/v1/candidates/excel', params, true, false, {
      responseType: 'blob',
    });
  }

  candidateReRegisterExportExcel(params: any): any {
    return this.apiService.get(this.service, '/export/v1/re-register/candidates/excel', params, true, false, {
      responseType: 'blob',
    });
  }

  candidateTestSchedules(candidateId: number): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, `/v1/candidates/${candidateId}/schedules`);
  }

  checkTestResult(candidateId: number): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, `/v1/candidates/${candidateId}/results`);
  }

  reRegisterCandidate(candidateId: number, data: any): Observable<ApiModel<any>> {
    return this.apiService.put(this.service, `/v1/candidates/${candidateId}/re-register`, data);
  }

  createPaymentGateway(candidateId: number, data: any): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, `/v1/candidates/${candidateId}/paymentGateway/createPayment`, data);
  }

  registrationPaymentStatus(candidateId: number, data: any): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, `/v1/candidates/${candidateId}/paymentGateway/paymentStatus`, data);
  }

  candidateRegistrationPayment(candidateId: number): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, `/v1/candidates/${candidateId}/payments/registration`);
  }

  submitRegistrationPayment(candidateId: number, data: any): Observable<ApiModel<any>> {
    return this.apiService.put(this.service, `/v1/candidates/${candidateId}/payments/registration`, data);
  }

  candidateFeeRelation(candidateId: number, discount = null, query = null): Observable<ApiModel<any>> {
    let queryConcat = null;

    if (!query) {
      queryConcat = {
        ...discount,
      };
    } else {
      queryConcat = {
        ...discount,
        ...query,
      };
    }

    return this.apiService.get(this.service, `/v1/candidates/${candidateId}/payments/fee-relation`, queryConcat);
  }

  candidateFeeRelationV2(candidateId: number, discount = null, query = null): Observable<ApiModel<any>> {
    let queryConcat = null;

    if (!query) {
      queryConcat = {
        ...discount,
      };
    } else {
      queryConcat = {
        ...discount,
        ...query,
      };
    }

    return this.apiService.get(this.service, `/v1/candidates/${candidateId}/payments/fee-relation-v2`, queryConcat);
  }

  candidateFinalPayment(candidateId: number, body: any): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, `/v1/candidates/${candidateId}/payments/final`, body);
  }

  candidateFinalPaymentV2(candidateId: number, body: any): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, `/v1/candidates/${candidateId}/payments/final-v2`, body);
  }

  candidatePaymentDetail(candidateId: number): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, `/v1/candidates/${candidateId}/payments`);
  }

  candidatePaymentDetailV2(candidateId: number): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, `/v1/candidates/${candidateId}/payments-v2`);
  }

  // all candidates
  candidatesPaymentDetail(params: any, real: boolean = false): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, '/v1/fee-relations/paginated', params, true, real);
  }

  submitFinalPayment(candidateId: number, data: any): Observable<ApiModel<any>> {
    return this.apiService.put(this.service, `/v1/candidates/${candidateId}/payments/final`, data);
  }

  createFinalPaymentGateway(candidateId: number, data: any): Observable<ApiModel<any>> {
    return this.apiService.put(this.service, `/v1/candidates/${candidateId}/paymentGateway/createFinalPayment`, data);
  }

  getPreSignedUrlPaymentSlip(candidateId: number, data: any): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, `/v1/candidates/${candidateId}/payments/slip`, data);
  }

  candidateFiles(candidateId: number): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, `/v1/candidates/${candidateId}/files`);
  }

  uploadCandidateFiles(candidateId: number, data: any): Observable<ApiModel<any>> {
    return this.apiService.put(this.service, `/v1/candidates/${candidateId}/files`, data);
  }

  deleteCandidateFile(candidateId: number, filesId: number): Observable<ApiModel<any>> {
    return this.apiService.delete(this.service, `/v1/candidates/${candidateId}/files/${filesId}`);
  }

  deleteCandidate(candidateId: number): Observable<ApiModel<any>> {
    return this.apiService.delete(this.service, `/v1/candidates/${candidateId}`);
  }

  cancelCandidate(candidateId: number, data: any = null): Observable<ApiModel<any>> {
    return this.apiService.patch(this.service, `/v1/candidates/${candidateId}/cancel`, data);
  }

  restoreCandidate(candidateId: number): Observable<ApiModel<any>> {
    return this.apiService.patch(this.service, `/v1/candidates/${candidateId}/restore`);
  }

  confirmPayment(candidateId: number, data: any): Observable<ApiModel<any>> {
    return this.apiService.patch(this.service, `/v1/candidates/${candidateId}/payment`, data);
  }

  confirmPaymentV2(candidateId: number, data: any): Observable<ApiModel<any>> {
    return this.apiService.patch(this.service, `/v1/candidates/${candidateId}/payment-v2`, data);
  }

  confirmDiscount(candidateId: number, data: any): Observable<ApiModel<any>> {
    return this.apiService.patch(this.service, `/v1/candidates/${candidateId}/discount/approval`, data);
  }

  resendEmail(candidateId: number, data: any): Observable<ApiModel<any>> {
    return this.apiService.patch(this.service, `/v1/candidates/${candidateId}/resend`, data);
  }

  downloadCandidateProfile(candidateId: number): Observable<any> {
    return this.apiService.get(this.service, `/v1/candidates/${candidateId}/pdf`, null, true, false);
  }

  /** Raw profile PDF (dummy sessions return a generated file; real API returns the file blob). */
  downloadCandidateProfileFile(candidateId: number): Observable<Blob> {
    return this.apiService.get(this.service, `/v1/candidates/${candidateId}/pdf`, null, true, false, {
      responseType: 'blob',
    });
  }

  exportPDFCandidateProfile(candidateId: number, data: any) {
    return this.apiService.postExport(`/admission/candidates/${candidateId}/profile/pdf`, data, {
      responseType: 'blob' as 'json',
    });
  }

  exportPDFCandidateProfileBulkBatch(batchId: number, data: any) {
    return this.apiService.postExport(`/admission/candidates/pdf/bulk/batch/${batchId}`, data, {
      responseType: 'blob' as 'json',
    });
  }

  candidateAllowGenerateNIS(candidateId: number): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, `/v1/candidates/${candidateId}/allowGenerateNis`);
  }

  candidatesAllowGenerateNIS(candidates: any): Observable<ApiModel<any>> {
    return this.apiService.patch(this.service, `/v1/candidates/all/allowGenerateNis`, candidates);
  }

  candidateRegistrationPaymentHistory(candidateId: number): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, `/v1/candidates/${candidateId}/payments/registration/history`);
  }

  candidatesFolderList(): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, `/v1/candidates/folderlist`);
  }

  candidateToggleAllowManualPayment(candidateId: number, data: any): Observable<ApiModel<any>> {
    return this.apiService.patch(this.service, `/v1/candidates/${candidateId}/allow-manual-payment`, data);
  }
  /**
   * CANDIDATE [END]
   */

  /**
   * TEST SCHEDULE [START]
   */

  scheduleList(params: any, real: boolean = false): Observable<ApiModel<Array<any>>> {
    return this.apiService.get(this.service, '/v1/schedules', params, true, real);
  }

  scheduleAdd(params: any): Observable<ApiModel<any>> {
    return this.apiService.put(this.service, '/v1/schedules', params);
  }

  scheduleAddV2(params: any): Observable<ApiModel<any>> {
    return this.apiService.put(this.service, '/v1/schedules-v2', params);
  }

  createQuiz(idx, params: any): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, '/v1/schedules/create_quiz/' + idx, params);
  }

  checkQuiz(idx, params: any): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, '/v1/schedules/check_quiz/' + idx, params);
  }

  getFilteredCopyQuiz(idx, params: any): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, '/v1/schedules/filtered_copy_quiz/' + idx, params);
  }

  editQuiz(idx, params: any): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, '/v1/schedules/edit_quiz/' + idx, params);
  }

  scheduleDetail(id: number): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, `/v1/schedules/${id}`);
  }

  scheduleDelete(id: number): Observable<ApiModel<any>> {
    return this.apiService.delete(this.service, `/v1/schedules/${id}`);
  }

  scheduleUpdate(id: number, params: any): Observable<ApiModel<any>> {
    return this.apiService.patch(this.service, `/v1/schedules/${id}`, params);
  }

  scheduleValidateAnnouncement(id: number): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, `/v1/schedules/announcement/${id}`);
  }

  /**
   * TEST SCHEDULE [END]
   */

  /**
   * TEST CRITERIA [START]
   */

  criteriaList(params: any, real: boolean = false): Observable<ApiModel<Array<any>>> {
    return this.apiService.get(this.service, '/v1/criterias', params, true, real);
  }

  criteriaSelect(params: any): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, '/v1/criterias/select', params);
  }

  criteriaAdd(params: any): Observable<ApiModel<any>> {
    return this.apiService.put(this.service, '/v1/criterias', params);
  }

  criteriaDetail(params): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, `/v1/criterias`, params);
  }

  criteriaUpdate(params: any): Observable<ApiModel<any>> {
    return this.apiService.patch(this.service, `/v1/criterias`, params);
  }

  criteriaDelete(id: number): Observable<ApiModel<any>> {
    return this.apiService.delete(this.service, `/v1/criterias/${id}`);
  }

  criteriaAddFromExisting(params: any): Observable<ApiModel<any>> {
    return this.apiService.put(this.service, '/v1/criterias/existing', params);
  }

  criteriaCheck(params: any): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, '/v1/criterias/check', params);
  }

  /**
   * TEST CRITERIA [END]
   */

  /**
   * TEST ATTENDANCE [START]
   */

  testAttendanceList(params: any, real: boolean = false): Observable<ApiModel<Array<any>>> {
    return this.apiService.get(this.service, '/v1/test-attendances', params, true, real);
  }

  /**
   * TEST ATTENDANCE [END]
   */

  /**
   * TEST SCORE [START]
   */

  scoreList(params: any, real: boolean = false): Observable<ApiModel<Array<any>>> {
    return this.apiService.get(this.service, '/v1/scores', params, true, real);
  }

  scoreParticipants(params: any): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, '/v1/scores/participants', params);
  }

  scoreDetail(candidateId: number, scheduleId: number): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, `/v1/scores/${candidateId}/${scheduleId}`);
  }

  saveScore(data: any): Observable<ApiModel<any>> {
    return this.apiService.patch(this.service, '/v1/scores', data);
  }

  lmstScoreSync(params: any): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, '/v1/scores/sync/lms-teacher', params);
  }

  /**
   * TEST SCORE [END]
   */

  /**
   * ASSESSMENT [START]
   */

  assessmentDelete(assessmentId: number): Observable<ApiModel<any>> {
    return this.apiService.delete(this.service, `/v1/assessments/${assessmentId}`);
  }

  assessmentsSelect(params: any): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, '/v1/assessments/select', params);
  }

  /**
   * ASSESSMENT [END]
   */

  candidateFiltered(params: any, real: boolean = false): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, '/v1/candidates/filtered', params, true, real);
  }

  candidateFilteredByStatus(params: any): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, '/v1/candidates/filtered/all', params);
  }

  async candidateGenerateNis(data: any): Promise<Observable<ApiModel<any>>> {
    const token = await this.localStorageService.getItem(ConfigService.localStorage.token_monolith).toPromise();
    // return this.apiService.put(this.service, '/v1/candidates/generate-nis', { payload: data, token_monolith: token }); // api dulu
    return this.apiService.post(this.service, '/v1/candidates/process-batched-nis', data); // api sekarang
    // const url = this.configService.getConfig('api.url').concat(`/${this.service}/v1/candidates/generate-nis`);
    // return this.http.put<any>(url, data, await this.authService.httpOptionWithTokenMonolith());
  }

  async candidateGenerateNisMonolith(data: any): Promise<Observable<any>> {
    const url = this.configService.getClientUrl().concat(`/customer/admission/candidate/job/generate-nis`);
    // const url = `http://notredame.sokrates.local/customer/admission/candidate/job/generate-nis`;
    return this.postMonolith(url, data);
  }

  private async postMonolith(url: string, data: any): Promise<Observable<any>> {
    return this.http.post<any>(url, data, await this.authService.httpOptionWithTokenMonolith()).pipe(
      catchError((error: HttpErrorResponse) => {
        const message = this.getMonolithDumpMessage(error);

        if (message) {
          return of({
            error: 0,
            result: {
              status: false,
              message,
            },
          });
        }

        return throwError(error);
      }),
    );
  }

  private getMonolithDumpMessage(error: HttpErrorResponse): string {
    const response = typeof error.error === 'string' ? error.error : null;

    if (!response || !response.includes('sf-dump-protected') || !response.includes('>message</span>')) {
      return null;
    }

    const match = response.match(
      /<span class=sf-dump-protected title="Protected property">message<\/span>[\s\S]*?:\s*"(<span[^>]*>)?([\s\S]*?)(<\/span>)?\s*"/,
    );

    if (!match || !match[2]) {
      return null;
    }

    return this.decodeHtmlEntities(this.stripHtmlTags(match[2])).trim();
  }

  private stripHtmlTags(value: string): string {
    return value.replace(/<[^>]*>/g, '');
  }

  private decodeHtmlEntities(value: string): string {
    return value
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/&#039;/g, '\'')
      .replace(/&apos;/g, '\'')
      .replace(/&amp;/g, '&');
  }

  /**
   *  REPORT [START]
   */

  reportChart(params: any): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, '/v1/reports', params);
  }

  reportList(params: any, real: boolean = false): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, '/v1/reports/candidate', params, true, real);
  }

  reportExportExcel(params: any, real: boolean = false): any {
    return this.apiService.get(this.service, '/v1/excel/sheet/reports', params, true, real, {
      responseType: 'blob',
    });
  }

  /**
   * REPORT [END]
   */

  /**
   *  CANDIDATE REPORT [START]
   */

  candidateReportList(params: any, real: boolean = false): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, '/v1/candidate-reports/paginated', params, true, real);
  }

  /**
   *  CANDIDATE REPORT [END]
   */

  /**
   *  PAYMENT REPORT [START]
   */

  paymentReportList(params: any, real: boolean = false): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, '/v1/reports/payment', params, true, real);
  }

  finalPaymentExportExcel(params: any): any {
    return this.apiService.get(this.service, '/v1/reports/payment/excel', params, true, false, {
      responseType: 'blob',
    });
  }

  /**
   *  PAYMENT REPORT [END]
   */

  getPaymentMethods(params): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, '/v1/payments/method', params);
  }

  checkPaymentIntegration(): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, '/v1/payments/integrations');
  }

  /** Master bank list for Bank Account select (searchable). */
  bankList(params: any = {}): Observable<ApiModel<any[]>> {
    return this.apiService.get(this.service, '/v1/banks', params);
  }

  /** Inquiry rekening → account_holder_name (dummy interceptor / future backend). */
  bankAccountInquiry(data: { bank_code: string; account_number: string }): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, '/v1/banks/account-inquiry', data);
  }

  getAdmissionFeeDetailPayment(id: number): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, `/v1/payments/${id}`);
  }

  getAdmissionFeeDetailPaymentV2(id: number): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, `/v1/payments-v2/${id}`);
  }

  updateAdmissionFeePayment(id: number): Observable<ApiModel<any>> {
    return this.apiService.patch(this.service, `/v1/payments/${id}`);
  }

  updateFeeRelation(params: any): Observable<ApiModel<any>> {
    return this.apiService.patch(this.service, `/v1/fee-relations/update`, params);
  }

  updateFeeRelationV2(params: any): Observable<ApiModel<any>> {
    return this.apiService.patch(this.service, `/v1/fee-relations/update-v2`, params);
  }

  createInstallment(data: any): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, `/v1/fee-relations/create-installment`, data);
  }

  admissionFeeTransactions(params, real: boolean = false): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, '/v1/fee-relations', params, true, real);
  }

  admissionFeeTransactionsV2(params, real: boolean = false): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, '/v1/fee-relations-v2', params, true, real);
  }

  admissionFeeTransactionExportExcel(params, real: boolean = false): any {
    return this.apiService.get(this.service, '/v1/fee-relations/excel', params, true, real, {
      responseType: 'blob',
    });
  }

  // GET ACADEMIC YEAR KHUSUS ADMISSION
  getAdmissionAcademicYears(params: any = null, real: boolean = false): Observable<ApiModel<any>> {
    // Jika ada params atau real, tidak menggunakan cache
    if (params || real) {
      return this.apiService.get(this.service, '/v1/academic/select-academic-year', params, true, real);
    }
    // Jika tidak ada params, gunakan cache
    return this.masterDataCacheService.getCachedData('admission_academic_years', () =>
      this.apiService.get(this.service, '/v1/academic/select-academic-year', params, true, real),
    );
  }

  getAdmissionAcademicYearsCurrentBased(params: any = null, real: boolean = false): Observable<ApiModel<any>> {
    // Jika ada params atau real, tidak menggunakan cache
    if (params || real) {
      return this.apiService.get(this.service, '/v1/academic/select-academic-year-current-based', params, true, real);
    }
    // Jika tidak ada params, gunakan cache
    return this.masterDataCacheService.getCachedData('admission_academic_years_current_based', () =>
      this.apiService.get(this.service, '/v1/academic/select-academic-year-current-based', params, true, real),
    );
  }

  // KEBUTUHAN DATA MULTITENANT
  getAdmissionFilteredSchoolLevelAndLocations(params: any = null, real: boolean = false): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, '/v1/academic/select-school-location-list', params, true, real);
  }

  getAdmissionAuthlessFilteredSchoolLevelAndLocations(
    params: any = null,
    real: boolean = false,
  ): Observable<ApiModel<any>> {
    const url = this.configService.getApiUrl(this.service, `/authless/v1/academic/select-school-location-list`);
    return this.http.post<any>(url, params);
  }

  getAdmissionAuthlessYearLevelBatchQuota(params: any = null, real: boolean = false): Observable<ApiModel<any>> {
    const url = this.configService.getApiUrl(this.service, `/authless/v1/academic/select-year-level-batch-quota`);
    return this.http.post<any>(url, params);
  }

  getAdmissionRoomList(params: any = null, real: boolean = false): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, '/v1/asset/select-room-list', params, true, real);
  }

  // getFilteredSchoolLevels(params: any): Observable<ApiModel<SchoolLevelModel[]>> {
  //   return this.apiService.post(this.service, `${this.basePathAPI}/school-levels`, params);
  // }

  getAdmissionFilteredSchoolLevels(params: any = null, real: boolean = false): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, '/v1/academic/school-levels', params, true, real);
  }

  getAdmissionRegistrationSchools(): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, `/v1/academic/school-level-relations/filtered`);
  }

  getFilteredYearLevels(param: Object): Observable<ApiModel<YearLevelModel[] | YearLevelGroupModel[]>> {
    return this.apiService.post(this.service, `/v1/academic/year-levels/filtered`, param);
  }

  getFilteredYearLevelsAuthless(param: Object): Observable<ApiModel<YearLevelModel[] | YearLevelGroupModel[]>> {
    const url = this.configService.getApiUrl(this.service, `/authless/v1/academic/year-levels/filtered`);
    return this.http
      .post<ApiModel<YearLevelModel[] | YearLevelGroupModel[]>>(url, param)
      .pipe(tap((error) => console.error('API Error:', error)));
  }

  studentSelectOption(params: Object): Observable<ApiModel<Student[]>> {
    return this.apiService.post(this.service, `/v1/student/student-select`, params);
  }

  studentSelectOptionParent(params: any = null): Observable<ApiModel<Student[]>> {
    return this.apiService.get(this.service, `/v1/student/student-select/parent`, params);
  }

  getAdditionalCategory(params: any = null): Observable<ApiModel<StudentAdditionalCategoryModel[]>> {
    return this.apiService.get(this.service, `/v1/student/additional-category`, params);
  }

  // General data
  getReligions(params: any = null): Observable<ApiModel<ReligionModel[]>> {
    // Jika ada params, tidak menggunakan cache
    if (params) {
      return this.apiService.get(this.service, '/v1/general/religion-list', params);
    }
    // Jika tidak ada params, gunakan cache
    return this.masterDataCacheService.getCachedData('admission_religions', () =>
      this.apiService.get(this.service, '/v1/general/religion-list', params),
    );
  }

  getCountries(params: any = null): Observable<ApiModel<CountryModel[]>> {
    return this.apiService.get(this.service, '/v1/general/country-list', params);
  }

  getProvinces(params: any = null): Observable<ApiModel<ProvinceModel[]>> {
    return this.apiService.get(this.service, '/v1/general/province-list', params);
  }

  getNationalities(params: any = null): Observable<ApiModel<NationalityModel[]>> {
    // Jika ada params, tidak menggunakan cache
    if (params) {
      return this.apiService.get(this.service, '/v1/general/nationality-list', params);
    }
    // Jika tidak ada params, gunakan cache
    return this.masterDataCacheService.getCachedData('admission_nationalities', () =>
      this.apiService.get(this.service, '/v1/general/nationality-list', params),
    );
  }

  getReligion(religion_id: number): Observable<ApiModel<ReligionModel>> {
    return this.apiService.get(this.service, `/v1/general/religion-detail/${religion_id}`);
  }
  getCountry(country_id: number): Observable<ApiModel<CountryModel>> {
    return this.apiService.get(this.service, `/v1/general/country-detail/${country_id}`);
  }

  getProvince(province_id: number): Observable<ApiModel<ProvinceModel>> {
    return this.apiService.get(this.service, `/v1/general/province-detail/${province_id}`);
  }

  getNationality(nationality_id): Observable<ApiModel<NationalityModel>> {
    return this.apiService.get(this.service, `/v1/general/nationality-detail/${nationality_id}`);
  }

  // Admin Service
  menuList(): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, '/v1/admin/menu');
  }

  // AGREEMENT

  // agreement list

  agreementList(params: any, real: boolean = false): Observable<ApiModel<AdmissionAgreementModel[]>> {
    return this.apiService.get(this.service, '/v1/agreements', params, true, real);
  }

  addNewAgreement(data: any): Observable<ApiModel<any>> {
    return this.apiService.put(this.service, `/v1/agreements/add`, data);
  }

  deleteAgreementById(id: number): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, `/v1/agreements/${id}/delete`);
  }

  loadAgreementMasterDetail(id: number): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, `/v1/agreements/${id}/master_detail`);
  }

  loadAgreementSignaturesDetail(agreementMasterId: number, params: any): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, `/v1/agreements/${agreementMasterId}/master_detail/signatures`, params);
  }

  submitEditAgreement(id: number, data: any): Observable<ApiModel<any>> {
    return this.apiService.put(this.service, `/v1/agreements/${id}/edit`, data);
  }

  agreementListByStatus(data: any): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, `/v1/agreements/by_status`, data);
  }

  decisionAgreement(candidateId: number, data: boolean, selectedAgreementData: any): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, `/v1/agreements/${candidateId}/decision/${data}`, selectedAgreementData);
  }

  getAgreementTemplateTagging(): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, `/v1/agreements/template_tagging`);
  }

  // WAITING LIST

  getListWaitingListCandidate(params: any): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, `/v1/waiting-list/candidates`, params);
  }

  postponeCandidate(data: any): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, `/v1/waiting-list/candidates/postpone`, data);
  }

  getReRegisterCancelledCandidateList(params: any): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, `/v1/re-register/candidates/cancelled`, params);
  }

  getReRegisterCandidateListFiltered(params: any): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, `/v1/re-register/candidates`, params);
  }

  reRegisterCandidates(data: any): Observable<ApiModel<any>> {
    return this.apiService.put(this.service, '/v1/re-register/candidates', data);
  }

  candidateReRegisterEdit(data: any): Observable<ApiModel<any>> {
    return this.apiService.patch(this.service, '/v1/re-register/candidates', data);
  }

  candidateWaitingList(params: any, real: boolean = false): Observable<ApiModel<AdmissionCandidateModel[]>> {
    return this.apiService.get(this.service, '/v1/waiting-list/filtered-candidates', params, true, real);
  }

  deleteCandidateWaitingList(data: any): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, `/v1/waiting-list/candidates/delete`, data);
  }

  batchStatus(batchId: number, localTime: string): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, `/v1/batches/${batchId}/status`, { time: localTime });
  }

  continueWaitingList(candidateId: number): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, `/v1/waiting-list/candidates/${candidateId}/continue`);
  }

  candidateWaitingListExportExcel(params: any): any {
    return this.apiService.get(this.service, '/export/v1/waiting-list/candidates/excel', params, true, false, {
      responseType: 'blob',
    });
  }

  deleteQuizDraft(params: any): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, '/v1/schedules/delete-quiz', params);
  }

  checkSteps(candidateId: number, step: string): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, `/v1/candidates/${candidateId}/check-steps/${step}`);
  }

  customFormCreate(data: any): Observable<ApiModel<any>> {
    return this.apiService.put(this.service, '/v1/custom-form', data);
  }

  customFormUpdate(formId, data: any): Observable<ApiModel<any>> {
    return this.apiService.patch(this.service, `/v1/custom-form/${formId}`, data);
  }

  customFormDetail(formId): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, `/v1/custom-form/${formId}`);
  }

  customFormList(params: any, real: boolean = false): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, '/v1/custom-form', params, true, real);
  }

  customFormDelete(formId): Observable<ApiModel<any>> {
    return this.apiService.delete(this.service, `/v1/custom-form/${formId}`);
  }

  addToWaitingList(data: any): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, `/v1/waiting-list/test-result/candidates/add`, data);
  }

  finalPaymentStatusSync(params: any): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, `/v1/candidates/payments/final/status-sync`, params);
  }

  getGeneratedNisPreview(param: {
    candidates: { candidate_id: number; candidate_name: string; generated_nis: string }[];
  }): Observable<any> {
    return this.apiService.post(this.service, this.urlTenantHostnameV1 + '/candidates/generate-unique-nis', param);
  }

  // kebutuhan reset password
  resetPasswordRequest(data: { email: string; tenant_uuid: string }) {
    const url = this.configService.getApiUrl(this.service, `/authless/v1/reset-password/request`);
    return this.http.post<any>(url, data);
  }

  resetPassword(data: { password: string; confirm_password: string; reset_token: string; tenant_uuid: string }) {
    const url = this.configService.getApiUrl(this.service, `/authless/v1/reset-password`);
    return this.http.post<any>(url, data);
  }
}
