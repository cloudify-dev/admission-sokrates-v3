(self["webpackChunksokrates_admission_frontend"] = self["webpackChunksokrates_admission_frontend"] || []).push([["default-src_app_core_api_store-new_service_ts-src_app_core_components_admission-candidate-agr-c484c1"],{

/***/ 76507:
/*!************************************************!*\
  !*** ./src/app/@core/api/store-new.service.ts ***!
  \************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "StoreNewService": function() { return /* binding */ StoreNewService; }
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 42741);
/* harmony import */ var _api_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./api.service */ 66948);


class StoreNewService {
    // pakai v2 untuk new store
    constructor(apiService) {
        this.apiService = apiService;
        this.service = 'store-http';
    }
    getProductCategoryList() {
        return this.apiService.post(this.service, `/api/v2/product-categories`);
    }
    getFilteredProductList(params) {
        return this.apiService.post(this.service, `/api/v2/products`, params);
    }
    getProductDetail(productName, params) {
        return this.apiService.post(this.service, '/api/v2/products/detail/' + productName, params);
    }
    getFilteredShowcaseList(params) {
        return this.apiService.post(this.service, `/api/v2/showcases`, params);
    }
    getFilteredProductListByShowcaseId(params) {
        return this.apiService.post(this.service, `/api/v2/products/filtered/showcases`, params);
    }
    getShowcaseDetail(etalaseId) {
        return this.apiService.get(this.service, '/api/v2/showcases/detail/' + etalaseId);
    }
}
StoreNewService.ɵfac = function StoreNewService_Factory(t) { return new (t || StoreNewService)(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵinject"](_api_service__WEBPACK_IMPORTED_MODULE_0__.ApiService)); };
StoreNewService.ɵprov = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineInjectable"]({ token: StoreNewService, factory: StoreNewService.ɵfac });


/***/ }),

/***/ 2596:
/*!***********************************************************************************************************!*\
  !*** ./src/app/@core/components/admission-candidate-agreement/admission-candidate-agreement.component.ts ***!
  \***********************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "AdmissionCandidateAgreementComponent": function() { return /* binding */ AdmissionCandidateAgreementComponent; }
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 42741);
/* harmony import */ var _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @ng-bootstrap/ng-bootstrap */ 72075);
/* harmony import */ var _api_admission_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../api/admission.service */ 78891);
/* harmony import */ var _nebular_theme__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @nebular/theme */ 53881);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ngx-translate/core */ 81633);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/common */ 16274);







