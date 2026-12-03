import { Injectable } from '@angular/core';
import {
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest,
  HttpResponse,
} from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  DUMMY_ACADEMIC_YEARS,
  DUMMY_AGREEMENTS,
  DUMMY_AGREEMENT_SIGNATURES,
  DUMMY_BANKS,
  DUMMY_BATCH_STEPS,
  DUMMY_CANDIDATES,
  buildDummyCandidateDetail,
  buildDummyCandidateProfilePdf,
  buildDummyCandidateSiblings,
  buildDummyPaymentDetailV2,
  DUMMY_COUNTRIES,
  DUMMY_CRITERIA,
  DUMMY_CUSTOM_FORMS,
  DUMMY_DISCOUNTS,
  DUMMY_FEE_RELATIONS,
  DUMMY_MENU,
  DUMMY_NATIONALITIES,
  DUMMY_PAYMENT_REPORTS,
  DUMMY_PROVINCES,
  DUMMY_RELIGIONS,
  DUMMY_REPORT_CHART,
  DUMMY_RE_REGISTER,
  DUMMY_SCHEDULES,
  DUMMY_SCORES,
  DUMMY_SCORE_LIST_RESPONSE,
  DUMMY_SCHOOL_LOCATIONS,
  DUMMY_TENANT_PRODUCTS,
  DUMMY_TEST_ATTENDANCES,
  deleteDummyBatch,
  getDummyBatch,
  getDummyBatchStore,
  inquireDummyBankAccount,
  listDummyYearLevels,
  ok,
  okTenant,
  pagedMeta,
  pagedSlice,
  upsertDummyBatch,
} from '../dummy/dummy-data';

/**
 * Short-circuits admission API calls during local dummy login.
 * IMPORTANT: do NOT inject AuthService/HttpClient-based services here
 * (circular DI with HTTP_INTERCEPTORS). Token is mirrored to browser localStorage
 * via ConfigService.setConfig('auth.token', ...) in AuthService.setToken().
 */
@Injectable()
export class DummyApiInterceptor implements HttpInterceptor {
  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    if (!this.isDummySession()) {
      return next.handle(request);
    }

    const body = this.mockBody(request);
    if (body === null) {
      return next.handle(request);
    }

    // Blob/excel downloads: return an empty spreadsheet-ish blob so saveAs doesn't crash
    if (request.responseType === 'blob') {
      const blob =
        body instanceof Blob
          ? body
          : new Blob([JSON.stringify(body)], {
              type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
            });
      return of(
        new HttpResponse({
          status: 200,
          body: blob,
        }),
      );
    }

