(self["webpackChunksokrates_admission_frontend"] = self["webpackChunksokrates_admission_frontend"] || []).push([["src_app_pages_admission_test-schedule-menu_test-schedule-menu_module_ts"],{

/***/ 45737:
/*!*********************************************!*\
  !*** ./src/app/@core/api/tenant.service.ts ***!
  \*********************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "TenantService": function() { return /* binding */ TenantService; }
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 42741);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common/http */ 31887);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 29535);
/* harmony import */ var _utils_config_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../utils/config.service */ 95698);




class TenantService {
    constructor(http, router, configService) {
        this.http = http;
        this.router = router;
        this.configService = configService;
        this.service = 'tenant-http';
        this.urlTenantHostnameV1 = '/v1/hostnames';
    }
    lookup(origin) {
        // setup monolith
        if (origin !== '') {
            this.configService.setClientHostname(origin.replace(/^https?:\/\//, ''));
            this.configService.setClientUrl(this.configService.deriveClientHost(origin), true);
        }
        origin = encodeURIComponent(origin);
        const url = this.configService.getApiUrl(this.service, `${this.urlTenantHostnameV1}/lookup/${origin}`);
        return this.http.get(url);
    }
    check(fqdn) {
        origin = encodeURIComponent(origin);
        const url = this.configService.getApiUrl(this.service, `${this.urlTenantHostnameV1}/${fqdn}`);
        // setup monolith
        if (fqdn !== '') {
            // di microservice, fqdn gk bisa pakai local, jadinya harus set sendiri.
            // yang ada kata-kata client itu buat ke monolith.
            // contoh di local:
            // const splitFqdn = fqdn.split('.');
            // this.configService.setClientUrl(`${splitFqdn[0]}.sokrates.local`, false);
            // this.configService.setClientHostname(`${splitFqdn[0]}.sokrates.local`);
            // aslinya gini (kalau ngepush, ini yang diuncomment):
            this.configService.setClientHostname(fqdn);
            // sebelum set config client url, pastikan untuk tambahin port 4430
            if (fqdn.includes('sokrates.xyz')) {
                fqdn += ':4430';
            }
            this.configService.setClientUrl(fqdn, true);
        }
        return this.http.get(url);
    }
    getTenantSettings(data) {
        const url = this.configService.getApiUrl(this.service, '/v1/tenant-settings');
        return this.http.post(url, data);
    }
    getTenantProducts(tenantUuid) {
        const url = this.configService.getApiUrl(this.service, '/v1/tenant-products');
        return this.http.get(url, {
            params: {
                tenant_uuid: tenantUuid,
            },
        });
    }
    getSokratesTenantProducts(tenantUuid) {
        const url = this.configService.getApiUrl(this.service, '/v1/sokrates-tenant-products');
        return this.http.get(url, {
            params: {
                tenant_uuid: tenantUuid,
            },
        });
    }
}
TenantService.ɵfac = function TenantService_Factory(t) { return new (t || TenantService)(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵinject"](_angular_common_http__WEBPACK_IMPORTED_MODULE_2__.HttpClient), _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵinject"](_angular_router__WEBPACK_IMPORTED_MODULE_3__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵinject"](_utils_config_service__WEBPACK_IMPORTED_MODULE_0__.ConfigService)); };
TenantService.ɵprov = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineInjectable"]({ token: TenantService, factory: TenantService.ɵfac });


/***/ }),

/***/ 52327:
/*!**********************************************************************************************************************!*\
  !*** ./src/app/pages/admission/test-schedule-menu/test-schedule-menu-add -v2/test-schedule-menu-add-v2.component.ts ***!
  \**********************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "TestScheduleMenuAddV2Component": function() { return /* binding */ TestScheduleMenuAddV2Component; }
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! tslib */ 65353);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @angular/forms */ 93324);
/* harmony import */ var _core_data_code__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../@core/data/code */ 93605);
/* harmony import */ var _core_data_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../@core/data/page */ 63784);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! rxjs/operators */ 37299);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! rxjs/operators */ 57689);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! rxjs/operators */ 88561);
/* harmony import */ var _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @swimlane/ngx-datatable */ 85297);
/* harmony import */ var sweetalert2__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! sweetalert2 */ 3420);
/* harmony import */ var sweetalert2__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(sweetalert2__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @angular/core */ 42741);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! @angular/router */ 29535);
/* harmony import */ var _nebular_theme__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! @nebular/theme */ 53881);
/* harmony import */ var _core_api_admission_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../@core/api/admission.service */ 78891);
/* harmony import */ var _core_utils_ckeditor_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../../@core/utils/ckeditor.service */ 9019);
/* harmony import */ var _core_api_auth_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../../@core/api/auth.service */ 20586);
/* harmony import */ var _core_api_tenant_service__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../../../@core/api/tenant.service */ 45737);
/* harmony import */ var _theme_components_select_options_academic_year_academic_year_component__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../../../@theme/components/select-options/academic-year/academic-year.component */ 51266);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! @angular/common */ 16274);
/* harmony import */ var _theme_components_select_options_school_level_and_location_filtered_school_level_and_location_filtered_component__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../../../@theme/components/select-options/school-level-and-location-filtered/school-level-and-location-filtered.component */ 23414);
/* harmony import */ var _core_components_select_batch_select_batch_component__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../../../@core/components/select-batch/select-batch.component */ 35860);
/* harmony import */ var _ckeditor_ckeditor5_angular__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! @ckeditor/ckeditor5-angular */ 1544);
/* harmony import */ var _sweetalert2_ngx_sweetalert2__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! @sweetalert2/ngx-sweetalert2 */ 38402);
/* harmony import */ var _theme_components_status_loading_status_loading_component__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../../../@theme/components/status-loading/status-loading.component */ 43107);
/* harmony import */ var _core_components_select_criteria_select_criteria_component__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../../../@core/components/select-criteria/select-criteria.component */ 66398);
/* harmony import */ var _core_components_select_assessment_select_assessment_component__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../../../@core/components/select-assessment/select-assessment.component */ 88956);
/* harmony import */ var _theme_components_select_options_room_room_component__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../../../@theme/components/select-options/room/room.component */ 61427);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! @ngx-translate/core */ 81633);


























