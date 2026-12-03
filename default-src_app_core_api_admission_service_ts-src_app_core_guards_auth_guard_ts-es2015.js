(self["webpackChunksokrates_admission_frontend"] = self["webpackChunksokrates_admission_frontend"] || []).push([["default-src_app_core_api_admission_service_ts-src_app_core_guards_auth_guard_ts"],{

/***/ 78891:
/*!************************************************!*\
  !*** ./src/app/@core/api/admission.service.ts ***!
  \************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "AdmissionService": function() { return /* binding */ AdmissionService; }
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! tslib */ 65353);
/* harmony import */ var _utils_config_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../utils/config.service */ 95698);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! rxjs */ 267);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! rxjs */ 7535);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! rxjs/operators */ 14089);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! rxjs/operators */ 27813);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! rxjs/operators */ 12277);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! rxjs/operators */ 72072);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @angular/core */ 42741);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @angular/common/http */ 31887);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @angular/router */ 29535);
/* harmony import */ var _auth_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./auth.service */ 20586);
/* harmony import */ var _api_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./api.service */ 66948);
/* harmony import */ var _utils_local_storage_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../utils/local-storage.service */ 74216);
/* harmony import */ var _master_data_cache_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./master-data-cache.service */ 92668);












class AdmissionService {
    constructor(http, router, configService, authService, apiService, localStorageService, masterDataCacheService) {
        this.http = http;
        this.router = router;
        this.configService = configService;
        this.authService = authService;
        this.apiService = apiService;
        this.localStorageService = localStorageService;
        this.masterDataCacheService = masterDataCacheService;
        this.service = 'admission-http';
        this.urlTenantHostnameV1 = '/v1';
        this.batchCopySourcesCache = null;
        this.batchCopySourcesRequest$ = null;
    }
    /**
     * BATCH [START]
     * @param params
     * @param real
     */
    batchList(params, real = false) {
        return this.apiService.get(this.service, '/v1/batches', params, true, real);
    }
    batchCreate(data) {
        return this.apiService.put(this.service, '/v1/batches', data);
    }
    batchBulkCreate(data) {
        return this.apiService.put(this.service, '/v1/batches/bulk', data);
    }
    batchCopySources(data = {}, useCache = false) {
        if (useCache && this.batchCopySourcesCache) {
            return (0,rxjs__WEBPACK_IMPORTED_MODULE_5__.of)(this.batchCopySourcesCache);
        }
        if (useCache && this.batchCopySourcesRequest$) {
            return this.batchCopySourcesRequest$;
        }
        const request$ = this.apiService.post(this.service, '/v1/batches/copy-sources', data).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_6__.tap)((response) => {
            if (useCache && response && response.status) {
                this.batchCopySourcesCache = response;
            }
        }), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_7__.finalize)(() => {
            if (useCache) {
                this.batchCopySourcesRequest$ = null;
            }
        }), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_8__.shareReplay)(1));
        if (useCache) {
            this.batchCopySourcesRequest$ = request$;
        }
        return request$;
    }
    clearBatchCopySourcesCache() {
        this.batchCopySourcesCache = null;
        this.batchCopySourcesRequest$ = null;
    }
    batchDetail(batchId) {
        return this.apiService.get(this.service, `/v1/batches/${batchId}`);
    }
    batchUpdate(batchId, data) {
        return this.apiService.patch(this.service, `/v1/batches/${batchId}`, data);
    }
    batchFiltered(params) {
        return this.apiService.post(this.service, '/v1/batches/filtered', params);
    }
    batchAuthlessFiltered(params) {
        const url = this.configService.getApiUrl(this.service, '/authless/v1/batches/filtered');
        return this.http.post(url, params);
    }
    batchDelete(batchId) {
        return this.apiService.delete(this.service, `/v1/batches/${batchId}`);
    }
    batchSteps(params, real = false) {
        return this.apiService.get(this.service, '/v1/batches/step', params, true, real);
    }
    batchInternal(params) {
        return this.apiService.get(this.service, '/v1/batches/internal', params);
    }
    batchesFeeRelations(params) {
        return this.apiService.post(this.service, '/v1/fee-relations/by-batch', params);
    }
    studentInternal(params) {
        return this.apiService.get(this.service, '/v1/students/internal', params);
    }
    getAvailableBatchInternalParent(body) {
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
    candidateCheckSiblings(candidateId) {
        return this.apiService.get(this.service, `/v1/candidates/${candidateId}/check-siblings`);
    }
    candidateList(params, real = false) {
        return this.apiService.get(this.service, '/v1/candidates', params, true, real);
    }
    candidateListV2(params, real = false) {
        return this.apiService.get(this.service, '/v1/candidates-v2', params, true, real);
    }
    candidateDetail(candidateId) {
        return this.apiService.get(this.service, `/v1/candidates/${candidateId}`);
    }
    candidateDiscountDetails(candidateId) {
        return this.apiService.get(this.service, `/v1/candidates/${candidateId}/discounts`);
    }
    candidateDiscountCreate(body) {
        return this.apiService.put(this.service, `/v1/candidates/discounts`, body);
    }
    candidateFeeDiscountCreate(body) {
        return this.apiService.put(this.service, `/v1/candidates/fee-discounts`, body);
    }
    candidateFeeDiscountCreateV2(body) {
        return this.apiService.put(this.service, `/v1/candidates/fee-discounts-v2`, body);
    }
    candidateFeeDiscountApproval(body) {
        return this.apiService.post(this.service, `/v1/candidates/fee-discounts-approval`, body);
    }
    candidateFeeDiscountApprovalV2(body) {
        return this.apiService.post(this.service, `/v1/candidates/fee-discounts-approval-v2`, body);
    }
    candidateMe() {
        return this.apiService.get(this.service, '/v1/candidates/me');
    }
    parentCandidateMe() {
        return this.apiService.get(this.service, '/v1/candidates/parent/me');
    }
    getCandidateChildren(data) {
        return this.apiService.post(this.service, '/v1/candidates/check-children', data);
    }
    candidateInternalCreate(data) {
        return this.apiService.put(this.service, '/v1/candidates/registration/internal', data);
    }
    candidateInternalCreateMonolith(data) {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_9__.__awaiter)(this, void 0, void 0, function* () {
            const url = this.configService.getClientUrl().concat(`/customer/admission/registration/internal`);
            return this.postMonolith(url, data);
        });
    }
    candidateExternalCreate(data) {
        return this.apiService.put(this.service, '/v1/candidates/registration/external', data);
    }
    candidateExternalCreateMonolith(data) {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_9__.__awaiter)(this, void 0, void 0, function* () {
            const url = this.configService.getClientUrl().concat(`/customer/admission/registration/external`);
            return this.postMonolith(url, data);
        });
    }
    candidateExternalParentCreate(data) {
        return this.apiService.put(this.service, '/v1/candidates/registration/external/parent', data);
    }
    candidateExternalParentCreateMonolith(data) {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_9__.__awaiter)(this, void 0, void 0, function* () {
            const url = this.configService.getClientUrl().concat(`/customer/admission/registration/external/parent`);
            return this.postMonolith(url, data);
        });
    }
    /** Upload external candidates: same endpoint the Luckysheet upload (candidate-new.html) posts to. */
    candidateExternalUploadMonolith(data) {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_9__.__awaiter)(this, void 0, void 0, function* () {
            const url = this.configService.getClientUrl().concat(`/customer/admission/registration/external/upload`);
            return this.postMonolith(url, data);
        });
    }
    candidateExternalRegisterPpdbCreate(data) {
        return this.apiService.put(this.service, '/v1/candidates/registration/external/register-ppdb', data);
    }
    candidateExternalRegisterCandidateRole(data) {
        return this.apiService.put(this.service, '/v1/candidates/registration/external/register-candidate-role', data);
    }
    checkParticipant(batchId) {
        return this.apiService.get(this.service, `/v1/candidates/check-participant/${batchId}`);
    }
    candidateUpdate(candidateId, data) {
        return this.apiService.patch(this.service, `/v1/candidates/${candidateId}`, data);
    }
    candidateParentUpdate(candidateId, data) {
        return this.apiService.patch(this.service, `/v1/candidates/${candidateId}/parents`, data);
    }
    candidateSiblingUpdate(candidateId, data) {
        return this.apiService.patch(this.service, `/v1/candidates/${candidateId}/siblings`, data);
    }
    candidateAchievementUpdate(candidateId, data) {
        return this.apiService.patch(this.service, `/v1/candidates/${candidateId}/achievements`, data);
    }
    candidateExportExcel(params) {
        return this.apiService.get(this.service, '/export/v1/candidates/excel', params, true, false, {
            responseType: 'blob',
        });
    }
    candidateReRegisterExportExcel(params) {
        return this.apiService.get(this.service, '/export/v1/re-register/candidates/excel', params, true, false, {
            responseType: 'blob',
        });
    }
    candidateTestSchedules(candidateId) {
        return this.apiService.get(this.service, `/v1/candidates/${candidateId}/schedules`);
    }
    checkTestResult(candidateId) {
        return this.apiService.get(this.service, `/v1/candidates/${candidateId}/results`);
    }
    reRegisterCandidate(candidateId, data) {
        return this.apiService.put(this.service, `/v1/candidates/${candidateId}/re-register`, data);
    }
    createPaymentGateway(candidateId, data) {
        return this.apiService.post(this.service, `/v1/candidates/${candidateId}/paymentGateway/createPayment`, data);
    }
    registrationPaymentStatus(candidateId, data) {
        return this.apiService.post(this.service, `/v1/candidates/${candidateId}/paymentGateway/paymentStatus`, data);
    }
    candidateRegistrationPayment(candidateId) {
        return this.apiService.get(this.service, `/v1/candidates/${candidateId}/payments/registration`);
    }
    submitRegistrationPayment(candidateId, data) {
        return this.apiService.put(this.service, `/v1/candidates/${candidateId}/payments/registration`, data);
    }
    candidateFeeRelation(candidateId, discount = null, query = null) {
        let queryConcat = null;
        if (!query) {
            queryConcat = Object.assign({}, discount);
        }
        else {
            queryConcat = Object.assign(Object.assign({}, discount), query);
        }
        return this.apiService.get(this.service, `/v1/candidates/${candidateId}/payments/fee-relation`, queryConcat);
    }
    candidateFeeRelationV2(candidateId, discount = null, query = null) {
        let queryConcat = null;
        if (!query) {
            queryConcat = Object.assign({}, discount);
        }
        else {
            queryConcat = Object.assign(Object.assign({}, discount), query);
        }
        return this.apiService.get(this.service, `/v1/candidates/${candidateId}/payments/fee-relation-v2`, queryConcat);
    }
    candidateFinalPayment(candidateId, body) {
        return this.apiService.post(this.service, `/v1/candidates/${candidateId}/payments/final`, body);
    }
    candidateFinalPaymentV2(candidateId, body) {
        return this.apiService.post(this.service, `/v1/candidates/${candidateId}/payments/final-v2`, body);
    }
    candidatePaymentDetail(candidateId) {
        return this.apiService.get(this.service, `/v1/candidates/${candidateId}/payments`);
    }
    candidatePaymentDetailV2(candidateId) {
        return this.apiService.get(this.service, `/v1/candidates/${candidateId}/payments-v2`);
    }
    // all candidates
    candidatesPaymentDetail(params, real = false) {
        return this.apiService.get(this.service, '/v1/fee-relations/paginated', params, true, real);
    }
    submitFinalPayment(candidateId, data) {
        return this.apiService.put(this.service, `/v1/candidates/${candidateId}/payments/final`, data);
    }
    createFinalPaymentGateway(candidateId, data) {
        return this.apiService.put(this.service, `/v1/candidates/${candidateId}/paymentGateway/createFinalPayment`, data);
    }
    getPreSignedUrlPaymentSlip(candidateId, data) {
        return this.apiService.post(this.service, `/v1/candidates/${candidateId}/payments/slip`, data);
    }
    candidateFiles(candidateId) {
        return this.apiService.get(this.service, `/v1/candidates/${candidateId}/files`);
    }
    uploadCandidateFiles(candidateId, data) {
        return this.apiService.put(this.service, `/v1/candidates/${candidateId}/files`, data);
    }
    deleteCandidateFile(candidateId, filesId) {
        return this.apiService.delete(this.service, `/v1/candidates/${candidateId}/files/${filesId}`);
    }
    deleteCandidate(candidateId) {
        return this.apiService.delete(this.service, `/v1/candidates/${candidateId}`);
    }
    cancelCandidate(candidateId, data = null) {
        return this.apiService.patch(this.service, `/v1/candidates/${candidateId}/cancel`, data);
    }
    restoreCandidate(candidateId) {
        return this.apiService.patch(this.service, `/v1/candidates/${candidateId}/restore`);
    }
    confirmPayment(candidateId, data) {
        return this.apiService.patch(this.service, `/v1/candidates/${candidateId}/payment`, data);
    }
    confirmPaymentV2(candidateId, data) {
        return this.apiService.patch(this.service, `/v1/candidates/${candidateId}/payment-v2`, data);
    }
    confirmDiscount(candidateId, data) {
        return this.apiService.patch(this.service, `/v1/candidates/${candidateId}/discount/approval`, data);
    }
    resendEmail(candidateId, data) {
        return this.apiService.patch(this.service, `/v1/candidates/${candidateId}/resend`, data);
    }
    downloadCandidateProfile(candidateId) {
        return this.apiService.get(this.service, `/v1/candidates/${candidateId}/pdf`, null, true, false);
    }
    /** Raw profile PDF (dummy sessions return a generated file; real API returns the file blob). */
    downloadCandidateProfileFile(candidateId) {
        return this.apiService.get(this.service, `/v1/candidates/${candidateId}/pdf`, null, true, false, {
            responseType: 'blob',
        });
    }
    exportPDFCandidateProfile(candidateId, data) {
        return this.apiService.postExport(`/admission/candidates/${candidateId}/profile/pdf`, data, {
            responseType: 'blob',
        });
    }
    exportPDFCandidateProfileBulkBatch(batchId, data) {
        return this.apiService.postExport(`/admission/candidates/pdf/bulk/batch/${batchId}`, data, {
            responseType: 'blob',
        });
    }
    candidateAllowGenerateNIS(candidateId) {
        return this.apiService.post(this.service, `/v1/candidates/${candidateId}/allowGenerateNis`);
    }
    candidatesAllowGenerateNIS(candidates) {
        return this.apiService.patch(this.service, `/v1/candidates/all/allowGenerateNis`, candidates);
    }
    candidateRegistrationPaymentHistory(candidateId) {
        return this.apiService.get(this.service, `/v1/candidates/${candidateId}/payments/registration/history`);
    }
    candidatesFolderList() {
        return this.apiService.get(this.service, `/v1/candidates/folderlist`);
    }
    candidateToggleAllowManualPayment(candidateId, data) {
        return this.apiService.patch(this.service, `/v1/candidates/${candidateId}/allow-manual-payment`, data);
    }
    /**
     * CANDIDATE [END]
     */
    /**
     * TEST SCHEDULE [START]
     */
    scheduleList(params, real = false) {
        return this.apiService.get(this.service, '/v1/schedules', params, true, real);
    }
    scheduleAdd(params) {
        return this.apiService.put(this.service, '/v1/schedules', params);
    }
    scheduleAddV2(params) {
        return this.apiService.put(this.service, '/v1/schedules-v2', params);
    }
    createQuiz(idx, params) {
        return this.apiService.post(this.service, '/v1/schedules/create_quiz/' + idx, params);
    }
    checkQuiz(idx, params) {
        return this.apiService.post(this.service, '/v1/schedules/check_quiz/' + idx, params);
    }
    getFilteredCopyQuiz(idx, params) {
        return this.apiService.post(this.service, '/v1/schedules/filtered_copy_quiz/' + idx, params);
    }
    editQuiz(idx, params) {
        return this.apiService.post(this.service, '/v1/schedules/edit_quiz/' + idx, params);
    }
    scheduleDetail(id) {
        return this.apiService.get(this.service, `/v1/schedules/${id}`);
    }
    scheduleDelete(id) {
        return this.apiService.delete(this.service, `/v1/schedules/${id}`);
    }
    scheduleUpdate(id, params) {
        return this.apiService.patch(this.service, `/v1/schedules/${id}`, params);
    }
    scheduleValidateAnnouncement(id) {
        return this.apiService.get(this.service, `/v1/schedules/announcement/${id}`);
    }
    /**
     * TEST SCHEDULE [END]
     */
    /**
     * TEST CRITERIA [START]
     */
    criteriaList(params, real = false) {
        return this.apiService.get(this.service, '/v1/criterias', params, true, real);
    }
    criteriaSelect(params) {
        return this.apiService.get(this.service, '/v1/criterias/select', params);
    }
    criteriaAdd(params) {
        return this.apiService.put(this.service, '/v1/criterias', params);
    }
    criteriaDetail(params) {
        return this.apiService.post(this.service, `/v1/criterias`, params);
    }
    criteriaUpdate(params) {
        return this.apiService.patch(this.service, `/v1/criterias`, params);
    }
    criteriaDelete(id) {
        return this.apiService.delete(this.service, `/v1/criterias/${id}`);
    }
    criteriaAddFromExisting(params) {
        return this.apiService.put(this.service, '/v1/criterias/existing', params);
    }
    criteriaCheck(params) {
        return this.apiService.post(this.service, '/v1/criterias/check', params);
    }
    /**
     * TEST CRITERIA [END]
     */
    /**
     * TEST ATTENDANCE [START]
     */
    testAttendanceList(params, real = false) {
        return this.apiService.get(this.service, '/v1/test-attendances', params, true, real);
    }
    /**
     * TEST ATTENDANCE [END]
     */
    /**
     * TEST SCORE [START]
     */
    scoreList(params, real = false) {
        return this.apiService.get(this.service, '/v1/scores', params, true, real);
    }
    scoreParticipants(params) {
        return this.apiService.get(this.service, '/v1/scores/participants', params);
    }
    scoreDetail(candidateId, scheduleId) {
        return this.apiService.get(this.service, `/v1/scores/${candidateId}/${scheduleId}`);
    }
    saveScore(data) {
        return this.apiService.patch(this.service, '/v1/scores', data);
    }
    lmstScoreSync(params) {
        return this.apiService.post(this.service, '/v1/scores/sync/lms-teacher', params);
    }
    /**
     * TEST SCORE [END]
     */
    /**
     * ASSESSMENT [START]
     */
    assessmentDelete(assessmentId) {
        return this.apiService.delete(this.service, `/v1/assessments/${assessmentId}`);
    }
    assessmentsSelect(params) {
        return this.apiService.get(this.service, '/v1/assessments/select', params);
    }
    /**
     * ASSESSMENT [END]
     */
    candidateFiltered(params, real = false) {
        return this.apiService.get(this.service, '/v1/candidates/filtered', params, true, real);
    }
    candidateFilteredByStatus(params) {
        return this.apiService.get(this.service, '/v1/candidates/filtered/all', params);
    }
    candidateGenerateNis(data) {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_9__.__awaiter)(this, void 0, void 0, function* () {
            const token = yield this.localStorageService.getItem(_utils_config_service__WEBPACK_IMPORTED_MODULE_0__.ConfigService.localStorage.token_monolith).toPromise();
            // return this.apiService.put(this.service, '/v1/candidates/generate-nis', { payload: data, token_monolith: token }); // api dulu
            return this.apiService.post(this.service, '/v1/candidates/process-batched-nis', data); // api sekarang
            // const url = this.configService.getConfig('api.url').concat(`/${this.service}/v1/candidates/generate-nis`);
            // return this.http.put<any>(url, data, await this.authService.httpOptionWithTokenMonolith());
        });
    }
    candidateGenerateNisMonolith(data) {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_9__.__awaiter)(this, void 0, void 0, function* () {
            const url = this.configService.getClientUrl().concat(`/customer/admission/candidate/job/generate-nis`);
            // const url = `http://notredame.sokrates.local/customer/admission/candidate/job/generate-nis`;
            return this.postMonolith(url, data);
        });
    }
    postMonolith(url, data) {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_9__.__awaiter)(this, void 0, void 0, function* () {
            return this.http.post(url, data, yield this.authService.httpOptionWithTokenMonolith()).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_10__.catchError)((error) => {
                const message = this.getMonolithDumpMessage(error);
                if (message) {
                    return (0,rxjs__WEBPACK_IMPORTED_MODULE_5__.of)({
                        error: 0,
                        result: {
                            status: false,
                            message,
                        },
                    });
                }
                return (0,rxjs__WEBPACK_IMPORTED_MODULE_11__.throwError)(error);
            }));
        });
    }
    getMonolithDumpMessage(error) {
        const response = typeof error.error === 'string' ? error.error : null;
        if (!response || !response.includes('sf-dump-protected') || !response.includes('>message</span>')) {
            return null;
        }
        const match = response.match(/<span class=sf-dump-protected title="Protected property">message<\/span>[\s\S]*?:\s*"(<span[^>]*>)?([\s\S]*?)(<\/span>)?\s*"/);
        if (!match || !match[2]) {
            return null;
        }
        return this.decodeHtmlEntities(this.stripHtmlTags(match[2])).trim();
    }
    stripHtmlTags(value) {
        return value.replace(/<[^>]*>/g, '');
    }
    decodeHtmlEntities(value) {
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
    reportChart(params) {
        return this.apiService.get(this.service, '/v1/reports', params);
    }
    reportList(params, real = false) {
        return this.apiService.get(this.service, '/v1/reports/candidate', params, true, real);
    }
    reportExportExcel(params, real = false) {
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
    candidateReportList(params, real = false) {
        return this.apiService.get(this.service, '/v1/candidate-reports/paginated', params, true, real);
    }
    /**
     *  CANDIDATE REPORT [END]
     */
    /**
     *  PAYMENT REPORT [START]
     */
    paymentReportList(params, real = false) {
        return this.apiService.get(this.service, '/v1/reports/payment', params, true, real);
    }
    finalPaymentExportExcel(params) {
        return this.apiService.get(this.service, '/v1/reports/payment/excel', params, true, false, {
            responseType: 'blob',
        });
    }
    /**
     *  PAYMENT REPORT [END]
     */
    getPaymentMethods(params) {
        return this.apiService.post(this.service, '/v1/payments/method', params);
    }
    checkPaymentIntegration() {
        return this.apiService.get(this.service, '/v1/payments/integrations');
    }
    /** Master bank list for Bank Account select (searchable). */
    bankList(params = {}) {
        return this.apiService.get(this.service, '/v1/banks', params);
    }
    /** Inquiry rekening → account_holder_name (dummy interceptor / future backend). */
    bankAccountInquiry(data) {
        return this.apiService.post(this.service, '/v1/banks/account-inquiry', data);
    }
    getAdmissionFeeDetailPayment(id) {
        return this.apiService.get(this.service, `/v1/payments/${id}`);
    }
    getAdmissionFeeDetailPaymentV2(id) {
        return this.apiService.get(this.service, `/v1/payments-v2/${id}`);
    }
    updateAdmissionFeePayment(id) {
        return this.apiService.patch(this.service, `/v1/payments/${id}`);
    }
    updateFeeRelation(params) {
        return this.apiService.patch(this.service, `/v1/fee-relations/update`, params);
    }
    updateFeeRelationV2(params) {
        return this.apiService.patch(this.service, `/v1/fee-relations/update-v2`, params);
    }
    createInstallment(data) {
        return this.apiService.post(this.service, `/v1/fee-relations/create-installment`, data);
    }
    admissionFeeTransactions(params, real = false) {
        return this.apiService.get(this.service, '/v1/fee-relations', params, true, real);
    }
    admissionFeeTransactionsV2(params, real = false) {
        return this.apiService.get(this.service, '/v1/fee-relations-v2', params, true, real);
    }
    admissionFeeTransactionExportExcel(params, real = false) {
        return this.apiService.get(this.service, '/v1/fee-relations/excel', params, true, real, {
            responseType: 'blob',
        });
    }
    // GET ACADEMIC YEAR KHUSUS ADMISSION
    getAdmissionAcademicYears(params = null, real = false) {
        // Jika ada params atau real, tidak menggunakan cache
        if (params || real) {
            return this.apiService.get(this.service, '/v1/academic/select-academic-year', params, true, real);
        }
        // Jika tidak ada params, gunakan cache
        return this.masterDataCacheService.getCachedData('admission_academic_years', () => this.apiService.get(this.service, '/v1/academic/select-academic-year', params, true, real));
    }
    getAdmissionAcademicYearsCurrentBased(params = null, real = false) {
        // Jika ada params atau real, tidak menggunakan cache
        if (params || real) {
            return this.apiService.get(this.service, '/v1/academic/select-academic-year-current-based', params, true, real);
        }
        // Jika tidak ada params, gunakan cache
        return this.masterDataCacheService.getCachedData('admission_academic_years_current_based', () => this.apiService.get(this.service, '/v1/academic/select-academic-year-current-based', params, true, real));
    }
    // KEBUTUHAN DATA MULTITENANT
    getAdmissionFilteredSchoolLevelAndLocations(params = null, real = false) {
        return this.apiService.post(this.service, '/v1/academic/select-school-location-list', params, true, real);
    }
    getAdmissionAuthlessFilteredSchoolLevelAndLocations(params = null, real = false) {
        const url = this.configService.getApiUrl(this.service, `/authless/v1/academic/select-school-location-list`);
        return this.http.post(url, params);
    }
    getAdmissionAuthlessYearLevelBatchQuota(params = null, real = false) {
        const url = this.configService.getApiUrl(this.service, `/authless/v1/academic/select-year-level-batch-quota`);
        return this.http.post(url, params);
    }
    getAdmissionRoomList(params = null, real = false) {
        return this.apiService.get(this.service, '/v1/asset/select-room-list', params, true, real);
    }
    // getFilteredSchoolLevels(params: any): Observable<ApiModel<SchoolLevelModel[]>> {
    //   return this.apiService.post(this.service, `${this.basePathAPI}/school-levels`, params);
    // }
    getAdmissionFilteredSchoolLevels(params = null, real = false) {
        return this.apiService.get(this.service, '/v1/academic/school-levels', params, true, real);
    }
    getAdmissionRegistrationSchools() {
        return this.apiService.get(this.service, `/v1/academic/school-level-relations/filtered`);
    }
    getFilteredYearLevels(param) {
        return this.apiService.post(this.service, `/v1/academic/year-levels/filtered`, param);
    }
    getFilteredYearLevelsAuthless(param) {
        const url = this.configService.getApiUrl(this.service, `/authless/v1/academic/year-levels/filtered`);
        return this.http
            .post(url, param)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_6__.tap)((error) => console.error('API Error:', error)));
    }
    studentSelectOption(params) {
        return this.apiService.post(this.service, `/v1/student/student-select`, params);
    }
    studentSelectOptionParent(params = null) {
        return this.apiService.get(this.service, `/v1/student/student-select/parent`, params);
    }
    getAdditionalCategory(params = null) {
        return this.apiService.get(this.service, `/v1/student/additional-category`, params);
    }
    // General data
    getReligions(params = null) {
        // Jika ada params, tidak menggunakan cache
        if (params) {
            return this.apiService.get(this.service, '/v1/general/religion-list', params);
        }
        // Jika tidak ada params, gunakan cache
        return this.masterDataCacheService.getCachedData('admission_religions', () => this.apiService.get(this.service, '/v1/general/religion-list', params));
    }
    getCountries(params = null) {
        return this.apiService.get(this.service, '/v1/general/country-list', params);
    }
    getProvinces(params = null) {
        return this.apiService.get(this.service, '/v1/general/province-list', params);
    }
    getNationalities(params = null) {
        // Jika ada params, tidak menggunakan cache
        if (params) {
            return this.apiService.get(this.service, '/v1/general/nationality-list', params);
        }
        // Jika tidak ada params, gunakan cache
        return this.masterDataCacheService.getCachedData('admission_nationalities', () => this.apiService.get(this.service, '/v1/general/nationality-list', params));
    }
    getReligion(religion_id) {
        return this.apiService.get(this.service, `/v1/general/religion-detail/${religion_id}`);
    }
    getCountry(country_id) {
        return this.apiService.get(this.service, `/v1/general/country-detail/${country_id}`);
    }
    getProvince(province_id) {
        return this.apiService.get(this.service, `/v1/general/province-detail/${province_id}`);
    }
    getNationality(nationality_id) {
        return this.apiService.get(this.service, `/v1/general/nationality-detail/${nationality_id}`);
    }
    // Admin Service
    menuList() {
        return this.apiService.get(this.service, '/v1/admin/menu');
    }
    // AGREEMENT
    // agreement list
    agreementList(params, real = false) {
        return this.apiService.get(this.service, '/v1/agreements', params, true, real);
    }
    addNewAgreement(data) {
        return this.apiService.put(this.service, `/v1/agreements/add`, data);
    }
    deleteAgreementById(id) {
        return this.apiService.get(this.service, `/v1/agreements/${id}/delete`);
    }
    loadAgreementMasterDetail(id) {
        return this.apiService.get(this.service, `/v1/agreements/${id}/master_detail`);
    }
    loadAgreementSignaturesDetail(agreementMasterId, params) {
        return this.apiService.get(this.service, `/v1/agreements/${agreementMasterId}/master_detail/signatures`, params);
    }
    submitEditAgreement(id, data) {
        return this.apiService.put(this.service, `/v1/agreements/${id}/edit`, data);
    }
    agreementListByStatus(data) {
        return this.apiService.post(this.service, `/v1/agreements/by_status`, data);
    }
    decisionAgreement(candidateId, data, selectedAgreementData) {
        return this.apiService.post(this.service, `/v1/agreements/${candidateId}/decision/${data}`, selectedAgreementData);
    }
    getAgreementTemplateTagging() {
        return this.apiService.get(this.service, `/v1/agreements/template_tagging`);
    }
    // WAITING LIST
    getListWaitingListCandidate(params) {
        return this.apiService.get(this.service, `/v1/waiting-list/candidates`, params);
    }
    postponeCandidate(data) {
        return this.apiService.post(this.service, `/v1/waiting-list/candidates/postpone`, data);
    }
    getReRegisterCancelledCandidateList(params) {
        return this.apiService.get(this.service, `/v1/re-register/candidates/cancelled`, params);
    }
    getReRegisterCandidateListFiltered(params) {
        return this.apiService.get(this.service, `/v1/re-register/candidates`, params);
    }
    reRegisterCandidates(data) {
        return this.apiService.put(this.service, '/v1/re-register/candidates', data);
    }
    candidateReRegisterEdit(data) {
        return this.apiService.patch(this.service, '/v1/re-register/candidates', data);
    }
    candidateWaitingList(params, real = false) {
        return this.apiService.get(this.service, '/v1/waiting-list/filtered-candidates', params, true, real);
    }
    deleteCandidateWaitingList(data) {
        return this.apiService.post(this.service, `/v1/waiting-list/candidates/delete`, data);
    }
    batchStatus(batchId, localTime) {
        return this.apiService.post(this.service, `/v1/batches/${batchId}/status`, { time: localTime });
    }
    continueWaitingList(candidateId) {
        return this.apiService.get(this.service, `/v1/waiting-list/candidates/${candidateId}/continue`);
    }
    candidateWaitingListExportExcel(params) {
        return this.apiService.get(this.service, '/export/v1/waiting-list/candidates/excel', params, true, false, {
            responseType: 'blob',
        });
    }
    deleteQuizDraft(params) {
        return this.apiService.post(this.service, '/v1/schedules/delete-quiz', params);
    }
    checkSteps(candidateId, step) {
        return this.apiService.get(this.service, `/v1/candidates/${candidateId}/check-steps/${step}`);
    }
    customFormCreate(data) {
        return this.apiService.put(this.service, '/v1/custom-form', data);
    }
    customFormUpdate(formId, data) {
        return this.apiService.patch(this.service, `/v1/custom-form/${formId}`, data);
    }
    customFormDetail(formId) {
        return this.apiService.get(this.service, `/v1/custom-form/${formId}`);
    }
    customFormList(params, real = false) {
        return this.apiService.get(this.service, '/v1/custom-form', params, true, real);
    }
    customFormDelete(formId) {
        return this.apiService.delete(this.service, `/v1/custom-form/${formId}`);
    }
    addToWaitingList(data) {
        return this.apiService.post(this.service, `/v1/waiting-list/test-result/candidates/add`, data);
    }
    finalPaymentStatusSync(params) {
        return this.apiService.post(this.service, `/v1/candidates/payments/final/status-sync`, params);
    }
    getGeneratedNisPreview(param) {
        return this.apiService.post(this.service, this.urlTenantHostnameV1 + '/candidates/generate-unique-nis', param);
    }
    // kebutuhan reset password
    resetPasswordRequest(data) {
        const url = this.configService.getApiUrl(this.service, `/authless/v1/reset-password/request`);
        return this.http.post(url, data);
    }
    resetPassword(data) {
        const url = this.configService.getApiUrl(this.service, `/authless/v1/reset-password`);
        return this.http.post(url, data);
    }
}
AdmissionService.ɵfac = function AdmissionService_Factory(t) { return new (t || AdmissionService)(_angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵinject"](_angular_common_http__WEBPACK_IMPORTED_MODULE_13__.HttpClient), _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵinject"](_angular_router__WEBPACK_IMPORTED_MODULE_14__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵinject"](_utils_config_service__WEBPACK_IMPORTED_MODULE_0__.ConfigService), _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵinject"](_auth_service__WEBPACK_IMPORTED_MODULE_1__.AuthService), _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵinject"](_api_service__WEBPACK_IMPORTED_MODULE_2__.ApiService), _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵinject"](_utils_local_storage_service__WEBPACK_IMPORTED_MODULE_3__.LocalStorageService), _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵinject"](_master_data_cache_service__WEBPACK_IMPORTED_MODULE_4__.MasterDataCacheService)); };
AdmissionService.ɵprov = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵdefineInjectable"]({ token: AdmissionService, factory: AdmissionService.ɵfac, providedIn: 'root' });