const _c0 = ["agreementModal"];
function AdmissionCandidateAgreementComponent_ng_template_0_div_5_button_1_Template(rf, ctx) { if (rf & 1) {
    const _r12 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "button", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function AdmissionCandidateAgreementComponent_ng_template_0_div_5_button_1_Template_button_click_0_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r12); const ctx_r11 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](3); return ctx_r11.closeModal(); });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](1, "span", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](2, "\u00D7");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
} }
function AdmissionCandidateAgreementComponent_ng_template_0_div_5_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](1, AdmissionCandidateAgreementComponent_ng_template_0_div_5_button_1_Template, 3, 0, "button", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", !ctx_r4.autoClose);
} }
function AdmissionCandidateAgreementComponent_ng_template_0_div_8_Template(rf, ctx) { if (rf & 1) {
    const _r14 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](1, "button", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function AdmissionCandidateAgreementComponent_ng_template_0_div_8_Template_button_click_1_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r14); const ctx_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](2); return ctx_r13.decisionAgreement(true); });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("disabled", !ctx_r5.isSubmitEnabled)("nbSpinner", ctx_r5.loading.agreement);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵpipeBind1"](3, 3, "main.understand"), " ");
} }
function AdmissionCandidateAgreementComponent_ng_template_0_div_9_div_8_span_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "span", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](1, "nb-icon", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](4, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r16 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵpipeBind1"](3, 2, "other.menu_admission.agreement.list.signed_by"), ": ");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](ctx_r16.currentAgreement.signature_user_name);
} }
function AdmissionCandidateAgreementComponent_ng_template_0_div_9_div_8_span_2_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "span", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](1, "nb-icon", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r17 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate1"](" ", ctx_r17.formatAgreementDate(ctx_r17.currentAgreement.agree_time), " ");
} }
function AdmissionCandidateAgreementComponent_ng_template_0_div_9_div_8_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](1, AdmissionCandidateAgreementComponent_ng_template_0_div_9_div_8_span_1_Template, 6, 4, "span", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](2, AdmissionCandidateAgreementComponent_ng_template_0_div_9_div_8_span_2_Template, 3, 1, "span", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r15 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx_r15.currentAgreement == null ? null : ctx_r15.currentAgreement.signature_user_name);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx_r15.currentAgreement == null ? null : ctx_r15.currentAgreement.agree_time);
} }
function AdmissionCandidateAgreementComponent_ng_template_0_div_9_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](1, "div", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](2, "div", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](3, "nb-icon", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](4, "div", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](5, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵpipe"](7, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](8, AdmissionCandidateAgreementComponent_ng_template_0_div_9_div_8_Template, 3, 2, "div", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵpipeBind1"](7, 2, "other.menu_admission.agreement.list.agreement_already_confirmed"));
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", (ctx_r6.currentAgreement == null ? null : ctx_r6.currentAgreement.signature_user_name) || (ctx_r6.currentAgreement == null ? null : ctx_r6.currentAgreement.agree_time));
} }
function AdmissionCandidateAgreementComponent_ng_template_0_div_10_Template(rf, ctx) { if (rf & 1) {
    const _r19 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function AdmissionCandidateAgreementComponent_ng_template_0_div_10_Template_div_click_0_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r19); const ctx_r18 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](2); return ctx_r18.scrollToIUnderstandButton(); });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](1, "nb-icon", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
} }
function AdmissionCandidateAgreementComponent_ng_template_0_span_14_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "span", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r8 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate4"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵpipeBind1"](2, 4, "other.menu_admission.agreement.list.document"), " ", ctx_r8.currentAgreementNumber, " ", _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵpipeBind1"](3, 6, "main.of"), " ", ctx_r8.totalAgreements, " ");
} }
function AdmissionCandidateAgreementComponent_ng_template_0_div_15_Template(rf, ctx) { if (rf & 1) {
    const _r21 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](1, "button", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function AdmissionCandidateAgreementComponent_ng_template_0_div_15_Template_button_click_1_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r21); const ctx_r20 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](2); return ctx_r20.goToPreviousAgreement(); });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](2, "nb-icon", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](5, "button", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function AdmissionCandidateAgreementComponent_ng_template_0_div_15_Template_button_click_5_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r21); const ctx_r22 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](2); return ctx_r22.goToNextAgreement(); });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵpipe"](7, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](8, "nb-icon", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("disabled", !ctx_r9.canGoPrevious);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵpipeBind1"](4, 4, "main.previous"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("disabled", !ctx_r9.canGoNext);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵpipeBind1"](7, 6, "main.next_formal"), " ");
} }
function AdmissionCandidateAgreementComponent_ng_template_0_Template(rf, ctx) { if (rf & 1) {
    const _r24 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](1, "div", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](2, "div", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](3, "h5", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](5, AdmissionCandidateAgreementComponent_ng_template_0_div_5_Template, 2, 1, "div", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](6, "div", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("scroll", function AdmissionCandidateAgreementComponent_ng_template_0_Template_div_scroll_6_listener($event) { _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r24); const ctx_r23 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](); return ctx_r23.scrollingAgreementModal($event); });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](7, "div", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](8, AdmissionCandidateAgreementComponent_ng_template_0_div_8_Template, 4, 5, "div", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](9, AdmissionCandidateAgreementComponent_ng_template_0_div_9_Template, 9, 4, "div", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](10, AdmissionCandidateAgreementComponent_ng_template_0_div_10_Template, 2, 0, "div", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](11, "div", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](12, "div", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](13, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](14, AdmissionCandidateAgreementComponent_ng_template_0_span_14_Template, 4, 8, "span", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](15, AdmissionCandidateAgreementComponent_ng_template_0_div_15_Template, 9, 8, "div", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("nbSpinner", ctx_r1.loading.agreement);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](ctx_r1.currentAgreement == null ? null : ctx_r1.currentAgreement.agreement_title);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx_r1.forceOpen);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("innerHTML", ctx_r1.agreementContent, _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵsanitizeHtml"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", !ctx_r1.isCurrentAgreementSigned);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx_r1.isCurrentAgreementSigned);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx_r1.showScrollIndicator);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx_r1.totalAgreements > 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx_r1.totalAgreements > 1);
} }
class AdmissionCandidateAgreementComponent {
    constructor(modalService, ref, admissionService, toastr, translate) {
        this.modalService = modalService;
        this.ref = ref;
        this.admissionService = admissionService;
        this.toastr = toastr;
        this.translate = translate;
        this.candidateId = null;
        this.agreements = [];
        this.stepName = '';
        this.open = false;
        this.autoClose = true; // Default true untuk backward compatibility
        this.forceOpen = false; // Force open modal even if all agreements are signed (for Files tab view)
        this.close = new _angular_core__WEBPACK_IMPORTED_MODULE_1__.EventEmitter();
        this.allAgreementsConfirmed = new _angular_core__WEBPACK_IMPORTED_MODULE_1__.EventEmitter();
        this.loading = {
            agreement: false,
        };
        this.isSubmitEnabled = false;
        this.agreementLoaded = false;
        this.showScrollIndicator = false;
        this.currentAgreementIndex = 0;
        this.currentAgreement = null;
        this.agreementContent = null;
        this.confirmedAgreements = new Set();
        this.ngbModalOptions = {
            backdrop: 'static',
            keyboard: false,
            size: 'xl',
            centered: true,
            scrollable: true,
        };
    }
    ngOnInit() { }
    ngOnChanges(changes) {
        if (changes.open || changes.agreements) {
            if (this.open && this.agreements && this.agreements.length > 0) {
                this.currentAgreementIndex = 0;
                this.confirmedAgreements.clear();
                // Delay to ensure view is ready
                setTimeout(() => {
                    this.loadAgreementContent();
                }, 100);
            }
        }
    }
    ngAfterViewInit() {
        // If modal should be open on init
        if (this.open && this.agreements && this.agreements.length > 0) {
            setTimeout(() => {
                this.loadAgreementContent();
            }, 100);
        }
        this.ref.detectChanges();
    }
    loadAgreementContent() {
        if (!this.agreementModal) {
            console.warn('Agreement modal ViewChild not ready yet');
            return;
        }
        if (this.agreements && this.agreements.length > 0) {
            // Check if all agreements are already signed
            const unsignedAgreements = this.agreements.filter((agreement) => !agreement.is_signed);
            // Only close modal if all signed AND not forced to open (for Files tab view)
            if (unsignedAgreements.length === 0 && !this.forceOpen) {
                // All agreements are already signed, close modal
                this.closeModal();
                return;
            }
            // Set current agreement to the first one (regardless of signed status)
            this.currentAgreement = this.agreements[this.currentAgreementIndex];
            this.agreementContent = this.currentAgreement.agreement_content;
            this.isSubmitEnabled = false;
            this.agreementLoaded = true;
            if (!this.modalRef) {
                try {
                    this.modalRef = this.modalService.open(this.agreementModal, this.ngbModalOptions);
                }
                catch (error) {
                    console.error('Error opening modal:', error);
                    return;
                }
            }
            // Check if content is short enough to enable submit immediately
            setTimeout(() => {
                this.checkScrollState();
                this.setupResizeObserver();
            }, 500);
            this.ref.detectChanges();
        }
    }
    checkScrollState() {
        var _a, _b, _c, _d;
        const modalBody = (_d = (_c = (_b = (_a = this.agreementModal) === null || _a === void 0 ? void 0 : _a.elementRef) === null || _b === void 0 ? void 0 : _b.nativeElement) === null || _c === void 0 ? void 0 : _c.ownerDocument) === null || _d === void 0 ? void 0 : _d.querySelector('.modal-body');
        if (modalBody) {
            // Check if scrollable with 5px tolerance
            const isScrollable = modalBody.scrollHeight > modalBody.clientHeight + 5;
            const scrolledToBottom = Math.abs(modalBody.scrollHeight - modalBody.scrollTop - modalBody.clientHeight) <= 5;
            if (!isScrollable || scrolledToBottom) {
                // Content is short or already at bottom, enable button
                this.isSubmitEnabled = true;
                this.showScrollIndicator = false;
            }
            else {
                // Content is scrollable and not at bottom
                this.isSubmitEnabled = false;
                this.showScrollIndicator = true;
            }
            this.ref.detectChanges();
        }
    }
    setupResizeObserver() {
        var _a, _b, _c, _d;
        const modalBody = (_d = (_c = (_b = (_a = this.agreementModal) === null || _a === void 0 ? void 0 : _a.elementRef) === null || _b === void 0 ? void 0 : _b.nativeElement) === null || _c === void 0 ? void 0 : _c.ownerDocument) === null || _d === void 0 ? void 0 : _d.querySelector('.modal-body');
        if (modalBody && !this.resizeObserver) {
            this.resizeObserver = new ResizeObserver(() => {
                this.checkScrollState();
            });
            this.resizeObserver.observe(modalBody);
        }
    }
    scrollingAgreementModal(event) {
        const target = event.target;
        // Add tolerance of 5 pixels for scroll detection
        const scrolledToBottom = Math.abs(target.scrollHeight - target.scrollTop - target.clientHeight) <= 5;
        this.isSubmitEnabled = scrolledToBottom;
        // Hide scroll indicator only when reaches bottom
        if (scrolledToBottom) {
            this.showScrollIndicator = false;
        }
        else {
            // Show indicator if not at bottom and content is scrollable
            const isScrollable = target.scrollHeight > target.clientHeight + 5;
            this.showScrollIndicator = isScrollable;
        }
        this.ref.detectChanges();
    }
    scrollToIUnderstandButton() {
        var _a, _b, _c, _d;
        const modalBody = (_d = (_c = (_b = (_a = this.agreementModal) === null || _a === void 0 ? void 0 : _a.elementRef) === null || _b === void 0 ? void 0 : _b.nativeElement) === null || _c === void 0 ? void 0 : _c.ownerDocument) === null || _d === void 0 ? void 0 : _d.querySelector('.modal-body');
        if (modalBody) {
            // Scroll to the very bottom of modal-body
            setTimeout(() => {
                modalBody.scrollTo({
                    top: modalBody.scrollHeight,
                    behavior: 'smooth',
                });
                // After scroll completes, check scroll state to update button and indicator
                setTimeout(() => {
                    this.checkScrollState();
                }, 500);
            }, 10);
        }
    }
    goToNextAgreement() {
        // Navigate through ALL agreements (signed and unsigned)
        if (this.currentAgreementIndex < this.agreements.length - 1) {
            this.currentAgreementIndex++;
            this.isSubmitEnabled = false;
            this.currentAgreement = this.agreements[this.currentAgreementIndex];
            this.agreementContent = this.currentAgreement.agreement_content;
            // Check scroll state after content loads
            setTimeout(() => {
                this.checkScrollState();
            }, 500);
            this.ref.detectChanges();
        }
    }
    goToPreviousAgreement() {
        if (this.currentAgreementIndex > 0) {
            this.currentAgreementIndex--;
            this.isSubmitEnabled = false;
            this.currentAgreement = this.agreements[this.currentAgreementIndex];
            this.agreementContent = this.currentAgreement.agreement_content;
            // Check scroll state after content loads
            setTimeout(() => {
                this.checkScrollState();
            }, 500);
            this.ref.detectChanges();
        }
    }
    decisionAgreement(decision) {
        if (!decision) {
            this.closeModal();
            return;
        }
        this.loading.agreement = true;
        this.isSubmitEnabled = false;
        this.ref.detectChanges();
        this.admissionService.decisionAgreement(this.candidateId, decision, this.currentAgreement).subscribe({
            next: (res) => {
                if (res.status) {
                    // Mark this agreement as confirmed in local state
                    this.confirmedAgreements.add(this.currentAgreement.agreement_batch_setting_id);
                    // Update is_signed flag in the agreements array
                    const agreementIndex = this.agreements.findIndex((agreement) => agreement.agreement_batch_setting_id === this.currentAgreement.agreement_batch_setting_id);
                    if (agreementIndex !== -1) {
                        this.agreements[agreementIndex].is_signed = true;
                        // ambil data yang barusan ditanda tangani
                        this.agreements[agreementIndex].signature_user_name = res.data.signature_user_name;
                        this.agreements[agreementIndex].agree_time = res.data.agree_time;
                    }
                    const unsignedAgreements = this.agreements.filter((agreement) => !agreement.is_signed);
                    // Check if this was the last agreement
                    if (unsignedAgreements.length === 0) {
                        // All agreements confirmed
                        this.loading.agreement = false;
                        // Only close modal if autoClose is true
                        if (this.autoClose) {
                            this.closeModal();
                        }
                        this.allAgreementsConfirmed.emit(true);
                    }
                    else {
                        // Move to next agreement (if available)
                        this.loading.agreement = false;
                        if (this.currentAgreementIndex < this.agreements.length - 1) {
                            this.goToNextAgreement();
                        }
                        else {
                            // If at last agreement, just refresh the view
                            this.ref.detectChanges();
                        }
                    }
                }
                else {
                    this.loading.agreement = false;
                    this.toastr.danger(res.message, 'Error');
                }
                this.ref.detectChanges();
            },
            error: (err) => {
                console.error(err);
                this.loading.agreement = false;
                this.toastr.danger(err.message || 'An error occurred', 'Error');
                this.ref.detectChanges();
            },
        });
    }
    closeModal() {
        // Cleanup resize observer
        if (this.resizeObserver) {
            this.resizeObserver.disconnect();
            this.resizeObserver = null;
        }
        if (this.modalRef) {
            this.modalRef.close();
            this.modalRef = null;
        }
        this.modalService.dismissAll();
        this.close.emit(true);
    }
    get totalAgreements() {
        // Return total of ALL agreements (signed and unsigned)
        return this.agreements.length;
    }
    get currentAgreementNumber() {
        return this.currentAgreementIndex + 1;
    }
    get canGoNext() {
        var _a, _b;
        // Can navigate to next if:
        // 1. Not at the last agreement, AND
        // 2. Current agreement is already signed OR has been confirmed in this session
        return (this.currentAgreementIndex < this.agreements.length - 1 &&
            (((_a = this.currentAgreement) === null || _a === void 0 ? void 0 : _a.is_signed) === true ||
                this.confirmedAgreements.has((_b = this.currentAgreement) === null || _b === void 0 ? void 0 : _b.agreement_batch_setting_id)));
    }
    get canGoPrevious() {
        return this.currentAgreementIndex > 0;
    }
    get isLastAgreement() {
        const unsignedAgreements = this.agreements.filter((agreement) => !agreement.is_signed);
        return this.currentAgreementIndex >= unsignedAgreements.length - 1;
    }
    get isCurrentAgreementSigned() {
        var _a;
        return ((_a = this.currentAgreement) === null || _a === void 0 ? void 0 : _a.is_signed) === true;
    }
    formatAgreementDate(isoDate) {
        if (!isoDate)
            return '';
        const date = new Date(isoDate);
        const currentLang = this.translate.currentLang || 'en';
        if (currentLang === 'id') {
            // Format Indonesia: 20 Januari 2026, 13:05
            const months = [
                'Januari',
                'Februari',
                'Maret',
                'April',
                'Mei',
                'Juni',
                'Juli',
                'Agustus',
                'September',
                'Oktober',
                'November',
                'Desember',
            ];
            const day = date.getDate();
            const month = months[date.getMonth()];
            const year = date.getFullYear();
            const hours = date.getHours().toString().padStart(2, '0');
            const minutes = date.getMinutes().toString().padStart(2, '0');
            return `${day} ${month} ${year}, ${hours}:${minutes}`;
        }
        else {
            // Format English: January 20, 2026, 1:05 PM
            const options = {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: 'numeric',
                minute: '2-digit',
                hour12: true,
            };
            return date.toLocaleString('en-US', options);
        }
    }
    ngOnDestroy() {
        // Cleanup resize observer on component destroy
        if (this.resizeObserver) {
            this.resizeObserver.disconnect();
            this.resizeObserver = null;
        }
    }
}
AdmissionCandidateAgreementComponent.ɵfac = function AdmissionCandidateAgreementComponent_Factory(t) { return new (t || AdmissionCandidateAgreementComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](_ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_2__.NgbModal), _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_1__.ChangeDetectorRef), _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](_api_admission_service__WEBPACK_IMPORTED_MODULE_0__.AdmissionService), _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_3__.NbToastrService), _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](_ngx_translate_core__WEBPACK_IMPORTED_MODULE_4__.TranslateService)); };
AdmissionCandidateAgreementComponent.ɵcmp = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineComponent"]({ type: AdmissionCandidateAgreementComponent, selectors: [["skr-admission-candidate-agreement"]], viewQuery: function AdmissionCandidateAgreementComponent_Query(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵviewQuery"](_c0, 5);
    } if (rf & 2) {
        let _t;
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵloadQuery"]()) && (ctx.agreementModal = _t.first);
    } }, inputs: { candidateId: "candidateId", agreements: "agreements", stepName: "stepName", open: "open", autoClose: "autoClose", forceOpen: "forceOpen" }, outputs: { close: "close", allAgreementsConfirmed: "allAgreementsConfirmed" }, features: [_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵNgOnChangesFeature"]], decls: 2, vars: 0, consts: [["agreementModal", ""], ["nbSpinnerSize", "giant", 1, "modal-content", 3, "nbSpinner"], [1, "modal-header"], [1, "d-flex", "align-items-center"], [1, "mb-0"], [4, "ngIf"], [1, "modal-body", 3, "scroll"], [3, "innerHTML"], ["class", "d-flex justify-content-end mt-3", "id", "iUnderstandButton", 4, "ngIf"], ["class", "mt-3", "id", "iUnderstandButton", 4, "ngIf"], ["class", "scroll-indicator", 3, "click", 4, "ngIf"], [1, "modal-footer"], [1, "d-flex", "justify-content-between", "align-items-center", "w-100"], ["class", "text-muted", 4, "ngIf"], ["aria-label", "Close", "class", "close", "type", "button", 3, "click", 4, "ngIf"], ["aria-label", "Close", "type", "button", 1, "close", 3, "click"], ["aria-hidden", "true"], ["id", "iUnderstandButton", 1, "d-flex", "justify-content-end", "mt-3"], ["nbButton", "", "status", "success", 3, "disabled", "nbSpinner", "click"], ["id", "iUnderstandButton", 1, "mt-3"], [1, "alert", "alert-success", "mb-0"], [1, "d-flex", "align-items-start"], ["icon", "checkmark-circle-outline", 1, "mr-2", 2, "font-size", "1.5rem"], [1, "flex-grow-1"], ["class", "mt-2", 4, "ngIf"], [1, "mt-2"], ["class", "text-muted d-block text-xs", 4, "ngIf"], [1, "text-muted", "d-block", "text-xs"], ["icon", "person-outline", 1, "mr-1"], ["icon", "clock-outline", 1, "mr-1"], [1, "scroll-indicator", 3, "click"], ["icon", "arrow-downward-outline"], [1, "text-muted"], ["nbButton", "", "size", "small", "status", "warning", 1, "mr-2", 3, "disabled", "click"], ["icon", "arrow-back-outline"], ["nbButton", "", "size", "small", "status", "success", 3, "disabled", "click"], ["icon", "arrow-forward-outline"]], template: function AdmissionCandidateAgreementComponent_Template(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](0, AdmissionCandidateAgreementComponent_ng_template_0_Template, 16, 9, "ng-template", null, 0, _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplateRefExtractor"]);
    } }, directives: [_nebular_theme__WEBPACK_IMPORTED_MODULE_3__.NbSpinnerDirective, _angular_common__WEBPACK_IMPORTED_MODULE_5__.NgIf, _nebular_theme__WEBPACK_IMPORTED_MODULE_3__.NbButtonComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_3__.NbIconComponent], pipes: [_ngx_translate_core__WEBPACK_IMPORTED_MODULE_4__.TranslatePipe], styles: [".modal-content[_ngcontent-%COMP%] {\n  position: relative;\n}\n\n.modal-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n\n.modal-header[_ngcontent-%COMP%]   h5[_ngcontent-%COMP%] {\n  margin: 0;\n}\n\n.modal-body[_ngcontent-%COMP%] {\n  overflow-y: auto;\n  padding-bottom: 1rem;\n}\n\n.modal-body[_ngcontent-%COMP%]   .alert[_ngcontent-%COMP%] {\n  padding: 1rem;\n  border-radius: 0.5rem;\n}\n\n.modal-body[_ngcontent-%COMP%]   .alert[_ngcontent-%COMP%]   nb-icon[_ngcontent-%COMP%] {\n  font-size: 1.25rem;\n  flex-shrink: 0;\n}\n\n.modal-body[_ngcontent-%COMP%]   .alert[_ngcontent-%COMP%]   .text-xs[_ngcontent-%COMP%] {\n  line-height: 1.6;\n}\n\n.modal-body[_ngcontent-%COMP%]   .alert[_ngcontent-%COMP%]   .text-xs[_ngcontent-%COMP%]   nb-icon[_ngcontent-%COMP%] {\n  font-size: 1rem;\n}\n\n.modal-body[_ngcontent-%COMP%]   .alert-success[_ngcontent-%COMP%] {\n  background-color: #d4edda;\n  border: 1px solid #c3e6cb;\n  color: #155724;\n}\n\n.scroll-indicator[_ngcontent-%COMP%] {\n  position: absolute;\n  bottom: 100px;\n  right: 30px;\n  z-index: 10;\n  background: var(--primary-color);\n  color: white;\n  width: 45px;\n  height: 45px;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);\n  animation: bounce 2s infinite;\n  cursor: pointer;\n  pointer-events: auto;\n  transition: background 0.3s ease, transform 0.2s ease;\n}\n\n.scroll-indicator[_ngcontent-%COMP%]:hover {\n  background: var(--brand-600);\n  transform: scale(1.1);\n}\n\n.scroll-indicator[_ngcontent-%COMP%]:active {\n  transform: scale(0.95);\n}\n\n.scroll-indicator[_ngcontent-%COMP%]   nb-icon[_ngcontent-%COMP%] {\n  font-size: 22px;\n}\n\n@keyframes bounce {\n  0%, 20%, 50%, 80%, 100% {\n    transform: translateY(0);\n  }\n  40% {\n    transform: translateY(-10px);\n  }\n  60% {\n    transform: translateY(-5px);\n  }\n}\n\n\n\n@media (max-width: 599px) {\n  .modal-body[_ngcontent-%COMP%] {\n    max-height: 200px;\n  }\n\n  .scroll-indicator[_ngcontent-%COMP%] {\n    bottom: 80px;\n    right: 20px;\n    width: 40px;\n    height: 40px;\n  }\n  .scroll-indicator[_ngcontent-%COMP%]   nb-icon[_ngcontent-%COMP%] {\n    font-size: 20px;\n  }\n}\n\n\n\n@media (min-width: 600px) and (max-width: 1199px) {\n  .modal-body[_ngcontent-%COMP%] {\n    max-height: 400px;\n  }\n\n  .scroll-indicator[_ngcontent-%COMP%] {\n    bottom: 90px;\n    right: 25px;\n  }\n}\n\n\n\n@media (min-width: 1200px) {\n  .modal-body[_ngcontent-%COMP%] {\n    max-height: 600px;\n  }\n}\n\n.modal-footer[_ngcontent-%COMP%] {\n  border-top: 1px solid #dee2e6;\n  padding: 0.75rem 1.25rem;\n}\n\n.modal-footer[_ngcontent-%COMP%]   .w-100[_ngcontent-%COMP%] {\n  width: 100%;\n}"], changeDetection: 0 });