const _c0 = ["tableCandidateList"];
const _c1 = ["quizListModal"];
function TestScheduleMenuAddV2Component_ng_container_12_span_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "span", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](2, 1, "main.required_academic_year"), " ");
} }
function TestScheduleMenuAddV2Component_ng_container_12_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](1, TestScheduleMenuAddV2Component_ng_container_12_span_1_Template, 3, 3, "span", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r0.scheduleForm.controls["academic_year"].errors["required"]);
} }
function TestScheduleMenuAddV2Component_ng_container_20_span_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "span", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](2, 1, "other.menu_admission.test_schedule.add.required_school_level"), " ");
} }
function TestScheduleMenuAddV2Component_ng_container_20_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](1, TestScheduleMenuAddV2Component_ng_container_20_span_1_Template, 3, 3, "span", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r1.scheduleForm.controls["school_level_id"].errors["required"]);
} }
function TestScheduleMenuAddV2Component_ng_container_29_span_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "span", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](2, 1, "other.menu_admission.test_schedule.add.required_registration_batch"), " ");
} }
function TestScheduleMenuAddV2Component_ng_container_29_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](1, TestScheduleMenuAddV2Component_ng_container_29_span_1_Template, 3, 3, "span", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r2.scheduleForm.controls["batch_id"].errors["required"]);
} }
function TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_button_6_Template(rf, ctx) { if (rf & 1) {
    const _r26 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "button", 57);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("click", function TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_button_6_Template_button_click_0_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r26); const groupIdx_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().index; const ctx_r24 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](3); return ctx_r24.onRemoveScheduleGroup(groupIdx_r12); });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](1, "nb-icon", 58);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](3, 1, "main.delete"), " ");
} }
function TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_45_tr_1_Template(rf, ctx) { if (rf & 1) {
    const _r31 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "tr");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](1, "td", 59);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](2, "nb-checkbox", 60);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("checkedChange", function TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_45_tr_1_Template_nb_checkbox_checkedChange_2_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r31); const candidate_r27 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().$implicit; const groupIdx_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().index; const ctx_r29 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](3); return ctx_r29.onToggleCandidateInGroup(candidate_r27, groupIdx_r12); });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](3, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](5, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](7, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](9, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](11, "date");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
} if (rf & 2) {
    const candidate_r27 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().$implicit;
    const groupIdx_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().index;
    const ctx_r28 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("checked", ctx_r28.isCandidateSelectedInGroup(candidate_r27, groupIdx_r12));
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](candidate_r27.form_number);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](candidate_r27.candidate_name);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](candidate_r27.gender);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind2"](11, 5, candidate_r27.date_of_birth, "dd LLLL YYYY"));
} }
function TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_45_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](1, TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_45_tr_1_Template, 12, 8, "tr", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const candidate_r27 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", candidate_r27);
} }
function TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_tr_46_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "tr");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](1, "td", 61);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](2, "skr-status-loading", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("show", true);
} }
function TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_div_47_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "div", 62);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](2, 1, "other.menu_admission.test_schedule.add.no_candidates"), " ");
} }
function TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_48_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](1, "span", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](3, 1, "other.menu_admission.test_schedule.add.required_candidate"), " ");
} }
function TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_89_ng_container_6_span_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "span", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](2, 1, "other.menu_admission.test_schedule.add.required_test_criteria"), " ");
} }
function TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_89_ng_container_6_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](1, TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_89_ng_container_6_span_1_Template, 3, 3, "span", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const criteriaIdx_r36 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().index;
    const groupIdx_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().index;
    const ctx_r37 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r37.onGetCriteriaFormsForGroup(groupIdx_r12).at(criteriaIdx_r36).get("criteria_id").errors["required"]);
} }
function TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_89_ng_container_10_span_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "span", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](2, 1, "other.menu_admission.test_schedule.add.required_test_assessment"), " ");
} }
function TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_89_ng_container_10_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](1, TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_89_ng_container_10_span_1_Template, 3, 3, "span", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const criteriaIdx_r36 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().index;
    const groupIdx_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().index;
    const ctx_r38 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r38.onGetCriteriaFormsForGroup(groupIdx_r12).at(criteriaIdx_r36).get("assessment_id").errors["required"]);
} }
function TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_89_ng_container_16_span_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "span", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](2, 1, "other.menu_admission.test_schedule.add.required_date"), " ");
} }
function TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_89_ng_container_16_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](1, TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_89_ng_container_16_span_1_Template, 3, 3, "span", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const criteriaIdx_r36 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().index;
    const groupIdx_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().index;
    const ctx_r40 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r40.onGetCriteriaFormsForGroup(groupIdx_r12).at(criteriaIdx_r36).get("date").errors["required"]);
} }
function TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_89_ng_container_21_span_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "span", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](2, 1, "other.menu_admission.test_schedule.add.required_start_time"), " ");
} }
function TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_89_ng_container_21_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](1, TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_89_ng_container_21_span_1_Template, 3, 3, "span", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const criteriaIdx_r36 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().index;
    const groupIdx_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().index;
    const ctx_r42 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r42.onGetCriteriaFormsForGroup(groupIdx_r12).at(criteriaIdx_r36).get("start_time").errors["required"]);
} }
function TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_89_ng_container_26_span_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "span", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](2, 1, "other.menu_admission.test_schedule.add.required_end_time"), " ");
} }
function TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_89_ng_container_26_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](1, TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_89_ng_container_26_span_1_Template, 3, 3, "span", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const criteriaIdx_r36 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().index;
    const groupIdx_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().index;
    const ctx_r44 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r44.onGetCriteriaFormsForGroup(groupIdx_r12).at(criteriaIdx_r36).get("end_time").errors["required"]);
} }
function TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_89_ng_container_30_span_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "span", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](2, 1, "other.menu_admission.test_schedule.add.required_room"), " ");
} }
function TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_89_ng_container_30_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](1, TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_89_ng_container_30_span_1_Template, 3, 3, "span", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const criteriaIdx_r36 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().index;
    const groupIdx_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().index;
    const ctx_r45 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r45.onGetCriteriaFormsForGroup(groupIdx_r12).at(criteriaIdx_r36).get("room_id").errors["required"]);
} }
function TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_89_Template(rf, ctx) { if (rf & 1) {
    const _r66 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](1, 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](2, "tr");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](3, "td", 63);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](4, "skr-select-criteria", 64);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("criteriaChanged", function TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_89_Template_skr_select_criteria_criteriaChanged_4_listener($event) { const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r66); const criteriaIdx_r36 = restoredCtx.index; const groupIdx_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().index; const ctx_r64 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](3); return ctx_r64.onChangeCriteriaForGroup($event, groupIdx_r12, criteriaIdx_r36); });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](6, TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_89_ng_container_6_Template, 2, 1, "ng-container", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](7, "td", 63);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](8, "skr-select-assessment", 65);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("assessmentChanged", function TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_89_Template_skr_select_assessment_assessmentChanged_8_listener($event) { const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r66); const criteriaIdx_r36 = restoredCtx.index; const groupIdx_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().index; const ctx_r67 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](3); return ctx_r67.onChangeAssessmentForGroup($event, groupIdx_r12, criteriaIdx_r36); });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](9, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](10, TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_89_ng_container_10_Template, 2, 1, "ng-container", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](11, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](12, "input", 66);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("keydown", function TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_89_Template_input_keydown_12_listener() { return false; });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](13, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](14, "nb-datepicker", 53, 67);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](16, TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_89_ng_container_16_Template, 2, 1, "ng-container", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](17, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](18, "input", 68);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("keydown", function TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_89_Template_input_keydown_18_listener() { return false; });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](19, "nb-timepicker", null, 69);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](21, TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_89_ng_container_21_Template, 2, 1, "ng-container", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](22, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](23, "input", 70);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("keydown", function TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_89_Template_input_keydown_23_listener() { return false; });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](24, "nb-timepicker", null, 71);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](26, TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_89_ng_container_26_Template, 2, 1, "ng-container", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](27, "td", 63);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](28, "skr-select-room", 72);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("roomChanged", function TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_89_Template_skr_select_room_roomChanged_28_listener($event) { const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r66); const criteriaIdx_r36 = restoredCtx.index; const groupIdx_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().index; const ctx_r72 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](3); return ctx_r72.onChangeRoomForGroup($event, groupIdx_r12, criteriaIdx_r36); });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](29, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](30, TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_89_ng_container_30_Template, 2, 1, "ng-container", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const criteriaIdx_r36 = ctx.index;
    const _r39 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵreference"](15);
    const _r41 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵreference"](20);
    const _r43 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵreference"](25);
    const groupIdx_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().index;
    const ctx_r18 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("formGroupName", criteriaIdx_r36);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("academicYear", ctx_r18.scheduleForm.get("academic_year").value)("isDisabled", !ctx_r18.scheduleForm.controls["batch_id"].value)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](5, 21, "other.menu_admission.test_schedule.add.select_test_criteria"))("schoolLevelId", ctx_r18.scheduleForm.get("school_level_id").value)("schoolLocationId", ctx_r18.scheduleForm.get("school_location_id").value);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r18.onGetCriteriaFormsForGroup(groupIdx_r12).at(criteriaIdx_r36).get("criteria_id").touched && ctx_r18.onGetCriteriaFormsForGroup(groupIdx_r12).at(criteriaIdx_r36).get("criteria_id").invalid);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("criteriaId", ctx_r18.onGetCriteriaFormsForGroup(groupIdx_r12).at(criteriaIdx_r36).get("criteria_id").value)("isDisabled", !ctx_r18.onGetCriteriaFormsForGroup(groupIdx_r12).at(criteriaIdx_r36).get("criteria_id").value)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](9, 23, "other.menu_admission.test_schedule.add.select_assessment"));
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r18.onGetCriteriaFormsForGroup(groupIdx_r12).at(criteriaIdx_r36).get("assessment_id").touched && ctx_r18.onGetCriteriaFormsForGroup(groupIdx_r12).at(criteriaIdx_r36).get("assessment_id").invalid);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](13, 25, "other.menu_admission.test_schedule.add.input_date"));
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("nbDatepicker", _r39);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r18.onGetCriteriaFormsForGroup(groupIdx_r12).at(criteriaIdx_r36).get("date").touched && ctx_r18.onGetCriteriaFormsForGroup(groupIdx_r12).at(criteriaIdx_r36).get("date").invalid);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("nbTimepicker", _r41);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r18.onGetCriteriaFormsForGroup(groupIdx_r12).at(criteriaIdx_r36).get("start_time").touched && ctx_r18.onGetCriteriaFormsForGroup(groupIdx_r12).at(criteriaIdx_r36).get("start_time").invalid);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("nbTimepicker", _r43);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r18.onGetCriteriaFormsForGroup(groupIdx_r12).at(criteriaIdx_r36).get("end_time").touched && ctx_r18.onGetCriteriaFormsForGroup(groupIdx_r12).at(criteriaIdx_r36).get("end_time").invalid);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](29, 27, "other.menu_admission.test_schedule.add.select_room"))("schoolLevelId", ctx_r18.scheduleForm.controls["school_level_id"].value);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r18.onGetCriteriaFormsForGroup(groupIdx_r12).at(criteriaIdx_r36).get("room_id").touched && ctx_r18.onGetCriteriaFormsForGroup(groupIdx_r12).at(criteriaIdx_r36).get("room_id").invalid);
} }
function TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_button_91_Template(rf, ctx) { if (rf & 1) {
    const _r77 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "button", 73);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("click", function TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_button_91_Template_button_click_0_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r77); const groupIdx_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().index; const ctx_r75 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](3); return ctx_r75.onPopCriteriaForm(groupIdx_r12); });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1, " - ");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
} }
function TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_106_span_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "span", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](2, 1, "other.menu_admission.test_schedule.add.required_announcement_date"), " ");
} }
function TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_106_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](1, TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_106_span_1_Template, 3, 3, "span", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const groupIdx_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().index;
    const ctx_r21 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r21.onGetScheduleGroups().at(groupIdx_r12).get("announcement_datetime").errors["required"]);
} }
function TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_117_span_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "span", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](2, 1, "other.menu_admission.test_schedule.add.required_announcement_time"), " ");
} }
function TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_117_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](1, TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_117_span_1_Template, 3, 3, "span", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const groupIdx_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().index;
    const ctx_r23 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r23.onGetScheduleGroups().at(groupIdx_r12).get("announcement_time").errors["required"]);
} }
function TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_Template(rf, ctx) { if (rf & 1) {
    const _r83 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "nb-card", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](1, "nb-card-header", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](2, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](3, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](6, TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_button_6_Template, 4, 3, "button", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](7, "nb-card-body");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](8, 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](9, "div", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](10, "div", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](11, "h6", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](12);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](13, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](14, "span", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](15, "*");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](16, "span", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](17);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](18, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](19, "div", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](20, "div", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](21, "nb-form-field");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](22, "input", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](23, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](24, "button", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](25, "nb-icon", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](26, "div", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("scroll", function TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_Template_div_scroll_26_listener($event) { _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r83); const ctx_r82 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](3); return ctx_r82.onCandidateScroll($event); });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](27, "table", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](28, "thead", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](29, "tr");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](30, "th", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](31, "nb-checkbox", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("checkedChange", function TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_Template_nb_checkbox_checkedChange_31_listener($event) { const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r83); const groupIdx_r12 = restoredCtx.index; const ctx_r84 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](3); return ctx_r84.onToggleAllCandidatesInGroup($event, groupIdx_r12); });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](32, "th", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](33);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](34, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](35, "th", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](36);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](37, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](38, "th", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](39);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](40, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](41, "th", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](42);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](43, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](44, "tbody");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](45, TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_45_Template, 2, 1, "ng-container", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](46, TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_tr_46_Template, 3, 1, "tr", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](47, TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_div_47_Template, 3, 3, "div", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](48, TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_48_Template, 4, 3, "ng-container", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](49, "div", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](50, "h6", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](51);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](52, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](53, "div", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](54, "table", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](55, "thead", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](56, "tr");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](57, "th", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](58);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](59, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](60, "span", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](61, "*");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](62, "th", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](63);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](64, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](65, "span", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](66, "*");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](67, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](68);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](69, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](70, "span", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](71, "*");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](72, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](73);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](74, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](75, "span", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](76, "*");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](77, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](78);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](79, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](80, "span", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](81, "*");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](82, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](83);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](84, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](85, "span", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](86, "*");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](87, "tbody");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](88, 46);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](89, TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_89_Template, 31, 29, "ng-container", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](90, "div", 48);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](91, TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_button_91_Template, 2, 0, "button", 49);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](92, "button", 50);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("click", function TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_Template_button_click_92_listener() { const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r83); const groupIdx_r12 = restoredCtx.index; const ctx_r85 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](3); return ctx_r85.onPushCriteriaForm(groupIdx_r12); });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](93, "+");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](94, "div", 51);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](95, "div", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](96, "div", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](97, "label", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](98);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](99, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](100, "span", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](101, "*");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](102, "input", 52);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("keydown", function TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_Template_input_keydown_102_listener() { return false; });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](103, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](104, "nb-datepicker", 53, 54);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](106, TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_106_Template, 2, 1, "ng-container", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](107, "div", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](108, "div", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](109, "label", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](110);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](111, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](112, "span", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](113, "*");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](114, "input", 55);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("keydown", function TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_Template_input_keydown_114_listener() { return false; });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](115, "nb-timepicker", null, 56);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](117, TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_117_Template, 2, 1, "ng-container", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
} if (rf & 2) {
    const groupIdx_r12 = ctx.index;
    const _r20 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵreference"](105);
    const _r22 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵreference"](116);
    const ctx_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate2"]("", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](5, 37, "other.menu_admission.test_schedule.add.schedule_group"), " ", groupIdx_r12 + 1, "");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r10.onGetScheduleGroups().length > 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("formGroupName", groupIdx_r12);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](13, 39, "other.menu_admission.test_schedule.add.candidate"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate2"]("(", ctx_r10.getSelectedCandidateCount(groupIdx_r12), " ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](18, 41, "other.menu_admission.test_schedule.add.selected"), ")");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](23, 43, "other.menu_admission.batch.list.search"));
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("formControl", ctx_r10.search);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("indeterminate", ctx_r10.hasPartialCandidateSelection(groupIdx_r12))("checked", ctx_r10.isAllCandidatesSelectedInGroup(groupIdx_r12))("disabled", ctx_r10.isLoadingAllCandidates(groupIdx_r12));
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](34, 45, "other.menu_admission.test_schedule.add.form_number"));
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](37, 47, "other.menu_admission.test_schedule.add.student_name"));
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](40, 49, "other.menu_admission.test_schedule.add.gender"));
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](43, 51, "other.menu_admission.test_schedule.add.date_of_birth"));
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngForOf", ctx_r10.getAvailableCandidatesForGroup(groupIdx_r12))("ngForTrackBy", ctx_r10.trackByCandidateId);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r10.loading.candidate > 0 && ctx_r10.candidates.length > 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r10.getAvailableCandidatesForGroup(groupIdx_r12).length === 0 && ctx_r10.loading.candidate === 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r10.onGetScheduleGroups().at(groupIdx_r12).get("candidate_ids").touched && (ctx_r10.onGetScheduleGroups().at(groupIdx_r12).get("candidate_ids").value == null ? null : ctx_r10.onGetScheduleGroups().at(groupIdx_r12).get("candidate_ids").value.length) === 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](52, 53, "other.menu_admission.test_schedule.add.test_criteria"));
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](59, 55, "other.menu_admission.test_schedule.add.test_criteria"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](64, 57, "other.menu_admission.test_schedule.add.test_assessment"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](69, 59, "other.menu_admission.test_schedule.add.date"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](74, 61, "other.menu_admission.test_schedule.add.start_time"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](79, 63, "other.menu_admission.test_schedule.add.end_time"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](84, 65, "other.menu_admission.test_schedule.add.room"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngForOf", ctx_r10.onGetCriteriaFormsForGroup(groupIdx_r12).controls);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r10.onGetCriteriaFormsForGroup(groupIdx_r12).length > 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](99, 67, "other.menu_admission.test_schedule.add.announcement_date"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](103, 69, "other.menu_admission.test_schedule.add.choose_announcement_date"));
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("nbDatepicker", _r20);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r10.onGetScheduleGroups().at(groupIdx_r12).get("announcement_datetime").touched && ctx_r10.onGetScheduleGroups().at(groupIdx_r12).get("announcement_datetime").invalid);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](111, 71, "other.menu_admission.test_schedule.add.announcement_time"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("nbTimepicker", _r22);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r10.onGetScheduleGroups().at(groupIdx_r12).get("announcement_time").touched && ctx_r10.onGetScheduleGroups().at(groupIdx_r12).get("announcement_time").invalid);
} }
function TestScheduleMenuAddV2Component_ng_container_42_div_5_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](1, TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_Template, 118, 73, "nb-card", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngForOf", ctx_r9.onGetScheduleGroups().controls);
} }
function TestScheduleMenuAddV2Component_ng_container_42_Template(rf, ctx) { if (rf & 1) {
    const _r89 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](1, "hr", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](2, "div", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](3, "skr-status-loading", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](4, 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](5, TestScheduleMenuAddV2Component_ng_container_42_div_5_Template, 2, 1, "div", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](6, "div", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](7, "button", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("click", function TestScheduleMenuAddV2Component_ng_container_42_Template_button_click_7_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r89); const ctx_r88 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](); return ctx_r88.onAddScheduleGroup(); });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](8, "nb-icon", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](10, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("show", ctx_r3.datatableHide && ctx_r3.loading.candidate > 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", !ctx_r3.datatableHide);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](10, 3, "other.menu_admission.test_schedule.add.add_schedule_group"), " ");
} }
function TestScheduleMenuAddV2Component_ng_template_60_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "nb-card", 74);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](1, "nb-card-header");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](4, "nb-card-body");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](5, " WOW ");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](3, 1, "menu.question_bank.question"));
} }
const _c2 = function (a0, a1, a7, a8) { return { title: a0, text: a1, showCloseButton: true, showCancelButton: true, icon: "warning", cancelButtonColor: "#cc8800", confirmButtonColor: "#3085d6", confirmButtonText: a7, cancelButtonText: a8, reverseButtons: true }; };
const _c3 = function (a0, a1, a7, a8) { return { title: a0, text: a1, showCloseButton: true, showCancelButton: true, cancelButtonColor: "#cc8800", confirmButtonColor: "#3085d6", icon: "warning", confirmButtonText: a7, cancelButtonText: a8, reverseButtons: true }; };
class TestScheduleMenuAddV2Component {
    constructor(router, route, toastr, dialogService, admissionService, ref, ckeditorService, authService, tenantService) {
        this.router = router;
        this.route = route;
        this.toastr = toastr;
        this.dialogService = dialogService;
        this.admissionService = admissionService;
        this.ref = ref;
        this.ckeditorService = ckeditorService;
        this.authService = authService;
        this.tenantService = tenantService;
        this.pageParam = new _core_data_page__WEBPACK_IMPORTED_MODULE_1__.PageParam({
            sorts: [
                { prop: 'form_number', dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_15__.SortDirection.asc },
                { prop: 'candidate_name', dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_15__.SortDirection.asc },
                { prop: 'gender', dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_15__.SortDirection.asc },
                { prop: 'date_of_birth', dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_15__.SortDirection.asc },
            ],
        });
        this.cache = [];
        this.sortType = _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_15__.SortType;
        this.candidatePageSize = 20;
        this.candidateScrollThreshold = 80;
        this.candidateListVersion = 0;
        this.loading = {
            save: false,
            candidate: 0,
            candidateAll: [],
            quiz: [],
            quizIds: [],
        };
        this.subscriber = {
            save: null,
            candidate: null,
            search: null,
        };
        this.subscription = {
            me: null,
            tenant_products: null,
        };
        this.error = null;
        this.candidates = [];
        this.search = new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(null);
        this.scheduleGroupCandidates = {};
        this.selectedCandidates = [];
        this.selectedCandidatesReal = [];
        this.newQuizId = [];
        this.profile = null;
        this.tenantProducts = null;
        this.datatableHide = false;
        this.activeScheduleGroupIndex = 0;
    }
    ngOnInit() {
        this.initScheduleForm();
        this.initCandidateSearch();
        this.loading.quiz.push({
            save: false,
        });
        this.loading.quizIds.push({
            isExist: false,
            quizId: null,
        });
        this.me();
    }
    initCandidateSearch() {
        this.subscriber.search = this.search.valueChanges
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_17__.debounceTime)(500), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_18__.distinctUntilChanged)())
            .subscribe(() => {
            if (this.scheduleForm.controls['batch_id'].value) {
                this.setPage(null, true);
            }
        });
    }
    initScheduleForm() {
        this.scheduleForm = new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormGroup({
            academic_year: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.Validators.required),
            period_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.Validators.required),
            angkatan: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(null),
            school_location_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.Validators.required),
            school_level_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.Validators.required),
            batch_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.Validators.required),
            batch_start_date: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(null),
            batch_end_date: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(null),
            test_equipment: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(null),
            schedule_notes: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(null),
            has_candidate: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(false),
            schedule_groups: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormArray([]),
        });
    }
    onGetScheduleGroups() {
        return this.scheduleForm.controls['schedule_groups'];
    }
    onGetCriteriaFormsForGroup(groupIndex) {
        return this.onGetScheduleGroups().at(groupIndex).get('criteria_forms');
    }
    onNewScheduleGroup() {
        return new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormGroup({
            announcement_datetime: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.Validators.required),
            announcement_time: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.Validators.required),
            criteria_forms: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormArray([this.onNewCriteriaForm()]),
            candidate_ids: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl([], _angular_forms__WEBPACK_IMPORTED_MODULE_16__.Validators.required),
        });
    }
    onNewCriteriaForm(form = null) {
        return new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormGroup({
            criteria_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(form ? form.criteria_id : null, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.Validators.required),
            assessment_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(form ? form.assessment_id : null, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.Validators.required),
            date: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(form ? form.date : null, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.Validators.required),
            start_time: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(form ? form.start_time : null, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.Validators.required),
            end_time: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(form ? form.end_time : null, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.Validators.required),
            room_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(form ? form.room_id : null, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.Validators.required),
        });
    }
    onAddScheduleGroup() {
        const newGroupIndex = this.onGetScheduleGroups().length;
        this.onGetScheduleGroups().push(this.onNewScheduleGroup());
        this.scheduleGroupCandidates[newGroupIndex] = [];
        this.loading.candidateAll.push(false);
        this.loading.quiz.push({ save: false });
        this.loading.quizIds.push({ isExist: false, quizId: null });
    }
    onRemoveScheduleGroup(groupIndex) {
        if (this.onGetScheduleGroups().length > 1) {
            this.onGetScheduleGroups().removeAt(groupIndex);
            // Reindex the candidates tracking
            const newCandidates = {};
            Object.keys(this.scheduleGroupCandidates).forEach((key, idx) => {
                const numKey = parseInt(key, 10);
                if (numKey < groupIndex) {
                    newCandidates[numKey] = this.scheduleGroupCandidates[numKey];
                }
                else if (numKey > groupIndex) {
                    newCandidates[numKey - 1] = this.scheduleGroupCandidates[numKey];
                }
            });
            this.scheduleGroupCandidates = newCandidates;
            this.loading.candidateAll.splice(groupIndex, 1);
            this.loading.quiz.splice(groupIndex, 1);
            this.loading.quizIds.splice(groupIndex, 1);
        }
    }
    onPushCriteriaForm(groupIndex, form = null) {
        this.onGetCriteriaFormsForGroup(groupIndex).push(this.onNewCriteriaForm(form));
    }
    onPopCriteriaForm(groupIndex) {
        const criterias = this.onGetCriteriaFormsForGroup(groupIndex);
        if (criterias.length > 1) {
            criterias.removeAt(criterias.length - 1);
        }
    }
    isCandidateSelectedInGroup(candidate, groupIndex) {
        const candidateIds = this.onGetScheduleGroups().at(groupIndex).get('candidate_ids').value || [];
        return candidateIds.includes(candidate.candidate_id);
    }
    onToggleCandidateInGroup(candidate, groupIndex) {
        const group = this.onGetScheduleGroups().at(groupIndex);
        const candidateIds = [...(group.get('candidate_ids').value || [])];
        const index = candidateIds.indexOf(candidate.candidate_id);
        if (index === -1) {
            candidateIds.push(candidate.candidate_id);
            if (!this.scheduleGroupCandidates[groupIndex]) {
                this.scheduleGroupCandidates[groupIndex] = [];
            }
            this.scheduleGroupCandidates[groupIndex].push(candidate);
        }
        else {
            candidateIds.splice(index, 1);
            if (this.scheduleGroupCandidates[groupIndex]) {
                this.scheduleGroupCandidates[groupIndex] = this.scheduleGroupCandidates[groupIndex].filter(c => c.candidate_id !== candidate.candidate_id);
            }
        }
        group.get('candidate_ids').setValue(candidateIds);
        group.get('candidate_ids').markAsTouched();
        this.ref.detectChanges();
    }
    isLoadingAllCandidates(groupIndex) {
        return !!this.loading.candidateAll[groupIndex];
    }
    isAllCandidatesSelectedInGroup(groupIndex) {
        const group = this.onGetScheduleGroups().at(groupIndex);
        if (!group) {
            return false;
        }
        const availableCandidates = this.getAvailableCandidatesForGroup(groupIndex);
        if (!availableCandidates.length) {
            return false;
        }
        const candidateIds = group.get('candidate_ids').value || [];
        return availableCandidates.every(candidate => candidateIds.includes(candidate.candidate_id));
    }
    hasPartialCandidateSelection(groupIndex) {
        const group = this.onGetScheduleGroups().at(groupIndex);
        if (!group) {
            return false;
        }
        const candidateIds = group.get('candidate_ids').value || [];
        const availableCandidates = this.getAvailableCandidatesForGroup(groupIndex);
        const selectedVisibleCandidates = availableCandidates.filter(candidate => candidateIds.includes(candidate.candidate_id));
        return selectedVisibleCandidates.length > 0 && selectedVisibleCandidates.length < availableCandidates.length;
    }
    onToggleAllCandidatesInGroup(checked, groupIndex) {
        const group = this.onGetScheduleGroups().at(groupIndex);
        if (!group || this.isLoadingAllCandidates(groupIndex)) {
            return;
        }
        const totalElements = this.pageParam.total_elements || 0;
        if (totalElements === 0) {
            group.get('candidate_ids').setValue([]);
            this.scheduleGroupCandidates[groupIndex] = [];
            group.get('candidate_ids').markAsTouched();
            this.ref.detectChanges();
            return;
        }
        this.loading.candidateAll[groupIndex] = true;
        const requestVersion = this.candidateListVersion;
        this.ref.detectChanges();
        this.getParticipants({ size: totalElements, offset: 0 }).subscribe(pagedData => {
            if (requestVersion !== this.candidateListVersion || !pagedData) {
                this.loading.candidateAll[groupIndex] = false;
                this.ref.detectChanges();
                return;
            }
            const allCandidates = (pagedData && pagedData.data) || [];
            const allCandidateIds = allCandidates.map(candidate => candidate.candidate_id);
            const currentCandidateIds = group.get('candidate_ids').value || [];
            const currentCandidates = this.scheduleGroupCandidates[groupIndex] || [];
            if (checked) {
                const availableCandidates = this.filterCandidatesForGroup(allCandidates, groupIndex);
                const candidateMap = new Map();
                [...currentCandidates, ...availableCandidates].forEach(candidate => {
                    candidateMap.set(candidate.candidate_id, candidate);
                });
                const candidateIds = Array.from(new Set([...currentCandidateIds, ...availableCandidates.map(candidate => candidate.candidate_id)]));
                group.get('candidate_ids').setValue(candidateIds);
                this.scheduleGroupCandidates[groupIndex] = candidateIds
                    .map(candidateId => candidateMap.get(candidateId))
                    .filter(Boolean);
            }
            else {
                const candidateIds = currentCandidateIds.filter(candidateId => !allCandidateIds.includes(candidateId));
                group.get('candidate_ids').setValue(candidateIds);
                this.scheduleGroupCandidates[groupIndex] = currentCandidates.filter(candidate => !allCandidateIds.includes(candidate.candidate_id));
            }
            group.get('candidate_ids').markAsTouched();
            this.loading.candidateAll[groupIndex] = false;
            this.ref.detectChanges();
        }, () => {
            this.loading.candidateAll[groupIndex] = false;
            this.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
            this.ref.detectChanges();
        });
    }
    getSelectedCandidateCount(groupIndex) {
        const group = this.onGetScheduleGroups().at(groupIndex);
        return (group.get('candidate_ids').value || []).length;
    }
    getSelectedCandidatesForGroup(groupIndex) {
        return this.scheduleGroupCandidates[groupIndex] || [];
    }
    getAvailableCandidatesForGroup(groupIndex) {
        return this.filterCandidatesForGroup(this.candidates, groupIndex);
    }
    filterCandidatesForGroup(candidates, groupIndex) {
        // Get all candidate IDs selected in other groups
        const otherGroupCandidateIds = [];
        for (let i = 0; i < this.onGetScheduleGroups().length; i++) {
            if (i !== groupIndex) {
                const ids = this.onGetScheduleGroups().at(i).get('candidate_ids').value || [];
                otherGroupCandidateIds.push(...ids);
            }
        }
        // Filter candidates: include those not in other groups OR already selected in current group
        const currentGroupIds = this.onGetScheduleGroups().at(groupIndex).get('candidate_ids').value || [];
        return candidates.filter(c => {
            if (!c)
                return false;
            // Include if: not selected in other groups OR already selected in current group
            return !otherGroupCandidateIds.includes(c.candidate_id) || currentGroupIds.includes(c.candidate_id);
        });
    }
    getAvailableCandidateCount(groupIndex) {
        return this.getAvailableCandidatesForGroup(groupIndex).length;
    }
    trackByCandidateId(index, candidate) {
        return candidate ? candidate.candidate_id : index;
    }
    onChangeAcademicYear(item) {
        this.scheduleForm.controls['academic_year'].markAsTouched();
        this.scheduleForm.controls['academic_year'].setValue(item ? item.academic_year_val : null);
        this.scheduleForm.controls['period_id'].markAsTouched();
        this.scheduleForm.controls['period_id'].setValue(item ? item.academic_year_id : null);
        this.scheduleForm.controls['angkatan'].markAsTouched();
        this.scheduleForm.controls['angkatan'].setValue(item ? item.academic_year_val : null);
        this.scheduleForm.controls['school_level_id'].setValue(null);
        this.scheduleForm.controls['school_location_id'].setValue(null);
        this.scheduleForm.controls['batch_id'].setValue(null);
        this.scheduleForm.controls['has_candidate'].setValue(false);
        this.scheduleForm.controls['schedule_groups'].clear();
        this.scheduleGroupCandidates = {};
    }
    onChangeSchoolLevelAndLocation(item) {
        this.scheduleForm.controls['school_location_id'].markAsTouched();
        this.scheduleForm.controls['school_location_id'].setValue(item ? item.school_location_id : null);
        this.scheduleForm.controls['school_level_id'].markAsTouched();
        this.scheduleForm.controls['school_level_id'].setValue(item ? item.school_level_id : null);
        this.scheduleForm.controls['batch_id'].setValue(null);
        this.scheduleForm.controls['has_candidate'].setValue(false);
        this.candidates = [];
        this.selectedCandidates = [];
        this.selectedCandidatesReal = [];
        this.scheduleForm.controls['schedule_groups'].clear();
        this.scheduleGroupCandidates = {};
    }
    onChangeBatch(item) {
        this.scheduleForm.controls['batch_id'].markAsTouched();
        if (item) {
            this.scheduleForm.patchValue({
                batch_id: item.batch_id,
                has_candidate: true,
                batch_start_date: new Date(item.start_datetime),
                batch_end_date: new Date(item.end_datetime),
            });
            if (this.onGetScheduleGroups().length === 0) {
                this.onAddScheduleGroup();
            }
        }
        else {
            this.scheduleForm.patchValue({
                batch_id: null,
                has_candidate: false,
                batch_start_date: null,
                batch_end_date: null,
            });
            this.candidates = [];
            this.selectedCandidates = [];
            this.selectedCandidatesReal = [];
            this.scheduleForm.controls['schedule_groups'].clear();
            this.scheduleGroupCandidates = {};
        }
        this.setPage(null, true);
    }
    onChangeCriteriaForGroup(item, groupIndex, criteriaIndex) {
        this.onGetCriteriaFormsForGroup(groupIndex)
            .at(criteriaIndex)
            .get('criteria_id')
            .setValue(item ? +item.criteria_id : null);
        this.onGetCriteriaFormsForGroup(groupIndex).at(criteriaIndex).get('assessment_id').setValue(null);
    }
    onChangeAssessmentForGroup(item, groupIndex, criteriaIndex) {
        this.onGetCriteriaFormsForGroup(groupIndex)
            .at(criteriaIndex)
            .get('assessment_id')
            .setValue(item ? +item.assessment_id : null);
    }
    onChangeRoomForGroup(item, groupIndex, criteriaIndex) {
        this.onGetCriteriaFormsForGroup(groupIndex)
            .at(criteriaIndex)
            .get('room_id')
            .setValue(item ? +item.room_id : null);
    }
    getParticipants(pageOverrides = {}) {
        return this.admissionService
            .candidateFiltered(Object.assign(Object.assign(Object.assign({}, _core_data_page__WEBPACK_IMPORTED_MODULE_1__.PageParam.encode(this.pageParam)), pageOverrides), { academic_year: this.scheduleForm.controls['academic_year'].value, school_level_id: this.scheduleForm.controls['school_level_id'].value, school_location_id: this.scheduleForm.controls['school_location_id'].value, batch_id: this.scheduleForm.controls['batch_id'].value, search: (this.search.value || '').trim() }))
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_19__.map)((i) => {
            if (i.status) {
                return {
                    data: i.data,
                    page: {
                        offset: i.meta.page.offset,
                        size: i.meta.page.size,
                        page_number: i.meta.page.page_number,
                        total_elements: i.meta.page.total_elements,
                    },
                };
            }
            else {
                this.toastr.danger(i.message, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
            }
        }));
    }
    setPageSort($event) {
        if (!$event) {
            return;
        }
        this.pageParam.sorts = $event.sorts;
        this.setPage(null, true);
    }
    hasMoreCandidates() {
        const hasLoadedAnyPage = this.cache.some(Boolean);
        return !hasLoadedAnyPage || this.candidates.length < this.pageParam.total_elements;
    }
    onCandidateScroll(event) {
        const target = event.target;
        const isNearBottom = target.scrollTop + target.clientHeight >= target.scrollHeight - this.candidateScrollThreshold;
        if (isNearBottom) {
            this.loadNextCandidatePage();
        }
    }
    loadNextCandidatePage() {
        if (this.loading.candidate > 0 || !this.hasMoreCandidates()) {
            return;
        }
        this.setPage({
            pageSize: this.candidatePageSize,
            offset: (this.pageParam.page_number || 0) + 1,
            count: this.pageParam.total_elements || 0,
            limit: this.candidatePageSize,
        }, false);
    }
    setPage(pageInfo = null, reset = false) {
        if (!this.scheduleForm.controls['batch_id'].value) {
            return;
        }
        if (reset) {
            // reset Page
            this.candidateListVersion++;
            this.datatableHide = true;
            this.loading.candidate = 0;
            pageInfo = this.pageParam.resetPage(this.candidatePageSize);
            this.candidates = [];
            this.cache = [];
            if (this.subscriber.candidate) {
                this.subscriber.candidate.unsubscribe();
            }
        }
        this.pageParam.fromPageInfo(pageInfo);
        const tempRows = this.candidates.slice(this.pageParam.offset, this.pageParam.size * (this.pageParam.page_number + 1));
        if (tempRows.some((value) => !value) && this.loading.candidate === 0) {
            this.cache[this.pageParam.page_number] = false;
        }
        // don't load same data twice
        if (this.cache[this.pageParam.page_number]) {
            return;
        }
        this.cache[this.pageParam.page_number] = true;
        this.loading.candidate++;
        this.ref.detectChanges();
        this.subscriber.candidate = this.getParticipants().subscribe((pagedData) => {
            if (!pagedData) {
                this.loading.candidate--;
                this.ref.detectChanges();
                return;
            }
            this.pageParam.total_elements = pagedData.page.total_elements;
            const loadedCandidateIds = new Set(this.candidates.map(candidate => candidate && candidate.candidate_id));
            const newCandidates = (pagedData.data || []).filter(candidate => {
                return candidate && !loadedCandidateIds.has(candidate.candidate_id);
            });
            this.candidates = [...this.candidates, ...newCandidates];
            this.loading.candidate--;
            this.datatableHide = false;
            this.ref.detectChanges();
        }, (error) => {
            this.loading.candidate--;
            this.datatableHide = false;
            this.cache[this.pageParam.page_number] = false;
            this.ref.detectChanges();
        });
    }
    onEditQuiz(index) {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_20__.__awaiter)(this, void 0, void 0, function* () {
            yield this.redirectToLMSTeacher(this.loading.quizIds[index].quizId);
        });
    }
    onCancel() {
        this.admissionService
            .deleteQuizDraft({
            quiz_ids: this.newQuizId,
        })
            .subscribe((res) => {
            this.router.navigate([`../`], { relativeTo: this.route });
        }, (err) => {
            this.router.navigate([`../`], { relativeTo: this.route });
            this.ref.detectChanges();
        });
    }
    checkDate() {
        const scheduleGroups = this.onGetScheduleGroups().value;
        const startDate = new Date(this.scheduleForm.controls['batch_start_date'].value);
        for (let g = 0; g < scheduleGroups.length; g++) {
            const group = scheduleGroups[g];
            const announcementDate = new Date(group.announcement_datetime);
            const announcementTime = new Date(group.announcement_time);
            announcementDate.setHours(announcementTime.getHours());
            announcementDate.setMinutes(announcementTime.getMinutes());
            if (!(announcementDate.getTime() > startDate.getTime())) {
                sweetalert2__WEBPACK_IMPORTED_MODULE_2___default().fire({
                    title: 'Warning!',
                    text: `Announcement Date for Schedule Group ${g + 1} must be after the batch start date`,
                    icon: 'warning',
                    confirmButtonColor: '#3085d6',
                    confirmButtonText: 'OK',
                });
                return false;
            }
            const criterias = group.criteria_forms;
            for (let i = 0; i < criterias.length; i++) {
                const testDate = new Date(criterias[i].date);
                testDate.setHours(new Date(criterias[i].start_time).getHours());
                testDate.setMinutes(new Date(criterias[i].end_time).getMinutes());
                if (!(testDate.getTime() >= startDate.getTime())) {
                    sweetalert2__WEBPACK_IMPORTED_MODULE_2___default().fire({
                        title: 'Warning!',
                        text: `Test Date at row (${i + 1}) for Schedule Group ${g + 1} must be after the batch start date!`,
                        icon: 'warning',
                        confirmButtonColor: '#3085d6',
                        confirmButtonText: 'OK',
                    });
                    return false;
                }
            }
            if (!group.candidate_ids || group.candidate_ids.length === 0) {
                sweetalert2__WEBPACK_IMPORTED_MODULE_2___default().fire({
                    title: 'Warning!',
                    text: `Please select at least one candidate for Schedule Group ${g + 1}`,
                    icon: 'warning',
                    confirmButtonColor: '#3085d6',
                    confirmButtonText: 'OK',
                });
                return false;
            }
        }
        return true;
    }
    prepareSubmitData() {
        const scheduleGroups = this.onGetScheduleGroups().value;
        const formattedScheduleGroups = scheduleGroups.map((group, index) => {
            const selectedCandidates = this.scheduleGroupCandidates[index] || [];
            return {
                announcement_datetime: group.announcement_datetime,
                announcement_time: group.announcement_time,
                criterias: group.criteria_forms,
                candidates: selectedCandidates.map((c) => ({
                    candidate_id: c.candidate_id,
                    candidate_name: c.candidate_name,
                    form_number: c.form_number,
                })),
            };
        });
        // filter no candidate groups
        const filteredScheduleGroups = formattedScheduleGroups.filter(group => group.candidates && group.candidates.length > 0);
        return Object.assign(Object.assign({}, this.scheduleForm.value), { schedule_groups: filteredScheduleGroups });
    }
    onSubmit() {
        if (!this.checkDate()) {
            return;
        }
        if (this.subscriber.save) {
            this.subscriber.save.unsubscribe();
        }
        this.loading.save = true;
        const submitData = this.prepareSubmitData();
        this.subscriber.save = this.admissionService
            .scheduleAddV2(submitData)
            .subscribe((res) => {
            if (res.status) {
                this.toastr.success(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.success.data_saved, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.success.success);
                this.onCancel();
            }
            else {
                this.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
            }
            this.loading.save = false;
            this.ref.detectChanges();
        }, (err) => {
            this.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
            this.loading.save = false;
            this.ref.detectChanges();
        });
    }
    onCreateQuiz(elm, idx) {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_20__.__awaiter)(this, void 0, void 0, function* () {
            this.loading.quiz[idx].save = true;
            const res = yield sweetalert2__WEBPACK_IMPORTED_MODULE_2___default().fire({
                icon: 'question',
                title: 'Create Quiz',
                confirmButtonText: 'New Quiz',
                confirmButtonColor: '#3366ff',
                cancelButtonText: 'Copy From Existing',
                cancelButtonColor: '#3366ff',
                showCancelButton: true,
                showCloseButton: true,
                allowOutsideClick: false,
                reverseButtons: true,
            });
            if (res.isConfirmed) {
                this.onCreateNewQuiz(elm, idx);
            }
            else {
                if (res.dismiss && res.dismiss === (sweetalert2__WEBPACK_IMPORTED_MODULE_2___default().DismissReason.close)) {
                    this.loading.quiz[idx].save = false;
                }
                else if (res.dismiss && res.dismiss === (sweetalert2__WEBPACK_IMPORTED_MODULE_2___default().DismissReason.cancel)) {
                    this.admissionService
                        .getFilteredCopyQuiz(idx, Object.assign(Object.assign({}, this.scheduleForm.value), { candidates: this.selectedCandidates }))
                        .subscribe((response) => {
                        this.loading.quiz[idx].save = false;
                        if (response.status) {
                            this.dialogService.open(this.quizListModal, { hasScroll: true });
                        }
                        else {
                            this.toastr.danger(response.message, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
                        }
                        this.ref.detectChanges();
                    }, (err) => {
                        this.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
                        this.loading.quiz[idx].save = false;
                        this.ref.detectChanges();
                    });
                }
            }
        });
    }
    onCreateNewQuiz(elm, idx) {
        if (this.scheduleForm.invalid) {
            return;
        }
        if (!this.checkDate()) {
            return;
        }
        if (this.subscriber.save) {
            this.subscriber.save.unsubscribe();
        }
        this.loading.quiz[idx].save = true;
        this.subscriber.save = this.admissionService
            .createQuiz(idx, Object.assign(Object.assign({}, this.scheduleForm.value), { candidates: this.selectedCandidates }))
            .subscribe((res) => (0,tslib__WEBPACK_IMPORTED_MODULE_20__.__awaiter)(this, void 0, void 0, function* () {
            if (res.status) {
                this.toastr.success(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.success.data_saved, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.success.success);
                const data = res.data;
                this.loading.quizIds[idx].isExist = true;
                this.loading.quizIds[idx].quizId = data.quiz_id;
                this.newQuizId.push(+this.loading.quizIds[idx].quizId);
                this.loading.quiz[idx].save = false;
                this.ref.detectChanges();
                yield this.redirectToLMSTeacher(data.quiz_id);
            }
            else {
                this.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
            }
            this.loading.quiz[idx].save = false;
            this.ref.detectChanges();
        }), (err) => {
            this.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
            this.loading.quiz[idx].save = false;
            this.ref.detectChanges();
        });
    }
    redirectToLMSTeacher(quizId) {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_20__.__awaiter)(this, void 0, void 0, function* () {
            const lmsTeacherProduct = this.tenantProducts.find((product) => product.code === 'lms_admission');
            const token = yield this.authService.getToken().toPromise();
            const url = `${lmsTeacherProduct.url}/auth/login?token=${token}&source=auth&redirect_to=pages/quiz/${quizId}/edit`;
            window.open(url, '_blank');
        });
    }
    me() {
        if (this.subscription.me) {
            this.subscription.me.unsubscribe();
        }
        this.subscription.me = this.authService.check('test-schedule-menu-add-v2').subscribe((res) => {
            if (res.status) {
                this.profile = res.data;
                this.getTenantProductList();
            }
            else {
                this.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
            }
            this.ref.detectChanges();
        });
    }
    getTenantProductList() {
        if (this.subscription.tenant_products) {
            this.subscription.tenant_products.unsubscribe();
        }
        this.subscription.tenant_products = this.tenantService
            .getSokratesTenantProducts(this.profile.tenant_uuid)
            .subscribe((res) => {
            if (res.status) {
                this.tenantProducts = res.result.data;
            }
            else {
                this.error = res.message;
                this.toastr.danger(this.error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
            }
            this.ref.detectChanges();
        }, (err) => {
            this.error = _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error;
            this.toastr.danger(this.error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
            this.ref.detectChanges();
        });
    }
}
TestScheduleMenuAddV2Component.ɵfac = function TestScheduleMenuAddV2Component_Factory(t) { return new (t || TestScheduleMenuAddV2Component)(_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_21__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_21__.ActivatedRoute), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_22__.NbToastrService), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_22__.NbDialogService), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdirectiveInject"](_core_api_admission_service__WEBPACK_IMPORTED_MODULE_3__.AdmissionService), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_14__.ChangeDetectorRef), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdirectiveInject"](_core_utils_ckeditor_service__WEBPACK_IMPORTED_MODULE_4__.CkeditorService), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdirectiveInject"](_core_api_auth_service__WEBPACK_IMPORTED_MODULE_5__.AuthService), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdirectiveInject"](_core_api_tenant_service__WEBPACK_IMPORTED_MODULE_6__.TenantService)); };
TestScheduleMenuAddV2Component.ɵcmp = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdefineComponent"]({ type: TestScheduleMenuAddV2Component, selectors: [["skr-test-schedule-menu-add-v2"]], viewQuery: function TestScheduleMenuAddV2Component_Query(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵviewQuery"](_c0, 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵviewQuery"](_c1, 7);
    } if (rf & 2) {
        let _t;
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵloadQuery"]()) && (ctx.table = _t.first);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵloadQuery"]()) && (ctx.quizListModal = _t.first);
    } }, decls: 62, vars: 74, consts: [[3, "formGroup"], [1, "col-6"], [1, "form-group"], [1, "label"], [1, "text-danger"], [3, "academicYearChanged"], [4, "ngIf"], [3, "academicYear", "isDisabled", "usingLocalStorage", "schoolLevelAndLocationChanged"], [3, "academicYear", "schoolLevelId", "isDisabled", "placeholder", "stepName", "isUsedForRead", "schoolLocationId", "batchChanged"], ["nbInput", "", "fullWidth", "", "type", "text", "formControlName", "test_equipment", 3, "placeholder"], ["formControlName", "schedule_notes", 3, "editor", "config", "ready"], [1, "row"], [1, "col-12"], ["nbButton", "", "status", "warning", "type", "button", 1, "mr-3", 3, "disabled", "swal", "confirm"], ["nbButton", "", "status", "success", 3, "disabled", "swal", "nbSpinner", "confirm"], ["quizListModal", ""], ["class", "form-text text-danger text-xs", 4, "ngIf"], [1, "form-text", "text-danger", "text-xs"], [1, "my-4"], [1, "mt-3"], [3, "show"], ["formArrayName", "schedule_groups"], [1, "d-flex", "justify-content-end", "align-items-center", "mb-3"], ["nbButton", "", "status", "primary", "size", "small", "type", "button", 3, "click"], ["icon", "plus-outline"], ["class", "mb-4", "accent", "primary", 4, "ngFor", "ngForOf"], ["accent", "primary", 1, "mb-4"], [1, "d-flex", "justify-content-between", "align-items-center"], ["nbButton", "", "status", "danger", "size", "small", "type", "button", 3, "click", 4, "ngIf"], [3, "formGroupName"], [1, "mb-1"], [1, "ml-2", "text-muted"], [1, "row", "mb-3"], [1, "col-md-6"], ["nbInput", "", "fullWidth", "", "type", "text", 3, "formControl", "placeholder"], ["nbSuffix", "", "nbButton", "", "ghost", "", "type", "button"], ["icon", "search-outline", "pack", "eva", "aria-label", "Search candidates"], [1, "table-responsive", 2, "max-height", "300px", "overflow-y", "auto", 3, "scroll"], [1, "table", "table-bordered", "table-sm"], [1, "text-center", "thead-dark", "text-nowrap"], ["scope", "col", 1, "text-center", 2, "width", "50px", "padding", "0.5em"], ["aria-label", "Toggle all candidates in group", 3, "indeterminate", "checked", "disabled", "checkedChange"], ["scope", "col"], [4, "ngFor", "ngForOf", "ngForTrackBy"], ["class", "text-center text-muted py-3", 4, "ngIf"], [1, "table-responsive"], ["formArrayName", "criteria_forms"], [4, "ngFor", "ngForOf"], [1, "text-right"], ["class", "mr-3", "nbButton", "", "size", "small", "status", "danger", "type", "button", 3, "click", 4, "ngIf"], ["nbButton", "", "size", "small", "type", "button", "status", "success", 3, "click"], [1, "row", "mb-1"], ["nbInput", "", "fullWidth", "", "size", "small", "type", "text", "autocomplete", "off", "formControlName", "announcement_datetime", 3, "placeholder", "nbDatepicker", "keydown"], ["format", "MMM, dd yyyy"], ["datepickerAnnouncement", ""], ["nbInput", "", "fullWidth", "", "type", "text", "autocomplete", "off", "formControlName", "announcement_time", 3, "nbTimepicker", "keydown"], ["announcementTimepicker", ""], ["nbButton", "", "status", "danger", "size", "small", "type", "button", 3, "click"], ["icon", "trash-2-outline"], [1, "text-center", 2, "padding", "0.5em"], [3, "checked", "checkedChange"], ["colspan", "5", 1, "text-center", "text-muted", "py-2"], [1, "text-center", "text-muted", "py-3"], [1, "text-center"], [3, "academicYear", "isDisabled", "placeholder", "schoolLevelId", "schoolLocationId", "criteriaChanged"], [3, "criteriaId", "isDisabled", "placeholder", "assessmentChanged"], ["nbInput", "", "fullWidth", "", "autocomplete", "off", "size", "small", "type", "text", "formControlName", "date", 3, "placeholder", "nbDatepicker", "keydown"], ["datepickerCriteria", ""], ["nbInput", "", "fullWidth", "", "type", "text", "autocomplete", "off", "formControlName", "start_time", 3, "nbTimepicker", "keydown"], ["startTimepickerCriteria", ""], ["nbInput", "", "fullWidth", "", "type", "text", "autocomplete", "off", "formControlName", "end_time", 3, "nbTimepicker", "keydown"], ["endTimepickerCriteria", ""], [3, "placeholder", "schoolLevelId", "roomChanged"], ["nbButton", "", "size", "small", "status", "danger", "type", "button", 1, "mr-3", 3, "click"], [1, "w-95"]], template: function TestScheduleMenuAddV2Component_Template(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "nb-card");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](1, "nb-card-body");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](2, "form", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](3, "div", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](4, "div", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](5, "label", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](6);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](7, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](8, "span", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](9, "*");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](10, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](11, "skr-select-academic-year", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("academicYearChanged", function TestScheduleMenuAddV2Component_Template_skr_select_academic_year_academicYearChanged_11_listener($event) { return ctx.onChangeAcademicYear($event); });
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](12, TestScheduleMenuAddV2Component_ng_container_12_Template, 2, 1, "ng-container", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](13, "div", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](14, "label", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](15);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](16, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](17, "span", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](18, "*");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](19, "skr-select-school-level-and-location-filtered", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("schoolLevelAndLocationChanged", function TestScheduleMenuAddV2Component_Template_skr_select_school_level_and_location_filtered_schoolLevelAndLocationChanged_19_listener($event) { return ctx.onChangeSchoolLevelAndLocation($event); });
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](20, TestScheduleMenuAddV2Component_ng_container_20_Template, 2, 1, "ng-container", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](21, "div", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](22, "label", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](23);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](24, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](25, "span", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](26, "*");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](27, "skr-select-batch", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("batchChanged", function TestScheduleMenuAddV2Component_Template_skr_select_batch_batchChanged_27_listener($event) { return ctx.onChangeBatch($event); });
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](28, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](29, TestScheduleMenuAddV2Component_ng_container_29_Template, 2, 1, "ng-container", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](30, "div", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](31, "div", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](32, "label", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](33);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](34, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](35, "input", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](36, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](37, "div", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](38, "label", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](39);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](40, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](41, "ckeditor", 10);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("ready", function TestScheduleMenuAddV2Component_Template_ckeditor_ready_41_listener($event) { return ctx.ckeditorService.onReady($event); });
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](42, TestScheduleMenuAddV2Component_ng_container_42_Template, 11, 5, "ng-container", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](43, "div", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](44, "div", 11);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](45, "div", 12);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](46, "button", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("confirm", function TestScheduleMenuAddV2Component_Template_button_confirm_46_listener() { return ctx.onCancel(); });
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](47, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](48, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](49, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](50, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](51);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](52, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](53, "button", 14);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("confirm", function TestScheduleMenuAddV2Component_Template_button_confirm_53_listener() { return ctx.onSubmit(); });
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](54, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](55, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](56, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](57, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](58);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](59, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](60, TestScheduleMenuAddV2Component_ng_template_60_Template, 6, 3, "ng-template", null, 15, _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplateRefExtractor"]);
    } if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("formGroup", ctx.scheduleForm);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](7, 30, "main.academic_year"), " ");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](6);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx.scheduleForm.controls["academic_year"].touched && ctx.scheduleForm.controls["academic_year"].invalid);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](16, 32, "other.menu_admission.test_schedule.add.school_level"), " ");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("academicYear", ctx.scheduleForm.value.academic_year)("isDisabled", !ctx.scheduleForm.value.academic_year)("usingLocalStorage", false);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx.scheduleForm.controls["school_level_id"].touched && ctx.scheduleForm.controls["school_level_id"].invalid);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](24, 34, "other.menu_admission.test_schedule.add.registration_batch"), " ");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("academicYear", ctx.scheduleForm.get("academic_year").value)("schoolLevelId", ctx.scheduleForm.get("school_level_id").value)("isDisabled", !ctx.scheduleForm.get("school_level_id").value)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](28, 36, "other.menu_admission.test_schedule.add.all_registration_batch"))("stepName", "Test Schedule")("isUsedForRead", true)("schoolLocationId", ctx.scheduleForm.get("school_location_id").value);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx.scheduleForm.controls["batch_id"].touched && ctx.scheduleForm.controls["batch_id"].invalid);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](34, 38, "other.menu_admission.test_schedule.add.test_equipment"), " ");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](36, 40, "other.menu_admission.test_schedule.add.input_test_equipment"));
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](40, 42, "other.menu_admission.test_schedule.add.notes"), " ");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("editor", ctx.ckeditorService.editor)("config", ctx.ckeditorService.config);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx.scheduleForm.controls["batch_id"].value);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("disabled", ctx.loading.save)("swal", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpureFunction4"](64, _c2, _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](47, 44, "main.confirmation"), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](48, 46, "other.menu_admission.batch.add.your_change_will_not_be_saved"), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](49, 48, "other.menu_admission.batch.add.yes"), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](50, 50, "main.cancel")));
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](5);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](52, 52, "main.cancel"), " ");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("disabled", ctx.scheduleForm.invalid || ctx.onGetScheduleGroups().length === 0 || ctx.loading.save)("swal", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpureFunction4"](69, _c3, _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](54, 54, "main.confirmation"), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](55, 56, "other.menu_admission.test_schedule.add.are_you_sure_to_add_this_test_schedule_and_period"), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](56, 58, "OK"), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](57, 60, "main.cancel")))("nbSpinner", ctx.loading.save);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](5);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](59, 62, "main.save"), " ");
    } }, directives: [_nebular_theme__WEBPACK_IMPORTED_MODULE_22__.NbCardComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_22__.NbCardBodyComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_16__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_16__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormGroupDirective, _theme_components_select_options_academic_year_academic_year_component__WEBPACK_IMPORTED_MODULE_7__.AcademicYearComponent, _angular_common__WEBPACK_IMPORTED_MODULE_23__.NgIf, _theme_components_select_options_school_level_and_location_filtered_school_level_and_location_filtered_component__WEBPACK_IMPORTED_MODULE_8__.SchoolLevelAndLocationFilteredComponent, _core_components_select_batch_select_batch_component__WEBPACK_IMPORTED_MODULE_9__.SelectBatchComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_22__.NbInputDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControlName, _ckeditor_ckeditor5_angular__WEBPACK_IMPORTED_MODULE_24__.CKEditorComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_22__.NbButtonComponent, _sweetalert2_ngx_sweetalert2__WEBPACK_IMPORTED_MODULE_25__.SwalDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_22__.NbSpinnerDirective, _theme_components_status_loading_status_loading_component__WEBPACK_IMPORTED_MODULE_10__.StatusLoadingComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormArrayName, _nebular_theme__WEBPACK_IMPORTED_MODULE_22__.NbIconComponent, _angular_common__WEBPACK_IMPORTED_MODULE_23__.NgForOf, _nebular_theme__WEBPACK_IMPORTED_MODULE_22__.NbCardHeaderComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormGroupName, _nebular_theme__WEBPACK_IMPORTED_MODULE_22__.NbFormFieldComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControlDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_22__.NbSuffixDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_22__.NbCheckboxComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_22__.NbDatepickerDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_22__.NbDatepickerComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_22__.NbTimePickerDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_22__.NbTimePickerComponent, _core_components_select_criteria_select_criteria_component__WEBPACK_IMPORTED_MODULE_11__.SelectCriteriaComponent, _core_components_select_assessment_select_assessment_component__WEBPACK_IMPORTED_MODULE_12__.SelectAssessmentComponent, _theme_components_select_options_room_room_component__WEBPACK_IMPORTED_MODULE_13__.RoomComponent], pipes: [_ngx_translate_core__WEBPACK_IMPORTED_MODULE_26__.TranslatePipe, _angular_common__WEBPACK_IMPORTED_MODULE_23__.DatePipe], styles: ["ngx-datatable[_ngcontent-%COMP%] {\n  min-height: 10rem;\n}\n\n.ngx-datatable.scroll-vertical[_ngcontent-%COMP%]   .datatable-body[_ngcontent-%COMP%] {\n  overflow-x: hidden;\n}\n\n.ngx-datatable.fixed-header[_ngcontent-%COMP%]   .datatable-header[_ngcontent-%COMP%]   .datatable-header-inner[_ngcontent-%COMP%]   .datatable-header-cell[_ngcontent-%COMP%] {\n  overflow: hidden !important;\n  text-overflow: ellipsis !important;\n  white-space: normal !important;\n  text-align: center !important;\n  vertical-align: middle !important;\n}\n\n  .datatable-body {\n  overflow-y: visible !important;\n  overflow-x: auto !important;\n}\n\n  .datatable-body-row {\n  overflow: visible !important;\n}\n\n  .datatable-row-detail {\n  overflow: visible !important;\n}\n\n  .datatable-row-wrapper {\n  overflow: visible !important;\n}\n\n  .datatable-scroll {\n  overflow: visible !important;\n}\n\n#table-test-schedule[_ngcontent-%COMP%] {\n  overflow: visible;\n}\n\nnb-card-body[_ngcontent-%COMP%] {\n  overflow: visible !important;\n}"], changeDetection: 0 });