/***/ }),

/***/ 92668:
/*!********************************************************!*\
  !*** ./src/app/@core/api/master-data-cache.service.ts ***!
  \********************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "MasterDataCacheService": function() { return /* binding */ MasterDataCacheService; }
/* harmony export */ });
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! rxjs/operators */ 12277);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 42741);


/**
 * Generic Cache Service untuk master data yang tidak membutuhkan parameter
 * Menghindari multiple API calls untuk data yang jarang berubah
 *
 * Cache akan expired setiap hari pada jam 23:59:59
 *
 * @example
 * // Dalam service yang menggunakan cache:
 * getMenuList(): Observable<ApiModel<any>> {
 *   return this.masterDataCacheService.getCachedData(
 *     'menuList',
 *     () => this.apiService.get(this.service, '/api/v1/menu')
 *   );
 * }
 */
class MasterDataCacheService {
    constructor() {
        this.caches = new Map();
        this.lastFetchTimes = new Map();
    }
    /**
     * Get end of day timestamp (23:59:59.999)
     * @returns Timestamp untuk akhir hari ini
     */
    getEndOfDayTimestamp() {
        const now = new Date();
        const endOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59, 999);
        return endOfDay.getTime();
    }
    /**
     * Check if cache is still valid (not expired)
     * Cache expired setiap hari pada jam 23:59:59
     * @param lastFetch - Timestamp terakhir fetch
     * @returns true jika cache masih valid
     */
    isCacheStillValid(lastFetch) {
        const now = Date.now();
        // Jika lastFetch adalah 0, cache tidak valid
        if (lastFetch === 0) {
            return false;
        }
        // Jika sekarang sudah melewati end of day dari lastFetch, cache expired
        const lastFetchDate = new Date(lastFetch);
        const lastFetchEndOfDay = new Date(lastFetchDate.getFullYear(), lastFetchDate.getMonth(), lastFetchDate.getDate(), 23, 59, 59, 999).getTime();
        // Cache valid jika sekarang masih di hari yang sama dengan lastFetch
        return now <= lastFetchEndOfDay;
    }
    /**
     * Get cached data or fetch fresh data if cache is expired
     * Cache akan expired setiap hari pada jam 23:59:59
     * @param cacheKey - Unique key untuk cache
     * @param fetchFn - Function untuk fetch data dari API
     * @param forceRefresh - Force refresh cache
     * @returns Observable dengan data
     */
    getCachedData(cacheKey, fetchFn, forceRefresh = false) {
        const lastFetch = this.lastFetchTimes.get(cacheKey) || 0;
        const cachedData = this.caches.get(cacheKey);
        // Jika cache masih valid dan tidak force refresh
        if (!forceRefresh && cachedData && this.isCacheStillValid(lastFetch)) {
            const currentTime = new Date();
            const todayEndOfDay = new Date(currentTime.getFullYear(), currentTime.getMonth(), currentTime.getDate(), 23, 59, 59);
            const timeUntilExpiry = todayEndOfDay.getTime() - currentTime.getTime();
            const hoursUntilExpiry = Math.floor(timeUntilExpiry / (1000 * 60 * 60));
            const minutesUntilExpiry = Math.floor((timeUntilExpiry % (1000 * 60 * 60)) / (1000 * 60));
            // tslint:disable-next-line:no-console
            console.log(`[MasterDataCache] Using cached data for: ${cacheKey} (expires in ${hoursUntilExpiry}h ${minutesUntilExpiry}m)`);
            return cachedData;
        }
        // Fetch data baru dan cache
        const now = Date.now();
        const endOfDay = new Date();
        endOfDay.setHours(23, 59, 59, 999);
        // tslint:disable-next-line:no-console
        console.log(`[MasterDataCache] Fetching fresh data from API for: ${cacheKey} (will expire at ${endOfDay.toLocaleTimeString()})`);
        this.lastFetchTimes.set(cacheKey, now);
        const data$ = fetchFn().pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_0__.shareReplay)(1));
        this.caches.set(cacheKey, data$);
        return data$;
    }
    /**
     * Clear specific cache by key
     */
    clearCache(cacheKey) {
        // tslint:disable-next-line:no-console
        console.log(`[MasterDataCache] Cache cleared for: ${cacheKey}`);
        this.caches.delete(cacheKey);
        this.lastFetchTimes.delete(cacheKey);
    }
    /**
     * Clear all caches
     */
    clearAllCaches() {
        // tslint:disable-next-line:no-console
        console.log('[MasterDataCache] All caches cleared');
        this.caches.clear();
        this.lastFetchTimes.clear();
    }
    /**
     * Check if cache is valid for specific key
     * Cache valid jika masih di hari yang sama
     */
    isCacheValid(cacheKey) {
        const lastFetch = this.lastFetchTimes.get(cacheKey) || 0;
        return this.caches.has(cacheKey) && this.isCacheStillValid(lastFetch);
    }
    /**
     * Get all cache keys
     */
    getCacheKeys() {
        return Array.from(this.caches.keys());
    }
    /**
     * Get cache statistics
     * Includes time until expiry (end of day)
     */
    getCacheStats() {
        const now = Date.now();
        return Array.from(this.caches.keys()).map((key) => {
            const lastFetch = this.lastFetchTimes.get(key) || 0;
            const valid = this.isCacheValid(key);
            let expiresAt;
            if (valid && lastFetch > 0) {
                const lastFetchDate = new Date(lastFetch);
                const endOfDay = new Date(lastFetchDate.getFullYear(), lastFetchDate.getMonth(), lastFetchDate.getDate(), 23, 59, 59, 999);
                expiresAt = endOfDay.toLocaleString();
            }
            return {
                key,
                age: now - lastFetch,
                valid,
                expiresAt,
            };
        });
    }
}
MasterDataCacheService.ɵfac = function MasterDataCacheService_Factory(t) { return new (t || MasterDataCacheService)(); };
MasterDataCacheService.ɵprov = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineInjectable"]({ token: MasterDataCacheService, factory: MasterDataCacheService.ɵfac, providedIn: 'root' });