/***/ }),

/***/ 1404:
/*!********************************************************************************************************!*\
  !*** ./src/app/@core/components/admission-candidate-agreement/admission-candidate-agreement.module.ts ***!
  \********************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "AdmissionCandidateAgreementModule": function() { return /* binding */ AdmissionCandidateAgreementModule; }
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/common */ 16274);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ngx-translate/core */ 81633);
/* harmony import */ var _nebular_theme__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @nebular/theme */ 53881);
/* harmony import */ var _api_admission_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../api/admission.service */ 78891);
/* harmony import */ var _admission_candidate_agreement_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./admission-candidate-agreement.component */ 2596);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 42741);






class AdmissionCandidateAgreementModule {
}
AdmissionCandidateAgreementModule.ɵfac = function AdmissionCandidateAgreementModule_Factory(t) { return new (t || AdmissionCandidateAgreementModule)(); };
AdmissionCandidateAgreementModule.ɵmod = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineNgModule"]({ type: AdmissionCandidateAgreementModule });
AdmissionCandidateAgreementModule.ɵinj = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineInjector"]({ providers: [_api_admission_service__WEBPACK_IMPORTED_MODULE_0__.AdmissionService], imports: [[_angular_common__WEBPACK_IMPORTED_MODULE_3__.CommonModule, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_4__.TranslateModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_5__.NbButtonModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_5__.NbSpinnerModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_5__.NbIconModule]] });
(function () { (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵsetNgModuleScope"](AdmissionCandidateAgreementModule, { declarations: [_admission_candidate_agreement_component__WEBPACK_IMPORTED_MODULE_1__.AdmissionCandidateAgreementComponent], imports: [_angular_common__WEBPACK_IMPORTED_MODULE_3__.CommonModule, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_4__.TranslateModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_5__.NbButtonModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_5__.NbSpinnerModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_5__.NbIconModule], exports: [_admission_candidate_agreement_component__WEBPACK_IMPORTED_MODULE_1__.AdmissionCandidateAgreementComponent] }); })();


/***/ }),

/***/ 11741:
/*!*****************************************************************************************************************!*\
  !*** ./src/app/@core/components/select-admission-payment-methods/select-admission-payment-methods.component.ts ***!
  \*****************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SelectAdmissionPaymentMethodsComponent": function() { return /* binding */ SelectAdmissionPaymentMethodsComponent; }
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 42741);
/* harmony import */ var _data_code__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../data/code */ 93605);
/* harmony import */ var _nebular_theme__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @nebular/theme */ 53881);
/* harmony import */ var _api_admission_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../api/admission.service */ 78891);
/* harmony import */ var _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ng-select/ng-select */ 21499);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ 93324);