/***/ }),

/***/ 46218:
/*!***************************************************************************************************************!*\
  !*** ./src/app/pages/admission/test-schedule-menu/test-schedule-menu-add/test-schedule-menu-add.component.ts ***!
  \***************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "TestScheduleMenuAddComponent": function() { return /* binding */ TestScheduleMenuAddComponent; }
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! tslib */ 65353);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @angular/forms */ 93324);
/* harmony import */ var _core_data_code__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../@core/data/code */ 93605);
/* harmony import */ var _core_data_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../@core/data/page */ 63784);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! rxjs/operators */ 88561);
/* harmony import */ var _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @swimlane/ngx-datatable */ 85297);
/* harmony import */ var sweetalert2__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! sweetalert2 */ 3420);
/* harmony import */ var sweetalert2__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(sweetalert2__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @angular/core */ 42741);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @angular/router */ 29535);
/* harmony import */ var _nebular_theme__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! @nebular/theme */ 53881);
/* harmony import */ var _core_api_admission_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../@core/api/admission.service */ 78891);
/* harmony import */ var _core_utils_ckeditor_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../../@core/utils/ckeditor.service */ 9019);
/* harmony import */ var _core_api_auth_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../../@core/api/auth.service */ 20586);
/* harmony import */ var _core_api_tenant_service__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../../../@core/api/tenant.service */ 45737);
/* harmony import */ var _theme_components_select_options_academic_year_academic_year_component__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../../../@theme/components/select-options/academic-year/academic-year.component */ 51266);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! @angular/common */ 16274);
/* harmony import */ var _theme_components_select_options_school_level_and_location_filtered_school_level_and_location_filtered_component__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../../../@theme/components/select-options/school-level-and-location-filtered/school-level-and-location-filtered.component */ 23414);
/* harmony import */ var _core_components_select_batch_select_batch_component__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../../../@core/components/select-batch/select-batch.component */ 35860);
/* harmony import */ var _ckeditor_ckeditor5_angular__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! @ckeditor/ckeditor5-angular */ 1544);
/* harmony import */ var _theme_components_status_loading_status_loading_component__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../../../@theme/components/status-loading/status-loading.component */ 43107);
/* harmony import */ var _sweetalert2_ngx_sweetalert2__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! @sweetalert2/ngx-sweetalert2 */ 38402);
/* harmony import */ var _core_components_select_criteria_select_criteria_component__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../../../@core/components/select-criteria/select-criteria.component */ 66398);
/* harmony import */ var _core_components_select_assessment_select_assessment_component__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../../../@core/components/select-assessment/select-assessment.component */ 88956);
/* harmony import */ var _theme_components_select_options_room_room_component__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../../../@theme/components/select-options/room/room.component */ 61427);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! @ngx-translate/core */ 81633);



