    return of(
      new HttpResponse({
        status: 200,
        body,
      }),
    );
  }

  private isDummySession(): boolean {
    if (!environment.local || !environment.dummyAuth) {
      return false;
    }
    try {
      return localStorage.getItem('auth.token') === environment.dummyAuth.token;
    } catch {
      return false;
    }
  }

  private idFrom(url: string, pattern: RegExp, fallback = 1): number {
    return Number((url.match(pattern) || [])[1] || fallback);
  }

  /** Read offset/size from query string, URL, or JSON body (list APIs use either). */
  private pageArgs(request: HttpRequest<any>): { offset: number; size: number } {
    let urlOffset: string | null = null;
    let urlSize: string | null = null;
    try {
      const parsed = new URL(request.url, 'http://localhost');
      urlOffset = parsed.searchParams.get('offset');
      urlSize = parsed.searchParams.get('size');
    } catch {
      // ignore malformed absolute URLs
    }
    const qOffset = request.params?.get?.('offset');
    const qSize = request.params?.get?.('size');
    const body = request.body || {};
    const offset = Number(qOffset ?? urlOffset ?? body.offset ?? 0) || 0;
    const size = Number(qSize ?? urlSize ?? body.size ?? 15) || 15;
    return { offset, size };
  }

  private okPaged<T>(items: T[], request: HttpRequest<any>): any {
    const { offset, size } = this.pageArgs(request);
    const sliced = pagedSlice(items, offset, size);
    return ok(sliced.data, sliced.meta);
  }

  private mockBody(request: HttpRequest<any>): any | null {
    const url = request.url.toLowerCase();
    const method = request.method.toUpperCase();

    // Real captcha / login still go through (dummy login short-circuits earlier in AuthService)
    if (url.includes('/captcha') || url.includes('/login-admission')) {
      return null;
    }

    // Tenant-http uses { result: { data } } envelope
    if (url.includes('tenant-http') || url.includes('sokrates-tenant-products') || url.includes('tenant-products')) {
      return okTenant(DUMMY_TENANT_PRODUCTS);
    }

    // Notification / onesignal / websocket — never hang
    if (url.includes('notification') || url.includes('onesignal') || url.includes('websocket')) {
      return ok([]);
    }

    const isLocalBackend =
      url.includes('admission-http') ||
      url.includes('finance-http') ||
      url.includes('auth-http') ||
      url.includes('attendance-http') ||
      url.includes('academic-http') ||
      url.includes('/admission/') ||
      url.includes('/authless/') ||
      url.includes('localhost:3000');

    if (!isLocalBackend) {
      return null;
    }

    // ---- Specific routes (must run before broad collection matchers) ----

    // Bank master + local dummy inquiry
    if (method === 'GET' && url.includes('/v1/banks') && !url.includes('account-inquiry')) {
      return ok(DUMMY_BANKS);
    }
    if (method === 'POST' && url.includes('/v1/banks/account-inquiry')) {
      const result = inquireDummyBankAccount(request.body?.bank_code, request.body?.account_number);
      if (!result.status) {
        return { status: false, message: result.message || 'Inquiry gagal', data: null };
      }
      return ok(result.data);
    }

    // Academic year
    if (url.includes('/v1/academic/select-academic-year-current-based') || url.includes('/v1/academic/select-academic-year')) {
      return ok(DUMMY_ACADEMIC_YEARS);
    }

    // School location / level / year level
    if (url.includes('/v1/academic/select-school-location-list')) {
      return ok(DUMMY_SCHOOL_LOCATIONS);
    }
    if (url.includes('/v1/academic/school-levels')) {
      return ok(
        [1, 2, 3].map((id) => ({
          school_level_id: id,
          school_level_name: ['SD', 'SMP', 'SMA'][id - 1],
        })),
      );
    }
    if (url.includes('/v1/academic/year-levels/filtered') || url.includes('/v1/academic/year-levels')) {
      return ok(
        listDummyYearLevels({
          school_level_id: request.body?.school_level_id,
          school_location_id: request.body?.school_location_id,
        }),
      );
    }

    // General lists (path is religion-list / nationality-list in service)
    if (url.includes('/v1/general/religion')) {
      return ok(DUMMY_RELIGIONS);
    }
    if (url.includes('/v1/general/nationality')) {
      return ok(DUMMY_NATIONALITIES);
    }
    if (url.includes('/v1/general/country')) {
      return ok(DUMMY_COUNTRIES);
    }
    if (url.includes('/v1/general/province')) {
      return ok(DUMMY_PROVINCES);
    }

    // Dashboard reports
    if (url.includes('/v1/reports/candidate')) {
      return this.okPaged(DUMMY_CANDIDATES, request);
    }
    if (url.includes('/v1/reports/payment')) {
      return this.okPaged(DUMMY_PAYMENT_REPORTS, request);
    }
    if (url.includes('/v1/reports')) {
      return ok(DUMMY_REPORT_CHART);
    }
    if (url.includes('/v1/excel/sheet/reports') || url.includes('/export/')) {
      return ok(DUMMY_CANDIDATES);
    }
    if (url.includes('/v1/candidate-reports')) {
      return this.okPaged(DUMMY_CANDIDATES, request);
    }

    // Batches — detail / step / check-participant before list
    if (url.includes('/v1/batches/step')) {
      return ok(DUMMY_BATCH_STEPS);
    }
    if (url.includes('/v1/batches/copy-sources')) {
      return ok(getDummyBatchStore());
    }
    if (url.includes('/check-participant')) {
      return ok([]);
    }
    if (url.includes('/v1/batches/filtered') || url.includes('/v1/batches/internal')) {
      return ok(getDummyBatchStore());
    }
    if (method === 'GET' && /\/v1\/batches\/\d+/.test(url)) {
      const id = this.idFrom(url, /\/v1\/batches\/(\d+)/);
      const store = getDummyBatchStore();
      return ok(getDummyBatch(id) || store[0] || null);
    }
    if (method === 'PUT' && /\/v1\/batches\/\d+/.test(url)) {
      const id = this.idFrom(url, /\/v1\/batches\/(\d+)/);
      return ok(upsertDummyBatch({ ...(request.body || {}), batch_id: id }));
    }
    if (method === 'DELETE' && /\/v1\/batches\/\d+/.test(url)) {
      const id = this.idFrom(url, /\/v1\/batches\/(\d+)/);
      deleteDummyBatch(id);
      return ok(true);
    }
    if (method === 'POST' && url.includes('/v1/batches') && !url.includes('filtered') && !url.includes('internal')) {
      return ok(upsertDummyBatch(request.body || {}));
    }
    if (url.includes('/v1/batches') && method === 'GET') {
      return this.okPaged(getDummyBatchStore(), request);
    }
    if (url.includes('/v1/batches') && method === 'POST') {
      return this.okPaged(getDummyBatchStore(), request);
    }

    // Agreements — master_detail / signatures / delete before list
    if (url.includes('/master_detail/signatures')) {
      return this.okPaged(DUMMY_AGREEMENT_SIGNATURES, request);
    }
    if (url.includes('/master_detail')) {
      const id = this.idFrom(url, /\/v1\/agreements\/(\d+)/);
      return ok(DUMMY_AGREEMENTS.find((a) => a.agreement_master_id === id) || DUMMY_AGREEMENTS[0]);
    }
    if (url.includes('/v1/agreements/') && url.includes('/delete')) {
      return ok(true);
    }
    if (url.includes('/v1/agreements')) {
      return this.okPaged(DUMMY_AGREEMENTS, request);
    }

    // Candidates — sub-resources before list/detail
    if (url.includes('/v1/candidates/') && url.includes('/check-siblings')) {
      const id = this.idFrom(url, /\/v1\/candidates\/(\d+)/);
      return ok(buildDummyCandidateSiblings(id || 1));
    }
    if (url.includes('/v1/candidates/') && url.includes('/payments-v2')) {
      const id = this.idFrom(url, /\/v1\/candidates\/(\d+)/);
      return ok(buildDummyPaymentDetailV2(id || 1));
    }
    if (url.includes('/v1/candidates/') && url.includes('/payments')) {
      const id = this.idFrom(url, /\/v1\/candidates\/(\d+)/);
      return ok(buildDummyPaymentDetailV2(id || 1));
    }
    if (url.includes('/v1/candidates/') && url.includes('/pdf')) {
      const id = this.idFrom(url, /\/v1\/candidates\/(\d+)/);
      if (request.responseType === 'blob') {
        return buildDummyCandidateProfilePdf(id || 1);
      }
      return ok({ title: 'candidate-profile.pdf' });
    }
    if (url.includes('/v1/candidates/') && url.includes('/files')) {
      return ok([], pagedMeta(0));
    }
    if (url.includes('/v1/candidates/') && url.includes('/schedules')) {
      return ok(DUMMY_SCHEDULES.slice(0, 3), pagedMeta(3));
    }
    if (url.includes('/v1/candidates/') && url.includes('/results')) {
      return ok(DUMMY_SCORES.slice(0, 3), pagedMeta(3));
    }
    if (url.includes('/v1/candidates/') && url.includes('/discounts')) {
      return this.okPaged(DUMMY_DISCOUNTS, request);
    }
    if (url.includes('/v1/candidates/') && url.includes('/allow-manual-payment')) {
      const id = this.idFrom(url, /\/v1\/candidates\/(\d+)/);
      const checked = !!(request.body && request.body.allow_manual_payment);
      const candidate = DUMMY_CANDIDATES.find((c) => Number(c.candidate_id) === id);
      if (candidate) {
        candidate.allow_manual_payment = checked;
      }
      return ok([{ candidate_id: id, allow_manual_payment: checked }]);
    }
    if (url.includes('/v1/candidates/me') || url.includes('/v1/candidates/parent/me')) {
      return ok(buildDummyCandidateDetail(1));
    }
    if (
      url.includes('/v1/candidates-v2') ||
      url.includes('/v1/candidates?') ||
      /\/v1\/candidates\/?(\?|$)/.test(url)
    ) {
      return this.okPaged(DUMMY_CANDIDATES, request);
    }
    if (method === 'GET' && /\/v1\/candidates\/\d+(\/|$|\?)/.test(url)) {
      const id = this.idFrom(url, /\/v1\/candidates\/(\d+)/);
      return ok(buildDummyCandidateDetail(id || 1));
    }

    // Scores — object wrapper for list; participants / detail separately
    if (url.includes('/v1/scores/participants')) {
      return this.okPaged(DUMMY_SCORES, request);
    }
    if (url.includes('/v1/scores/') && /\/v1\/scores\/\d+\/\d+/.test(url)) {
      return ok(DUMMY_SCORES[0]);
    }
    if (url.includes('/v1/scores')) {
      // Score list UI expects { lists, charts } + paged meta over lists
      const { offset, size } = this.pageArgs(request);
      const sliced = pagedSlice(DUMMY_SCORE_LIST_RESPONSE.lists, offset, size);
      return ok(
        {
          ...DUMMY_SCORE_LIST_RESPONSE,
          lists: sliced.data,
        },
        sliced.meta,
      );
    }

    // Schedules — detail before list
    if (method === 'GET' && /\/v1\/schedules\/\d+/.test(url)) {
      const id = this.idFrom(url, /\/v1\/schedules\/(\d+)/);
      return ok(DUMMY_SCHEDULES.find((s) => s.schedule_id === id) || DUMMY_SCHEDULES[0]);
    }
    if (url.includes('/v1/schedules')) {
      return this.okPaged(DUMMY_SCHEDULES, request);
    }

    // Criteria / attendance
    if (url.includes('/v1/criterias')) {
      return this.okPaged(DUMMY_CRITERIA, request);
    }
    if (url.includes('/v1/test-attendances')) {
      return this.okPaged(DUMMY_TEST_ATTENDANCES, request);
    }

    // Fee relations
    if (url.includes('/v1/fee-relations/by-batch')) {
      return ok(DUMMY_FEE_RELATIONS);
    }
    if (url.includes('/v1/fee-relations')) {
      return this.okPaged(DUMMY_FEE_RELATIONS, request);
    }

    // Custom registration form
    if (method === 'GET' && /\/v1\/custom-form\/\d+/.test(url)) {
      const id = this.idFrom(url, /\/v1\/custom-form\/(\d+)/);
      return ok(DUMMY_CUSTOM_FORMS.find((f) => f.custom_registration_form_id === id) || DUMMY_CUSTOM_FORMS[0]);
    }
    if (url.includes('/v1/custom-form')) {
      return this.okPaged(DUMMY_CUSTOM_FORMS, request);
    }

    // Waiting list / re-register
    if (url.includes('/v1/waiting-list')) {
      return this.okPaged(DUMMY_CANDIDATES, request);
    }
    if (url.includes('/v1/re-register')) {
      return this.okPaged(DUMMY_RE_REGISTER, request);
    }

    // Finance discount (master-discount / discounts)
    if (url.includes('master-discount') || url.includes('/admissions/discounts')) {
      if (method === 'GET' && /master-discount\/\d+/.test(url)) {
        const id = this.idFrom(url, /master-discount\/(\d+)/);
        return ok(DUMMY_DISCOUNTS.find((d) => d.discount_id === id) || DUMMY_DISCOUNTS[0]);
      }
      return this.okPaged(DUMMY_DISCOUNTS, request);
    }

    // Menu
    if (url.includes('/v1/admin/menu')) {
      return ok(DUMMY_MENU);
    }

    // Mutations — acknowledge without hitting dead backends
    if (method === 'DELETE') {
      return ok(true);
    }
    if (method === 'POST' || method === 'PUT' || method === 'PATCH') {
      return ok(true);
    }

    // Safe default for remaining local backend GET traffic
    if (method === 'GET') {
      return ok([], pagedMeta(0));
    }

    return null;
  }
}