const _c0 = ["selectAdmissionPaymentMethods"];
class SelectAdmissionPaymentMethodsComponent {
    constructor(toastr, ref, admissionService) {
        this.toastr = toastr;
        this.ref = ref;
        this.admissionService = admissionService;
        this.placeholder = 'Select Payment Method';
        this.methodName = null;
        this.isDisabled = false;
        this.allowManualPayment = false;
        this.isVaNumberAvailable = false;
        this.isNonVaActive = false;
        this.anyPaymentGatewayActive = false;
        this.methodChanged = new _angular_core__WEBPACK_IMPORTED_MODULE_2__.EventEmitter();
        this.loading = false;
        this.subscription = null;
        this.paymentGatewayAvailable = false;
        this.items = [];
        this.item = null;
        this.error = null;
    }
    ngOnInit() {
        this.getPaymentMethods();
    }
    ngOnChanges(changes) {
        this.item = null;
        if (changes.methodName
            || changes.isDisabled) {
            if (changes.methodName) {
                this.methodName = changes.methodName.currentValue;
            }
            if (this.isDisabled) {
                this.getPaymentMethods();
            }
            if (this.items.length > 0) {
                this.item = this.items.find(i => i.method_name === this.methodName);
                this.onChangeSelected(this.item);
            }
            else {
                this.getPaymentMethods();
            }
        }
    }
    getPaymentMethods() {
        if (this.subscription) {
            this.subscription.unsubscribe();
        }
        const data = {
            is_va_number_available: this.isVaNumberAvailable,
            is_non_va_active: this.isNonVaActive,
            any_payment_gateway_active: this.anyPaymentGatewayActive,
        };
        this.loading = true;
        this.subscription =
            this
                .admissionService
                .getPaymentMethods(data)
                .subscribe(res => {
                if (res.status) {
                    this.items = res.data;
                    // kalau ngga ada akses manual payment, langsung disable aja dan hard code Payment Gateway
                    if (!this.allowManualPayment) {
                        this.isDisabled = true;
                        this.methodName = 'Payment Gateway';
                    }
                    if (this.methodName) {
                        this.item = this.items.find(i => i.method_name === this.methodName);
                        this.onChangeSelected(this.item);
                    }
                }
                else {
                    this.error = res.message;
                    this.toastr.danger(this.error, _data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
                }
                this.loading = false;
                this.ref.detectChanges();
            }, err => {
                this.error = _data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error;
                this.toastr.danger(this.error, _data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
                this.loading = false;
                this.ref.detectChanges();
            });
    }
    onChangeSelected(item) {
        if (!item) {
            this.item = null;
            this.methodChanged.emit(null);
            return;
        }
        this.methodChanged.emit(item.method_name);
    }
}
SelectAdmissionPaymentMethodsComponent.ɵfac = function SelectAdmissionPaymentMethodsComponent_Factory(t) { return new (t || SelectAdmissionPaymentMethodsComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_3__.NbToastrService), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_2__.ChangeDetectorRef), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_api_admission_service__WEBPACK_IMPORTED_MODULE_1__.AdmissionService)); };
SelectAdmissionPaymentMethodsComponent.ɵcmp = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineComponent"]({ type: SelectAdmissionPaymentMethodsComponent, selectors: [["skr-select-admission-payment-methods"]], viewQuery: function SelectAdmissionPaymentMethodsComponent_Query(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵviewQuery"](_c0, 5);
    } if (rf & 2) {
        let _t;
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵloadQuery"]()) && (ctx.selectAdmissionPaymentMethods = _t.first);
    } }, inputs: { placeholder: "placeholder", methodName: "methodName", isDisabled: "isDisabled", allowManualPayment: "allowManualPayment", isVaNumberAvailable: "isVaNumberAvailable", isNonVaActive: "isNonVaActive", anyPaymentGatewayActive: "anyPaymentGatewayActive" }, outputs: { methodChanged: "methodChanged" }, features: [_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵNgOnChangesFeature"]], decls: 2, vars: 4, consts: [["placeholder", "Select Payment Method", "bindLabel", "method_name", 3, "ngModel", "disabled", "items", "loading", "change", "ngModelChange"], ["selectAdmissionPaymentMethods", ""]], template: function SelectAdmissionPaymentMethodsComponent_Template(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "ng-select", 0, 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("change", function SelectAdmissionPaymentMethodsComponent_Template_ng_select_change_0_listener($event) { return ctx.onChangeSelected($event); })("ngModelChange", function SelectAdmissionPaymentMethodsComponent_Template_ng_select_ngModelChange_0_listener($event) { return ctx.item = $event; });
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    } if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngModel", ctx.item)("disabled", ctx.isDisabled)("items", ctx.items)("loading", ctx.loading);
    } }, directives: [_ng_select_ng_select__WEBPACK_IMPORTED_MODULE_4__.NgSelectComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.NgModel], styles: [".ng-dropdown-panel .ng-option {\n  white-space: normal !important;\n  word-wrap: break-word;\n  line-height: 1.4;\n  padding: 8px 12px;\n  height: auto;\n  min-height: auto;\n}\n\n  .ng-dropdown-panel .ng-option.ng-option-highlighted {\n  white-space: normal !important;\n}"], changeDetection: 0 });