const _c0 = ["tableCandidateList"];
const _c1 = ["quizListModal"];
function TestScheduleMenuAddComponent_ng_container_12_span_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "span", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](2, 1, "main.required_academic_year"), " ");
} }
function TestScheduleMenuAddComponent_ng_container_12_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](1, TestScheduleMenuAddComponent_ng_container_12_span_1_Template, 3, 3, "span", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r0.scheduleForm.controls["academic_year"].errors["required"]);
} }
function TestScheduleMenuAddComponent_ng_container_20_span_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "span", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](2, 1, "other.menu_admission.test_schedule.add.required_school_level"), " ");
} }
function TestScheduleMenuAddComponent_ng_container_20_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](1, TestScheduleMenuAddComponent_ng_container_20_span_1_Template, 3, 3, "span", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r1.scheduleForm.controls["school_level_id"].errors["required"]);
} }
function TestScheduleMenuAddComponent_ng_container_29_span_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "span", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](2, 1, "other.menu_admission.test_schedule.add.required_registration_batch"), " ");
} }
function TestScheduleMenuAddComponent_ng_container_29_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](1, TestScheduleMenuAddComponent_ng_container_29_span_1_Template, 3, 3, "span", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r2.scheduleForm.controls["batch_id"].errors["required"]);
} }
function TestScheduleMenuAddComponent_ng_container_71_ng_container_6_span_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "span", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](2, 1, "other.menu_admission.test_schedule.add.required_test_criteria"), " ");
} }
function TestScheduleMenuAddComponent_ng_container_71_ng_container_6_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](1, TestScheduleMenuAddComponent_ng_container_71_ng_container_6_span_1_Template, 3, 3, "span", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const formIdx_r16 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().index;
    const ctx_r17 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r17.onGetScheduleForms().at(formIdx_r16).get("criteria_id").errors["required"]);
} }
function TestScheduleMenuAddComponent_ng_container_71_ng_container_10_span_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "span", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](2, 1, "other.menu_admission.test_schedule.add.required_test_assessment"), " ");
} }
function TestScheduleMenuAddComponent_ng_container_71_ng_container_10_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](1, TestScheduleMenuAddComponent_ng_container_71_ng_container_10_span_1_Template, 3, 3, "span", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const formIdx_r16 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().index;
    const ctx_r18 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r18.onGetScheduleForms().at(formIdx_r16).get("assessment_id").errors["required"]);
} }
function TestScheduleMenuAddComponent_ng_container_71_ng_container_16_span_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "span", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](2, 1, "other.menu_admission.test_schedule.add.required_date"), " ");
} }
function TestScheduleMenuAddComponent_ng_container_71_ng_container_16_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](1, TestScheduleMenuAddComponent_ng_container_71_ng_container_16_span_1_Template, 3, 3, "span", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const formIdx_r16 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().index;
    const ctx_r20 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r20.onGetScheduleForms().at(formIdx_r16).get("date").errors["required"]);
} }
function TestScheduleMenuAddComponent_ng_container_71_ng_container_21_span_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "span", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](2, 1, "other.menu_admission.test_schedule.add.required_start_time"), " ");
} }
function TestScheduleMenuAddComponent_ng_container_71_ng_container_21_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](1, TestScheduleMenuAddComponent_ng_container_71_ng_container_21_span_1_Template, 3, 3, "span", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const formIdx_r16 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().index;
    const ctx_r22 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r22.onGetScheduleForms().at(formIdx_r16).get("start_time").errors["required"]);
} }
function TestScheduleMenuAddComponent_ng_container_71_ng_container_26_span_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "span", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](2, 1, "other.menu_admission.test_schedule.add.required_end_time"), " ");
} }
function TestScheduleMenuAddComponent_ng_container_71_ng_container_26_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](1, TestScheduleMenuAddComponent_ng_container_71_ng_container_26_span_1_Template, 3, 3, "span", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const formIdx_r16 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().index;
    const ctx_r24 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r24.onGetScheduleForms().at(formIdx_r16).get("end_time").errors["required"]);
} }
function TestScheduleMenuAddComponent_ng_container_71_ng_container_30_span_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "span", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](2, 1, "other.menu_admission.test_schedule.add.required_room"), " ");
} }
function TestScheduleMenuAddComponent_ng_container_71_ng_container_30_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](1, TestScheduleMenuAddComponent_ng_container_71_ng_container_30_span_1_Template, 3, 3, "span", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const formIdx_r16 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().index;
    const ctx_r25 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r25.onGetScheduleForms().at(formIdx_r16).get("room_id").errors["required"]);
} }
const _c2 = function (a0, a1, a7, a8) { return { title: a0, text: a1, showCloseButton: true, showCancelButton: true, cancelButtonColor: "#cc8800", confirmButtonColor: "#3085d6", icon: "warning", confirmButtonText: a7, cancelButtonText: a8, reverseButtons: true }; };
function TestScheduleMenuAddComponent_ng_container_71_ng_container_32_Template(rf, ctx) { if (rf & 1) {
    const _r42 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](1, "button", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("confirm", function TestScheduleMenuAddComponent_ng_container_71_ng_container_32_Template_button_confirm_1_listener($event) { _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r42); const formIdx_r16 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().index; const ctx_r40 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](); return ctx_r40.onCreateQuiz($event, formIdx_r16); });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](7, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const formIdx_r16 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().index;
    const ctx_r26 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("disabled", ctx_r26.scheduleForm.invalid || ctx_r26.loading.save || ctx_r26.loading.quiz[formIdx_r16].save)("swal", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpureFunction4"](14, _c2, _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](2, 4, "main.confirmation"), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](3, 6, "other.menu_admission.test_schedule.add.create_quiz_confirmation"), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](4, 8, "OK"), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](5, 10, "main.cancel")))("nbSpinner", ctx_r26.loading.quiz[formIdx_r16].save);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](7, 12, "other.menu_admission.test_schedule.add.create_quiz"), " ");
} }
function TestScheduleMenuAddComponent_ng_container_71_ng_container_33_Template(rf, ctx) { if (rf & 1) {
    const _r46 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](1, "button", 52);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("confirm", function TestScheduleMenuAddComponent_ng_container_71_ng_container_33_Template_button_confirm_1_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r46); const formIdx_r16 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().index; const ctx_r44 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](); return ctx_r44.onEditQuiz(formIdx_r16); });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](7, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("swal", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpureFunction4"](12, _c2, _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](2, 2, "main.confirmation"), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](3, 4, "other.menu_admission.test_schedule.add.edit_quiz_confirmation"), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](4, 6, "OK"), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](5, 8, "main.cancel")));
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](7, 10, "other.menu_admission.test_schedule.add.edit_quiz"), " ");
} }
function TestScheduleMenuAddComponent_ng_container_71_Template(rf, ctx) { if (rf & 1) {
    const _r48 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](1, 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](2, "tr");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](3, "td", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](4, "skr-select-criteria", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("criteriaChanged", function TestScheduleMenuAddComponent_ng_container_71_Template_skr_select_criteria_criteriaChanged_4_listener($event) { const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r48); const formIdx_r16 = restoredCtx.index; const ctx_r47 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](); return ctx_r47.onChangeCriteria($event, formIdx_r16); });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](6, TestScheduleMenuAddComponent_ng_container_71_ng_container_6_Template, 2, 1, "ng-container", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](7, "td", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](8, "skr-select-assessment", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("assessmentChanged", function TestScheduleMenuAddComponent_ng_container_71_Template_skr_select_assessment_assessmentChanged_8_listener($event) { const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r48); const formIdx_r16 = restoredCtx.index; const ctx_r49 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](); return ctx_r49.onChangeAssessment($event, formIdx_r16); });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](9, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](10, TestScheduleMenuAddComponent_ng_container_71_ng_container_10_Template, 2, 1, "ng-container", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](11, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](12, "input", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("keydown", function TestScheduleMenuAddComponent_ng_container_71_Template_input_keydown_12_listener() { return false; });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](13, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](14, "nb-datepicker", 24, 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](16, TestScheduleMenuAddComponent_ng_container_71_ng_container_16_Template, 2, 1, "ng-container", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](17, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](18, "input", 46);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("keydown", function TestScheduleMenuAddComponent_ng_container_71_Template_input_keydown_18_listener() { return false; });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](19, "nb-timepicker", null, 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](21, TestScheduleMenuAddComponent_ng_container_71_ng_container_21_Template, 2, 1, "ng-container", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](22, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](23, "input", 48);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("keydown", function TestScheduleMenuAddComponent_ng_container_71_Template_input_keydown_23_listener() { return false; });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](24, "nb-timepicker", null, 49);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](26, TestScheduleMenuAddComponent_ng_container_71_ng_container_26_Template, 2, 1, "ng-container", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](27, "td", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](28, "skr-select-room", 50);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("roomChanged", function TestScheduleMenuAddComponent_ng_container_71_Template_skr_select_room_roomChanged_28_listener($event) { const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r48); const formIdx_r16 = restoredCtx.index; const ctx_r53 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](); return ctx_r53.onChangeRoom($event, formIdx_r16); });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](29, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](30, TestScheduleMenuAddComponent_ng_container_71_ng_container_30_Template, 2, 1, "ng-container", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](31, "td", 51);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](32, TestScheduleMenuAddComponent_ng_container_71_ng_container_32_Template, 8, 19, "ng-container", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](33, TestScheduleMenuAddComponent_ng_container_71_ng_container_33_Template, 8, 17, "ng-container", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const formIdx_r16 = ctx.index;
    const _r19 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵreference"](15);
    const _r21 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵreference"](20);
    const _r23 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵreference"](25);
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("formGroupName", formIdx_r16);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("academicYear", ctx_r3.scheduleForm.get("academic_year").value)("isDisabled", !ctx_r3.scheduleForm.controls["batch_id"].value)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](5, 23, "other.menu_admission.test_schedule.add.select_test_criteria"))("schoolLevelId", ctx_r3.scheduleForm.get("school_level_id").value)("schoolLocationId", ctx_r3.scheduleForm.get("school_location_id").value);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r3.onGetScheduleForms().at(formIdx_r16).get("criteria_id").touched && ctx_r3.onGetScheduleForms().at(formIdx_r16).get("criteria_id").invalid);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("criteriaId", ctx_r3.onGetScheduleForms().at(formIdx_r16).get("criteria_id").value)("isDisabled", !ctx_r3.onGetScheduleForms().at(formIdx_r16).get("criteria_id").value)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](9, 25, "other.menu_admission.test_schedule.add.select_assessment"));
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r3.onGetScheduleForms().at(formIdx_r16).get("assessment_id").touched && ctx_r3.onGetScheduleForms().at(formIdx_r16).get("assessment_id").invalid);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](13, 27, "other.menu_admission.test_schedule.add.input_date"));
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("nbDatepicker", _r19);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r3.onGetScheduleForms().at(formIdx_r16).get("date").touched && ctx_r3.onGetScheduleForms().at(formIdx_r16).get("date").invalid);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("nbTimepicker", _r21);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r3.onGetScheduleForms().at(formIdx_r16).get("start_time").touched && ctx_r3.onGetScheduleForms().at(formIdx_r16).get("start_time").invalid);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("nbTimepicker", _r23);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r3.onGetScheduleForms().at(formIdx_r16).get("end_time").touched && ctx_r3.onGetScheduleForms().at(formIdx_r16).get("end_time").invalid);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](29, 29, "other.menu_admission.test_schedule.add.select_room"))("schoolLevelId", ctx_r3.scheduleForm.controls["school_level_id"].value);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r3.onGetScheduleForms().at(formIdx_r16).get("room_id").touched && ctx_r3.onGetScheduleForms().at(formIdx_r16).get("room_id").invalid);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", !ctx_r3.loading.quizIds[formIdx_r16].isExist);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r3.loading.quizIds[formIdx_r16].isExist);
} }
function TestScheduleMenuAddComponent_button_73_Template(rf, ctx) { if (rf & 1) {
    const _r55 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "button", 53);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("click", function TestScheduleMenuAddComponent_button_73_Template_button_click_0_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r55); const ctx_r54 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](); return ctx_r54.onPopScheduleForm(); });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](1, "nb-icon", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("icon", "minus-outline");
} }
function TestScheduleMenuAddComponent_ng_container_98_span_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "span", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](2, 1, "other.menu_admission.test_schedule.add.required_announcement_date"), " ");
} }
function TestScheduleMenuAddComponent_ng_container_98_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](1, TestScheduleMenuAddComponent_ng_container_98_span_1_Template, 3, 3, "span", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r6.scheduleForm.controls["announcement_datetime"].errors["required"]);
} }
function TestScheduleMenuAddComponent_ng_container_108_span_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "span", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](2, 1, "other.menu_admission.test_schedule.add.required_announcement_time"), " ");
} }
function TestScheduleMenuAddComponent_ng_container_108_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](1, TestScheduleMenuAddComponent_ng_container_108_span_1_Template, 3, 3, "span", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r8 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r8.scheduleForm.controls["announcement_time"].errors["required"]);
} }
function TestScheduleMenuAddComponent_div_122_ng_template_4_Template(rf, ctx) { }
function TestScheduleMenuAddComponent_div_122_ng_template_7_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](0);
} if (rf & 2) {
    const value_r65 = ctx.value;
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", value_r65, " ");
} }
function TestScheduleMenuAddComponent_div_122_ng_template_10_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](0);
} if (rf & 2) {
    const value_r66 = ctx.value;
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", value_r66, " ");
} }
function TestScheduleMenuAddComponent_div_122_ng_template_13_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](0);
} if (rf & 2) {
    const value_r67 = ctx.value;
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", value_r67, " ");
} }
function TestScheduleMenuAddComponent_div_122_ng_template_16_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](1, "date");
} if (rf & 2) {
    const value_r68 = ctx.value;
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind2"](1, 1, value_r68, "dd LLLL YYYY"), " ");
} }
function TestScheduleMenuAddComponent_div_122_Template(rf, ctx) { if (rf & 1) {
    const _r70 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "div", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](1, "ngx-datatable", 54, 55);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("page", function TestScheduleMenuAddComponent_div_122_Template_ngx_datatable_page_1_listener($event) { _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r70); const ctx_r69 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](); return ctx_r69.setPage($event); })("sort", function TestScheduleMenuAddComponent_div_122_Template_ngx_datatable_sort_1_listener($event) { _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r70); const ctx_r71 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](); return ctx_r71.setPageSort($event); })("select", function TestScheduleMenuAddComponent_div_122_Template_ngx_datatable_select_1_listener($event) { _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r70); const ctx_r72 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](); return ctx_r72.onSelectCandidate($event); });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](3, "ngx-datatable-column", 56);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](4, TestScheduleMenuAddComponent_div_122_ng_template_4_Template, 0, 0, "ng-template", 57);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](5, "ngx-datatable-column", 58);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](6, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](7, TestScheduleMenuAddComponent_div_122_ng_template_7_Template, 1, 1, "ng-template", 57);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](8, "ngx-datatable-column", 59);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](9, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](10, TestScheduleMenuAddComponent_div_122_ng_template_10_Template, 1, 1, "ng-template", 57);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](11, "ngx-datatable-column", 60);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](12, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](13, TestScheduleMenuAddComponent_div_122_ng_template_13_Template, 1, 1, "ng-template", 57);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](14, "ngx-datatable-column", 61);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](15, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](16, TestScheduleMenuAddComponent_div_122_ng_template_16_Template, 2, 4, "ng-template", 57);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("count", ctx_r9.pageParam.total_elements)("displayCheck", null)("scrollbarH", true)("loadingIndicator", ctx_r9.loading.candidate > 0)("headerHeight", 40)("scrollbarV", true)("selected", ctx_r9.selectedCandidates)("footerHeight", 40)("rowHeight", 40)("rows", ctx_r9.candidates)("externalPaging", true)("externalSorting", true)("sortType", ctx_r9.sortType.single)("selectionType", "checkbox")("sorts", ctx_r9.pageParam.sorts)("selectAllRowsOnPage", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("flexGrow", 0.5)("canAutoResize", false)("sortable", false)("headerCheckboxable", true)("checkboxable", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpropertyInterpolate"]("name", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](6, 37, "other.menu_admission.test_schedule.add.form_number"));
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("flexGrow", 1)("sortable", false)("canAutoResize", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpropertyInterpolate"]("name", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](9, 39, "other.menu_admission.test_schedule.add.student_name"));
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("flexGrow", 1)("sortable", false)("canAutoResize", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpropertyInterpolate"]("name", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](12, 41, "other.menu_admission.test_schedule.add.gender"));
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("flexGrow", 1)("sortable", true)("canAutoResize", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpropertyInterpolate"]("name", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](15, 43, "other.menu_admission.test_schedule.add.date_of_birth"));
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("flexGrow", 1)("sortable", true)("canAutoResize", true);
} }
function TestScheduleMenuAddComponent_ng_template_140_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "nb-card", 62);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](1, "nb-card-header");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](4, "nb-card-body");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](5, " WOW ");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](3, 1, "menu.question_bank.question"));
} }
const _c3 = function (a0, a1, a7, a8) { return { title: a0, text: a1, showCloseButton: true, showCancelButton: true, icon: "warning", cancelButtonColor: "#cc8800", confirmButtonColor: "#3085d6", confirmButtonText: a7, cancelButtonText: a8, reverseButtons: true }; };
class TestScheduleMenuAddComponent {
    constructor(router, route, toastr, dialogService, admissionService, ref, ckeditorService, authService, tenantService) {
        this.router = router;
        this.route = route;
        this.toastr = toastr;
        this.dialogService = dialogService;
        this.admissionService = admissionService;
        this.ref = ref;
        this.ckeditorService = ckeditorService;
        this.authService = authService;
        this.tenantService = tenantService;
        this.pageParam = new _core_data_page__WEBPACK_IMPORTED_MODULE_1__.PageParam({
            sorts: [
                { prop: 'form_number', dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_15__.SortDirection.asc },
                { prop: 'candidate_name', dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_15__.SortDirection.asc },
                { prop: 'gender', dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_15__.SortDirection.asc },
                { prop: 'date_of_birth', dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_15__.SortDirection.asc },
            ],
        });
        this.cache = [];
        this.sortType = _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_15__.SortType;
        this.loading = {
            save: false,
            candidate: 0,
            quiz: [],
            quizIds: [],
        };
        this.subscriber = {
            save: null,
            candidate: null,
        };
        this.subscription = {
            me: null,
            tenant_products: null,
        };
        this.error = null;
        this.candidates = [];
        this.selectedCandidates = [];
        this.newQuizId = [];
        this.profile = null;
        this.tenantProducts = null;
        this.datatableHide = false;
    }
    ngOnInit() {
        this.initScheduleForm();
        this.loading.quiz.push({
            save: false,
        });
        this.loading.quizIds.push({
            isExist: false,
            quizId: null,
        });
        this.me();
    }
    initScheduleForm() {
        this.scheduleForm = new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormGroup({
            academic_year: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.Validators.required),
            period_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.Validators.required),
            angkatan: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(null),
            school_location_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.Validators.required),
            school_level_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.Validators.required),
            batch_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.Validators.required),
            batch_start_date: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(null),
            batch_end_date: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(null),
            announcement_datetime: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.Validators.required),
            announcement_time: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.Validators.required),
            test_equipment: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(null),
            schedule_notes: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(null),
            has_candidate: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(false),
            schedule_forms: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormArray([this.onNewScheduleForm()]),
        });
    }
    onChangeAcademicYear(item) {
        this.scheduleForm.controls['academic_year'].markAsTouched();
        this.scheduleForm.controls['academic_year'].setValue(item ? item.academic_year_val : null);
        this.scheduleForm.controls['period_id'].markAsTouched();
        // this.scheduleForm.controls['period_id'].setValue(item ? item.period_id : null);
        this.scheduleForm.controls['period_id'].setValue(item ? item.academic_year_id : null);
        this.scheduleForm.controls['angkatan'].markAsTouched();
        // this.scheduleForm.controls['angkatan'].setValue(item ? item.angkatan : null);
        this.scheduleForm.controls['angkatan'].setValue(item ? item.academic_year_val : null);
        this.scheduleForm.controls['school_level_id'].setValue(null);
        this.scheduleForm.controls['school_location_id'].setValue(null);
        this.scheduleForm.controls['batch_id'].setValue(null);
        this.scheduleForm.controls['has_candidate'].setValue(false);
    }
    onChangeSchoolLevelAndLocation(item) {
        this.scheduleForm.controls['school_location_id'].markAsTouched();
        this.scheduleForm.controls['school_location_id'].setValue(item ? item.school_location_id : null);
        this.scheduleForm.controls['school_level_id'].markAsTouched();
        this.scheduleForm.controls['school_level_id'].setValue(item ? item.school_level_id : null);
        this.scheduleForm.controls['batch_id'].setValue(null);
        this.scheduleForm.controls['has_candidate'].setValue(false);
        this.candidates = [];
        this.selectedCandidates = [];
    }
    onChangeBatch(item) {
        this.scheduleForm.controls['batch_id'].markAsTouched();
        if (item) {
            this.scheduleForm.patchValue({
                batch_id: item.batch_id,
                has_candidate: true,
                batch_start_date: new Date(item.start_datetime),
                batch_end_date: new Date(item.end_datetime),
            });
        }
        else {
            this.scheduleForm.patchValue({
                batch_id: null,
                has_candidate: false,
                batch_start_date: null,
                batch_end_date: null,
            });
            this.candidates = [];
            this.selectedCandidates = [];
        }
        this.setPage(null, true);
    }
    onGetScheduleForms() {
        return this.scheduleForm.controls['schedule_forms'];
    }
    onNewScheduleForm(form = null) {
        return new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormGroup({
            criteria_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(form ? form.criteria_id : null, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.Validators.required),
            assessment_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(form ? form.assessment_id : null, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.Validators.required),
            date: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(form ? form.date : null, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.Validators.required),
            start_time: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(form ? form.start_time : null, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.Validators.required),
            end_time: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(form ? form.end_time : null, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.Validators.required),
            room_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(form ? form.room_id : null, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.Validators.required),
        });
    }
    onPopScheduleForm() {
        this.loading.quiz.pop();
        this.onGetScheduleForms().removeAt(this.onGetScheduleForms().length - 1);
    }
    onPushScheduleForm(form = null) {
        this.loading.quiz.push({
            save: false,
        });
        this.loading.quizIds.push({
            isExist: false,
            quizId: null,
        });
        this.onGetScheduleForms().push(this.onNewScheduleForm(form));
    }
    getParticipants() {
        return this.admissionService
            .candidateFiltered(Object.assign(Object.assign({}, _core_data_page__WEBPACK_IMPORTED_MODULE_1__.PageParam.encode(this.pageParam)), { academic_year: this.scheduleForm.controls['academic_year'].value, school_level_id: this.scheduleForm.controls['school_level_id'].value, school_location_id: this.scheduleForm.controls['school_location_id'].value, batch_id: this.scheduleForm.controls['batch_id'].value }))
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_17__.map)((i) => {
            if (i.status) {
                return {
                    data: i.data,
                    page: {
                        offset: i.meta.page.offset,
                        size: i.meta.page.size,
                        page_number: i.meta.page.page_number,
                        total_elements: i.meta.page.total_elements,
                    },
                };
            }
            else {
                this.toastr.danger(i.message, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
            }
        }));
    }
    setPageSort($event) {
        if (!$event) {
            return;
        }
        // set sorting
        this.pageParam.sorts = $event.sorts;
        // get data & reset page
        this.setPage(null, true);
    }
    setPage(pageInfo = null, reset = false) {
        var _a;
        if (!this.scheduleForm.controls['batch_id'].value) {
            return;
        }
        if (reset) {
            // reset Page
            this.datatableHide = true;
            this.loading.candidate = 0;
            pageInfo = this.pageParam.resetPage((_a = this.table) === null || _a === void 0 ? void 0 : _a.pageSize);
            this.candidates = [];
            this.cache = [];
        }
        // current page number is determined by last call to setPage
        this.pageParam.fromPageInfo(pageInfo);
        const tempRows = this.candidates.slice(this.pageParam.offset, this.pageParam.size * (this.pageParam.page_number + 1));
        if (tempRows.some((value) => !value) && this.loading.candidate === 0) {
            this.cache[this.pageParam.page_number] = false;
        }
        // don't load same data twice
        if (this.cache[this.pageParam.page_number]) {
            return;
        }
        this.cache[this.pageParam.page_number] = true;
        // counter of pages loading
        this.loading.candidate++;
        this.ref.detectChanges();
        this.getParticipants().subscribe((pagedData) => {
            if (!pagedData) {
                this.loading.candidate--;
                this.ref.detectChanges();
                return;
            }
            // update total count
            this.pageParam.total_elements = pagedData.page.total_elements;
            // create array to store data if missing
            if (!this.candidates || this.candidates.length === 0) {
                // length should be total count
                this.candidates = new Array(pagedData.page.total_elements || 0);
            }
            // calc starting index
            const start = pagedData.page.offset - pagedData.page.size;
            // add new items in correct position
            const rows = [...this.candidates];
            // Insert new rows into correct position
            rows.splice(start, pagedData.page.size, ...pagedData.data);
            // Set rows to our new rows for display
            this.candidates = rows;
            this.loading.candidate--;
            this.datatableHide = false;
            // detect changes
            this.ref.detectChanges();
        }, (error) => {
            this.loading.candidate--;
            this.datatableHide = false;
            this.cache[this.pageParam.page_number] = false;
            // detect changes
            this.ref.detectChanges();
        });
    }
    onSelectCandidate(items) {
        this.selectedCandidates.splice(0, this.selectedCandidates.length);
        this.selectedCandidates.push(...items.selected);
        // tslint:disable-next-line:no-console
        // console.log('this.selectedCandidates', this.selectedCandidates);
    }
    onChangeCriteria(item, index) {
        this.onGetScheduleForms()
            .at(index)
            .get('criteria_id')
            .setValue(item ? +item.criteria_id : null);
        this.onGetScheduleForms().at(index).get('assessment_id').setValue(null);
    }
    onChangeDate(item, index) {
        const startDate = new Date(this.scheduleForm.controls['batch_start_date'].value);
        const endDate = new Date(this.scheduleForm.controls['batch_end_date'].value);
        const testDate = new Date(item);
        this.onGetScheduleForms()
            .at(index)
            .get('valid')
            .setValue(testDate.getTime() <= endDate.getTime() && testDate.getTime() >= startDate.getTime());
    }
    onChangeAssessment(item, index) {
        this.onGetScheduleForms()
            .at(index)
            .get('assessment_id')
            .setValue(item ? +item.assessment_id : null);
    }
    onChangeRoom(item, index) {
        this.onGetScheduleForms()
            .at(index)
            .get('room_id')
            .setValue(item ? +item.room_id : null);
        // COMMENT DULU YANG BERKAITAN DENGAN LMS TEACHER
        // Mulai cek ke BE apakah quiznya sudah ada atau belum.
        // this
        //   .admissionService
        //   .checkQuiz(index, {
        //     ...this.scheduleForm.value,
        //     candidates: this.selectedCandidates,
        //   })
        //   .subscribe(res => {
        //     if (res.status) {
        //       let quizId = null;
        //       let isExist = false;
        //       if (res.data !== 'none') {
        //         quizId = res.data.quiz_id;
        //         isExist = true;
        //       }
        //       this.loading.quizIds[index].isExist = isExist;
        //       this.loading.quizIds[index].quizId = quizId;
        //     } else {
        //       this.toastr.danger(res.message, code.error.error);
        //     }
        //   }, err => {
        //     this.toastr.danger(code.error.internal_server_error, code.error.error);
        //     this.loading.quiz[index].save = false;
        //     this.ref.detectChanges();
        //   });
    }
    onEditQuiz(index) {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_18__.__awaiter)(this, void 0, void 0, function* () {
            // Mulai check di backend untuk dapatkan URL edit quiz
            yield this.redirectToLMSTeacher(this.loading.quizIds[index].quizId);
            //
            // this
            //   .admissionService.editQuiz(index, {
            //   quiz_id: this.loading.quizIds[index].quizId,
            // }).subscribe(res => {
            //   if (res.status) {
            //     const data = res.data;
            //     window.open(`${data.quiz_url}`, '_blank');
            //   } else {
            //     this.toastr.danger(res.message, code.error.error);
            //   }
            // }, err => {
            //   this.toastr.danger(code.error.internal_server_error, code.error.error);
            //   this.ref.detectChanges();
            // });
        });
    }
    onCancel() {
        this.admissionService
            .deleteQuizDraft({
            quiz_ids: this.newQuizId,
        })
            .subscribe((res) => {
            this.router.navigate([`../`], { relativeTo: this.route });
        }, (err) => {
            this.router.navigate([`../`], { relativeTo: this.route });
            this.ref.detectChanges();
        });
    }
    checkDate() {
        const schedules = this.onGetScheduleForms().value;
        const startDate = new Date(this.scheduleForm.controls['batch_start_date'].value);
        const endDate = new Date(this.scheduleForm.controls['batch_end_date'].value);
        const announcementDate = new Date(this.scheduleForm.controls['announcement_datetime'].value);
        const announcementTime = new Date(this.scheduleForm.controls['announcement_time'].value);
        announcementDate.setHours(announcementTime.getHours());
        announcementDate.setMinutes(announcementTime.getMinutes());
        if (!(announcementDate.getTime() > startDate.getTime())) {
            sweetalert2__WEBPACK_IMPORTED_MODULE_2___default().fire({
                title: 'Warning!',
                text: 'Announcement Date must be after the batch start date',
                icon: 'warning',
                confirmButtonColor: '#3085d6',
                confirmButtonText: 'OK',
            });
            return false;
        }
        for (let i = 0; i < schedules.length; i++) {
            const testDate = new Date(schedules[i].date);
            testDate.setHours(new Date(schedules[i].start_time).getHours());
            testDate.setMinutes(new Date(schedules[i].end_time).getMinutes());
            if (!(testDate.getTime() >= startDate.getTime())) {
                sweetalert2__WEBPACK_IMPORTED_MODULE_2___default().fire({
                    title: 'Warning!',
                    text: `Test Date at row (${i + 1}) must be after the batch start date!`,
                    icon: 'warning',
                    confirmButtonColor: '#3085d6',
                    confirmButtonText: 'OK',
                });
                return false;
            }
        }
        return true;
    }
    onSubmit() {
        if (this.scheduleForm.invalid) {
            return;
        }
        if (!this.checkDate()) {
            return;
        }
        if (this.subscriber.save) {
            this.subscriber.save.unsubscribe();
        }
        this.loading.save = true;
        this.subscriber.save = this.admissionService
            .scheduleAdd(Object.assign(Object.assign({}, this.scheduleForm.value), { candidates: this.selectedCandidates }))
            .subscribe((res) => {
            if (res.status) {
                this.toastr.success(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.success.data_saved, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.success.success);
                this.onCancel();
            }
            else {
                this.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
            }
            this.loading.save = false;
            this.ref.detectChanges();
        }, (err) => {
            this.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
            this.loading.save = false;
            this.ref.detectChanges();
        });
    }
    onCreateQuiz(elm, idx) {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_18__.__awaiter)(this, void 0, void 0, function* () {
            const res = yield sweetalert2__WEBPACK_IMPORTED_MODULE_2___default().fire({
                icon: 'question',
                title: 'Create Quiz',
                confirmButtonText: 'New Quiz',
                confirmButtonColor: '#3366ff',
                cancelButtonText: 'Copy From Existing',
                cancelButtonColor: '#3366ff',
                showCancelButton: true,
                showCloseButton: true,
                allowOutsideClick: false,
                reverseButtons: true,
            });
            if (res.isConfirmed) {
                this.onCreateNewQuiz(elm, idx);
            }
            else {
                if (res.dismiss && res.dismiss === (sweetalert2__WEBPACK_IMPORTED_MODULE_2___default().DismissReason.cancel)) { // button cancel diakalin jadi new quiz from existing
                    this.loading.quiz[idx].save = true;
                    this
                        .admissionService
                        .getFilteredCopyQuiz(idx, Object.assign(Object.assign({}, this.scheduleForm.value), { candidates: this.selectedCandidates }))
                        .subscribe((response) => {
                        this.loading.quiz[idx].save = false;
                        if (response.status) {
                            this.dialogService.open(this.quizListModal, { hasScroll: true });
                        }
                        else {
                            this.toastr.danger(response.message, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
                        }
                        this.ref.detectChanges();
                    }, (err) => {
                        this.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
                        this.loading.quiz[idx].save = false;
                        this.ref.detectChanges();
                    });
                }
            }
        });
    }
    onCreateNewQuiz(elm, idx) {
        if (this.scheduleForm.invalid) {
            return;
        }
        if (!this.checkDate()) {
            return;
        }
        if (this.subscriber.save) {
            this.subscriber.save.unsubscribe();
        }
        this.loading.quiz[idx].save = true;
        this.subscriber.save = this.admissionService
            .createQuiz(idx, Object.assign(Object.assign({}, this.scheduleForm.value), { candidates: this.selectedCandidates }))
            .subscribe((res) => (0,tslib__WEBPACK_IMPORTED_MODULE_18__.__awaiter)(this, void 0, void 0, function* () {
            if (res.status) {
                this.toastr.success(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.success.data_saved, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.success.success);
                const data = res.data;
                this.loading.quizIds[idx].isExist = true;
                this.loading.quizIds[idx].quizId = data.quiz_id;
                this.newQuizId.push(+this.loading.quizIds[idx].quizId);
                this.loading.quiz[idx].save = false;
                this.ref.detectChanges();
                yield this.redirectToLMSTeacher(data.quiz_id);
                // window.open(`https://lms-teacher.sokrates.xyz/pages/quiz/${data.quiz_id}/edit`, '_blank');
                // window.open(`${data.quiz_url}`, '_blank');
                // pada bagian ini  akan mendapatkan quiz_id dari quiz yang sudah dibuat.
                // Kemudian trigger pop up ke LMS Teacher untuk edit quiznya tadi karena belum ada question dan participantnya
                // this.onCancel();
            }
            else {
                this.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
            }
            this.loading.quiz[idx].save = false;
            this.ref.detectChanges();
        }), (err) => {
            this.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
            this.loading.quiz[idx].save = false;
            this.ref.detectChanges();
        });
    }
    redirectToLMSTeacher(quizId) {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_18__.__awaiter)(this, void 0, void 0, function* () {
            const lmsTeacherProduct = this.tenantProducts.find((product) => product.code === 'lms_admission');
            const token = yield this.authService.getToken().toPromise();
            const url = `${lmsTeacherProduct.url}/auth/login?token=${token}&source=auth&redirect_to=pages/quiz/${quizId}/edit`;
            // const url = `http://localhost:4300/auth/login?token=${token}&source=auth&redirect_to=pages/quiz/${quizId}/edit`;
            window.open(url, '_blank');
        });
    }
    me() {
        if (this.subscription.me) {
            this.subscription.me.unsubscribe();
        }
        this.subscription.me = this.authService.check('test-schedule-menu-add').subscribe((res) => {
            if (res.status) {
                this.profile = res.data;
                this.getTenantProductList();
            }
            else {
                this.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
            }
            this.ref.detectChanges();
        });
    }
    getTenantProductList() {
        if (this.subscription.tenant_products) {
            this.subscription.tenant_products.unsubscribe();
        }
        this.subscription.tenant_products = this.tenantService
            .getSokratesTenantProducts(this.profile.tenant_uuid)
            .subscribe((res) => {
            if (res.status) {
                this.tenantProducts = res.result.data;
            }
            else {
                this.error = res.message;
                this.toastr.danger(this.error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
            }
            this.ref.detectChanges();
        }, (err) => {
            this.error = _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error;
            this.toastr.danger(this.error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
            this.ref.detectChanges();
        });
    }
}
TestScheduleMenuAddComponent.ɵfac = function TestScheduleMenuAddComponent_Factory(t) { return new (t || TestScheduleMenuAddComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_19__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_19__.ActivatedRoute), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_20__.NbToastrService), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_20__.NbDialogService), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdirectiveInject"](_core_api_admission_service__WEBPACK_IMPORTED_MODULE_3__.AdmissionService), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_14__.ChangeDetectorRef), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdirectiveInject"](_core_utils_ckeditor_service__WEBPACK_IMPORTED_MODULE_4__.CkeditorService), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdirectiveInject"](_core_api_auth_service__WEBPACK_IMPORTED_MODULE_5__.AuthService), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdirectiveInject"](_core_api_tenant_service__WEBPACK_IMPORTED_MODULE_6__.TenantService)); };
TestScheduleMenuAddComponent.ɵcmp = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdefineComponent"]({ type: TestScheduleMenuAddComponent, selectors: [["skr-test-schedule-menu-add"]], viewQuery: function TestScheduleMenuAddComponent_Query(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵviewQuery"](_c0, 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵviewQuery"](_c1, 7);
    } if (rf & 2) {
        let _t;
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵloadQuery"]()) && (ctx.table = _t.first);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵloadQuery"]()) && (ctx.quizListModal = _t.first);
    } }, decls: 142, vars: 119, consts: [[3, "formGroup"], [1, "col-6"], [1, "form-group"], [1, "label"], [1, "text-danger"], [3, "academicYearChanged"], [4, "ngIf"], [3, "academicYear", "isDisabled", "usingLocalStorage", "schoolLevelAndLocationChanged"], [3, "academicYear", "schoolLevelId", "isDisabled", "placeholder", "stepName", "isUsedForRead", "schoolLocationId", "batchChanged"], [1, "col-md-12"], [1, "mt-3", "table-responsive"], [1, "table", "table-bordered", "table-bordered"], [1, "text-center", "thead-dark", "text-nowrap"], ["scope", "col"], ["formArrayName", "schedule_forms"], [4, "ngFor", "ngForOf"], [1, "text-right"], ["class", "mr-3", "nbButton", "", "size", "small", "status", "danger", "type", "button", 3, "click", 4, "ngIf"], ["nbButton", "", "size", "small", "type", "button", "status", "success", 3, "click"], ["pack", "eva", 3, "icon"], ["nbInput", "", "fullWidth", "", "type", "text", "formControlName", "test_equipment", 3, "placeholder"], ["formControlName", "schedule_notes", 3, "editor", "config", "ready"], ["for", "input-announcement-date", 1, "label"], ["nbInput", "", "fullWidth", "", "id", "input-announcement-date", "size", "small", "type", "text", "autocomplete", "off", "formControlName", "announcement_datetime", 3, "placeholder", "nbDatepicker", "keydown"], ["format", "MMM, dd yyyy"], ["datepickerAnnouncement", ""], ["for", "input-announcement-time", 1, "label"], ["nbInput", "", "fullWidth", "", "id", "input-announcement-time", "type", "text", "autocomplete", "off", "formControlName", "announcement_time", 3, "nbTimepicker", "keydown"], ["announcementTimepicker", ""], [1, "col-md-6"], [1, "mt-3"], [1, "", 3, "show"], ["class", "col-md-12", 4, "ngIf"], [1, "row"], [1, "col-12"], ["nbButton", "", "status", "warning", "type", "button", 1, "mr-3", 3, "disabled", "swal", "confirm"], ["nbButton", "", "status", "success", 3, "disabled", "swal", "nbSpinner", "confirm"], ["quizListModal", ""], ["class", "form-text text-danger text-xs", 4, "ngIf"], [1, "form-text", "text-danger", "text-xs"], [3, "formGroupName"], [1, "text-center"], [3, "academicYear", "isDisabled", "placeholder", "schoolLevelId", "schoolLocationId", "criteriaChanged"], [3, "criteriaId", "isDisabled", "placeholder", "assessmentChanged"], ["nbInput", "", "fullWidth", "", "id", "input-date", "autocomplete", "off", "size", "small", "type", "text", "formControlName", "date", 3, "placeholder", "nbDatepicker", "keydown"], ["datepicker", ""], ["nbInput", "", "fullWidth", "", "id", "input-start-time", "type", "text", "autocomplete", "off", "formControlName", "start_time", 3, "nbTimepicker", "keydown"], ["startTimepicker", ""], ["nbInput", "", "fullWidth", "", "id", "input-end-time", "type", "text", "autocomplete", "off", "formControlName", "end_time", 3, "nbTimepicker", "keydown"], ["endTimepicker", ""], [3, "placeholder", "schoolLevelId", "roomChanged"], [2, "text-align", "center"], ["nbButton", "", "status", "warning", 3, "swal", "confirm"], ["nbButton", "", "size", "small", "status", "danger", "type", "button", 1, "mr-3", 3, "click"], ["columnMode", "force", 1, "material", "expandable", 3, "count", "displayCheck", "scrollbarH", "loadingIndicator", "headerHeight", "scrollbarV", "selected", "footerHeight", "rowHeight", "rows", "externalPaging", "externalSorting", "sortType", "selectionType", "sorts", "selectAllRowsOnPage", "page", "sort", "select"], ["tableCandidateList", ""], ["name", "", "prop", "candidate_id", 1, "align-middle", 3, "flexGrow", "canAutoResize", "sortable", "headerCheckboxable", "checkboxable"], ["ngx-datatable-cell-template", ""], ["prop", "form_number", 3, "name", "flexGrow", "sortable", "canAutoResize"], ["prop", "candidate_name", 3, "name", "flexGrow", "sortable", "canAutoResize"], ["prop", "gender", 3, "name", "flexGrow", "sortable", "canAutoResize"], ["prop", "date_of_birth", 3, "name", "flexGrow", "sortable", "canAutoResize"], [1, "w-95"]], template: function TestScheduleMenuAddComponent_Template(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "nb-card");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](1, "nb-card-body");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](2, "form", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](3, "div", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](4, "div", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](5, "label", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](6);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](7, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](8, "span", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](9, "*");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](10, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](11, "skr-select-academic-year", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("academicYearChanged", function TestScheduleMenuAddComponent_Template_skr_select_academic_year_academicYearChanged_11_listener($event) { return ctx.onChangeAcademicYear($event); });
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](12, TestScheduleMenuAddComponent_ng_container_12_Template, 2, 1, "ng-container", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](13, "div", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](14, "label", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](15);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](16, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](17, "span", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](18, "*");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](19, "skr-select-school-level-and-location-filtered", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("schoolLevelAndLocationChanged", function TestScheduleMenuAddComponent_Template_skr_select_school_level_and_location_filtered_schoolLevelAndLocationChanged_19_listener($event) { return ctx.onChangeSchoolLevelAndLocation($event); });
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](20, TestScheduleMenuAddComponent_ng_container_20_Template, 2, 1, "ng-container", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](21, "div", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](22, "label", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](23);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](24, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](25, "span", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](26, "*");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](27, "skr-select-batch", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("batchChanged", function TestScheduleMenuAddComponent_Template_skr_select_batch_batchChanged_27_listener($event) { return ctx.onChangeBatch($event); });
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](28, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](29, TestScheduleMenuAddComponent_ng_container_29_Template, 2, 1, "ng-container", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](30, "div", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](31, "div", 10);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](32, "table", 11);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](33, "thead", 12);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](34, "tr");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](35, "th", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](36);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](37, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](38, "span", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](39, "*");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](40, "th", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](41);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](42, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](43, "span", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](44, "*");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](45, "th");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](46);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](47, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](48, "span", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](49, "*");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](50, "th");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](51);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](52, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](53, "span", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](54, "*");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](55, "th");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](56);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](57, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](58, "span", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](59, "*");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](60, "th");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](61);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](62, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](63, "span", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](64, "*");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](65, "th");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](66);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](67, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](68, "span", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](69, "tbody");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](70, 14);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](71, TestScheduleMenuAddComponent_ng_container_71_Template, 34, 31, "ng-container", 15);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](72, "div", 16);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](73, TestScheduleMenuAddComponent_button_73_Template, 2, 1, "button", 17);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](74, "button", 18);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("click", function TestScheduleMenuAddComponent_Template_button_click_74_listener() { return ctx.onPushScheduleForm(); });
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](75, "nb-icon", 19);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](76, "div", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](77, "div", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](78, "label", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](79);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](80, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](81, "input", 20);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](82, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](83, "div", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](84, "label", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](85);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](86, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](87, "ckeditor", 21);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("ready", function TestScheduleMenuAddComponent_Template_ckeditor_ready_87_listener($event) { return ctx.ckeditorService.onReady($event); });
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](88, "div", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](89, "label", 22);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](90);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](91, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](92, "span", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](93, "*");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](94, "input", 23);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("keydown", function TestScheduleMenuAddComponent_Template_input_keydown_94_listener() { return false; });
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](95, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](96, "nb-datepicker", 24, 25);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](98, TestScheduleMenuAddComponent_ng_container_98_Template, 2, 1, "ng-container", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](99, "div", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](100, "label", 26);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](101);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](102, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](103, "span", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](104, "*");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](105, "input", 27);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("keydown", function TestScheduleMenuAddComponent_Template_input_keydown_105_listener() { return false; });
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](106, "nb-timepicker", null, 28);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](108, TestScheduleMenuAddComponent_ng_container_108_Template, 2, 1, "ng-container", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](109);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](110, "div", 29);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](111, "div", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](112, "label", 26);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](113);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](114, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](115, "span", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](116, "*");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](117, "p");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](118);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](119, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](120, "div", 30);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](121, "skr-status-loading", 31);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](122, TestScheduleMenuAddComponent_div_122_Template, 17, 45, "div", 32);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](123, "div", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](124, "div", 33);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](125, "div", 34);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](126, "button", 35);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("confirm", function TestScheduleMenuAddComponent_Template_button_confirm_126_listener() { return ctx.onCancel(); });
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](127, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](128, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](129, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](130, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](131);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](132, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](133, "button", 36);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("confirm", function TestScheduleMenuAddComponent_Template_button_confirm_133_listener() { return ctx.onSubmit(); });
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](134, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](135, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](136, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](137, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](138);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](139, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](140, TestScheduleMenuAddComponent_ng_template_140_Template, 6, 3, "ng-template", null, 37, _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplateRefExtractor"]);
    } if (rf & 2) {
        const _r5 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵreference"](97);
        const _r7 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵreference"](107);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("formGroup", ctx.scheduleForm);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](7, 51, "main.academic_year"), " ");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](6);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx.scheduleForm.controls["academic_year"].touched && ctx.scheduleForm.controls["academic_year"].invalid);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](16, 53, "other.menu_admission.test_schedule.add.school_level"), " ");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("academicYear", ctx.scheduleForm.value.academic_year)("isDisabled", !ctx.scheduleForm.value.academic_year)("usingLocalStorage", false);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx.scheduleForm.controls["school_level_id"].touched && ctx.scheduleForm.controls["school_level_id"].invalid);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](24, 55, "other.menu_admission.test_schedule.add.registration_batch"), " ");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("academicYear", ctx.scheduleForm.get("academic_year").value)("schoolLevelId", ctx.scheduleForm.get("school_level_id").value)("isDisabled", !ctx.scheduleForm.get("school_level_id").value)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](28, 57, "other.menu_admission.test_schedule.add.all_registration_batch"))("stepName", "Test Schedule")("isUsedForRead", true)("schoolLocationId", ctx.scheduleForm.get("school_location_id").value);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx.scheduleForm.controls["batch_id"].touched && ctx.scheduleForm.controls["batch_id"].invalid);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](7);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](37, 59, "other.menu_admission.test_schedule.add.test_criteria"), " ");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](5);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](42, 61, "other.menu_admission.test_schedule.add.test_assessment"), " ");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](5);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](47, 63, "other.menu_admission.test_schedule.add.date"), " ");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](5);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](52, 65, "other.menu_admission.test_schedule.add.start_time"), " ");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](5);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](57, 67, "other.menu_admission.test_schedule.add.end_time"), " ");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](5);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](62, 69, "other.menu_admission.test_schedule.add.room"), " ");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](5);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](67, 71, "other.menu_admission.test_schedule.add.action"), " ");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](5);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngForOf", ctx.onGetScheduleForms().controls);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx.onGetScheduleForms().length > 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("icon", "plus-outline");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](80, 73, "other.menu_admission.test_schedule.add.test_equipment"), " ");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](82, 75, "other.menu_admission.test_schedule.add.input_test_equipment"));
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](86, 77, "other.menu_admission.test_schedule.add.notes"), " ");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("editor", ctx.ckeditorService.editor)("config", ctx.ckeditorService.config);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](91, 79, "other.menu_admission.test_schedule.add.announcement_date"), " ");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](95, 81, "other.menu_admission.test_schedule.add.choose_announcement_date"));
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("nbDatepicker", _r5);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx.scheduleForm.controls["announcement_datetime"].touched && ctx.scheduleForm.controls["announcement_datetime"].invalid);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](102, 83, "other.menu_admission.test_schedule.add.announcement_time"), " ");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("nbTimepicker", _r7);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx.scheduleForm.controls["announcement_time"].touched && ctx.scheduleForm.controls["announcement_time"].invalid);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](5);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](114, 85, "other.menu_admission.test_schedule.add.candidate"), " ");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](5);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate2"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](119, 87, "other.menu_admission.test_schedule.add.selected"), ": ", ctx.selectedCandidates.length, " data ");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("show", ctx.datatableHide && ctx.loading.candidate > 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", !ctx.datatableHide);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("disabled", ctx.loading.save)("swal", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpureFunction4"](109, _c3, _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](127, 89, "main.confirmation"), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](128, 91, "other.menu_admission.batch.add.your_change_will_not_be_saved"), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](129, 93, "other.menu_admission.batch.add.yes"), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](130, 95, "main.cancel")));
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](5);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](132, 97, "main.cancel"), " ");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("disabled", ctx.scheduleForm.invalid || ctx.loading.save)("swal", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpureFunction4"](114, _c2, _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](134, 99, "main.confirmation"), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](135, 101, "other.menu_admission.test_schedule.add.are_you_sure_to_add_this_test_schedule_and_period"), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](136, 103, "OK"), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](137, 105, "main.cancel")))("nbSpinner", ctx.loading.save);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](5);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](139, 107, "main.save"), " ");
    } }, directives: [_nebular_theme__WEBPACK_IMPORTED_MODULE_20__.NbCardComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_20__.NbCardBodyComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_16__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_16__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormGroupDirective, _theme_components_select_options_academic_year_academic_year_component__WEBPACK_IMPORTED_MODULE_7__.AcademicYearComponent, _angular_common__WEBPACK_IMPORTED_MODULE_21__.NgIf, _theme_components_select_options_school_level_and_location_filtered_school_level_and_location_filtered_component__WEBPACK_IMPORTED_MODULE_8__.SchoolLevelAndLocationFilteredComponent, _core_components_select_batch_select_batch_component__WEBPACK_IMPORTED_MODULE_9__.SelectBatchComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormArrayName, _angular_common__WEBPACK_IMPORTED_MODULE_21__.NgForOf, _nebular_theme__WEBPACK_IMPORTED_MODULE_20__.NbButtonComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_20__.NbIconComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_20__.NbInputDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControlName, _ckeditor_ckeditor5_angular__WEBPACK_IMPORTED_MODULE_22__.CKEditorComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_20__.NbDatepickerDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_20__.NbDatepickerComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_20__.NbTimePickerDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_20__.NbTimePickerComponent, _theme_components_status_loading_status_loading_component__WEBPACK_IMPORTED_MODULE_10__.StatusLoadingComponent, _sweetalert2_ngx_sweetalert2__WEBPACK_IMPORTED_MODULE_23__.SwalDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_20__.NbSpinnerDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormGroupName, _core_components_select_criteria_select_criteria_component__WEBPACK_IMPORTED_MODULE_11__.SelectCriteriaComponent, _core_components_select_assessment_select_assessment_component__WEBPACK_IMPORTED_MODULE_12__.SelectAssessmentComponent, _theme_components_select_options_room_room_component__WEBPACK_IMPORTED_MODULE_13__.RoomComponent, _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_15__.DatatableComponent, _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_15__.DataTableColumnDirective, _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_15__.DataTableColumnCellDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_20__.NbCardHeaderComponent], pipes: [_ngx_translate_core__WEBPACK_IMPORTED_MODULE_24__.TranslatePipe, _angular_common__WEBPACK_IMPORTED_MODULE_21__.DatePipe], styles: ["ngx-datatable[_ngcontent-%COMP%] {\n  min-height: 10rem;\n  height: calc(100vh - 4 * 4.5rem);\n}\n\n.ngx-datatable.scroll-vertical[_ngcontent-%COMP%]   .datatable-body[_ngcontent-%COMP%] {\n  overflow-x: hidden;\n}\n\n.ngx-datatable.fixed-header[_ngcontent-%COMP%]   .datatable-header[_ngcontent-%COMP%]   .datatable-header-inner[_ngcontent-%COMP%]   .datatable-header-cell[_ngcontent-%COMP%] {\n  overflow: hidden !important;\n  text-overflow: ellipsis !important;\n  white-space: normal !important;\n  text-align: center !important;\n  vertical-align: middle !important;\n}"], changeDetection: 0 });