/***/ }),

/***/ 32623:
/*!********************************************!*\
  !*** ./src/app/@core/guards/auth.guard.ts ***!
  \********************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "AuthGuard": function() { return /* binding */ AuthGuard; }
/* harmony export */ });
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! rxjs */ 7535);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! rxjs/operators */ 88561);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! rxjs/operators */ 72072);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 42741);
/* harmony import */ var _api_auth_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../api/auth.service */ 20586);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/router */ 29535);
/* harmony import */ var _utils_local_storage_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../utils/local-storage.service */ 74216);






/**
 * AuthGuard - Simplified version
 *
 * Caching logic has been moved to AuthService.check()
 * This guard now only handles routing logic
 */
class AuthGuard {
    constructor(authService, router, localStorageService, route) {
        this.authService = authService;
        this.router = router;
        this.localStorageService = localStorageService;
        this.route = route;
    }
    canActivate(next, state) {
        if (next.queryParams['token']) {
            return true;
        }
        // AuthService.check() now handles caching internally
        return this.authService.check('auth-guard').pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => {
            if (res && res.status) {
                return true;
            }
            throw (0,rxjs__WEBPACK_IMPORTED_MODULE_3__.throwError)('error');
        }), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_4__.catchError)((err) => {
            this.authService.clearCheckCache(); // Clear cache on error
            this.localStorageService.clear();
            this.router.navigate(['/auth/login']);
            throw err;
        }));
    }
    canActivateChild(childRoute, state) {
        // AuthService.check() now handles caching internally
        return this.authService.check('auth-guard-child').pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => {
            if (res && res.status) {
                return true;
            }
            throw (0,rxjs__WEBPACK_IMPORTED_MODULE_3__.throwError)('error');
        }), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_4__.catchError)((err) => {
            this.authService.clearCheckCache(); // Clear cache on error
            this.localStorageService.clear();
            this.router.navigate(['/auth/login']);
            throw err;
        }));
    }
}
AuthGuard.ɵfac = function AuthGuard_Factory(t) { return new (t || AuthGuard)(_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵinject"](_api_auth_service__WEBPACK_IMPORTED_MODULE_0__.AuthService), _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵinject"](_angular_router__WEBPACK_IMPORTED_MODULE_6__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵinject"](_utils_local_storage_service__WEBPACK_IMPORTED_MODULE_1__.LocalStorageService), _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵinject"](_angular_router__WEBPACK_IMPORTED_MODULE_6__.ActivatedRoute)); };
AuthGuard.ɵprov = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdefineInjectable"]({ token: AuthGuard, factory: AuthGuard.ɵfac, providedIn: 'root' });


/***/ })

}]);