/***/ }),

/***/ 5515:
/*!**************************************************************************************************************!*\
  !*** ./src/app/@core/components/select-admission-payment-methods/select-admission-payment-methods.module.ts ***!
  \**************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SelectAdmissionPaymentMethodsModule": function() { return /* binding */ SelectAdmissionPaymentMethodsModule; }
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/common */ 16274);
/* harmony import */ var _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ng-select/ng-select */ 21499);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @ngx-translate/core */ 81633);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/forms */ 93324);
/* harmony import */ var _api_admission_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../api/admission.service */ 78891);
/* harmony import */ var _select_admission_payment_methods_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./select-admission-payment-methods.component */ 11741);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 42741);







class SelectAdmissionPaymentMethodsModule {
}
SelectAdmissionPaymentMethodsModule.ɵfac = function SelectAdmissionPaymentMethodsModule_Factory(t) { return new (t || SelectAdmissionPaymentMethodsModule)(); };
SelectAdmissionPaymentMethodsModule.ɵmod = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineNgModule"]({ type: SelectAdmissionPaymentMethodsModule });
SelectAdmissionPaymentMethodsModule.ɵinj = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineInjector"]({ providers: [
        _api_admission_service__WEBPACK_IMPORTED_MODULE_0__.AdmissionService,
    ], imports: [[
            _angular_common__WEBPACK_IMPORTED_MODULE_3__.CommonModule,
            _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_4__.NgSelectModule,
            _ngx_translate_core__WEBPACK_IMPORTED_MODULE_5__.TranslateModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormsModule,
        ]] });