/***/ }),

/***/ 75674:
/*!*****************************************************************************************************************!*\
  !*** ./src/app/pages/admission/test-schedule-menu/test-schedule-menu-edit/test-schedule-menu-edit.component.ts ***!
  \*****************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "TestScheduleMenuEditComponent": function() { return /* binding */ TestScheduleMenuEditComponent; }
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! tslib */ 65353);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @angular/forms */ 93324);
/* harmony import */ var _core_data_code__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../@core/data/code */ 93605);
/* harmony import */ var _core_data_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../@core/data/page */ 63784);
/* harmony import */ var _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @swimlane/ngx-datatable */ 85297);
/* harmony import */ var moment__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! moment */ 58361);
/* harmony import */ var moment__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(moment__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var sweetalert2__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! sweetalert2 */ 3420);
/* harmony import */ var sweetalert2__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(sweetalert2__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/core */ 42741);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @angular/router */ 29535);
/* harmony import */ var _nebular_theme__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @nebular/theme */ 53881);
/* harmony import */ var _core_api_admission_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../../@core/api/admission.service */ 78891);
/* harmony import */ var _core_utils_ckeditor_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../../@core/utils/ckeditor.service */ 9019);
/* harmony import */ var _core_api_auth_service__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../../../@core/api/auth.service */ 20586);
/* harmony import */ var _core_api_tenant_service__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../../../@core/api/tenant.service */ 45737);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @angular/common */ 16274);
/* harmony import */ var _ckeditor_ckeditor5_angular__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @ckeditor/ckeditor5-angular */ 1544);
/* harmony import */ var _sweetalert2_ngx_sweetalert2__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @sweetalert2/ngx-sweetalert2 */ 38402);
/* harmony import */ var _core_components_select_criteria_select_criteria_component__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../../../@core/components/select-criteria/select-criteria.component */ 66398);
/* harmony import */ var _core_components_select_assessment_select_assessment_component__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../../../@core/components/select-assessment/select-assessment.component */ 88956);
/* harmony import */ var _theme_components_select_options_room_room_component__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../../../@theme/components/select-options/room/room.component */ 61427);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! @ngx-translate/core */ 81633);























const _c0 = ["tableCandidateList"];
function TestScheduleMenuEditComponent_nb_alert_0_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](0, "nb-alert", 2);
} if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("textContent", ctx_r0.error);
} }
function TestScheduleMenuEditComponent_nb_card_1_ng_container_66_ng_container_6_span_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "span", 48);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](2, 1, "other.menu_admission.test_schedule.add.required_test_criteria"), " ");
} }
function TestScheduleMenuEditComponent_nb_card_1_ng_container_66_ng_container_6_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](1, TestScheduleMenuEditComponent_nb_card_1_ng_container_66_ng_container_6_span_1_Template, 3, 3, "span", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const formIdx_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]().index;
    const ctx_r11 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r11.onGetScheduleForms().at(formIdx_r10).get("criteria_id").errors["required"]);
} }
function TestScheduleMenuEditComponent_nb_card_1_ng_container_66_ng_container_10_span_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "span", 48);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](2, 1, "other.menu_admission.test_schedule.add.required_test_assessment"), " ");
} }
function TestScheduleMenuEditComponent_nb_card_1_ng_container_66_ng_container_10_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](1, TestScheduleMenuEditComponent_nb_card_1_ng_container_66_ng_container_10_span_1_Template, 3, 3, "span", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const formIdx_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]().index;
    const ctx_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r12.onGetScheduleForms().at(formIdx_r10).get("assessment_id").errors["required"]);
} }
function TestScheduleMenuEditComponent_nb_card_1_ng_container_66_ng_container_16_span_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "span", 48);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](2, 1, "other.menu_admission.test_schedule.add.required_date"), " ");
} }
function TestScheduleMenuEditComponent_nb_card_1_ng_container_66_ng_container_16_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](1, TestScheduleMenuEditComponent_nb_card_1_ng_container_66_ng_container_16_span_1_Template, 3, 3, "span", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const formIdx_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]().index;
    const ctx_r14 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r14.onGetScheduleForms().at(formIdx_r10).get("test_date").errors["required"]);
} }
function TestScheduleMenuEditComponent_nb_card_1_ng_container_66_ng_container_21_span_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "span", 48);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](2, 1, "other.menu_admission.test_schedule.add.required_start_time"), " ");
} }
function TestScheduleMenuEditComponent_nb_card_1_ng_container_66_ng_container_21_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](1, TestScheduleMenuEditComponent_nb_card_1_ng_container_66_ng_container_21_span_1_Template, 3, 3, "span", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const formIdx_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]().index;
    const ctx_r16 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r16.onGetScheduleForms().at(formIdx_r10).get("start_time").errors["required"]);
} }
function TestScheduleMenuEditComponent_nb_card_1_ng_container_66_ng_container_26_span_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "span", 48);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](2, 1, "other.menu_admission.test_schedule.add.required_end_time"), " ");
} }
function TestScheduleMenuEditComponent_nb_card_1_ng_container_66_ng_container_26_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](1, TestScheduleMenuEditComponent_nb_card_1_ng_container_66_ng_container_26_span_1_Template, 3, 3, "span", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const formIdx_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]().index;
    const ctx_r18 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r18.onGetScheduleForms().at(formIdx_r10).get("end_time").errors["required"]);
} }
function TestScheduleMenuEditComponent_nb_card_1_ng_container_66_ng_container_30_span_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "span", 48);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](2, 1, "other.menu_admission.test_schedule.add.required_room"), " ");
} }
function TestScheduleMenuEditComponent_nb_card_1_ng_container_66_ng_container_30_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](1, TestScheduleMenuEditComponent_nb_card_1_ng_container_66_ng_container_30_span_1_Template, 3, 3, "span", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const formIdx_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]().index;
    const ctx_r19 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r19.onGetScheduleForms().at(formIdx_r10).get("room").errors["required"]);
} }
const _c1 = function (a0, a1, a7, a8) { return { title: a0, text: a1, showCloseButton: true, showCancelButton: true, cancelButtonColor: "#cc8800", confirmButtonColor: "#3085d6", icon: "warning", confirmButtonText: a7, cancelButtonText: a8, reverseButtons: true }; };
function TestScheduleMenuEditComponent_nb_card_1_ng_container_66_ng_container_32_Template(rf, ctx) { if (rf & 1) {
    const _r36 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "button", 49);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("confirm", function TestScheduleMenuEditComponent_nb_card_1_ng_container_66_ng_container_32_Template_button_confirm_1_listener($event) { _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r36); const formIdx_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]().index; const ctx_r34 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2); return ctx_r34.onCreateQuiz($event, formIdx_r10); });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](7, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const formIdx_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]().index;
    const ctx_r20 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("disabled", ctx_r20.scheduleForm.invalid || ctx_r20.loading.save || ctx_r20.loading.quiz[formIdx_r10].save)("swal", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpureFunction4"](14, _c1, _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](2, 4, "main.confirmation"), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](3, 6, "other.menu_admission.test_schedule.add.create_quiz_confirmation"), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](4, 8, "OK"), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](5, 10, "main.cancel")))("nbSpinner", ctx_r20.loading.quiz[formIdx_r10].save);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](7, 12, "other.menu_admission.test_schedule.add.create_quiz"), " ");
} }
function TestScheduleMenuEditComponent_nb_card_1_ng_container_66_ng_container_33_Template(rf, ctx) { if (rf & 1) {
    const _r40 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "button", 50);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("confirm", function TestScheduleMenuEditComponent_nb_card_1_ng_container_66_ng_container_33_Template_button_confirm_1_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r40); const formIdx_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]().index; const ctx_r38 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2); return ctx_r38.onEditQuiz(formIdx_r10); });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](7, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("swal", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpureFunction4"](12, _c1, _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](2, 2, "main.confirmation"), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](3, 4, "other.menu_admission.test_schedule.add.edit_quiz_confirmation"), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](4, 6, "OK"), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](5, 8, "main.cancel")));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](7, 10, "other.menu_admission.test_schedule.add.edit_quiz"), " ");
} }
function TestScheduleMenuEditComponent_nb_card_1_ng_container_66_Template(rf, ctx) { if (rf & 1) {
    const _r42 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](1, 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](2, "tr");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](3, "td", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](4, "skr-select-criteria", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("criteriaChanged", function TestScheduleMenuEditComponent_nb_card_1_ng_container_66_Template_skr_select_criteria_criteriaChanged_4_listener($event) { const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r42); const formIdx_r10 = restoredCtx.index; const ctx_r41 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2); return ctx_r41.onChangeCriteria($event, formIdx_r10); });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](6, TestScheduleMenuEditComponent_nb_card_1_ng_container_66_ng_container_6_Template, 2, 1, "ng-container", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](7, "td", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](8, "skr-select-assessment", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("assessmentChanged", function TestScheduleMenuEditComponent_nb_card_1_ng_container_66_Template_skr_select_assessment_assessmentChanged_8_listener($event) { const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r42); const formIdx_r10 = restoredCtx.index; const ctx_r43 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2); return ctx_r43.onChangeAssessment($event, formIdx_r10); });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](9, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](10, TestScheduleMenuEditComponent_nb_card_1_ng_container_66_ng_container_10_Template, 2, 1, "ng-container", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](11, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](12, "input", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("keydown", function TestScheduleMenuEditComponent_nb_card_1_ng_container_66_Template_input_keydown_12_listener() { return false; });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](13, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](14, "nb-datepicker", 25, 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("dateChange", function TestScheduleMenuEditComponent_nb_card_1_ng_container_66_Template_nb_datepicker_dateChange_14_listener($event) { const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r42); const formIdx_r10 = restoredCtx.index; const ctx_r45 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2); return ctx_r45.onChangeDate("test_date", $event, formIdx_r10); });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](16, TestScheduleMenuEditComponent_nb_card_1_ng_container_66_ng_container_16_Template, 2, 1, "ng-container", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](17, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](18, "input", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("keydown", function TestScheduleMenuEditComponent_nb_card_1_ng_container_66_Template_input_keydown_18_listener() { return false; });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](19, "nb-timepicker", 30, 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("onSelectTime", function TestScheduleMenuEditComponent_nb_card_1_ng_container_66_Template_nb_timepicker_onSelectTime_19_listener($event) { const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r42); const formIdx_r10 = restoredCtx.index; const ctx_r47 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2); return ctx_r47.onChangeTime("start_time", $event, formIdx_r10); });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](21, TestScheduleMenuEditComponent_nb_card_1_ng_container_66_ng_container_21_Template, 2, 1, "ng-container", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](22, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](23, "input", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("keydown", function TestScheduleMenuEditComponent_nb_card_1_ng_container_66_Template_input_keydown_23_listener() { return false; });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](24, "nb-timepicker", 30, 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("onSelectTime", function TestScheduleMenuEditComponent_nb_card_1_ng_container_66_Template_nb_timepicker_onSelectTime_24_listener($event) { const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r42); const formIdx_r10 = restoredCtx.index; const ctx_r49 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2); return ctx_r49.onChangeTime("end_time", $event, formIdx_r10); });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](26, TestScheduleMenuEditComponent_nb_card_1_ng_container_66_ng_container_26_Template, 2, 1, "ng-container", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](27, "td", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](28, "skr-select-room", 46);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("roomChanged", function TestScheduleMenuEditComponent_nb_card_1_ng_container_66_Template_skr_select_room_roomChanged_28_listener($event) { const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r42); const formIdx_r10 = restoredCtx.index; const ctx_r50 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2); return ctx_r50.onChangeRoom($event, formIdx_r10); });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](29, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](30, TestScheduleMenuEditComponent_nb_card_1_ng_container_66_ng_container_30_Template, 2, 1, "ng-container", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](31, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](32, TestScheduleMenuEditComponent_nb_card_1_ng_container_66_ng_container_32_Template, 8, 19, "ng-container", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](33, TestScheduleMenuEditComponent_nb_card_1_ng_container_66_ng_container_33_Template, 8, 17, "ng-container", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const formIdx_r10 = ctx.index;
    const _r13 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵreference"](15);
    const _r15 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵreference"](20);
    const _r17 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵreference"](25);
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("formGroupName", formIdx_r10);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("academicYear", ctx_r2.scheduleForm.get("academic_year").value)("schoolLevelId", ctx_r2.scheduleForm.get("school_level_id").value)("criteriaId", ctx_r2.onGetScheduleForms().at(formIdx_r10).get("criteria_id").value)("isDisabled", !ctx_r2.scheduleForm.controls["batch_id"].value)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](5, 28, "other.menu_admission.test_schedule.add.select_test_criteria"))("schoolLocationId", ctx_r2.scheduleForm.get("school_location_id").value);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r2.onGetScheduleForms().at(formIdx_r10).get("criteria_id").touched && ctx_r2.onGetScheduleForms().at(formIdx_r10).get("criteria_id").invalid);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("assessmentId", ctx_r2.onGetScheduleForms().at(formIdx_r10).get("assessment_id").value)("criteriaId", ctx_r2.onGetScheduleForms().at(formIdx_r10).get("criteria_id").value)("isDisabled", !ctx_r2.onGetScheduleForms().at(formIdx_r10).get("criteria_id").value)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](9, 30, "other.menu_admission.test_schedule.add.select_assessment"));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r2.onGetScheduleForms().at(formIdx_r10).get("assessment_id").touched && ctx_r2.onGetScheduleForms().at(formIdx_r10).get("assessment_id").invalid);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](13, 32, "other.menu_admission.test_schedule.add.input_date"));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("nbDatepicker", _r13);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r2.onGetScheduleForms().at(formIdx_r10).get("test_date").touched && ctx_r2.onGetScheduleForms().at(formIdx_r10).get("test_date").invalid);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("nbTimepicker", _r15)("value", ctx_r2.onGetScheduleForms().at(formIdx_r10).get("start_time_label").value);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r2.onGetScheduleForms().at(formIdx_r10).get("start_time").touched && ctx_r2.onGetScheduleForms().at(formIdx_r10).get("start_time").invalid);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("nbTimepicker", _r17)("value", ctx_r2.onGetScheduleForms().at(formIdx_r10).get("end_time_label").value);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r2.onGetScheduleForms().at(formIdx_r10).get("end_time").touched && ctx_r2.onGetScheduleForms().at(formIdx_r10).get("end_time").invalid);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("schoolLevelId", ctx_r2.scheduleForm.controls["school_level_id"].value)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](29, 34, "other.menu_admission.test_schedule.add.select_room"))("roomId", ctx_r2.onGetScheduleForms().at(formIdx_r10).get("room").value);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r2.onGetScheduleForms().at(formIdx_r10).get("room").touched && ctx_r2.onGetScheduleForms().at(formIdx_r10).get("room").invalid);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", !ctx_r2.onGetScheduleForms().at(formIdx_r10).get("quiz_id").value);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r2.onGetScheduleForms().at(formIdx_r10).get("quiz_id").value);
} }
function TestScheduleMenuEditComponent_nb_card_1_button_68_Template(rf, ctx) { if (rf & 1) {
    const _r52 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "button", 51);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function TestScheduleMenuEditComponent_nb_card_1_button_68_Template_button_click_0_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r52); const ctx_r51 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2); return ctx_r51.onPopScheduleForm(); });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1, " - ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} }