(function () { (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵsetNgModuleScope"](SelectAdmissionPaymentMethodsModule, { declarations: [_select_admission_payment_methods_component__WEBPACK_IMPORTED_MODULE_1__.SelectAdmissionPaymentMethodsComponent], imports: [_angular_common__WEBPACK_IMPORTED_MODULE_3__.CommonModule,
        _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_4__.NgSelectModule,
        _ngx_translate_core__WEBPACK_IMPORTED_MODULE_5__.TranslateModule,
        _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormsModule], exports: [_select_admission_payment_methods_component__WEBPACK_IMPORTED_MODULE_1__.SelectAdmissionPaymentMethodsComponent] }); })();


/***/ }),

/***/ 9580:
/*!*************************************!*\
  !*** ./src/app/@core/utils/sort.ts ***!
  \*************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "dynamicSortMultiple": function() { return /* binding */ dynamicSortMultiple; },
/* harmony export */   "dynamicSort": function() { return /* binding */ dynamicSort; }
/* harmony export */ });
function dynamicSortMultiple(...props) {
    /*
     * save the arguments object as it will be overwritten
     * note that arguments object is an array-like object
     * consisting of the names of the properties to sort by
     */
    return function (obj1, obj2) {
        let i = 0;
        let result = 0;
        const numberOfProperties = props.length;
        /* try getting a different result from 0 (equal)
         * as long as we have extra properties to compare
         */
        while (result === 0 && i < numberOfProperties) {
            result = dynamicSort(props[i])(obj1, obj2);
            i++;
        }
        return result;
    };
}
function dynamicSort(property) {
    let sortOrder = 1;
    if (property[0] === '-') {
        sortOrder = -1;
        property = property.substr(1);
    }
    return function (a, b) {
        /* next line works with strings and numbers,
         * and you may want to customize it to your needs
         */
        if (a[property] < b[property]) {
            return -1 * sortOrder;
        }
        const result = (a[property] > b[property]) ? 1 : 0;
        return result * sortOrder;
    };
}