function TestScheduleMenuEditComponent_nb_card_1_ng_container_93_span_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "span", 48);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](2, 1, "other.menu_admission.test_schedule.add.required_announcement_date"), " ");
} }
function TestScheduleMenuEditComponent_nb_card_1_ng_container_93_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](1, TestScheduleMenuEditComponent_nb_card_1_ng_container_93_span_1_Template, 3, 3, "span", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r5.scheduleForm.controls["announcement_datetime"].errors["required"]);
} }
function TestScheduleMenuEditComponent_nb_card_1_ng_container_103_span_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "span", 48);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](2, 1, "other.menu_admission.test_schedule.add.required_announcement_time"), " ");
} }
function TestScheduleMenuEditComponent_nb_card_1_ng_container_103_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](1, TestScheduleMenuEditComponent_nb_card_1_ng_container_103_span_1_Template, 3, 3, "span", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r7.scheduleForm.controls["announcement_time"].errors["required"]);
} }
function TestScheduleMenuEditComponent_nb_card_1_div_114_ng_template_4_Template(rf, ctx) { }
function TestScheduleMenuEditComponent_nb_card_1_div_114_ng_template_7_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](0);
} if (rf & 2) {
    const value_r62 = ctx.value;
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", value_r62, " ");
} }
function TestScheduleMenuEditComponent_nb_card_1_div_114_ng_template_10_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](0);
} if (rf & 2) {
    const value_r63 = ctx.value;
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", value_r63, " ");
} }
function TestScheduleMenuEditComponent_nb_card_1_div_114_ng_template_13_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](0);
} if (rf & 2) {
    const value_r64 = ctx.value;
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", value_r64, " ");
} }
function TestScheduleMenuEditComponent_nb_card_1_div_114_ng_template_16_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](1, "date");
} if (rf & 2) {
    const value_r65 = ctx.value;
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind2"](1, 1, value_r65, "dd LLLL YYYY"), " ");
} }
function TestScheduleMenuEditComponent_nb_card_1_div_114_Template(rf, ctx) { if (rf & 1) {
    const _r67 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "ngx-datatable", 52, 53);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("select", function TestScheduleMenuEditComponent_nb_card_1_div_114_Template_ngx_datatable_select_1_listener($event) { _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r67); const ctx_r66 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2); return ctx_r66.onSelectCandidate($event); });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](3, "ngx-datatable-column", 54);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](4, TestScheduleMenuEditComponent_nb_card_1_div_114_ng_template_4_Template, 0, 0, "ng-template", 55);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](5, "ngx-datatable-column", 56);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](6, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](7, TestScheduleMenuEditComponent_nb_card_1_div_114_ng_template_7_Template, 1, 1, "ng-template", 55);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](8, "ngx-datatable-column", 57);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](9, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](10, TestScheduleMenuEditComponent_nb_card_1_div_114_ng_template_10_Template, 1, 1, "ng-template", 55);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](11, "ngx-datatable-column", 58);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](12, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](13, TestScheduleMenuEditComponent_nb_card_1_div_114_ng_template_13_Template, 1, 1, "ng-template", 55);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](14, "ngx-datatable-column", 59);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](15, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](16, TestScheduleMenuEditComponent_nb_card_1_div_114_ng_template_16_Template, 2, 4, "ng-template", 55);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r8 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("count", ctx_r8.candidates.length)("displayCheck", null)("columnMode", "force")("externalPaging", true)("externalSorting", true)("headerHeight", 40)("footerHeight", 40)("loadingIndicator", ctx_r8.loading.candidate)("scrollbarH", true)("rowHeight", 40)("rows", ctx_r8.candidates)("scrollbarV", true)("selectAllRowsOnPage", false)("selected", ctx_r8.selectedCandidates)("selectionType", "checkbox")("sortType", ctx_r8.sortType.single)("sorts", ctx_r8.pageParam.sorts);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("checkboxable", true)("headerCheckboxable", true)("flexGrow", 0.5);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpropertyInterpolate"]("name", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](6, 28, "other.menu_admission.test_schedule.add.form_number"));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("flexGrow", 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpropertyInterpolate"]("name", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](9, 30, "other.menu_admission.test_schedule.add.student_name"));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("flexGrow", 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpropertyInterpolate"]("name", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](12, 32, "other.menu_admission.test_schedule.add.gender"));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("flexGrow", 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpropertyInterpolate"]("name", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](15, 34, "other.menu_admission.test_schedule.add.date_of_birth"));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("flexGrow", 1);
} }
function TestScheduleMenuEditComponent_nb_card_1_Template(rf, ctx) { if (rf & 1) {
    const _r69 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "nb-card", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "nb-card-body");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](2, "form", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](3, "div", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](4, "div", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](5, "label", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](7, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](8, "span", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](9, "*");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](10, "input", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](11, "div", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](12, "label", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](13);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](14, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](15, "span", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](16, "*");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](17, "input", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](18, "div", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](19, "label", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](20);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](21, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](22, "span", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](23, "*");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](24, "input", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](25, "div", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](26, "div", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](27, "table", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](28, "thead", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](29, "tr");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](30, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](31);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](32, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](33, "span", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](34, "*");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](35, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](36);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](37, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](38, "span", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](39, "*");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](40, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](41);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](42, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](43, "span", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](44, "*");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](45, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](46);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](47, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](48, "span", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](49, "*");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](50, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](51);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](52, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](53, "span", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](54, "*");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](55, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](56);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](57, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](58, "span", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](59, "*");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](60, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](61);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](62, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](63, "span", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](64, "tbody");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](65, 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](66, TestScheduleMenuEditComponent_nb_card_1_ng_container_66_Template, 34, 36, "ng-container", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](67, "div", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](68, TestScheduleMenuEditComponent_nb_card_1_button_68_Template, 2, 0, "button", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](69, "button", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function TestScheduleMenuEditComponent_nb_card_1_Template_button_click_69_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r69); const ctx_r68 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](); return ctx_r68.onPushScheduleForm(); });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](70, "+");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](71, "div", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](72, "div", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](73, "label", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](74);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](75, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](76, "input", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](77, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](78, "div", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](79, "label", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](80);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](81, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](82, "ckeditor", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("ready", function TestScheduleMenuEditComponent_nb_card_1_Template_ckeditor_ready_82_listener($event) { _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r69); const ctx_r70 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](); return ctx_r70.ckeditorService.onReady($event); });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](83, "div", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](84, "label", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](85);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](86, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](87, "span", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](88, "*");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](89, "input", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("keydown", function TestScheduleMenuEditComponent_nb_card_1_Template_input_keydown_89_listener() { return false; });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](90, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](91, "nb-datepicker", 25, 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("dateChange", function TestScheduleMenuEditComponent_nb_card_1_Template_nb_datepicker_dateChange_91_listener($event) { _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r69); const ctx_r72 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](); return ctx_r72.onChangeDate("announcement_datetime", $event); });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](93, TestScheduleMenuEditComponent_nb_card_1_ng_container_93_Template, 2, 1, "ng-container", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](94, "div", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](95, "label", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](96);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](97, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](98, "span", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](99, "*");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](100, "input", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("keydown", function TestScheduleMenuEditComponent_nb_card_1_Template_input_keydown_100_listener() { return false; });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](101, "nb-timepicker", 30, 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("onSelectTime", function TestScheduleMenuEditComponent_nb_card_1_Template_nb_timepicker_onSelectTime_101_listener($event) { _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r69); const ctx_r74 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](); return ctx_r74.onChangeTime("announcement_time", $event); });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](103, TestScheduleMenuEditComponent_nb_card_1_ng_container_103_Template, 2, 1, "ng-container", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](104, "div", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](105, "label", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](106);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](107, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](108, "span", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](109, "*");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](110, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](111);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](112, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](113, "div", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](114, TestScheduleMenuEditComponent_nb_card_1_div_114_Template, 17, 36, "div", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](115, "div", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](116, "div", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](117, "div", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](118, "button", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("confirm", function TestScheduleMenuEditComponent_nb_card_1_Template_button_confirm_118_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r69); const ctx_r75 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](); return ctx_r75.onCancel(); });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](119, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](120, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](121, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](122, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](123);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](124, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](125, "button", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("confirm", function TestScheduleMenuEditComponent_nb_card_1_Template_button_confirm_125_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r69); const ctx_r76 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](); return ctx_r76.onSubmit(); });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](126, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](127, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](128, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](129, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](130);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](131, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} if (rf & 2) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵreference"](92);
    const _r6 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵreference"](102);
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("nbSpinner", ctx_r1.loading.init);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("formGroup", ctx_r1.scheduleForm);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](7, 39, "other.menu_extracurricular.master_extracurricular.add.academic_year"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](14, 41, "other.menu_admission.test_schedule.add.school_level"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](21, 43, "other.menu_admission.test_schedule.add.registration_batch"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](11);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](32, 45, "other.menu_admission.test_schedule.add.test_criteria"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](37, 47, "other.menu_admission.test_schedule.add.test_assessment"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](42, 49, "other.menu_admission.test_schedule.add.date"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](47, 51, "other.menu_admission.test_schedule.add.start_time"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](52, 53, "other.menu_admission.test_schedule.add.end_time"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](57, 55, "other.menu_admission.test_schedule.add.room"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](62, 57, "other.menu_admission.test_schedule.add.action"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngForOf", ctx_r1.onGetScheduleForms().controls);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r1.onGetScheduleForms().length > 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](75, 59, "other.menu_admission.test_schedule.add.test_equipment"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](77, 61, "other.menu_admission.test_schedule.add.input_test_equipment"));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](81, 63, "other.menu_admission.test_schedule.add.notes"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("config", ctx_r1.ckeditorService.config)("editor", ctx_r1.ckeditorService.editor);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](86, 65, "other.menu_admission.test_schedule.add.announcement_date"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](90, 67, "other.menu_admission.test_schedule.add.choose_announcement_date"));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("nbDatepicker", _r4)("value", ctx_r1.scheduleForm.controls["announcement_datetime_label"].value);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r1.scheduleForm.controls["announcement_datetime"].touched && ctx_r1.scheduleForm.controls["announcement_datetime"].invalid);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](97, 69, "other.menu_admission.test_schedule.add.announcement_time"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("nbTimepicker", _r6)("value", ctx_r1.scheduleForm.controls["announcement_time_label"].value);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r1.scheduleForm.controls["announcement_time"].touched && ctx_r1.scheduleForm.controls["announcement_time"].invalid);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](107, 71, "other.menu_admission.test_schedule.add.candidate"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate2"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](112, 73, "other.menu_admission.test_schedule.add.selected"), ": ", ctx_r1.selectedCandidates.length, " data ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r1.scheduleForm.value.batch_id);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("disabled", ctx_r1.loading.save)("swal", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpureFunction4"](95, _c1, _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](119, 75, "main.confirmation"), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](120, 77, "other.menu_admission.batch.add.your_change_will_not_be_saved"), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](121, 79, "other.menu_admission.batch.add.yes"), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](122, 81, "main.cancel")));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](124, 83, "main.cancel"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("disabled", ctx_r1.scheduleForm.invalid || ctx_r1.selectedCandidates.length == 0 || ctx_r1.loading.save)("nbSpinner", ctx_r1.loading.save)("swal", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpureFunction4"](100, _c1, _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](126, 85, "main.confirmation"), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](127, 87, "other.menu_admission.batch.add.are_you_sure_to_add_this_batch"), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](128, 89, "OK"), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](129, 91, "main.cancel")));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](131, 93, "main.save"), " ");
} }
class TestScheduleMenuEditComponent {
    constructor(router, route, toastr, admissionService, ref, ckeditorService, authService, tenantService) {
        this.router = router;
        this.route = route;
        this.toastr = toastr;
        this.admissionService = admissionService;
        this.ref = ref;
        this.ckeditorService = ckeditorService;
        this.authService = authService;
        this.tenantService = tenantService;
        this.pageParam = new _core_data_page__WEBPACK_IMPORTED_MODULE_1__.PageParam({
            sorts: [
                { prop: 'form_number', dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_12__.SortDirection.asc },
                { prop: 'candidate_name', dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_12__.SortDirection.asc },
                { prop: 'gender', dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_12__.SortDirection.asc },
                { prop: 'date_of_birth', dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_12__.SortDirection.asc },
            ],
        });
        this.isValid = true;
        this.cache = {};
        this.sortType = _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_12__.SortType;
        this.loading = {
            announcement: false,
            save: false,
            init: false,
            candidate: false,
            quiz: [],
            quizIds: [],
        };
        this.subscriber = {
            announcement: null,
            init: null,
            save: null,
            candidate: null,
        };
        this.subscription = {
            me: null,
            tenant_products: null,
        };
        this.criterias = {
            create: [],
            update: [],
            delete: [],
            init: [],
        };
        this.participants = {
            create: [],
            init: [],
            delete: [],
        };
        this.id = null;
        this.error = null;
        this.candidates = [];
        this.selectedCandidates = [];
        this.tenantProducts = null;
        this.profile = null;
    }
    ngOnInit() {
        this.initScheduleForm();
        this.route.params.subscribe((params) => {
            this.id = +params.schedule_id;
            this.validateSchedule(this.id);
        });
        this.loading.quiz.push({
            save: false,
        });
        // this.loading.quizIds.push({
        //   isExist: false,
        //   quizId: null,
        // });
        this.me();
    }
    initScheduleForm() {
        this.scheduleForm = new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormGroup({
            academic_year: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.Validators.required),
            academic_year_label: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl({ value: null, disabled: true }, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.Validators.required),
            school_location_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.Validators.required),
            school_location_name: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null),
            school_level_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.Validators.required),
            school_level_name: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null),
            school_level_name_label: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl({ value: null, disabled: true }),
            batch_start_date: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null),
            batch_end_date: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null),
            batch_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.Validators.required),
            batch_name: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null),
            batch_name_label: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl({ value: null, disabled: true }),
            announcement_datetime_label: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.Validators.required),
            announcement_time_label: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.Validators.required),
            announcement_datetime: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.Validators.required),
            announcement_time: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.Validators.required),
            equipments: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null),
            notes: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null),
            has_candidate: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(false),
            criterias: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormArray([]),
            participants: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null),
        });
    }
    validateSchedule(scheduleId) {
        if (this.subscriber.announcement) {
            this.subscriber.announcement.unsubscribe();
        }
        this.loading.announcement = true;
        this.subscriber.announcement = this.admissionService.scheduleValidateAnnouncement(scheduleId).subscribe((res) => {
            if (res.status) {
                if (!res.data) {
                    this.error = 'Sorry, this data is being used in another transaction!';
                }
                else {
                    this.getSchedules(this.id);
                }
            }
            else {
                this.error = res.message;
                this.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
            }
            this.loading.announcement = false;
            this.ref.detectChanges();
        }, (err) => {
            this.loading.announcement = false;
            this.error = _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error;
            this.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
            this.ref.detectChanges();
        });
    }
    getSchedules(id) {
        if (this.subscriber.init) {
            this.subscriber.init.unsubscribe();
        }
        this.loading.init = true;
        this.subscriber.init = this.admissionService.scheduleDetail(id).subscribe((res) => {
            if (res.status) {
                this.patchValue(res.data);
            }
            else {
                this.error = res.message;
                this.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
            }
            this.loading.init = false;
            this.ref.detectChanges();
        }, (err) => {
            this.error = _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error;
            this.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
            this.loading.init = false;
            this.ref.detectChanges();
        });
    }
    patchValue(data) {
        this.scheduleForm.patchValue({
            academic_year: data.academic_year,
            academic_year_label: data.academic_year,
            school_location_id: data.school_location_id,
            school_location_name: data.school_location_name,
            school_level_id: data.school_level_id,
            school_level_name: data.school_level_name,
            school_level_name_label: data.school_level_name,
            batch_start_date: new Date(data.start_datetime),
            batch_end_date: new Date(data.end_datetime),
            batch_id: data.batch_id,
            batch_name: data.batch_name,
            batch_name_label: data.batch_name,
            announcement_datetime: new Date(data.announcement),
            announcement_datetime_label: moment__WEBPACK_IMPORTED_MODULE_2__(new Date(data.announcement)).format('MMM, DD yyyy'),
            announcement_time: new Date(data.announcement),
            announcement_time_label: moment__WEBPACK_IMPORTED_MODULE_2__(new Date(data.announcement)).format('HH:mm'),
            equipments: data.equipments,
            notes: data.notes,
            has_candidate: data.has_candidate,
        });
        this.isValid = data.is_valid;
        if (data.participants.length > 0) {
            this.participants.init = data.participants;
            this.selectedCandidates.push(...data.participants);
            this.candidates.push(...data.participants);
        }
        for (const schedule of data.criterias) {
            const startTime = schedule.start_time.split(':');
            const endTime = schedule.end_time.split(':');
            schedule.start_time_label = `${startTime[0]}:${startTime[1]}`;
            schedule.end_time_label = `${endTime[0]}:${endTime[1]}`;
            this.onPushScheduleForm(schedule);
        }
        this.criterias.update = this.scheduleForm.controls['criterias'].value;
        this.getParticipants();
    }
    onGetScheduleForms() {
        return this.scheduleForm.controls['criterias'];
    }
    onNewScheduleForm(form = null) {
        return new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormGroup({
            schedule_criteria_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(form ? form.schedule_criteria_id : null),
            schedule_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(this.id),
            criteria_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(form ? form.criteria_id : null, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.Validators.required),
            assessment_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(form ? form.assessment_id : null, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.Validators.required),
            test_date: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(form ? new Date(form.test_date) : null, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.Validators.required),
            test_date_label: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(form ? moment__WEBPACK_IMPORTED_MODULE_2__(new Date(form.test_date)).format('YYYY-MM-DD') : null, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.Validators.required),
            start_time: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(form ? form.start_time : null, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.Validators.required),
            start_time_label: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(form ? form.start_time_label : null, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.Validators.required),
            end_time: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(form ? form.end_time : null, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.Validators.required),
            end_time_label: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(form ? form.end_time_label : null, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.Validators.required),
            room: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(form ? +form.room : null, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.Validators.required),
            quiz_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(form ? +form.quiz_id : null),
        });
    }
    onChangeTime(tag, item, index = -1) {
        if (index === -1) {
            this.scheduleForm.controls[tag].setValue(moment__WEBPACK_IMPORTED_MODULE_2__(new Date(item.time)).format('HH:mm:ss'));
            this.scheduleForm.controls[`${tag}_label`].setValue(moment__WEBPACK_IMPORTED_MODULE_2__(new Date(item.time)).format('HH:mm'));
            return;
        }
        if (tag === 'start_time') {
            this.onGetScheduleForms()
                .at(index)
                .get(tag)
                .setValue(moment__WEBPACK_IMPORTED_MODULE_2__(new Date(item.time)).format('HH:mm:ss'));
            this.onGetScheduleForms()
                .at(index)
                .get(`${tag}_label`)
                .setValue(moment__WEBPACK_IMPORTED_MODULE_2__(new Date(item.time)).format('HH:mm'));
            return;
        }
        this.onGetScheduleForms()
            .at(index)
            .get(tag)
            .setValue(moment__WEBPACK_IMPORTED_MODULE_2__(new Date(item.time)).format('HH:mm:ss'));
        this.onGetScheduleForms()
            .at(index)
            .get(`${tag}_label`)
            .setValue(moment__WEBPACK_IMPORTED_MODULE_2__(new Date(item.time)).format('HH:mm'));
    }
    onChangeDate(tag, item, index = -1) {
        if (index === -1) {
            this.scheduleForm.controls[tag].setValue(item);
            this.scheduleForm.controls[`${tag}_label`].setValue(moment__WEBPACK_IMPORTED_MODULE_2__(new Date(item)).format('MMM, DD YYYY'));
            return;
        }
        this.onGetScheduleForms().at(index).get(tag).setValue(item);
        this.onGetScheduleForms()
            .at(index)
            .get(`${tag}_label`)
            .setValue(moment__WEBPACK_IMPORTED_MODULE_2__(new Date(item)).format('YYYY-MM-DD'));
    }
    onPopScheduleForm() {
        this.onGetScheduleForms().removeAt(this.onGetScheduleForms().length - 1);
    }
    onPushScheduleForm(form = null) {
        this.onGetScheduleForms().push(this.onNewScheduleForm(form));
    }
    getParticipants() {
        if (this.subscriber.candidate) {
            this.subscriber.candidate.unsubscribe();
        }
        this.loading.candidate = true;
        this.subscriber.candidate = this.admissionService
            .candidateFiltered({
            academic_year: this.scheduleForm.controls['academic_year'].value,
            school_level_id: this.scheduleForm.controls['school_level_id'].value,
            school_location_id: this.scheduleForm.controls['school_location_id'].value,
            batch_id: this.scheduleForm.controls['batch_id'].value,
        })
            .subscribe((res) => {
            if (res.status) {
                const candidates = res.data;
                if (candidates.length > 0) {
                    this.candidates.push(...candidates);
                }
            }
            else {
                this.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
            }
            this.loading.candidate = false;
            this.ref.detectChanges();
        }, (err) => {
            this.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
            this.loading.candidate = false;
            this.ref.detectChanges();
        });
    }
    onNewCandidate(candidate = null) {
        return new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormGroup({
            candidate_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(candidate ? candidate.candidate_id : null, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.Validators.required),
            form_number: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(candidate ? candidate.form_number : null),
            student_name: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(candidate ? candidate.student_name : null),
            gender: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(candidate ? candidate.gender : null),
            date_of_birth: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(candidate ? candidate.date_of_birth : null),
        });
    }
    onSelectCandidate(items) {
        this.selectedCandidates = [];
        this.selectedCandidates.push(...items.selected);
    }
    onChangeRoom(item, index) {
        this.onGetScheduleForms()
            .at(index)
            .get('room')
            .setValue(item ? +item.room_id : null);
    }
    onChangeCriteria(item, index) {
        this.onGetScheduleForms()
            .at(index)
            .get('criteria_id')
            .setValue(item ? +item.criteria_id : null);
        this.onGetScheduleForms().at(index).get('assessment_id').setValue(null);
    }
    onChangeAssessment(item, index) {
        this.onGetScheduleForms()
            .at(index)
            .get('assessment_id')
            .setValue(item ? +item.assessment_id : null);
    }
    onCancel() {
        this.router.navigate([`../../`], { relativeTo: this.route });
    }
    processParticipants() {
        this.selectedCandidates.forEach((item) => {
            const index = this.participants.init.findIndex((i) => +i.candidate_id === +item.candidate_id);
            if (index === -1) {
                this.participants.create.push(Object.assign(Object.assign({}, item), { schedule_id: this.id }));
            }
        });
        const arr = [];
        for (const candidate of this.participants.init) {
            const index = this.selectedCandidates.findIndex((i) => +i.candidate_id === +candidate.candidate_id);
            if (index === -1) {
                arr.push(candidate);
            }
        }
        this.participants.delete = arr;
        // delete this.participants.init;
    }
    processCriterias() {
        this.criterias.create = this.onGetScheduleForms().value.filter((i) => i.schedule_criteria_id === null);
        const arr = [];
        for (const criteria of this.criterias.update) {
            const index = this.onGetScheduleForms()
                .value.filter((i) => i.schedule_criteria_id !== null)
                .findIndex((i) => i.schedule_criteria_id === criteria.schedule_criteria_id);
            if (index === -1) {
                this.criterias.delete.push(criteria);
            }
            else {
                arr.push(this.onGetScheduleForms().at(index).value);
            }
        }
        this.criterias.update = arr;
        delete this.criterias.init;
    }
    checkDate() {
        const schedules = this.onGetScheduleForms().value;
        const startDate = new Date(this.scheduleForm.controls['batch_start_date'].value);
        const endDate = new Date(this.scheduleForm.controls['batch_end_date'].value);
        const announcementDate = new Date(this.scheduleForm.controls['announcement_datetime'].value);
        const announcementTime = new Date(this.scheduleForm.controls['announcement_time'].value);
        announcementDate.setHours(announcementTime.getHours());
        announcementDate.setMinutes(announcementTime.getMinutes());
        if (!(announcementDate.getTime() > startDate.getTime())) {
            sweetalert2__WEBPACK_IMPORTED_MODULE_3___default().fire({
                title: 'Warning!',
                text: 'Announcement Date must be after the batch start date',
                icon: 'warning',
                confirmButtonColor: '#3085d6',
                confirmButtonText: 'OK',
            });
            return false;
        }
        for (let i = 0; i < schedules.length; i++) {
            const testDate = new Date(schedules[i].test_date);
            const startTime = schedules[i].start_time.split(':');
            const date = new Date(testDate.getFullYear(), testDate.getMonth(), testDate.getDate(), +startTime[0], +startTime[1]);
            if (!(testDate.getTime() >= startDate.getTime())) {
                sweetalert2__WEBPACK_IMPORTED_MODULE_3___default().fire({
                    title: 'Warning!',
                    text: `Test Date at row (${i + 1}) must be after the batch start date!`,
                    icon: 'warning',
                    confirmButtonColor: '#3085d6',
                    confirmButtonText: 'OK',
                });
                return false;
            }
        }
        return true;
    }
    onSubmit() {
        if (this.scheduleForm.invalid) {
            return;
        }
        if (!this.checkDate()) {
            return;
        }
        if (this.subscriber.save) {
            this.subscriber.save.unsubscribe();
        }
        this.processParticipants();
        this.processCriterias();
        delete this.scheduleForm.value.criterias;
        delete this.scheduleForm.value.participants;
        this.loading.save = true;
        this.subscriber.save = this.admissionService
            .scheduleUpdate(this.id, Object.assign(Object.assign({}, this.scheduleForm.value), { participants: {
                create: this.participants.create,
                delete: this.participants.delete,
            }, criterias: this.criterias }))
            .subscribe((res) => {
            if (res.status) {
                this.toastr.success(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.success.data_saved, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.success.success);
                this.onCancel();
            }
            else {
                this.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
            }
            this.loading.save = false;
            this.ref.detectChanges();
        }, (err) => {
            this.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
            this.loading.save = false;
            this.ref.detectChanges();
        });
    }
    onEditQuiz(index) {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_14__.__awaiter)(this, void 0, void 0, function* () {
            // Mulai check di backend untuk dapatkan URL edit quiz
            yield this.redirectToLMSTeacher(this.onGetScheduleForms().at(index).get('quiz_id').value);
            //
            // this
            //   .admissionService.editQuiz(index, {
            //   quiz_id: this.loading.quizIds[index].quizId,
            // }).subscribe(res => {
            //   if (res.status) {
            //     const data = res.data;
            //     window.open(`${data.quiz_url}`, '_blank');
            //   } else {
            //     this.toastr.danger(res.message, code.error.error);
            //   }
            // }, err => {
            //   this.toastr.danger(code.error.internal_server_error, code.error.error);
            //   this.ref.detectChanges();
            // });
        });
    }
    redirectToLMSTeacher(quizId) {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_14__.__awaiter)(this, void 0, void 0, function* () {
            const lmsTeacherProduct = this.tenantProducts.find((product) => product.code === 'lms_admission');
            const token = yield this.authService.getToken().toPromise();
            // console.log('lmsTeacherProduct', lmsTeacherProduct);
            // console.log('token', token);
            const url = `${lmsTeacherProduct.url}/auth/login?token=${token}&source=auth&redirect_to=pages/quiz/${quizId}/edit`;
            window.open(url, '_blank');
        });
    }
    getTenantProductList() {
        if (this.subscription.tenant_products) {
            this.subscription.tenant_products.unsubscribe();
        }
        this.subscription.tenant_products = this.tenantService
            .getSokratesTenantProducts(this.profile.tenant_uuid)
            .subscribe((res) => {
            if (res.status) {
                this.tenantProducts = res.result.data;
            }
            else {
                this.error = res.message;
                this.toastr.danger(this.error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
            }
            this.ref.detectChanges();
        }, (err) => {
            this.error = _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error;
            this.toastr.danger(this.error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
            this.ref.detectChanges();
        });
    }
    me() {
        if (this.subscription.me) {
            this.subscription.me.unsubscribe();
        }
        this.subscription.me =
            this
                .authService
                .check('test-schedule-menu-edit')
                .subscribe(res => {
                if (res.status) {
                    this.profile = res.data;
                    this.getTenantProductList();
                }
                else {
                    this.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
                }
                this.ref.detectChanges();
            });
    }
}
TestScheduleMenuEditComponent.ɵfac = function TestScheduleMenuEditComponent_Factory(t) { return new (t || TestScheduleMenuEditComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_15__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_15__.ActivatedRoute), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_16__.NbToastrService), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_core_api_admission_service__WEBPACK_IMPORTED_MODULE_4__.AdmissionService), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_11__.ChangeDetectorRef), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_core_utils_ckeditor_service__WEBPACK_IMPORTED_MODULE_5__.CkeditorService), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_core_api_auth_service__WEBPACK_IMPORTED_MODULE_6__.AuthService), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_core_api_tenant_service__WEBPACK_IMPORTED_MODULE_7__.TenantService)); };
TestScheduleMenuEditComponent.ɵcmp = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdefineComponent"]({ type: TestScheduleMenuEditComponent, selectors: [["skr-test-schedule-menu-edit"]], viewQuery: function TestScheduleMenuEditComponent_Query(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵviewQuery"](_c0, 5);
    } if (rf & 2) {
        let _t;
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵloadQuery"]()) && (ctx.table = _t.first);
    } }, decls: 2, vars: 2, consts: [["status", "danger", 3, "textContent", 4, "ngIf"], ["nbSpinnerSize", "giant", 3, "nbSpinner", 4, "ngIf"], ["status", "danger", 3, "textContent"], ["nbSpinnerSize", "giant", 3, "nbSpinner"], [1, "row", 3, "formGroup"], [1, "col-6"], [1, "form-group"], [1, "label"], [1, "text-danger"], ["formControlName", "academic_year_label", "fullWidth", "", "nbInput", "", "type", "text"], ["formControlName", "school_level_name_label", "fullWidth", "", "nbInput", "", "type", "text"], ["formControlName", "batch_name_label", "fullWidth", "", "nbInput", "", "type", "text"], [1, "col-md-12"], [1, "mt-3", "w-100"], [1, "table", "table-bordered", "table-bordered"], [1, "text-center", "thead-dark", "text-nowrap"], ["formArrayName", "criterias"], [4, "ngFor", "ngForOf"], [1, "text-right"], ["class", "mr-3", "nbButton", "", "size", "small", "status", "danger", "type", "button", 3, "click", 4, "ngIf"], ["nbButton", "", "size", "small", "status", "success", "type", "button", 3, "click"], ["formControlName", "equipments", "fullWidth", "", "nbInput", "", "type", "text", 3, "placeholder"], ["formControlName", "notes", 3, "config", "editor", "ready"], ["for", "input-announcement-date", 1, "label"], ["autocomplete", "off", "formControlName", "announcement_datetime", "fullWidth", "", "id", "input-announcement-date", "nbInput", "", "size", "small", "type", "text", 3, "nbDatepicker", "value", "placeholder", "keydown"], ["format", "MMM, dd yyyy", 3, "dateChange"], ["datepickerAnnouncement", ""], [4, "ngIf"], ["for", "input-announcement-time", 1, "label"], ["autocomplete", "off", "formControlName", "announcement_time", "fullWidth", "", "id", "input-announcement-time", "nbInput", "", "type", "text", 3, "nbTimepicker", "value", "keydown"], [3, "onSelectTime"], ["announcementTimepicker", ""], [1, "row"], [1, "col-12"], ["nbButton", "", "status", "warning", "type", "button", 1, "mr-3", 3, "disabled", "swal", "confirm"], ["nbButton", "", "status", "success", 3, "disabled", "nbSpinner", "swal", "confirm"], [3, "formGroupName"], [1, "text-center"], [3, "academicYear", "schoolLevelId", "criteriaId", "isDisabled", "placeholder", "schoolLocationId", "criteriaChanged"], [3, "assessmentId", "criteriaId", "isDisabled", "placeholder", "assessmentChanged"], ["autocomplete", "off", "formControlName", "test_date", "fullWidth", "", "id", "input-date", "nbInput", "", "size", "small", "type", "text", 3, "nbDatepicker", "placeholder", "keydown"], ["datepicker", ""], ["autocomplete", "off", "formControlName", "start_time", "fullWidth", "", "id", "input-start-time", "nbInput", "", "type", "text", 3, "nbTimepicker", "value", "keydown"], ["startTimepicker", ""], ["autocomplete", "off", "formControlName", "end_time", "fullWidth", "", "id", "input-end-time", "nbInput", "", "type", "text", 3, "nbTimepicker", "value", "keydown"], ["endTimepicker", ""], [3, "schoolLevelId", "placeholder", "roomId", "roomChanged"], ["class", "form-text text-danger text-xs", 4, "ngIf"], [1, "form-text", "text-danger", "text-xs"], ["nbButton", "", "status", "success", 3, "disabled", "swal", "nbSpinner", "confirm"], ["nbButton", "", "status", "warning", 3, "swal", "confirm"], ["nbButton", "", "size", "small", "status", "danger", "type", "button", 1, "mr-3", 3, "click"], ["virtualization", "", 1, "material", "expandable", 3, "count", "displayCheck", "columnMode", "externalPaging", "externalSorting", "headerHeight", "footerHeight", "loadingIndicator", "scrollbarH", "rowHeight", "rows", "scrollbarV", "selectAllRowsOnPage", "selected", "selectionType", "sortType", "sorts", "select"], ["tableCandidateList", ""], ["name", "", "canAutoResize", "false", "prop", "candidate_id", "sortable", "false", 1, "align-middle", 3, "checkboxable", "headerCheckboxable", "flexGrow"], ["ngx-datatable-cell-template", ""], ["prop", "form_number", "canAutoResize", "true", "sortable", "false", 3, "flexGrow", "name"], ["prop", "candidate_name", "canAutoResize", "true", "sortable", "false", 3, "flexGrow", "name"], ["prop", "gender", "canAutoResize", "true", "sortable", "true", 3, "flexGrow", "name"], ["prop", "date_of_birth", "canAutoResize", "true", "sortable", "true", 3, "flexGrow", "name"]], template: function TestScheduleMenuEditComponent_Template(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](0, TestScheduleMenuEditComponent_nb_alert_0_Template, 1, 1, "nb-alert", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](1, TestScheduleMenuEditComponent_nb_card_1_Template, 132, 105, "nb-card", 1);
    } if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx.error);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", !ctx.error);
    } }, directives: [_angular_common__WEBPACK_IMPORTED_MODULE_17__.NgIf, _nebular_theme__WEBPACK_IMPORTED_MODULE_16__.NbAlertComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_16__.NbCardComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_16__.NbSpinnerDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_16__.NbCardBodyComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_13__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_13__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormGroupDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.DefaultValueAccessor, _nebular_theme__WEBPACK_IMPORTED_MODULE_16__.NbInputDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControlName, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormArrayName, _angular_common__WEBPACK_IMPORTED_MODULE_17__.NgForOf, _nebular_theme__WEBPACK_IMPORTED_MODULE_16__.NbButtonComponent, _ckeditor_ckeditor5_angular__WEBPACK_IMPORTED_MODULE_18__.CKEditorComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_16__.NbDatepickerDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_16__.NbDatepickerComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_16__.NbTimePickerDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_16__.NbTimePickerComponent, _sweetalert2_ngx_sweetalert2__WEBPACK_IMPORTED_MODULE_19__.SwalDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormGroupName, _core_components_select_criteria_select_criteria_component__WEBPACK_IMPORTED_MODULE_8__.SelectCriteriaComponent, _core_components_select_assessment_select_assessment_component__WEBPACK_IMPORTED_MODULE_9__.SelectAssessmentComponent, _theme_components_select_options_room_room_component__WEBPACK_IMPORTED_MODULE_10__.RoomComponent, _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_12__.DatatableComponent, _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_12__.DataTableColumnDirective, _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_12__.DataTableColumnCellDirective], pipes: [_ngx_translate_core__WEBPACK_IMPORTED_MODULE_20__.TranslatePipe, _angular_common__WEBPACK_IMPORTED_MODULE_17__.DatePipe], styles: ["ngx-datatable[_ngcontent-%COMP%] {\n  min-height: 10rem;\n  height: calc(100vh - 4 * 4.5rem);\n}\n\n.ngx-datatable.scroll-vertical[_ngcontent-%COMP%]   .datatable-body[_ngcontent-%COMP%] {\n  overflow-x: hidden;\n}\n\n.ngx-datatable.fixed-header[_ngcontent-%COMP%]   .datatable-header[_ngcontent-%COMP%]   .datatable-header-inner[_ngcontent-%COMP%]   .datatable-header-cell[_ngcontent-%COMP%] {\n  overflow: hidden !important;\n  text-overflow: ellipsis !important;\n  white-space: normal !important;\n  text-align: center !important;\n  vertical-align: middle !important;\n}"], changeDetection: 0 });


/***/ }),

/***/ 4548:
/*!*****************************************************************************************************************!*\
  !*** ./src/app/pages/admission/test-schedule-menu/test-schedule-menu-list/test-schedule-menu-list.component.ts ***!
  \*****************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "TestScheduleMenuListComponent": function() { return /* binding */ TestScheduleMenuListComponent; }
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! tslib */ 65353);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @angular/forms */ 93324);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! rxjs/operators */ 37299);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! rxjs/operators */ 88561);
/* harmony import */ var _core_data_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../@core/data/page */ 63784);
/* harmony import */ var _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @swimlane/ngx-datatable */ 85297);
/* harmony import */ var _core_data_code__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../@core/data/code */ 93605);
/* harmony import */ var _core_data_permissions__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../@core/data/permissions */ 19414);
/* harmony import */ var sweetalert2__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! sweetalert2 */ 3420);
/* harmony import */ var sweetalert2__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(sweetalert2__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _core_utils_scroll_layout__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../../@core/utils/scroll-layout */ 68049);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @angular/core */ 42741);
/* harmony import */ var _core_api_admission_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../../@core/api/admission.service */ 78891);
/* harmony import */ var _nebular_theme__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! @nebular/theme */ 53881);
/* harmony import */ var _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! @ng-bootstrap/ng-bootstrap */ 72075);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! @angular/router */ 29535);
/* harmony import */ var _core_api_auth_service__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../../../@core/api/auth.service */ 20586);
/* harmony import */ var _core_api_tenant_service__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../../../@core/api/tenant.service */ 45737);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! @ngx-translate/core */ 81633);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! @angular/common */ 16274);
/* harmony import */ var _theme_components_select_options_academic_year_academic_year_component__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../../../@theme/components/select-options/academic-year/academic-year.component */ 51266);
/* harmony import */ var _theme_components_select_options_school_level_and_location_filtered_school_level_and_location_filtered_component__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../../../@theme/components/select-options/school-level-and-location-filtered/school-level-and-location-filtered.component */ 23414);
/* harmony import */ var _core_components_select_batch_select_batch_component__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../../../@core/components/select-batch/select-batch.component */ 35860);
/* harmony import */ var _theme_components_status_loading_status_loading_component__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../../../@theme/components/status-loading/status-loading.component */ 43107);
/* harmony import */ var _theme_components_pagination_pagination_component__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../../../@theme/components/pagination/pagination.component */ 91301);
/* harmony import */ var _theme_directives_sortable_column_directive__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../../../@theme/directives/sortable-column.directive */ 16410);

























const _c0 = ["dataTable"];
const _c1 = ["testScheduleList"];
const _c2 = ["modalViewTestScheduleDetail"];
function TestScheduleMenuListComponent_nb_card_0_div_15_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "div", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](1, "div", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](2, "nb-alert", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("textContent", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](3, 1, "other.menu_admission.admission_report.academic_year_validation"));
} }
function TestScheduleMenuListComponent_nb_card_0_div_16_ng_container_2_button_6_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "button", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](1, "i", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](3, 1, "other.menu_admission.batch.list.add_data"), " ");
} }
function TestScheduleMenuListComponent_nb_card_0_div_16_ng_container_2_button_7_Template(rf, ctx) { if (rf & 1) {
    const _r13 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "button", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("click", function TestScheduleMenuListComponent_nb_card_0_div_16_ng_container_2_button_7_Template_button_click_0_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r13); const ctx_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](4); return ctx_r12.onExportExcel(); });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](1, "i", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r8 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("nbSpinner", ctx_r8.loading.export_excel);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](3, 2, "other.menu_admission.test_schedule.list.export_to_excel"), " ");
} }
function TestScheduleMenuListComponent_nb_card_0_div_16_ng_container_2_div_14_th_4_Template(rf, ctx) { if (rf & 1) {
    const _r18 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "th", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("sort", function TestScheduleMenuListComponent_nb_card_0_div_16_ng_container_2_div_14_th_4_Template_th_sort_0_listener($event) { _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r18); const ctx_r17 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](5); return ctx_r17.onSort($event); });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
} if (rf & 2) {
    const col_r16 = ctx.$implicit;
    const ctx_r14 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵclassProp"]("is-sortable", col_r16.sortable)("skr-list-table__action-col", col_r16.prop === "actions");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("skrSortableColumn", col_r16)("pageParam", ctx_r14.pageParam);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](2, 7, col_r16.header), " ");
} }
function TestScheduleMenuListComponent_nb_card_0_div_16_ng_container_2_div_14_tr_6_button_16_Template(rf, ctx) { if (rf & 1) {
    const _r24 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "button", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("click", function TestScheduleMenuListComponent_nb_card_0_div_16_ng_container_2_div_14_tr_6_button_16_Template_button_click_0_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r24); const row_r19 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().$implicit; const ctx_r22 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](5); return ctx_r22.onClickEdit(row_r19.schedule_id); });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](2, "i", 48);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("title", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](1, 1, "other.menu_admission.batch.list.edit"));
} }
function TestScheduleMenuListComponent_nb_card_0_div_16_ng_container_2_div_14_tr_6_button_17_Template(rf, ctx) { if (rf & 1) {
    const _r27 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "button", 49);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("click", function TestScheduleMenuListComponent_nb_card_0_div_16_ng_container_2_div_14_tr_6_button_17_Template_button_click_0_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r27); const row_r19 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().$implicit; const ctx_r25 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](5); return ctx_r25.confirmDelete(row_r19.schedule_id); });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](2, "i", 50);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("title", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](1, 1, "other.menu_admission.batch.list.delete"));
} }
function TestScheduleMenuListComponent_nb_card_0_div_16_ng_container_2_div_14_tr_6_Template(rf, ctx) { if (rf & 1) {
    const _r29 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "tr");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](1, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](2, "span", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](4, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](6, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](8, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](10, "date");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](11, "td", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](12, "div", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](13, "button", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("click", function TestScheduleMenuListComponent_nb_card_0_div_16_ng_container_2_div_14_tr_6_Template_button_click_13_listener() { const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r29); const row_r19 = restoredCtx.$implicit; const ctx_r28 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](5); return ctx_r28.onClickDetail(row_r19.schedule_id); });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](14, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](15, "i", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](16, TestScheduleMenuListComponent_nb_card_0_div_16_ng_container_2_div_14_tr_6_button_16_Template, 3, 3, "button", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](17, TestScheduleMenuListComponent_nb_card_0_div_16_ng_container_2_div_14_tr_6_button_17_Template, 3, 3, "button", 46);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
} if (rf & 2) {
    const row_r19 = ctx.$implicit;
    const ctx_r15 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](5);
    let tmp_2_0;
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](row_r19.school_name || "-");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](row_r19.test_batch || "-");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"]((tmp_2_0 = row_r19.total_participant) !== null && tmp_2_0 !== undefined ? tmp_2_0 : "-");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](row_r19.announcement ? _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind2"](10, 7, row_r19.announcement, "dd MMMM yyyy, HH:mm") : "-");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("title", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](14, 10, "other.menu_admission.batch.list.detail"));
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r15.authService.userPermission[ctx_r15.permissions.edit]);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r15.authService.userPermission[ctx_r15.permissions.delete]);
} }
function TestScheduleMenuListComponent_nb_card_0_div_16_ng_container_2_div_14_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "div", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](1, "table", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](2, "thead");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](3, "tr");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](4, TestScheduleMenuListComponent_nb_card_0_div_16_ng_container_2_div_14_th_4_Template, 3, 9, "th", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](5, "tbody");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](6, TestScheduleMenuListComponent_nb_card_0_div_16_ng_container_2_div_14_tr_6_Template, 18, 12, "tr", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngForOf", ctx_r9.columns);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngForOf", ctx_r9.rows);
} }
function TestScheduleMenuListComponent_nb_card_0_div_16_ng_container_2_ng_template_15_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "div", 51);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](2, 1, "main.data_not_found"));
} }
function TestScheduleMenuListComponent_nb_card_0_div_16_ng_container_2_Template(rf, ctx) { if (rf & 1) {
    const _r31 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](1, "div", 16, 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](3, "div", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](4, "div", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](5, "div", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](6, TestScheduleMenuListComponent_nb_card_0_div_16_ng_container_2_button_6_Template, 4, 3, "button", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](7, TestScheduleMenuListComponent_nb_card_0_div_16_ng_container_2_button_7_Template, 4, 4, "button", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](8, "div", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](9, "i", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](10, "input", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](11, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](12, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](13, "skr-status-loading", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](14, TestScheduleMenuListComponent_nb_card_0_div_16_ng_container_2_div_14_Template, 7, 2, "div", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](15, TestScheduleMenuListComponent_nb_card_0_div_16_ng_container_2_ng_template_15_Template, 3, 3, "ng-template", null, 28, _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplateRefExtractor"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](17, "div", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](18, "skr-pagination", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("pageChange", function TestScheduleMenuListComponent_nb_card_0_div_16_ng_container_2_Template_skr_pagination_pageChange_18_listener($event) { _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r31); const ctx_r30 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](3); return ctx_r30.setPage($event); });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const _r10 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵreference"](16);
    const ctx_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r5.authService.userPermission[ctx_r5.permissions.add]);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r5.authService.userPermission[ctx_r5.permissions.export_excel]);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](11, 11, "other.menu_admission.batch.list.search"));
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("formControl", ctx_r5.search);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵattribute"]("aria-label", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](12, 13, "other.menu_admission.batch.list.search"));
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("show", ctx_r5.loading.table > 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r5.rows == null ? null : ctx_r5.rows.length)("ngIfElse", _r10);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("currentPage", ctx_r5.currentPage)("totalElements", ctx_r5.pageParam.total_elements)("pageSize", 50);
} }
function TestScheduleMenuListComponent_nb_card_0_div_16_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "div", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](1, "div", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](2, TestScheduleMenuListComponent_nb_card_0_div_16_ng_container_2_Template, 19, 15, "ng-container", 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", !ctx_r4.datatableHide);
} }
function TestScheduleMenuListComponent_nb_card_0_Template(rf, ctx) { if (rf & 1) {
    const _r33 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "nb-card");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](1, "nb-card-body", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](2, "div", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](3, "div", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](4, "div", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](5, "skr-select-academic-year", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("academicYearChanged", function TestScheduleMenuListComponent_nb_card_0_Template_skr_select_academic_year_academicYearChanged_5_listener($event) { _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r33); const ctx_r32 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](); return ctx_r32.onChangeAcademicYear($event); });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](6, "div", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](7, "skr-select-school-level-and-location-filtered", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("schoolLevelAndLocationChanged", function TestScheduleMenuListComponent_nb_card_0_Template_skr_select_school_level_and_location_filtered_schoolLevelAndLocationChanged_7_listener($event) { _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r33); const ctx_r34 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](); return ctx_r34.onChangeSchoolLevelAndLocation($event); });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](8, "div", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](9, "skr-select-batch", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("batchChanged", function TestScheduleMenuListComponent_nb_card_0_Template_skr_select_batch_batchChanged_9_listener($event) { _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r33); const ctx_r35 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](); return ctx_r35.onChangeBatch($event); });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](10, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](11, "div", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](12, "div", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](13, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](14);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](15, TestScheduleMenuListComponent_nb_card_0_div_15_Template, 4, 3, "div", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](16, TestScheduleMenuListComponent_nb_card_0_div_16_Template, 3, 1, "div", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("formGroup", ctx_r0.paramForm);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("tag", "test_schedule_menu_list")("usingLocalStorage", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("isDisabled", !ctx_r0.paramForm.get("academic_year").value)("academicYear", ctx_r0.paramForm.get("academic_year").value)("usingLocalStorage", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("academicYear", ctx_r0.paramForm.get("academic_year").value)("isDisabled", !ctx_r0.paramForm.get("school_level_id").value)("schoolLevelId", ctx_r0.paramForm.get("school_level_id").value)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](10, 15, "other.menu_admission.test_schedule.add.all_registration_batch"))("schoolLocationId", ctx_r0.paramForm.get("school_location_id").value)("isUsedForRead", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"]("", ctx_r0.totalItems, " Items in Total");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", !ctx_r0.paramForm.controls["academic_year"].value);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r0.paramForm.controls["academic_year"].value);
} }
function TestScheduleMenuListComponent_ng_template_1_th_68_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](2, 1, "other.menu_admission.test_schedule.add.action"), " ");
} }
function TestScheduleMenuListComponent_ng_template_1_tbody_69_tr_1_td_12_Template(rf, ctx) { if (rf & 1) {
    const _r46 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](1, "button", 67);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("click", function TestScheduleMenuListComponent_ng_template_1_tbody_69_tr_1_td_12_Template_button_click_1_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r46); const schedule_r42 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().$implicit; const ctx_r44 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](3); return ctx_r44.onClickMonitorQuiz(schedule_r42.quiz_id); });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](2, "nb-icon", 68);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](4, 1, "other.menu_admission.test_schedule.add.monitor_quiz"), " ");
} }
function TestScheduleMenuListComponent_ng_template_1_tbody_69_tr_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "tr");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](1, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](3, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](5, "date");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](6, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](8, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](10, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](11);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](12, TestScheduleMenuListComponent_ng_template_1_tbody_69_tr_1_td_12_Template, 5, 3, "td", 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
} if (rf & 2) {
    const schedule_r42 = ctx.$implicit;
    const ctx_r41 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](schedule_r42.criteria_name || "-");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind2"](5, 6, schedule_r42.test_date, "dd LLLL yyyy") || "-");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](schedule_r42.start_time || "-");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](schedule_r42.end_time || "-");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](schedule_r42.room_name || "-");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r41.row.monitoring === true && ctx_r41.authService.userPermission[ctx_r41.permissions.quiz]);
} }
function TestScheduleMenuListComponent_ng_template_1_tbody_69_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "tbody");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](1, TestScheduleMenuListComponent_ng_template_1_tbody_69_tr_1_Template, 13, 9, "tr", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r39 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngForOf", ctx_r39.row.criterias);
} }
function TestScheduleMenuListComponent_ng_template_1_tbody_92_tr_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "tr");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](1, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](3, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](5, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](7, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](9, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
} if (rf & 2) {
    const candidate_r48 = ctx.$implicit;
    const index_r49 = ctx.index;
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](index_r49 + 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](candidate_r48.form_number || "-");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](candidate_r48.candidate_name || "-");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](candidate_r48.gender || "-");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](candidate_r48.date_of_birth || "-");
} }
function TestScheduleMenuListComponent_ng_template_1_tbody_92_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "tbody");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](1, TestScheduleMenuListComponent_ng_template_1_tbody_92_tr_1_Template, 11, 5, "tr", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r40 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngForOf", ctx_r40.row.participants);
} }
function TestScheduleMenuListComponent_ng_template_1_Template(rf, ctx) { if (rf & 1) {
    const _r51 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "div", 52);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](1, "div", 53);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](2, "h5", 54);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](5, "button", 55);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("click", function TestScheduleMenuListComponent_ng_template_1_Template_button_click_5_listener() { const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r51); const d_r37 = restoredCtx.dismiss; return d_r37("dismiss"); });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](6, "span", 56);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](7, "\u00D7");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](8, "div", 57);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](9, "div", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](10, "div", 58);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](11, "div", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](12, "div", 58);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](13, "label", 59);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](14);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](15, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](16, "div", 58);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](17, "span", 54);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](18);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](19, "div", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](20, "div", 58);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](21, "label", 59);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](22);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](23, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](24, "div", 58);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](25, "span", 54);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](26);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](27, "div", 58);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](28, "div", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](29, "div", 58);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](30, "label", 59);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](31);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](32, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](33, "div", 58);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](34, "span", 54);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](35);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](36, "div", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](37, "div", 58);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](38, "label", 59);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](39);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](40, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](41, "div", 58);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](42, "span", 54);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](43);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](44, "date");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](45, "div", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](46, "div", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](47, "span", 54);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](48);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](49, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](50, "table", 60);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](51, "thead", 61);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](52, "tr");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](53, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](54);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](55, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](56, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](57);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](58, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](59, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](60);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](61, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](62, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](63);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](64, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](65, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](66);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](67, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](68, TestScheduleMenuListComponent_ng_template_1_th_68_Template, 3, 3, "th", 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](69, TestScheduleMenuListComponent_ng_template_1_tbody_69_Template, 2, 1, "tbody", 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](70, "div", 62);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](71, "div", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](72, "span", 54);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](73);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](74, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](75, "table", 60);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](76, "thead", 61);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](77, "tr");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](78, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](79, "#");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](80, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](81);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](82, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](83, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](84);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](85, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](86, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](87);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](88, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](89, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](90);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](91, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](92, TestScheduleMenuListComponent_ng_template_1_tbody_92_Template, 2, 1, "tbody", 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](93, "div", 63);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](94, "div", 64);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](95, "button", 65);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("click", function TestScheduleMenuListComponent_ng_template_1_Template_button_click_95_listener() { const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r51); const c_r36 = restoredCtx.close; const ctx_r52 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](); ctx_r52.onCloseViewDetail(); return c_r36("close"); });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](96, "nb-icon", 66);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](97);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](98, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("nbSpinner", ctx_r2.loading.detail);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](4, 25, "other.menu_admission.test_schedule.list.test_schedule_detail"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](11);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](15, 27, "other.menu_admission.batch.add.academic_year"));
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](ctx_r2.row ? ctx_r2.row.academic_year : null);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](23, 29, "other.menu_admission.test_schedule.detail.school_name"));
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](ctx_r2.row ? ctx_r2.row.school_name : null);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](32, 31, "other.menu_admission.batch.list.registration_batch"));
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](ctx_r2.row ? ctx_r2.row.batch_name : null);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](40, 33, "other.menu_admission.test_schedule.add.announcement_date"));
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](ctx_r2.row ? _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind2"](44, 35, ctx_r2.row.announcement, "dd LLLL yyyy HH:mm") : null);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](49, 38, "menu.admission.test_schedule"));
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](55, 40, "menu.admission.test_criteria"));
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](58, 42, "other.menu_admission.test_schedule.add.date"));
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](61, 44, "other.menu_admission.test_schedule.add.start_time"));
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](64, 46, "other.menu_admission.test_schedule.add.end_time"));
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](67, 48, "other.menu_admission.test_schedule.add.room"));
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r2.row.monitoring === true && ctx_r2.authService.userPermission[ctx_r2.permissions.quiz]);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r2.row);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](74, 50, "other.menu_admission.test_schedule.detail.participant"));
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](82, 52, "other.menu_admission.test_schedule.detail.form_number"));
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](85, 54, "other.menu_admission.test_schedule.detail.student_name"));
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](88, 56, "other.menu_admission.test_schedule.detail.gender"));
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](91, 58, "other.menu_admission.test_schedule.detail.dob"));
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r2.row);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](98, 60, "other.menu_admission.batch.list.close"), " ");
} }
class TestScheduleMenuListComponent {
    constructor(ref, admissionService, toastr, modal, router, route, authService, tenantService, translate) {
        this.ref = ref;
        this.admissionService = admissionService;
        this.toastr = toastr;
        this.modal = modal;
        this.router = router;
        this.route = route;
        this.authService = authService;
        this.tenantService = tenantService;
        this.translate = translate;
        this.pageParam = new _core_data_page__WEBPACK_IMPORTED_MODULE_0__.PageParam({
            sorts: [
                { prop: 'school_name', dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_15__.SortDirection.asc },
                { prop: 'test_batch', dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_15__.SortDirection.asc },
                { prop: 'total_participant', dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_15__.SortDirection.asc },
                { prop: 'announcement', dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_15__.SortDirection.asc },
            ],
        });
        this.error = {
            academic_year: 'Please Select Academic Year',
            page: 'No Test Schedule and Period Found',
            tenantProduct: 'Error',
        };
        this.loading = {
            announcement: {},
            table: 0,
            export_excel: false,
            detail: false,
            delete: {},
        };
        this.subscriber = {
            announcement: null,
            table: null,
            export_excel: null,
            detail: null,
            delete: null,
        };
        this.permissions = {
            add: _core_data_permissions__WEBPACK_IMPORTED_MODULE_2__.PERMISSION_ADMISSION_TEST_SCHEDULE_PERIOD_ADD,
            edit: _core_data_permissions__WEBPACK_IMPORTED_MODULE_2__.PERMISSION_ADMISSION_TEST_SCHEDULE_PERIOD_EDIT,
            delete: _core_data_permissions__WEBPACK_IMPORTED_MODULE_2__.PERMISSION_ADMISSION_TEST_SCHEDULE_PERIOD_REMOVE,
            view: _core_data_permissions__WEBPACK_IMPORTED_MODULE_2__.PERMISSION_ADMISSION_TEST_SCHEDULE_PERIOD_VIEW,
            export_excel: _core_data_permissions__WEBPACK_IMPORTED_MODULE_2__.PERMISSION_ADMISSION_TEST_SCHEDULE_PERIOD_EXPORT_EXCEL,
            send_email: _core_data_permissions__WEBPACK_IMPORTED_MODULE_2__.PERMISSION_ADMISSION_TEST_SCHEDULE_PERIOD_SEND_EMAIL,
            quiz: _core_data_permissions__WEBPACK_IMPORTED_MODULE_2__.PERMISSION_QUIZ_LMS_TEACHER,
        };
        this.row = null;
        this.rows = [];
        this.currentPage = 1;
        this.columns = [
            { prop: 'school_name', header: 'other.menu_admission.test_schedule.list.school_location', sortable: true },
            { prop: 'test_batch', header: 'other.menu_admission.test_schedule.list.test_batch', sortable: true },
            { prop: 'total_participant', header: 'other.menu_admission.test_schedule.list.total_participant', sortable: true },
            { prop: 'announcement', header: 'other.menu_admission.test_schedule.list.announcement_date', sortable: true },
            { prop: 'actions', header: 'main.action', sortable: false },
        ];
        this.search = new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(null);
        this.modalRef = null;
        this.totalItems = 0;
        this.subscription = {
            tenant_products: null,
            me: null,
            search: null,
        };
        this.tenantProducts = null;
        this.profile = null;
        this.datatableHide = false;
    }
    ngOnInit() {
        this.initParamForm();
        this.filter();
        this.me();
        // Trigger the initial load so the list shows data immediately on first render.
        // Previously only filter/search changes called setPage(), leaving the table empty.
        this.setPage(null, true);
    }
    me() {
        if (this.subscription.me) {
            this.subscription.me.unsubscribe();
        }
        this.subscription.me =
            this
                .authService
                .check('test-schedule-menu-list')
                .subscribe(res => {
                if (res.status) {
                    this.profile = res.data;
                    this.getTenantProductList();
                }
                else {
                    this.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error);
                }
                this.ref.detectChanges();
            });
    }
    filter() {
        if (this.subscription.search) {
            this.subscription.search.unsubscribe();
        }
        this.subscription.search = this.search.valueChanges.pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_17__.debounceTime)(1000)).subscribe((res) => {
            this.setPage(null, true);
        });
    }
    getTenantProductList() {
        if (this.subscription.tenant_products) {
            this.subscription.tenant_products.unsubscribe();
        }
        this.subscription.tenant_products = this.tenantService
            .getSokratesTenantProducts(this.profile.tenant_uuid)
            .subscribe((res) => {
            if (res.status) {
                this.tenantProducts = res.result.data;
            }
            else {
                this.error = res.message;
                this.toastr.danger(this.error, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error);
            }
            this.ref.detectChanges();
        }, (err) => {
            this.error.tenantProduct = _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.internal_server_error;
            this.toastr.danger(this.error, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error);
            this.ref.detectChanges();
        });
    }
    initParamForm() {
        this.paramForm = new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormGroup({
            academic_year: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(null),
            period_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(null),
            angkatan: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(null),
            school_location_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(null),
            school_level_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(null),
            year_level_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(null),
            pathway_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(null),
            batch_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(null),
        });
    }
    initForm() {
        this.form = new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormGroup({
            academic_year: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.Validators.required),
            school_location_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.Validators.required),
            school_location_name: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(null),
            school_level_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.Validators.required),
            school_level_name: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(null),
            batch_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.Validators.required),
            batch_name: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(null),
            announcement_datetime: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.Validators.required),
            announcement_time: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.Validators.required),
            test_equipment: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(null),
            schedule_notes: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(null),
            has_candidate: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(false),
            total_candidate: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(0),
            candidates: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl([]),
            schedule_forms: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl([]),
        });
    }
    getSchedules() {
        return this.admissionService
            .scheduleList(Object.assign(Object.assign({}, _core_data_page__WEBPACK_IMPORTED_MODULE_0__.PageParam.encode(this.pageParam)), { search: this.search.value, academic_year: this.paramForm.controls['academic_year'].value, school_level_id: this.paramForm.controls['school_level_id'].value, school_location_id: this.paramForm.controls['school_location_id'].value, batch_id: this.paramForm.controls['batch_id'].value }))
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_18__.map)((i) => {
            if (i.status) {
                this.totalItems = i.meta.page.total_elements;
                return {
                    data: i.data,
                    page: {
                        offset: i.meta.page.offset,
                        size: i.meta.page.size,
                        page_number: i.meta.page.page_number,
                        total_elements: i.meta.page.total_elements,
                    },
                };
            }
            else {
                this.toastr.danger(i.message, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error);
            }
        }));
    }
    onSort(event) {
        if (!event) {
            return;
        }
        // set sorting
        this.pageParam.sorts = [
            { prop: event.prop, dir: event.dir === _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_15__.SortDirection.desc ? _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_15__.SortDirection.desc : _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_15__.SortDirection.asc },
        ];
        // get data & reset page
        this.setPage(1, true);
    }
    confirmDelete(scheduleId) {
        sweetalert2__WEBPACK_IMPORTED_MODULE_3___default().fire({
            title: this.translate.instant('main.confirmation'),
            text: this.translate.instant('other.menu_admission.batch.list.delete_confirmation'),
            showCloseButton: true,
            showCancelButton: true,
            cancelButtonColor: '#cc8800',
            confirmButtonColor: '#3085d6',
            icon: 'warning',
            cancelButtonText: this.translate.instant('main.cancel'),
            confirmButtonText: this.translate.instant('main.yes'),
            reverseButtons: true,
        })
            .then((result) => {
            if (result.isConfirmed) {
                this.onClickDelete(scheduleId);
            }
        });
    }
    setPage(pageNumber = 1, reset = false) {
        pageNumber = reset ? 1 : (pageNumber || this.currentPage || 1);
        if (reset) {
            this.datatableHide = true;
            this.loading.table = 0;
            this.pageParam.resetPage(50);
            this.rows = [];
            this.currentPage = 1;
        }
        this.currentPage = pageNumber;
        this.pageParam.page_number = pageNumber - 1;
        this.pageParam.size = 50;
        this.pageParam.offset = (pageNumber - 1) * 15;
        this.loading.table++;
        this.ref.detectChanges();
        this.getSchedules().subscribe((pagedData) => {
            if (!pagedData) {
                this.loading.table--;
                this.ref.detectChanges();
                return;
            }
            // update total count
            this.pageParam.total_elements = pagedData.page.total_elements;
            this.rows = pagedData.data || [];
            this.loading.table--;
            this.datatableHide = false;
            // detect changes
            this.ref.detectChanges();
            this.scrollTableToTop();
        }, error => {
            this.datatableHide = false;
            this.loading.table--;
            // detect changes
            this.ref.detectChanges();
        });
    }
    scrollTableToTop() {
        (0,_core_utils_scroll_layout__WEBPACK_IMPORTED_MODULE_4__.scrollLayoutToTop)();
    }
    onChangeAcademicYear(item) {
        this.paramForm.controls['academic_year'].setValue(item ? item.academic_year_val : null);
        this.paramForm.controls['period_id'].setValue(item ? item.period_id : null);
        this.paramForm.controls['angkatan'].setValue(item ? item.angkatan : null);
        this.paramForm.controls['school_location_id'].setValue(null);
        this.paramForm.controls['school_level_id'].setValue(null);
        this.paramForm.controls['batch_id'].setValue(null);
    }
    onChangeSchoolLevelAndLocation(item) {
        this.paramForm.controls['school_location_id'].setValue(item ? item.school_location_id : null);
        this.paramForm.controls['school_level_id'].setValue(item ? item.school_level_id : null);
        this.paramForm.controls['batch_id'].setValue(null);
        if (this.paramForm.controls['academic_year'].value) {
            this.setPage(null, true);
        }
    }
    onChangeBatch(item) {
        this.paramForm.controls['batch_id'].setValue(item ? item.batch_id : null);
        if (this.paramForm.controls['academic_year'].value && this.paramForm.controls['school_location_id'].value) {
            this.setPage(null, true);
        }
    }
    onClickDetail(value) {
        this.row = null;
        this.getDetail(value);
        this.modalRef = this.modal.open(this.modalDetail, {
            size: 'xl',
        });
    }
    getDetail(value) {
        if (this.subscriber.detail) {
            this.subscriber.detail.unsubscribe();
        }
        this.loading.detail = true;
        this.subscriber.detail = this.admissionService.scheduleDetail(value).subscribe((res) => {
            if (res.status) {
                this.row = res.data;
            }
            else {
                this.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error);
            }
            this.loading.detail = false;
            this.ref.detectChanges();
        }, (err) => {
            this.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error);
            this.loading.detail = false;
            this.ref.detectChanges();
        });
    }
    patchValue(data) {
        this.form.patchValue({
            academic_year: data.academic_year,
            academic_year_label: data.academic_year,
            school_location_id: data.school_location_id,
            school_location_name: data.school_location_name,
            school_level_id: data.school_level_id,
            school_level_name: data.school_level_name,
            school_level_name_label: data.school_level_name,
            batch_id: data.batch_id,
            batch_name: data.batch_name,
            batch_name_label: data.batch_name,
            announcement_datetime: data.announcement_datetime,
            announcement_time: data.announcement_time,
            test_equipment: data.test_equipment,
            schedule_notes: data.schedule_notes,
            has_candidate: data.has_candidate,
            schedule_forms: data.schedules,
            candidates: data.candidates,
        });
    }
    onClickEdit(value) {
        if (this.subscriber.announcement) {
            this.subscriber.announcement.unsubscribe();
        }
        this.loading.announcement[value] = true;
        this.subscriber.announcement = this.admissionService.scheduleValidateAnnouncement(value).subscribe((res) => {
            if (res.status) {
                if (res.data) {
                    this.router.navigate([`./${value}/edit`], { relativeTo: this.route });
                }
                else {
                    sweetalert2__WEBPACK_IMPORTED_MODULE_3___default().fire({
                        text: 'This data is being used in another transaction!',
                        title: 'Sorry',
                        icon: 'error',
                        confirmButtonColor: '#3085d6',
                        confirmButtonText: 'OK',
                    });
                }
            }
            else {
                this.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error);
            }
            this.loading.announcement[value] = false;
            this.ref.detectChanges();
        }, (err) => {
            this.loading.announcement[value] = false;
            this.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error);
            this.ref.detectChanges();
        });
    }
    onClickDelete(value) {
        if (this.subscriber.delete) {
            this.subscriber.delete.unsubscribe();
        }
        this.loading.delete[value] = true;
        this.subscriber.delete = this.admissionService.scheduleDelete(value).subscribe((res) => {
            if (res.status) {
                const index = this.rows.findIndex((i) => i.schedule_id === value);
                if (index !== -1) {
                    this.rows.splice(index, 1);
                    this.toastr.success(_core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.success.data_deleted, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.success.success);
                }
            }
            else {
                this.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error);
            }
            this.loading.delete[value] = false;
            this.ref.detectChanges();
        }, (err) => {
            this.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error);
            this.loading.delete[value] = false;
            this.ref.detectChanges();
        });
    }
    onCloseViewDetail() {
        this.modalRef.close();
    }
    onExportExcel() { }
    onClickMonitorQuiz(quizId) {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_19__.__awaiter)(this, void 0, void 0, function* () {
            const lmsTeacherProduct = this.tenantProducts.find((product) => product.code === 'lms_admission');
            const token = yield this.authService.getToken().toPromise();
            const url = `${lmsTeacherProduct.url}/auth/login?token=${token}&source=auth&redirect_to=pages/quiz/${quizId}/monitoring`;
            // const url = `http://localhost:50514/auth/login?token=${token}&source=auth`;
            window.open(url, '_blank');
        });
    }
}
TestScheduleMenuListComponent.ɵfac = function TestScheduleMenuListComponent_Factory(t) { return new (t || TestScheduleMenuListComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_14__.ChangeDetectorRef), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdirectiveInject"](_core_api_admission_service__WEBPACK_IMPORTED_MODULE_5__.AdmissionService), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_20__.NbToastrService), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdirectiveInject"](_ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_21__.NgbModal), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_22__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_22__.ActivatedRoute), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdirectiveInject"](_core_api_auth_service__WEBPACK_IMPORTED_MODULE_6__.AuthService), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdirectiveInject"](_core_api_tenant_service__WEBPACK_IMPORTED_MODULE_7__.TenantService), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdirectiveInject"](_ngx_translate_core__WEBPACK_IMPORTED_MODULE_23__.TranslateService)); };
TestScheduleMenuListComponent.ɵcmp = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdefineComponent"]({ type: TestScheduleMenuListComponent, selectors: [["skr-test-schedule-menu-list"]], viewQuery: function TestScheduleMenuListComponent_Query(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵviewQuery"](_c0, 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵviewQuery"](_c1, 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵviewQuery"](_c2, 5);
    } if (rf & 2) {
        let _t;
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵloadQuery"]()) && (ctx.dataTable = _t.first);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵloadQuery"]()) && (ctx.table = _t.first);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵloadQuery"]()) && (ctx.modalDetail = _t.first);
    } }, decls: 3, vars: 1, consts: [[4, "ngIf"], ["modalViewTestScheduleDetail", ""], [3, "formGroup"], [1, "col-md-12"], [1, "row"], [1, "col-md-3", "mb-3", "pl-0"], [3, "tag", "usingLocalStorage", "academicYearChanged"], [3, "isDisabled", "academicYear", "usingLocalStorage", "schoolLevelAndLocationChanged"], [1, "col-md-3", "mb-1", "pl-0"], [3, "academicYear", "isDisabled", "schoolLevelId", "placeholder", "schoolLocationId", "isUsedForRead", "batchChanged"], [1, "col-md-3", "mb-3", "pl-0", "ml-1"], ["class", "row mt-3", 4, "ngIf"], ["class", "row mt-1", 4, "ngIf"], [1, "row", "mt-3"], ["status", "warning", 3, "textContent"], [1, "row", "mt-1"], [1, "skr-list-card"], ["dataTable", ""], [1, "skr-list-card__header"], [1, "skr-list-card__toolbar"], [1, "skr-list-card__actions"], ["type", "button", "class", "skr-list-btn skr-list-btn--primary", "routerLink", "./add-v2", 4, "ngIf"], ["type", "button", "class", "skr-list-btn skr-list-btn--success", 3, "nbSpinner", "click", 4, "ngIf"], [1, "skr-list-search"], ["aria-hidden", "true", 1, "fas", "fa-search", "skr-list-search__icon"], ["type", "text", 1, "skr-list-search__input", 3, "formControl", "placeholder"], [3, "show"], ["class", "skr-list-table-scroll", 4, "ngIf", "ngIfElse"], ["emptyTestScheduleList", ""], [1, "d-flex", "justify-content-center", "mt-3"], [3, "currentPage", "totalElements", "pageSize", "pageChange"], ["type", "button", "routerLink", "./add-v2", 1, "skr-list-btn", "skr-list-btn--primary"], ["aria-hidden", "true", 1, "fas", "fa-plus", "skr-list-btn__icon"], ["type", "button", 1, "skr-list-btn", "skr-list-btn--success", 3, "nbSpinner", "click"], ["aria-hidden", "true", 1, "fas", "fa-download", "skr-list-btn__icon"], [1, "skr-list-table-scroll"], [1, "skr-list-table"], [3, "skrSortableColumn", "pageParam", "is-sortable", "skr-list-table__action-col", "sort", 4, "ngFor", "ngForOf"], [4, "ngFor", "ngForOf"], [3, "skrSortableColumn", "pageParam", "sort"], [1, "skr-list-cell-title"], [1, "skr-list-table__action-col"], [1, "skr-list-action-group"], ["type", "button", 1, "skr-list-icon-btn", "skr-list-icon-btn--info", 3, "title", "click"], ["aria-hidden", "true", 1, "fas", "fa-eye"], ["type", "button", "class", "skr-list-icon-btn skr-list-icon-btn--edit", 3, "title", "click", 4, "ngIf"], ["type", "button", "class", "skr-list-icon-btn skr-list-icon-btn--danger", 3, "title", "click", 4, "ngIf"], ["type", "button", 1, "skr-list-icon-btn", "skr-list-icon-btn--edit", 3, "title", "click"], ["aria-hidden", "true", 1, "fas", "fa-pen"], ["type", "button", 1, "skr-list-icon-btn", "skr-list-icon-btn--danger", 3, "title", "click"], ["aria-hidden", "true", 1, "fas", "fa-trash"], [1, "skr-list-empty-row"], ["nbSpinnerSize", "giant", 1, "modal-content", 3, "nbSpinner"], [1, "modal-header"], [1, "font-weight-bold"], ["aria-label", "Close", "type", "button", 1, "close", 3, "click"], ["aria-hidden", "true"], [1, "modal-body"], [1, "col-md-6"], [1, "label"], [1, "table", "table-bordered"], [1, "text-center", "thead-dark", "text-nowrap"], [1, "row", "mt-5"], [1, "modal-footer"], [1, "d-flex", "justify-content-end", "align-items-end"], ["nbButton", "", "status", "danger", 3, "click"], ["icon", "close-outline", 1, "mr-1"], ["nbButton", "", "size", "small", "status", "success", 1, "mr-2", 3, "click"], ["icon", "monitor-outline", 1, "mr-1"]], template: function TestScheduleMenuListComponent_Template(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](0, TestScheduleMenuListComponent_nb_card_0_Template, 17, 17, "nb-card", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](1, TestScheduleMenuListComponent_ng_template_1_Template, 99, 62, "ng-template", null, 1, _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplateRefExtractor"]);
    } if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx.authService.userPermission[ctx.permissions.view]);
    } }, directives: [_angular_common__WEBPACK_IMPORTED_MODULE_24__.NgIf, _nebular_theme__WEBPACK_IMPORTED_MODULE_20__.NbCardComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_20__.NbCardBodyComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormGroupDirective, _theme_components_select_options_academic_year_academic_year_component__WEBPACK_IMPORTED_MODULE_8__.AcademicYearComponent, _theme_components_select_options_school_level_and_location_filtered_school_level_and_location_filtered_component__WEBPACK_IMPORTED_MODULE_9__.SchoolLevelAndLocationFilteredComponent, _core_components_select_batch_select_batch_component__WEBPACK_IMPORTED_MODULE_10__.SelectBatchComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_20__.NbAlertComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControlDirective, _theme_components_status_loading_status_loading_component__WEBPACK_IMPORTED_MODULE_11__.StatusLoadingComponent, _theme_components_pagination_pagination_component__WEBPACK_IMPORTED_MODULE_12__.PaginationComponent, _angular_router__WEBPACK_IMPORTED_MODULE_22__.RouterLink, _nebular_theme__WEBPACK_IMPORTED_MODULE_20__.NbSpinnerDirective, _angular_common__WEBPACK_IMPORTED_MODULE_24__.NgForOf, _theme_directives_sortable_column_directive__WEBPACK_IMPORTED_MODULE_13__.SortableColumnDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_20__.NbButtonComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_20__.NbIconComponent], pipes: [_ngx_translate_core__WEBPACK_IMPORTED_MODULE_23__.TranslatePipe, _angular_common__WEBPACK_IMPORTED_MODULE_24__.DatePipe], styles: [".card-test-schedule-menu[_ngcontent-%COMP%] {\n  width: 70rem;\n  height: 40rem;\n}"], changeDetection: 0 });