/***/ }),

/***/ 94684:
/*!*****************************************************************************************!*\
  !*** ./src/app/@theme/components/select-options/school-level/school-level.component.ts ***!
  \*****************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SchoolLevelComponent": function() { return /* binding */ SchoolLevelComponent; }
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 42741);
/* harmony import */ var _core_data_code__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../@core/data/code */ 93605);
/* harmony import */ var _core_api_admission_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../@core/api/admission.service */ 78891);
/* harmony import */ var _nebular_theme__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @nebular/theme */ 53881);
/* harmony import */ var _core_utils_local_storage_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../@core/utils/local-storage.service */ 74216);
/* harmony import */ var _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @ng-select/ng-select */ 21499);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/forms */ 93324);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @ngx-translate/core */ 81633);









const _c0 = ["selectSchoolLevel"];
function SchoolLevelComponent_ng_template_4_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](0);
} if (rf & 2) {
    const item_r2 = ctx.item;
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"](" ", item_r2.school_level_name || "Unnamed group", " ");
} }
class SchoolLevelComponent {
    constructor(admissionService, toastr, ref, localStorageService) {
        this.admissionService = admissionService;
        this.toastr = toastr;
        this.ref = ref;
        this.localStorageService = localStorageService;
        this.localStorageName = 'client.select_school_level';
        this.loading = false;
        this.all = false;
        this.placeholder = 'Select School Level';
        this.shape = 'Rectangle';
        this.size = 'medium';
        this.multiple = false;
        this.isDisabled = false;
        this.school_level_id = null;
        this.schoolIds = [];
        this.sameLevel = false;
        this.schoolLevelChanged = new _angular_core__WEBPACK_IMPORTED_MODULE_3__.EventEmitter();
        this.selectedItem = null;
        this.items = [];
        this.text = false;
    }
    ngOnInit() {
        this.getSchoolLevels();
    }
    onChangeSelected() {
        if (!this.selectedItem) {
            this.selectedItem = null;
            this.schoolLevelChanged.emit(null);
            return;
        }
        this.schoolLevelChanged.emit(this.selectedItem);
        this.onSaveLocalStorage();
    }
    getSchoolLevels() {
        this.selectedItem = null;
        this.items = [];
        if (this.isDisabled) {
            return;
        }
        this.loading = true;
        if (this.subscriber) {
            this.subscriber.unsubscribe();
        }
        this.subscriber = this.admissionService.getAdmissionFilteredSchoolLevels({
            school_ids: this.schoolIds,
            same_level: this.sameLevel,
        })
            .subscribe(res => {
            if (res.status) {
                this.items = res.data.slice();
                if (this.school_level_id) {
                    this.selectedItem = this.items.find(t => t.school_level_id === this.school_level_id);
                    this.schoolLevelChanged.emit(this.selectedItem);
                }
                else {
                    this.onCheckLocalStorage();
                }
            }
            else {
                this.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
            }
            this.loading = false;
            this.ref.detectChanges();
        }, err => {
            this.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
            this.loading = false;
            this.ref.detectChanges();
        });
    }
    onCheckLocalStorage() {
        this.localStorageService.getItem(this.localStorageName)
            .subscribe(response => {
            if (!response) {
                return;
            }
            let val_json = null;
            val_json = response;
            this.selectedItem = this.items
                .find(school_level => school_level.school_level_id === val_json.school_level_id);
            if (!this.selectedItem) {
                this.loading = false;
                this.ref.detectChanges();
            }
            this.onChangeSelected();
            this.loading = false;
            this.ref.detectChanges();
        });
    }
    onSaveLocalStorage() {
        if (!this.selectedItem) {
            return;
        }
        this.localStorageService.setItem(this.localStorageName, {
            school_level_id: this.selectedItem.school_level_id,
        });
    }
    ngOnChanges(changes) {
        if (changes.schoolIds) {
            this.getSchoolLevels();
        }
    }
}
SchoolLevelComponent.ɵfac = function SchoolLevelComponent_Factory(t) { return new (t || SchoolLevelComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_core_api_admission_service__WEBPACK_IMPORTED_MODULE_1__.AdmissionService), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_4__.NbToastrService), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_3__.ChangeDetectorRef), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_core_utils_local_storage_service__WEBPACK_IMPORTED_MODULE_2__.LocalStorageService)); };
SchoolLevelComponent.ɵcmp = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineComponent"]({ type: SchoolLevelComponent, selectors: [["skr-select-school-level"]], viewQuery: function SchoolLevelComponent_Query(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵviewQuery"](_c0, 5);
    } if (rf & 2) {
        let _t;
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵloadQuery"]()) && (ctx.selectSchoolLevel = _t.first);
    } }, inputs: { all: "all", placeholder: "placeholder", shape: "shape", size: "size", multiple: "multiple", isDisabled: "isDisabled", school_level_id: "school_level_id", schoolIds: "schoolIds", sameLevel: "sameLevel" }, outputs: { schoolLevelChanged: "schoolLevelChanged" }, features: [_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵNgOnChangesFeature"]], decls: 5, vars: 10, consts: [["bindLabel", "school_level_name", 3, "items", "placeholder", "multiple", "ngModel", "disabled", "ngModelChange", "change"], ["selectSchoolLevel", ""]], template: function SchoolLevelComponent_Template(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "ng-select", 0, 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("ngModelChange", function SchoolLevelComponent_Template_ng_select_ngModelChange_0_listener($event) { return ctx.selectedItem = $event; })("change", function SchoolLevelComponent_Template_ng_select_change_0_listener() { return ctx.onChangeSelected(); });
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](2, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](3, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](4, SchoolLevelComponent_ng_template_4_Template, 1, 1, "ng-template");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    } if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpropertyInterpolate2"]("placeholder", "", ctx.all ? "All" : _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](2, 6, "Select"), " ", ctx.text == true ? "School Level" : _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](3, 8, "School Level"), "");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("items", ctx.items)("multiple", ctx.multiple)("ngModel", ctx.selectedItem)("disabled", ctx.isDisabled);
    } }, directives: [_ng_select_ng_select__WEBPACK_IMPORTED_MODULE_5__.NgSelectComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.NgModel], pipes: [_ngx_translate_core__WEBPACK_IMPORTED_MODULE_7__.TranslatePipe], styles: [".ng-dropdown-panel .ng-option {\n  white-space: normal !important;\n  word-wrap: break-word;\n  line-height: 1.4;\n  padding: 8px 12px;\n  height: auto;\n  min-height: auto;\n}\n\n  .ng-dropdown-panel .ng-option.ng-option-highlighted {\n  white-space: normal !important;\n}"] });


/***/ }),

/***/ 62671:
/*!**************************************************************************************!*\
  !*** ./src/app/@theme/components/select-options/school-level/school-level.module.ts ***!
  \**************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SchoolLevelModule": function() { return /* binding */ SchoolLevelModule; }
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common */ 16274);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/forms */ 93324);
/* harmony import */ var _school_level_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./school-level.component */ 94684);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @ngx-translate/core */ 81633);
/* harmony import */ var _nebular_theme__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @nebular/theme */ 53881);
/* harmony import */ var _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ng-select/ng-select */ 21499);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 42741);







class SchoolLevelModule {
}
SchoolLevelModule.ɵfac = function SchoolLevelModule_Factory(t) { return new (t || SchoolLevelModule)(); };
SchoolLevelModule.ɵmod = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineNgModule"]({ type: SchoolLevelModule });
SchoolLevelModule.ɵinj = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineInjector"]({ imports: [[
            _angular_common__WEBPACK_IMPORTED_MODULE_2__.CommonModule,
            _nebular_theme__WEBPACK_IMPORTED_MODULE_3__.NbSelectModule,
            _nebular_theme__WEBPACK_IMPORTED_MODULE_3__.NbLayoutModule,
            _nebular_theme__WEBPACK_IMPORTED_MODULE_3__.NbCardModule,
            _nebular_theme__WEBPACK_IMPORTED_MODULE_3__.NbSpinnerModule,
            _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_4__.NgSelectModule,
            _ngx_translate_core__WEBPACK_IMPORTED_MODULE_5__.TranslateModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormsModule,
        ]] });
(function () { (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵsetNgModuleScope"](SchoolLevelModule, { declarations: [_school_level_component__WEBPACK_IMPORTED_MODULE_0__.SchoolLevelComponent], imports: [_angular_common__WEBPACK_IMPORTED_MODULE_2__.CommonModule,
        _nebular_theme__WEBPACK_IMPORTED_MODULE_3__.NbSelectModule,
        _nebular_theme__WEBPACK_IMPORTED_MODULE_3__.NbLayoutModule,
        _nebular_theme__WEBPACK_IMPORTED_MODULE_3__.NbCardModule,
        _nebular_theme__WEBPACK_IMPORTED_MODULE_3__.NbSpinnerModule,
        _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_4__.NgSelectModule,
        _ngx_translate_core__WEBPACK_IMPORTED_MODULE_5__.TranslateModule,
        _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormsModule], exports: [_school_level_component__WEBPACK_IMPORTED_MODULE_0__.SchoolLevelComponent] }); })();


/***/ })

}]);