/***/ }),

/***/ 71782:
/*!*****************************************************************************************!*\
  !*** ./src/app/pages/admission/test-schedule-menu/test-schedule-menu-routing.module.ts ***!
  \*****************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "TestScheduleMenuRoutingModule": function() { return /* binding */ TestScheduleMenuRoutingModule; }
/* harmony export */ });
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/router */ 29535);
/* harmony import */ var _test_schedule_menu_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./test-schedule-menu.component */ 39865);
/* harmony import */ var _test_schedule_menu_list_test_schedule_menu_list_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./test-schedule-menu-list/test-schedule-menu-list.component */ 4548);
/* harmony import */ var _test_schedule_menu_add_test_schedule_menu_add_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./test-schedule-menu-add/test-schedule-menu-add.component */ 46218);
/* harmony import */ var _test_schedule_menu_add_v2_test_schedule_menu_add_v2_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./test-schedule-menu-add -v2/test-schedule-menu-add-v2.component */ 52327);
/* harmony import */ var _test_schedule_menu_edit_test_schedule_menu_edit_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./test-schedule-menu-edit/test-schedule-menu-edit.component */ 75674);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 42741);








const routes = [
    {
        path: '',
        component: _test_schedule_menu_component__WEBPACK_IMPORTED_MODULE_0__.TestScheduleMenuComponent,
        children: [
            {
                path: '',
                component: _test_schedule_menu_list_test_schedule_menu_list_component__WEBPACK_IMPORTED_MODULE_1__.TestScheduleMenuListComponent,
                data: {
                    breadcrumb: {
                        label: 'menu.admission.test_schedule',
                        info: 'clipboard-outline',
                    },
                },
            },
            {
                path: 'add',
                component: _test_schedule_menu_add_test_schedule_menu_add_component__WEBPACK_IMPORTED_MODULE_2__.TestScheduleMenuAddComponent,
                data: {
                    breadcrumb: {
                        label: 'other.menu_admission.test_schedule.add.title',
                        info: 'plus-outline',
                    },
                },
            },
            {
                path: 'add-v2',
                component: _test_schedule_menu_add_v2_test_schedule_menu_add_v2_component__WEBPACK_IMPORTED_MODULE_3__.TestScheduleMenuAddV2Component,
                data: {
                    breadcrumb: {
                        label: 'other.menu_admission.test_schedule.add.title-v2',
                        info: 'plus-outline',
                    },
                },
            },
            {
                path: ':schedule_id/edit',
                component: _test_schedule_menu_edit_test_schedule_menu_edit_component__WEBPACK_IMPORTED_MODULE_4__.TestScheduleMenuEditComponent,
                data: {
                    breadcrumb: {
                        label: 'other.menu_admission.test_schedule.list.edit_test_schedule',
                        info: 'edit-outline',
                    },
                },
            },
        ],
    },
];
class TestScheduleMenuRoutingModule {
}
TestScheduleMenuRoutingModule.ɵfac = function TestScheduleMenuRoutingModule_Factory(t) { return new (t || TestScheduleMenuRoutingModule)(); };
TestScheduleMenuRoutingModule.ɵmod = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdefineNgModule"]({ type: TestScheduleMenuRoutingModule });
TestScheduleMenuRoutingModule.ɵinj = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdefineInjector"]({ imports: [[_angular_router__WEBPACK_IMPORTED_MODULE_6__.RouterModule.forChild(routes)], _angular_router__WEBPACK_IMPORTED_MODULE_6__.RouterModule] });
(function () { (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵsetNgModuleScope"](TestScheduleMenuRoutingModule, { imports: [_angular_router__WEBPACK_IMPORTED_MODULE_6__.RouterModule], exports: [_angular_router__WEBPACK_IMPORTED_MODULE_6__.RouterModule] }); })();


/***/ }),

/***/ 39865:
/*!************************************************************************************!*\
  !*** ./src/app/pages/admission/test-schedule-menu/test-schedule-menu.component.ts ***!
  \************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "TestScheduleMenuComponent": function() { return /* binding */ TestScheduleMenuComponent; }
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 42741);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/router */ 29535);


class TestScheduleMenuComponent {
    constructor() { }
    ngOnInit() {
    }
}
TestScheduleMenuComponent.ɵfac = function TestScheduleMenuComponent_Factory(t) { return new (t || TestScheduleMenuComponent)(); };
TestScheduleMenuComponent.ɵcmp = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({ type: TestScheduleMenuComponent, selectors: [["skr-test-schedule-menu"]], decls: 1, vars: 0, template: function TestScheduleMenuComponent_Template(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](0, "router-outlet");
    } }, directives: [_angular_router__WEBPACK_IMPORTED_MODULE_1__.RouterOutlet], styles: [""], changeDetection: 0 });


/***/ }),

/***/ 39846:
/*!*********************************************************************************!*\
  !*** ./src/app/pages/admission/test-schedule-menu/test-schedule-menu.module.ts ***!
  \*********************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "TestScheduleMenuModule": function() { return /* binding */ TestScheduleMenuModule; }
/* harmony export */ });
/* harmony import */ var _test_schedule_menu_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./test-schedule-menu-routing.module */ 71782);
/* harmony import */ var _admission_shared_module__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../admission-shared.module */ 28483);
/* harmony import */ var _ckeditor_ckeditor5_angular__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @ckeditor/ckeditor5-angular */ 1544);
/* harmony import */ var _nebular_date_fns__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @nebular/date-fns */ 57118);
/* harmony import */ var _core_components_select_batch_select_batch_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../@core/components/select-batch/select-batch.module */ 28490);
/* harmony import */ var _core_components_select_criteria_select_criteria_module__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../@core/components/select-criteria/select-criteria.module */ 20936);
/* harmony import */ var _theme_components_select_options_room_room_module__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../@theme/components/select-options/room/room.module */ 33696);
/* harmony import */ var _theme_components_select_options_school_level_relation_school_level_relation_module__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../@theme/components/select-options/school-level-relation/school-level-relation.module */ 79531);
/* harmony import */ var _theme_components_select_options_year_level_filtered_year_level_filtered_module__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../../@theme/components/select-options/year-level-filtered/year-level-filtered.module */ 80794);
/* harmony import */ var _theme_theme_module__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../../@theme/theme.module */ 1230);
/* harmony import */ var _test_schedule_menu_component__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./test-schedule-menu.component */ 39865);
/* harmony import */ var _test_schedule_menu_list_test_schedule_menu_list_component__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./test-schedule-menu-list/test-schedule-menu-list.component */ 4548);
/* harmony import */ var _test_schedule_menu_add_test_schedule_menu_add_component__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./test-schedule-menu-add/test-schedule-menu-add.component */ 46218);
/* harmony import */ var _test_schedule_menu_add_v2_test_schedule_menu_add_v2_component__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./test-schedule-menu-add -v2/test-schedule-menu-add-v2.component */ 52327);
/* harmony import */ var _test_schedule_menu_edit_test_schedule_menu_edit_component__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./test-schedule-menu-edit/test-schedule-menu-edit.component */ 75674);
/* harmony import */ var _core_api_tenant_service__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../../@core/api/tenant.service */ 45737);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @angular/core */ 42741);


// CKEditor

// Date

// Additional modules






// Components








class TestScheduleMenuModule {
}
TestScheduleMenuModule.ɵfac = function TestScheduleMenuModule_Factory(t) { return new (t || TestScheduleMenuModule)(); };
TestScheduleMenuModule.ɵmod = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdefineNgModule"]({ type: TestScheduleMenuModule });
TestScheduleMenuModule.ɵinj = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdefineInjector"]({ providers: [_core_api_tenant_service__WEBPACK_IMPORTED_MODULE_13__.TenantService], imports: [[
            _test_schedule_menu_routing_module__WEBPACK_IMPORTED_MODULE_0__.TestScheduleMenuRoutingModule,
            _admission_shared_module__WEBPACK_IMPORTED_MODULE_1__.AdmissionSharedModule,
            _ckeditor_ckeditor5_angular__WEBPACK_IMPORTED_MODULE_15__.CKEditorModule,
            _theme_theme_module__WEBPACK_IMPORTED_MODULE_7__.ThemeModule,
            _nebular_date_fns__WEBPACK_IMPORTED_MODULE_16__.NbDateFnsDateModule.forChild({
                parseOptions: { useAdditionalWeekYearTokens: true, useAdditionalDayOfYearTokens: true },
                formatOptions: { useAdditionalWeekYearTokens: true, useAdditionalDayOfYearTokens: true },
            }),
            _core_components_select_batch_select_batch_module__WEBPACK_IMPORTED_MODULE_2__.SelectBatchModule,
            _core_components_select_criteria_select_criteria_module__WEBPACK_IMPORTED_MODULE_3__.SelectCriteriaModule,
            _theme_components_select_options_room_room_module__WEBPACK_IMPORTED_MODULE_4__.RoomModule,
            _theme_components_select_options_school_level_relation_school_level_relation_module__WEBPACK_IMPORTED_MODULE_5__.SchoolLevelRelationModule,
            _theme_components_select_options_year_level_filtered_year_level_filtered_module__WEBPACK_IMPORTED_MODULE_6__.YearLevelFilteredModule,
        ]] });
(function () { (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵsetNgModuleScope"](TestScheduleMenuModule, { declarations: [_test_schedule_menu_component__WEBPACK_IMPORTED_MODULE_8__.TestScheduleMenuComponent,
        _test_schedule_menu_list_test_schedule_menu_list_component__WEBPACK_IMPORTED_MODULE_9__.TestScheduleMenuListComponent,
        _test_schedule_menu_add_test_schedule_menu_add_component__WEBPACK_IMPORTED_MODULE_10__.TestScheduleMenuAddComponent,
        _test_schedule_menu_add_v2_test_schedule_menu_add_v2_component__WEBPACK_IMPORTED_MODULE_11__.TestScheduleMenuAddV2Component,
        _test_schedule_menu_edit_test_schedule_menu_edit_component__WEBPACK_IMPORTED_MODULE_12__.TestScheduleMenuEditComponent], imports: [_test_schedule_menu_routing_module__WEBPACK_IMPORTED_MODULE_0__.TestScheduleMenuRoutingModule,
        _admission_shared_module__WEBPACK_IMPORTED_MODULE_1__.AdmissionSharedModule,
        _ckeditor_ckeditor5_angular__WEBPACK_IMPORTED_MODULE_15__.CKEditorModule,
        _theme_theme_module__WEBPACK_IMPORTED_MODULE_7__.ThemeModule, _nebular_date_fns__WEBPACK_IMPORTED_MODULE_16__.NbDateFnsDateModule, _core_components_select_batch_select_batch_module__WEBPACK_IMPORTED_MODULE_2__.SelectBatchModule,
        _core_components_select_criteria_select_criteria_module__WEBPACK_IMPORTED_MODULE_3__.SelectCriteriaModule,
        _theme_components_select_options_room_room_module__WEBPACK_IMPORTED_MODULE_4__.RoomModule,
        _theme_components_select_options_school_level_relation_school_level_relation_module__WEBPACK_IMPORTED_MODULE_5__.SchoolLevelRelationModule,
        _theme_components_select_options_year_level_filtered_year_level_filtered_module__WEBPACK_IMPORTED_MODULE_6__.YearLevelFilteredModule] }); })();


/***/ })

}]);