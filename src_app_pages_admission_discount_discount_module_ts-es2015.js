(self["webpackChunksokrates_admission_frontend"] = self["webpackChunksokrates_admission_frontend"] || []).push([["src_app_pages_admission_discount_discount_module_ts"],{

/***/ 35376:
/*!***************************************************************************************!*\
  !*** ./src/app/@core/components/select-batch-target/select-batch-target.component.ts ***!
  \***************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SelectBatchTargetComponent": function() { return /* binding */ SelectBatchTargetComponent; }
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 42741);
/* harmony import */ var _data_code__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../data/code */ 93605);
/* harmony import */ var sweetalert2__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! sweetalert2 */ 3420);
/* harmony import */ var sweetalert2__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(sweetalert2__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! rxjs */ 49688);
/* harmony import */ var _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ng-select/ng-select */ 21499);
/* harmony import */ var _api_admission_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../api/admission.service */ 78891);
/* harmony import */ var _nebular_theme__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @nebular/theme */ 53881);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/forms */ 93324);










class SelectBatchTargetComponent {
    constructor(admissionService, toastr, ref) {
        this.admissionService = admissionService;
        this.toastr = toastr;
        this.ref = ref;
        this.placeholder = 'All Registration Batch';
        this.academicYear = null;
        this.schoolLevelId = null;
        this.schoolLocationId = null;
        this.batchId = null;
        this.status = null;
        this.stepName = null;
        this.isDisabled = false;
        this.isReadOnly = false;
        this.filterBatchId = null;
        this.isUsedForRead = false; // ini validasi kalau dipakainya di list/detail saja
        this.setTimer = 0;
        this.batchChanged = new _angular_core__WEBPACK_IMPORTED_MODULE_3__.EventEmitter();
        this.loading = false;
        this.subscriber = null;
        this.items = [];
        this.item = null;
        this.error = null;
    }
    ngOnInit() {
        this.setTimer = +this.setTimer * 1000;
        (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.timer)(+this.setTimer).subscribe(() => {
            this.getBatches();
        });
    }
    getBatches() {
        if (this.isDisabled) {
            return;
        }
        if (this.subscriber) {
            this.subscriber.unsubscribe();
        }
        this.loading = true;
        const data = {
            academic_year: this.academicYear,
            school_level_id: this.schoolLevelId,
            school_location_id: this.schoolLocationId,
            status: this.status,
            step_name: this.stepName,
        };
        this.subscriber = this.admissionService
            .batchFiltered(data)
            .subscribe((res) => {
            if (res.status) {
                this.items = res.data;
                if (this.filterBatchId) {
                    const index = this.items.findIndex((i) => +i.batch_id === this.filterBatchId);
                    if (index !== -1) {
                        this.items.splice(index, 1);
                    }
                }
                if (this.batchId) {
                    this.item = this.items.find((i) => +i.batch_id === +this.batchId);
                }
            }
            else {
                this.toastr.danger(res.message, _data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
            }
            this.loading = false;
            this.ref.detectChanges();
        }, (err) => {
            this.loading = false;
            this.toastr.danger(_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
            this.ref.detectChanges();
        });
    }
    onChangeBatch(item) {
        if (item) {
            // kalau dipakai untuk list/detail, tidak perlu divalidasi pakai pop up kalau batchnya full.
            if (!this.isUsedForRead) {
                if (item.batch_full) {
                    sweetalert2__WEBPACK_IMPORTED_MODULE_1___default().fire({
                        title: 'Batch is Full',
                        text: 'Please Select Another Batch',
                        icon: 'warning',
                        confirmButtonColor: '#3085d6',
                        confirmButtonText: 'OK',
                    })
                        .then((result) => {
                        this.selectBatch.handleClearClick();
                        return;
                    });
                }
            }
            this.batchChanged.emit(item);
        }
        else {
            this.batchChanged.emit(null);
        }
    }
    ngOnChanges(changes) {
        this.item = null;
        this.items = [];
        if (changes.isDisabled ||
            changes.batchId ||
            changes.academicYear ||
            changes.schoolLevelId ||
            changes.schoolLocationId ||
            changes.status ||
            changes.stepName ||
            changes.filterBatchId) {
            this.getBatches();
        }
    }
}
SelectBatchTargetComponent.ɵfac = function SelectBatchTargetComponent_Factory(t) { return new (t || SelectBatchTargetComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_api_admission_service__WEBPACK_IMPORTED_MODULE_2__.AdmissionService), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_5__.NbToastrService), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_3__.ChangeDetectorRef)); };
SelectBatchTargetComponent.ɵcmp = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineComponent"]({ type: SelectBatchTargetComponent, selectors: [["skr-select-batch-target"]], viewQuery: function SelectBatchTargetComponent_Query(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵviewQuery"](_ng_select_ng_select__WEBPACK_IMPORTED_MODULE_6__.NgSelectComponent, 5);
    } if (rf & 2) {
        let _t;
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵloadQuery"]()) && (ctx.selectBatch = _t.first);
    } }, inputs: { placeholder: "placeholder", academicYear: "academicYear", schoolLevelId: "schoolLevelId", schoolLocationId: "schoolLocationId", batchId: "batchId", status: "status", stepName: "stepName", isDisabled: "isDisabled", isReadOnly: "isReadOnly", filterBatchId: "filterBatchId", isUsedForRead: "isUsedForRead", setTimer: "setTimer" }, outputs: { batchChanged: "batchChanged" }, features: [_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵNgOnChangesFeature"]], decls: 2, vars: 6, consts: [["bindLabel", "label", 3, "ngModel", "disabled", "items", "loading", "placeholder", "readonly", "ngModelChange"], ["selectBatch", ""]], template: function SelectBatchTargetComponent_Template(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "ng-select", 0, 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("ngModelChange", function SelectBatchTargetComponent_Template_ng_select_ngModelChange_0_listener($event) { return ctx.item = $event; });
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    } if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngModel", ctx.item)("disabled", ctx.isDisabled)("items", ctx.items)("loading", ctx.loading)("placeholder", ctx.placeholder)("readonly", ctx.isReadOnly);
    } }, directives: [_ng_select_ng_select__WEBPACK_IMPORTED_MODULE_6__.NgSelectComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_7__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_7__.NgModel], styles: [".ng-dropdown-panel .ng-option {\n  white-space: normal !important;\n  word-wrap: break-word;\n  line-height: 1.4;\n  padding: 8px 12px;\n  height: auto;\n  min-height: auto;\n}\n\n  .ng-dropdown-panel .ng-option.ng-option-highlighted {\n  white-space: normal !important;\n}"], changeDetection: 0 });


/***/ }),

/***/ 6318:
/*!************************************************************************************!*\
  !*** ./src/app/@core/components/select-batch-target/select-batch-target.module.ts ***!
  \************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SelectBatchTargetModule": function() { return /* binding */ SelectBatchTargetModule; }
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/common */ 16274);
/* harmony import */ var _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ng-select/ng-select */ 21499);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @ngx-translate/core */ 81633);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/forms */ 93324);
/* harmony import */ var _select_batch_target_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./select-batch-target.component */ 35376);
/* harmony import */ var _api_admission_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../api/admission.service */ 78891);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 42741);







class SelectBatchTargetModule {
}
SelectBatchTargetModule.ɵfac = function SelectBatchTargetModule_Factory(t) { return new (t || SelectBatchTargetModule)(); };
SelectBatchTargetModule.ɵmod = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineNgModule"]({ type: SelectBatchTargetModule });
SelectBatchTargetModule.ɵinj = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineInjector"]({ providers: [
        _api_admission_service__WEBPACK_IMPORTED_MODULE_1__.AdmissionService,
    ], imports: [[
            _angular_common__WEBPACK_IMPORTED_MODULE_3__.CommonModule,
            _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_4__.NgSelectModule,
            _ngx_translate_core__WEBPACK_IMPORTED_MODULE_5__.TranslateModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormsModule,
        ]] });
(function () { (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵsetNgModuleScope"](SelectBatchTargetModule, { declarations: [_select_batch_target_component__WEBPACK_IMPORTED_MODULE_0__.SelectBatchTargetComponent], imports: [_angular_common__WEBPACK_IMPORTED_MODULE_3__.CommonModule,
        _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_4__.NgSelectModule,
        _ngx_translate_core__WEBPACK_IMPORTED_MODULE_5__.TranslateModule,
        _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormsModule], exports: [_select_batch_target_component__WEBPACK_IMPORTED_MODULE_0__.SelectBatchTargetComponent] }); })();


/***/ }),

/***/ 63477:
/*!*************************************************************************************************!*\
  !*** ./src/app/pages/admission/discount/discount-approval-v2/discount-approval-v2.component.ts ***!
  \*************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "DiscountApprovalV2Component": function() { return /* binding */ DiscountApprovalV2Component; }
/* harmony export */ });
/* harmony import */ var _core_data_permissions__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../@core/data/permissions */ 19414);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @angular/forms */ 93324);
/* harmony import */ var _core_data_code__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../@core/data/code */ 93605);
/* harmony import */ var _core_data_page__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../@core/data/page */ 63784);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! rxjs/operators */ 37299);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! rxjs/operators */ 88561);
/* harmony import */ var _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @swimlane/ngx-datatable */ 85297);
/* harmony import */ var _core_utils_scroll_layout__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../@core/utils/scroll-layout */ 68049);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @angular/core */ 42741);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @angular/router */ 29535);
/* harmony import */ var _core_api_auth_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../../@core/api/auth.service */ 20586);
/* harmony import */ var _core_api_admission_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../../@core/api/admission.service */ 78891);
/* harmony import */ var _core_api_finance_service__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../../../@core/api/finance.service */ 27735);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! @ngx-translate/core */ 81633);
/* harmony import */ var _nebular_theme__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! @nebular/theme */ 53881);
/* harmony import */ var _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! @ng-bootstrap/ng-bootstrap */ 72075);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! @angular/common */ 16274);
/* harmony import */ var _core_components_admission_candidate_export_excel_admission_candidate_export_excel_component__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../../../@core/components/admission-candidate-export-excel/admission-candidate-export-excel.component */ 86770);
/* harmony import */ var _theme_components_select_options_academic_year_academic_year_component__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../../../@theme/components/select-options/academic-year/academic-year.component */ 51266);
/* harmony import */ var _theme_components_select_options_school_level_and_location_filtered_school_level_and_location_filtered_component__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../../../@theme/components/select-options/school-level-and-location-filtered/school-level-and-location-filtered.component */ 23414);
/* harmony import */ var _core_components_select_batch_select_batch_component__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../../../@core/components/select-batch/select-batch.component */ 35860);
/* harmony import */ var _theme_components_status_loading_status_loading_component__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../../../@theme/components/status-loading/status-loading.component */ 43107);
/* harmony import */ var _theme_components_pagination_pagination_component__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../../../@theme/components/pagination/pagination.component */ 91301);
/* harmony import */ var _theme_directives_sortable_column_directive__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../../../@theme/directives/sortable-column.directive */ 16410);
























const _c0 = ["dataTable"];
const _c1 = ["modalTableAddDiscount"];
const _c2 = ["modalTableShowFeeRelation"];
function DiscountApprovalV2Component_nb_card_0_div_12_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "div", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](1, "nb-form-field", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](2, "input", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](4, "button", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](5, "nb-icon", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](3, 4, "other.menu_admission.batch.list.search"));
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("formControl", ctx_r3.search);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("icon", "search-outline");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵattribute"]("aria-label", "search data  ");
} }
function DiscountApprovalV2Component_nb_card_0_div_13_button_2_Template(rf, ctx) { if (rf & 1) {
    const _r10 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "button", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("click", function DiscountApprovalV2Component_nb_card_0_div_13_button_2_Template_button_click_0_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r10); const ctx_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](3); return ctx_r9.candidateApproval(false); });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("disabled", ctx_r7.loading.save_approval || !(ctx_r7.rows[0] == null ? null : ctx_r7.rows[0].allow_approval) || ctx_r7.selectedCandidates.length === 0)("nbSpinner", ctx_r7.loading.save_approval);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](2, 3, "other.menu_admission.candidate.list.discount_approval.reject"), " ");
} }
function DiscountApprovalV2Component_nb_card_0_div_13_button_4_Template(rf, ctx) { if (rf & 1) {
    const _r12 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "button", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("click", function DiscountApprovalV2Component_nb_card_0_div_13_button_4_Template_button_click_0_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r12); const ctx_r11 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](3); return ctx_r11.candidateApproval(true); });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r8 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("disabled", ctx_r8.loading.save_approval || !(ctx_r8.rows[0] == null ? null : ctx_r8.rows[0].allow_approval) || ctx_r8.selectedCandidates.length === 0)("nbSpinner", ctx_r8.loading.save_approval);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](2, 3, "other.menu_admission.candidate.list.discount_approval.approve"), " ");
} }
function DiscountApprovalV2Component_nb_card_0_div_13_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "div", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](1, "div", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](2, DiscountApprovalV2Component_nb_card_0_div_13_button_2_Template, 3, 5, "button", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](3, "div", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](4, DiscountApprovalV2Component_nb_card_0_div_13_button_4_Template, 3, 5, "button", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r4.authService.userPermission[ctx_r4.permissions.approve]);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r4.authService.userPermission[ctx_r4.permissions.approve]);
} }
function DiscountApprovalV2Component_nb_card_0_div_14_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "div", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](1, "div", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](2, "nb-alert", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("textContent", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](3, 1, "other.menu_admission.discount_approval.academic_year_school_location_validation"));
} }
function DiscountApprovalV2Component_nb_card_0_ng_container_15_ng_container_1_th_8_Template(rf, ctx) { if (rf & 1) {
    const _r20 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](1, "input", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("change", function DiscountApprovalV2Component_nb_card_0_ng_container_15_ng_container_1_th_8_Template_input_change_1_listener($event) { _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r20); const ctx_r19 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](4); return ctx_r19.onSelectAllCurrentPage($event.target.checked); });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r15 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("checked", ctx_r15.isAllPageSelected());
} }
function DiscountApprovalV2Component_nb_card_0_ng_container_15_ng_container_1_th_9_span_4_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](0, "span", 37);
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();
    const _r22 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵreference"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵclassProp"]("asc", _r22.dir === "asc")("desc", _r22.dir === "desc");
} }
function DiscountApprovalV2Component_nb_card_0_ng_container_15_ng_container_1_th_9_Template(rf, ctx) { if (rf & 1) {
    const _r25 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "th", 34, 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("sort", function DiscountApprovalV2Component_nb_card_0_ng_container_15_ng_container_1_th_9_Template_th_sort_0_listener($event) { _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r25); const ctx_r24 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](4); return ctx_r24.onSort($event); });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](4, DiscountApprovalV2Component_nb_card_0_ng_container_15_ng_container_1_th_9_span_4_Template, 1, 4, "span", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
} if (rf & 2) {
    const col_r21 = ctx.$implicit;
    const ctx_r16 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵclassProp"]("sortable", col_r21.sortable);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("skrSortableColumn", col_r21)("pageParam", ctx_r16.pageParam);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](3, 6, col_r21.header), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", col_r21.sortable);
} }
function DiscountApprovalV2Component_nb_card_0_ng_container_15_ng_container_1_tr_14_td_1_Template(rf, ctx) { if (rf & 1) {
    const _r31 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "td", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](1, "input", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("change", function DiscountApprovalV2Component_nb_card_0_ng_container_15_ng_container_1_tr_14_td_1_Template_input_change_1_listener($event) { _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r31); const row_r26 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().$implicit; const ctx_r29 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](4); return ctx_r29.onSelectCandidate(row_r26, $event.target.checked); });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
} if (rf & 2) {
    const row_r26 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().$implicit;
    const ctx_r27 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("checked", ctx_r27.isCandidateSelected(row_r26.candidate_id));
} }
function DiscountApprovalV2Component_nb_card_0_ng_container_15_ng_container_1_tr_14_ng_container_18_Template(rf, ctx) { if (rf & 1) {
    const _r35 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](1, "button", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("click", function DiscountApprovalV2Component_nb_card_0_ng_container_15_ng_container_1_tr_14_ng_container_18_Template_button_click_1_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r35); const row_r26 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().$implicit; const ctx_r33 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](4); return ctx_r33.getCandidateFeeRelationV2(row_r26); });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](3, 1, "other.menu_admission.candidate.list.discount_approval.detail"), " ");
} }
function DiscountApprovalV2Component_nb_card_0_ng_container_15_ng_container_1_tr_14_Template(rf, ctx) { if (rf & 1) {
    const _r37 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "tr");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](1, DiscountApprovalV2Component_nb_card_0_ng_container_15_ng_container_1_tr_14_td_1_Template, 2, 1, "td", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](2, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](4, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](6, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](7, "span", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("click", function DiscountApprovalV2Component_nb_card_0_ng_container_15_ng_container_1_tr_14_Template_span_click_7_listener() { const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r37); const row_r26 = restoredCtx.$implicit; const ctx_r36 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](4); return ctx_r36.onDetailCandidate(row_r26); });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](9, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](10, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](11);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](12, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](13, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](14, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](15);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](16, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](17, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](18, DiscountApprovalV2Component_nb_card_0_ng_container_15_ng_container_1_tr_14_ng_container_18_Template, 4, 3, "ng-container", 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
} if (rf & 2) {
    const row_r26 = ctx.$implicit;
    const ctx_r17 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", !!(ctx_r17.rows[0] == null ? null : ctx_r17.rows[0].allow_approval));
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](row_r26.school_location_name);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](row_r26.username);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", row_r26.candidate_name, " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"]("Rp.", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](12, 7, row_r26.total_remaining), "");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"]("Rp.", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](16, 9, row_r26.total_remaining_before_discount), "");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", row_r26.allow_approval);
} }
function DiscountApprovalV2Component_nb_card_0_ng_container_15_ng_container_1_tr_15_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "tr");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](1, "td", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r18 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵattribute"]("colspan", ctx_r18.columns.length + ((ctx_r18.rows[0] == null ? null : ctx_r18.rows[0].allow_approval) ? 2 : 1));
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](3, 2, "main.data_not_found"), " ");
} }
function DiscountApprovalV2Component_nb_card_0_ng_container_15_ng_container_1_Template(rf, ctx) { if (rf & 1) {
    const _r39 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](1, "div", 24, 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](3, "skr-status-loading", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](4, "div", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](5, "table", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](6, "thead", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](7, "tr");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](8, DiscountApprovalV2Component_nb_card_0_ng_container_15_ng_container_1_th_8_Template, 2, 1, "th", 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](9, DiscountApprovalV2Component_nb_card_0_ng_container_15_ng_container_1_th_9_Template, 5, 8, "th", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](10, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](11);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](12, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](13, "tbody");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](14, DiscountApprovalV2Component_nb_card_0_ng_container_15_ng_container_1_tr_14_Template, 19, 11, "tr", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](15, DiscountApprovalV2Component_nb_card_0_ng_container_15_ng_container_1_tr_15_Template, 4, 4, "tr", 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](16, "skr-pagination", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("pageChange", function DiscountApprovalV2Component_nb_card_0_ng_container_15_ng_container_1_Template_skr_pagination_pageChange_16_listener($event) { _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r39); const ctx_r38 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](3); return ctx_r38.setPage($event); });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("show", ctx_r13.loading.candidateList);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", !!(ctx_r13.rows[0] == null ? null : ctx_r13.rows[0].allow_approval));
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngForOf", ctx_r13.columns);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](12, 9, "main.action"));
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngForOf", ctx_r13.rows);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", (ctx_r13.rows == null ? null : ctx_r13.rows.length) === 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("currentPage", ctx_r13.currentPage)("totalElements", ctx_r13.pageParam.total_elements)("pageSize", 50);
} }
function DiscountApprovalV2Component_nb_card_0_ng_container_15_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](1, DiscountApprovalV2Component_nb_card_0_ng_container_15_ng_container_1_Template, 17, 11, "ng-container", 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r6.rows);
} }
function DiscountApprovalV2Component_nb_card_0_Template(rf, ctx) { if (rf & 1) {
    const _r41 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "nb-card");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](1, "nb-card-body");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](2, "div", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](3, "div", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](4, 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](5, "div", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](6, "skr-select-academic-year", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("academicYearChanged", function DiscountApprovalV2Component_nb_card_0_Template_skr_select_academic_year_academicYearChanged_6_listener($event) { _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r41); const ctx_r40 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](); return ctx_r40.onChangeAcademicYear($event); });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](7, "div", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](8, "skr-select-school-level-and-location-filtered", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("schoolLevelAndLocationChanged", function DiscountApprovalV2Component_nb_card_0_Template_skr_select_school_level_and_location_filtered_schoolLevelAndLocationChanged_8_listener($event) { _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r41); const ctx_r42 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](); return ctx_r42.onChangeSchoolLevelAndLocation($event); });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](9, "div", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](10, "skr-select-batch", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("batchChanged", function DiscountApprovalV2Component_nb_card_0_Template_skr_select_batch_batchChanged_10_listener($event) { _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r41); const ctx_r43 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](); return ctx_r43.onChangeBatch($event); });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](11, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](12, DiscountApprovalV2Component_nb_card_0_div_12_Template, 6, 6, "div", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](13, DiscountApprovalV2Component_nb_card_0_div_13_Template, 5, 2, "div", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](14, DiscountApprovalV2Component_nb_card_0_div_14_Template, 4, 3, "div", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](15, DiscountApprovalV2Component_nb_card_0_ng_container_15_Template, 2, 1, "ng-container", 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("formGroup", ctx_r0.paramForm);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("tag", "discount_approval_v2");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("isDisabled", !ctx_r0.paramForm.get("academic_year").value)("academicYear", ctx_r0.paramForm.get("academic_year").value)("usingLocalStorage", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("academicYear", ctx_r0.paramForm.controls["academic_year"].value)("isDisabled", !ctx_r0.paramForm.controls["school_location_id"].value)("schoolLevelId", ctx_r0.paramForm.controls["school_level_id"].value)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](11, 15, "other.menu_admission.test_schedule.add.all_registration_batch"))("isUsedForRead", true)("schoolLocationId", ctx_r0.paramForm.controls["school_location_id"].value);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r0.paramForm.controls["academic_year"].value);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r0.paramForm.controls["academic_year"].value && ctx_r0.paramForm.controls["school_location_id"].value && ctx_r0.rows);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", !ctx_r0.paramForm.controls["academic_year"].value || !ctx_r0.paramForm.controls["school_location_id"].value);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r0.paramForm.controls["academic_year"].value && ctx_r0.paramForm.controls["school_location_id"].value);
} }
function DiscountApprovalV2Component_ng_template_2_div_9_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "div", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](1, "div", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](2, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r46 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](4, 1, ctx_r46.error.no_data_found));
} }
function DiscountApprovalV2Component_ng_template_2_ng_container_32_tr_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "tr");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](1, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](3, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](5, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](6, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](8, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](9, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](11, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](12, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](13);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](14, "date");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
} if (rf & 2) {
    const feeRelation_r53 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](feeRelation_r53.fee_name);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"]("Rp.", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](5, 5, feeRelation_r53.before_discount), "");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"]("Rp.", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](8, 7, feeRelation_r53.fee_amount), "");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"]("Rp.", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](11, 9, feeRelation_r53.payment), "");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind2"](14, 11, feeRelation_r53.due_date, "dd LLLL yyyy"));
} }
function DiscountApprovalV2Component_ng_template_2_ng_container_32_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](1, DiscountApprovalV2Component_ng_template_2_ng_container_32_tr_1_Template, 15, 14, "tr", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r47 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngForOf", ctx_r47.feeRelations);
} }
function DiscountApprovalV2Component_ng_template_2_tr_33_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "tr");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](1, "td", 55);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](3, 1, "No Data"));
} }
function DiscountApprovalV2Component_ng_template_2_tfoot_34_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "tfoot", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](1, "tr");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](2, "td", 56);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](3, "div", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](4, "div", 57);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](6, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](7, "div", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](8, ":");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](9, "div", 58);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](11, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r49 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](6, 2, "Total Remaining"));
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"]("Rp.", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](11, 4, ctx_r49.totalRemaining), "");
} }
function DiscountApprovalV2Component_ng_template_2_button_36_Template(rf, ctx) { if (rf & 1) {
    const _r56 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "button", 59);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("click", function DiscountApprovalV2Component_ng_template_2_button_36_Template_button_click_0_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r56); const ctx_r55 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](2); return ctx_r55.candidateApproval(false, ctx_r55.candidateId); });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r50 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("disabled", ctx_r50.loading.save_approval)("nbSpinner", ctx_r50.loading.save_approval);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](2, 3, "other.menu_admission.candidate.list.discount_approval.reject"), " ");
} }
function DiscountApprovalV2Component_ng_template_2_button_37_Template(rf, ctx) { if (rf & 1) {
    const _r58 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "button", 60);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("click", function DiscountApprovalV2Component_ng_template_2_button_37_Template_button_click_0_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r58); const ctx_r57 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](2); return ctx_r57.candidateApproval(true, ctx_r57.candidateId); });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r51 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("disabled", ctx_r51.loading.save_approval)("nbSpinner", ctx_r51.loading.save_approval);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](2, 3, "other.menu_admission.candidate.list.discount_approval.approve"), " ");
} }
function DiscountApprovalV2Component_ng_template_2_Template(rf, ctx) { if (rf & 1) {
    const _r60 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "div", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](1, "h5", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](4, "button", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("click", function DiscountApprovalV2Component_ng_template_2_Template_button_click_4_listener() { const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r60); const d_r45 = restoredCtx.dismiss; return d_r45("dismiss"); });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](5, "span", 46);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](6, "\u00D7");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](8, "div", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](9, DiscountApprovalV2Component_ng_template_2_div_9_Template, 5, 3, "div", 48);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](10, "div", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](11, "div", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](12, "div", 49);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](13, "table", 50);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](14, "thead", 51);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](15, "tr");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](16, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](17);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](18, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](19, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](20);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](21, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](22, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](23);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](24, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](25, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](26);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](27, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](28, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](29);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](30, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](31, "tbody", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](32, DiscountApprovalV2Component_ng_template_2_ng_container_32_Template, 2, 1, "ng-container", 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](33, DiscountApprovalV2Component_ng_template_2_tr_33_Template, 4, 3, "tr", 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](34, DiscountApprovalV2Component_ng_template_2_tfoot_34_Template, 12, 6, "tfoot", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](35, "div", 52);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](36, DiscountApprovalV2Component_ng_template_2_button_36_Template, 3, 5, "button", 53);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](37, DiscountApprovalV2Component_ng_template_2_button_37_Template, 3, 5, "button", 54);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](3, 12, "other.menu_admission.candidate.list.discount_approval.detail_discount"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", !ctx_r2.loading.relation && !ctx_r2.feeRelations);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](18, 14, "other.menu_admission.candidate.list.completed.name_of_payment"));
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](21, 16, "other.menu_admission.candidate.list.completed.amount"));
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](24, 18, "other.menu_admission.mapping_discount.amount_after_discount"));
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](27, 20, "other.menu_admission.candidate.list.completed.payment"));
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](30, 22, "other.menu_admission.candidate.list.completed.due_date"));
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r2.feeRelations);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", !ctx_r2.feeRelations);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r2.feeRelations);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r2.authService.userPermission[ctx_r2.permissions.approve]);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r2.authService.userPermission[ctx_r2.permissions.approve]);
} }
class DiscountApprovalV2Component {
    constructor(router, route, authService, admissionService, financeService, translate, toastr, ref, modal) {
        this.router = router;
        this.route = route;
        this.authService = authService;
        this.admissionService = admissionService;
        this.financeService = financeService;
        this.translate = translate;
        this.toastr = toastr;
        this.ref = ref;
        this.modal = modal;
        this.pageParam = new _core_data_page__WEBPACK_IMPORTED_MODULE_2__.PageParam({
            sorts: [
                { prop: 'school_location_name', dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_15__.SortDirection.asc },
                { prop: 'username', dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_15__.SortDirection.asc },
                { prop: 'candidate_name', dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_15__.SortDirection.asc },
                { prop: 'gender', dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_15__.SortDirection.asc },
                { prop: 'date_of_birth', dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_15__.SortDirection.asc },
                { prop: 'current_status', dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_15__.SortDirection.asc },
                { prop: 'participant_category', dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_15__.SortDirection.asc },
            ],
        });
        this.columns = [
            { prop: 'school_location_name', header: 'other.menu_admission.test_score.school_level', sortable: true },
            { prop: 'username', header: 'Username', sortable: true },
            {
                prop: 'candidate_id',
                header: 'other.menu_admission.candidate.list.registration.candidate_name',
                sortable: true,
            },
            { prop: 'total_remaining', header: 'other.menu_admission.candidate.list.all_candidate.total_fee', sortable: true },
            {
                prop: 'total_remaining_before_discount',
                header: 'other.menu_admission.candidate.list.all_candidate.total_fee_before_discount',
                sortable: true,
            },
        ];
        this.loading = {
            candidateList: false,
            discountList: [],
            submit: false,
            relation: false,
            save_discount: [],
            save_approval: false,
        };
        this.subscriber = {
            discount_list: null,
            submit: null,
            relation: null,
        };
        this.error = {
            academic_year: 'Please select Academic Year',
            no_data_found: 'No Data Found!',
            list: null,
        };
        this.permissions = {
            view: _core_data_permissions__WEBPACK_IMPORTED_MODULE_0__.PERMISSION_ADMISSION_DISCOUNT_APPROVAL_VIEW,
            approve: _core_data_permissions__WEBPACK_IMPORTED_MODULE_0__.PERMISSION_ADMISSION_DISCOUNT_APPROVAL_APPROVE,
        };
        this.search = new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(null);
        this.rows = [];
        this.currentPage = 1;
        this.open = false;
        this.candidateId = null;
        this.feeRelations = [];
        this.totalRemaining = 0;
        this.isCompleted = false;
        this.isTotallyPaid = false;
        this.editing = false;
        this.discountCandidate = null;
        this.summary = false;
        this.selectedCandidates = [];
    }
    ngOnInit() {
        this.initParamForm();
        this.filter();
    }
    ngOnDestroy() {
        this.modal.dismissAll();
    }
    filter() {
        if (this.searchSubscription) {
            this.searchSubscription.unsubscribe();
        }
        this.searchSubscription =
            this
                .search
                .valueChanges
                .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_17__.debounceTime)(1000))
                .subscribe(res => {
                this.setPage(null, true);
            });
    }
    initParamForm() {
        this.paramForm = new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormGroup({
            academic_year: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(null),
            school_level_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(null),
            school_level_name: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(null),
            school_location_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(null),
            school_location_name: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(null),
            batch_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(null),
            batch_name: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(null),
            search: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(null),
        });
    }
    onChangeAcademicYear(item) {
        this.paramForm.controls['academic_year'].setValue(item ? item.academic_year_val : null);
        this.paramForm.controls['school_location_id'].setValue(null);
        this.paramForm.controls['school_location_name'].setValue(null);
        this.paramForm.controls['school_level_id'].setValue(null);
        this.paramForm.controls['school_level_name'].setValue(null);
        this.paramForm.controls['batch_id'].setValue(null);
        this.paramForm.controls['batch_name'].setValue(null);
    }
    onChangeSchoolLevelAndLocation(item) {
        this.paramForm.controls['school_location_id'].markAsTouched();
        this.paramForm.controls['school_location_id'].setValue(item ? item.school_location_id : null);
        this.paramForm.controls['school_location_name'].setValue(item ? item.school_location_name : null);
        this.paramForm.controls['school_level_id'].markAsTouched();
        this.paramForm.controls['school_level_id'].setValue(item ? item.school_level_id : null);
        this.paramForm.controls['school_level_name'].setValue(item ? item.school_level_name : null);
        this.paramForm.controls['batch_id'].setValue(null);
        this.paramForm.controls['batch_name'].setValue(null);
        this.setPage(null, true);
    }
    onChangeBatch(item) {
        this.paramForm.controls['batch_id'].setValue(item ? item.batch_id : null);
        this.paramForm.controls['batch_name'].setValue(item ? item.batch_name : null);
        this.setPage(null, true);
    }
    getCandidateListV2() {
        return this.admissionService.candidateListV2(Object.assign(Object.assign({}, _core_data_page__WEBPACK_IMPORTED_MODULE_2__.PageParam.encode(this.pageParam)), { search: this.search.value, academic_year: this.paramForm.value.academic_year, school_location_id: this.paramForm.value.school_location_id, school_level_id: this.paramForm.value.school_level_id, batch_id: this.paramForm.value.batch_id, step: 'Discount Approval' }))
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_18__.map)(i => {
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
                this.error.list = i.message;
                this.toastr.danger(i.message, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error);
            }
        }));
    }
    onSort(event) {
        if (!event) {
            return;
        }
        this.pageParam.sorts = [
            { prop: event.prop, dir: event.dir === _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_15__.SortDirection.desc ? _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_15__.SortDirection.desc : _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_15__.SortDirection.asc },
        ];
        this.setPage(1, true);
    }
    setPage(pageNumber = 1, reset = false) {
        pageNumber = reset ? 1 : (pageNumber || this.currentPage || 1);
        if (!this.paramForm.controls['academic_year'].value && !this.paramForm.controls['school_location_id'].value) {
            return;
        }
        if (reset) {
            this.pageParam.resetPage(50);
            this.rows = [];
            this.currentPage = 1;
            this.selectedCandidates = [];
        }
        this.currentPage = pageNumber;
        this.pageParam.page_number = pageNumber - 1;
        this.pageParam.size = 50;
        this.pageParam.offset = (pageNumber - 1) * 20;
        this.loading.candidateList = true;
        this.ref.detectChanges();
        this.getCandidateListV2()
            .subscribe(pagedData => {
            if (!pagedData) {
                this.loading.candidateList = false;
                this.ref.detectChanges();
                return;
            }
            // update total count
            this.pageParam.total_elements = pagedData.page.total_elements;
            // replace rows with current page data
            this.rows = pagedData.data || [];
            this.loading.candidateList = false;
            // detect changes
            this.ref.detectChanges();
            this.scrollTableToTop();
        }, error => {
            this.loading.candidateList = false;
            // detect changes
            this.ref.detectChanges();
        });
    }
    openModal() {
        this.open = !this.open;
    }
    closeModal(item) {
        this.open = !item;
    }
    onDetailCandidate(row) {
        this.router.navigate([`./information-v2/${row.candidate_id}/profile`], { relativeTo: this.route });
    }
    close() {
        this.modal.dismissAll();
    }
    getCandidateFeeRelationV2(row, edit = false) {
        this.editing = edit;
        if (this.subscriber.relation) {
            this.subscriber.relation.unsubscribe();
        }
        this.candidateId = row.candidate_id;
        this.discountCandidate = row;
        this.loading.relation = true;
        this.subscriber.relation =
            this
                .admissionService
                .candidateFeeRelationV2(this.candidateId, { discount: true, discount_approval: true })
                .subscribe(res => {
                var _a, _b, _c, _d;
                if (res.status) {
                    this.feeRelations = ((_a = res.data) === null || _a === void 0 ? void 0 : _a.fees) || [];
                    this.isCompleted = ((_b = res.data) === null || _b === void 0 ? void 0 : _b.is_completed) || false;
                    this.totalRemaining = ((_c = res.data) === null || _c === void 0 ? void 0 : _c.total_remaining) || 0;
                    this.feeRelations.forEach(item => {
                        item.payment = item.fee_amount - item.remaining;
                    });
                    if (((_d = res.data) === null || _d === void 0 ? void 0 : _d.total_remaining) < 1) {
                        this.isTotallyPaid = true;
                    }
                    this.modalRef = this.modal.open(this.modalTableShowFeeRelation, {
                        ariaLabelledBy: 'modal-basic-title',
                        keyboard: false,
                        backdrop: 'static',
                        fullscreen: true,
                        centered: true,
                        size: 'xl',
                    });
                }
                else {
                    this.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error);
                }
                this.loading.relation = false;
                this.ref.detectChanges();
            }, err => {
                this.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error);
                this.loading.relation = false;
                this.ref.detectChanges();
            });
    }
    scrollTableToTop() {
        (0,_core_utils_scroll_layout__WEBPACK_IMPORTED_MODULE_3__.scrollLayoutToTop)();
    }
    onSelectCandidate(row, checked) {
        if (checked) {
            if (!this.isCandidateSelected(row.candidate_id)) {
                this.selectedCandidates.push(row);
            }
        }
        else {
            this.selectedCandidates = this.selectedCandidates.filter((candidate) => typeof candidate !== 'object' || +candidate.candidate_id !== +row.candidate_id);
        }
    }
    isCandidateSelected(candidateId) {
        return this.selectedCandidates.some((candidate) => (typeof candidate === 'object' && +candidate.candidate_id === +candidateId) || +candidate === +candidateId);
    }
    isAllPageSelected() {
        return this.rows.length > 0 && this.rows.every((row) => this.isCandidateSelected(row.candidate_id));
    }
    onSelectAllCurrentPage(checked) {
        if (checked) {
            this.rows.forEach((row) => {
                if (!this.isCandidateSelected(row.candidate_id)) {
                    this.selectedCandidates.push(row);
                }
            });
        }
        else {
            this.selectedCandidates = this.selectedCandidates.filter((candidate) => typeof candidate !== 'object' ||
                !this.rows.some((row) => +row.candidate_id === +candidate.candidate_id));
        }
    }
    candidateApproval(approval, candidateId = null) {
        this.loading.save_approval = true;
        if (candidateId) {
            this.selectedCandidates = [];
            this.selectedCandidates.push(candidateId);
        }
        this.admissionService.candidateFeeDiscountApprovalV2({
            candidate_ids: candidateId ? this.selectedCandidates : this.selectedCandidates.map(candidate => candidate.candidate_id),
            school_location_id: this.paramForm.controls['school_location_id'].value,
            approval: approval,
        }).subscribe(response => {
            if (response.status) {
                this.toastr.success(_core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.success.data_saved, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.success.success);
                this.modal.dismissAll();
                this.setPage(null, true);
            }
            this.loading.save_approval = false;
            this.ref.detectChanges();
        }, error => {
            this.loading.save_approval = false;
            this.error.list = error.message;
            this.toastr.danger(error.message, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error);
            this.ref.detectChanges();
        });
    }
}
DiscountApprovalV2Component.ɵfac = function DiscountApprovalV2Component_Factory(t) { return new (t || DiscountApprovalV2Component)(_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_19__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_19__.ActivatedRoute), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdirectiveInject"](_core_api_auth_service__WEBPACK_IMPORTED_MODULE_4__.AuthService), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdirectiveInject"](_core_api_admission_service__WEBPACK_IMPORTED_MODULE_5__.AdmissionService), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdirectiveInject"](_core_api_finance_service__WEBPACK_IMPORTED_MODULE_6__.FinanceService), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdirectiveInject"](_ngx_translate_core__WEBPACK_IMPORTED_MODULE_20__.TranslateService), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_21__.NbToastrService), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_14__.ChangeDetectorRef), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdirectiveInject"](_ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_22__.NgbModal)); };
DiscountApprovalV2Component.ɵcmp = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdefineComponent"]({ type: DiscountApprovalV2Component, selectors: [["skr-discount-approval-v2"]], viewQuery: function DiscountApprovalV2Component_Query(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵviewQuery"](_c0, 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵviewQuery"](_c1, 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵviewQuery"](_c2, 5);
    } if (rf & 2) {
        let _t;
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵloadQuery"]()) && (ctx.dataTable = _t.first);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵloadQuery"]()) && (ctx.modalTableAddDiscount = _t.first);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵloadQuery"]()) && (ctx.modalTableShowFeeRelation = _t.first);
    } }, decls: 4, vars: 9, consts: [[4, "ngIf"], ["step", "Discount", 3, "academicYear", "batchId", "batchName", "open", "schoolLevelId", "schoolLevelName", "schoolLocationId", "schoolLocationName", "close"], ["modalTableShowFeeRelation", ""], [1, "col-md-12", "mt-3"], [1, "row"], [3, "formGroup"], [1, "col-md-3", "mb-3", "pl-0"], [3, "tag", "academicYearChanged"], [3, "isDisabled", "academicYear", "usingLocalStorage", "schoolLevelAndLocationChanged"], [3, "academicYear", "isDisabled", "schoolLevelId", "placeholder", "isUsedForRead", "schoolLocationId", "batchChanged"], ["class", "col-md-3 mb-3 pl-0", 4, "ngIf"], ["class", "row mt-3", 4, "ngIf"], [1, "align-self-lg-end"], ["type", "text", "f", "", "fullWidth", "", "nbInput", "", 3, "formControl", "placeholder"], ["nbSuffix", "", "nbButton", "", "ghost", ""], ["pack", "eva", 3, "icon"], [1, "row", "mt-3"], [1, "col-md-1"], ["nbButton", "", "fullWidth", "", "status", "danger", "size", "small", "class", "mr-2", 3, "disabled", "nbSpinner", "click", 4, "ngIf"], ["nbButton", "", "fullWidth", "", "status", "success", "size", "small", 3, "disabled", "nbSpinner", "click", 4, "ngIf"], ["nbButton", "", "fullWidth", "", "status", "danger", "size", "small", 1, "mr-2", 3, "disabled", "nbSpinner", "click"], ["nbButton", "", "fullWidth", "", "status", "success", "size", "small", 3, "disabled", "nbSpinner", "click"], [1, "col-md-12"], ["status", "warning", 3, "textContent"], [1, "skr-data-table", "mt-3"], ["dataTable", ""], [3, "show"], [1, "table-responsive"], [1, "table", "table-bordered", "table-sm"], [1, "text-center", "thead-dark", "text-nowrap"], [3, "skrSortableColumn", "pageParam", "sortable", "sort", 4, "ngFor", "ngForOf"], [4, "ngFor", "ngForOf"], [3, "currentPage", "totalElements", "pageSize", "pageChange"], ["type", "checkbox", 1, "form-check-input", "position-static", 3, "checked", "change"], [3, "skrSortableColumn", "pageParam", "sort"], ["colHeader", "skrSortableColumn"], ["class", "skr-sort-icon", 3, "asc", "desc", 4, "ngIf"], [1, "skr-sort-icon"], ["class", "text-center", 4, "ngIf"], [1, "font-weight-bold", "cursor-pointer", 3, "click"], [1, "text-center"], ["nbButton", "", "status", "success", "size", "small", 3, "click"], [1, "text-center", "text-muted", "py-4"], [1, "modal-header"], [1, "modal-title"], ["aria-label", "Close", "type", "button", 1, "close", 3, "click"], ["aria-hidden", "true"], [1, "modal-body"], ["class", "row", 4, "ngIf"], [1, "table-responsive", "overflow-hidden"], [1, "table", "table-bordered"], [1, "text-center", "thead-dark"], [1, "modal-footer", "d-flex", "justify-content-end"], ["nbButton", "", "status", "danger", "class", "mr-2", 3, "disabled", "nbSpinner", "click", 4, "ngIf"], ["nbButton", "", "status", "success", 3, "disabled", "nbSpinner", "click", 4, "ngIf"], ["colspan", "6", 1, "font-weight-bold"], ["colspan", "6"], [1, "col-md-3"], [1, "col-md-2"], ["nbButton", "", "status", "danger", 1, "mr-2", 3, "disabled", "nbSpinner", "click"], ["nbButton", "", "status", "success", 3, "disabled", "nbSpinner", "click"]], template: function DiscountApprovalV2Component_Template(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](0, DiscountApprovalV2Component_nb_card_0_Template, 16, 17, "nb-card", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](1, "skr-admission-candidate-export-excel", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("close", function DiscountApprovalV2Component_Template_skr_admission_candidate_export_excel_close_1_listener($event) { return ctx.closeModal($event); });
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](2, DiscountApprovalV2Component_ng_template_2_Template, 38, 24, "ng-template", null, 2, _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplateRefExtractor"]);
    } if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx.authService.userPermission[ctx.permissions.view]);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("academicYear", ctx.paramForm.get("academic_year").value)("batchId", ctx.paramForm.get("batch_id").value)("batchName", ctx.paramForm.get("batch_name").value)("open", ctx.open)("schoolLevelId", ctx.paramForm.get("school_level_id").value)("schoolLevelName", ctx.paramForm.get("school_location_name").value)("schoolLocationId", ctx.paramForm.get("school_location_id").value)("schoolLocationName", ctx.paramForm.get("school_location_name").value);
    } }, directives: [_angular_common__WEBPACK_IMPORTED_MODULE_23__.NgIf, _core_components_admission_candidate_export_excel_admission_candidate_export_excel_component__WEBPACK_IMPORTED_MODULE_7__.AdmissionCandidateExportExcelComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_21__.NbCardComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_21__.NbCardBodyComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormGroupDirective, _theme_components_select_options_academic_year_academic_year_component__WEBPACK_IMPORTED_MODULE_8__.AcademicYearComponent, _theme_components_select_options_school_level_and_location_filtered_school_level_and_location_filtered_component__WEBPACK_IMPORTED_MODULE_9__.SchoolLevelAndLocationFilteredComponent, _core_components_select_batch_select_batch_component__WEBPACK_IMPORTED_MODULE_10__.SelectBatchComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_21__.NbFormFieldComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_21__.NbInputDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControlDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_21__.NbButtonComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_21__.NbSuffixDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_21__.NbIconComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_21__.NbSpinnerDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_21__.NbAlertComponent, _theme_components_status_loading_status_loading_component__WEBPACK_IMPORTED_MODULE_11__.StatusLoadingComponent, _angular_common__WEBPACK_IMPORTED_MODULE_23__.NgForOf, _theme_components_pagination_pagination_component__WEBPACK_IMPORTED_MODULE_12__.PaginationComponent, _theme_directives_sortable_column_directive__WEBPACK_IMPORTED_MODULE_13__.SortableColumnDirective], pipes: [_ngx_translate_core__WEBPACK_IMPORTED_MODULE_20__.TranslatePipe, _angular_common__WEBPACK_IMPORTED_MODULE_23__.DecimalPipe, _angular_common__WEBPACK_IMPORTED_MODULE_23__.DatePipe], styles: ["ngx-datatable[_ngcontent-%COMP%] {\n  min-height: 10rem;\n  height: calc(100vh - 4 * 5.3rem);\n}\n\n.ngx-datatable.scroll-vertical[_ngcontent-%COMP%]   .datatable-body[_ngcontent-%COMP%] {\n  overflow-x: hidden;\n}\n\n.ngx-datatable.fixed-header[_ngcontent-%COMP%]   .datatable-header[_ngcontent-%COMP%]   .datatable-header-inner[_ngcontent-%COMP%]   .datatable-header-cell[_ngcontent-%COMP%] {\n  overflow: hidden !important;\n  text-overflow: ellipsis !important;\n  white-space: normal !important;\n  text-align: center !important;\n  vertical-align: middle !important;\n}"], changeDetection: 0 });


/***/ }),

/***/ 87534:
/*!*******************************************************************************************!*\
  !*** ./src/app/pages/admission/discount/discount-approval/discount-approval.component.ts ***!
  \*******************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "DiscountApprovalComponent": function() { return /* binding */ DiscountApprovalComponent; }
/* harmony export */ });
/* harmony import */ var _core_data_permissions__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../@core/data/permissions */ 19414);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @angular/forms */ 93324);
/* harmony import */ var _core_data_code__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../@core/data/code */ 93605);
/* harmony import */ var _core_data_page__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../@core/data/page */ 63784);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! rxjs/operators */ 37299);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! rxjs/operators */ 88561);
/* harmony import */ var _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @swimlane/ngx-datatable */ 85297);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/core */ 42741);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @angular/router */ 29535);
/* harmony import */ var _core_api_auth_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../@core/api/auth.service */ 20586);
/* harmony import */ var _core_api_admission_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../../@core/api/admission.service */ 78891);
/* harmony import */ var _core_api_finance_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../../@core/api/finance.service */ 27735);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @ngx-translate/core */ 81633);
/* harmony import */ var _nebular_theme__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @nebular/theme */ 53881);
/* harmony import */ var _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @ng-bootstrap/ng-bootstrap */ 72075);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @angular/common */ 16274);
/* harmony import */ var _core_components_admission_candidate_export_excel_admission_candidate_export_excel_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../../../@core/components/admission-candidate-export-excel/admission-candidate-export-excel.component */ 86770);
/* harmony import */ var _theme_components_select_options_academic_year_academic_year_component__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../../../@theme/components/select-options/academic-year/academic-year.component */ 51266);
/* harmony import */ var _theme_components_select_options_school_level_and_location_filtered_school_level_and_location_filtered_component__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../../../@theme/components/select-options/school-level-and-location-filtered/school-level-and-location-filtered.component */ 23414);
/* harmony import */ var _core_components_select_batch_select_batch_component__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../../../@core/components/select-batch/select-batch.component */ 35860);





















const _c0 = ["tableCandidateList"];
const _c1 = ["modalTableAddDiscount"];
const _c2 = ["modalTableShowFeeRelation"];
function DiscountApprovalComponent_nb_card_0_div_12_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "div", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](1, "nb-form-field", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](2, "input", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](4, "button", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](5, "nb-icon", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](3, 4, "other.menu_admission.batch.list.search"));
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("formControl", ctx_r3.search);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("icon", "search-outline");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵattribute"]("aria-label", "search data  ");
} }
function DiscountApprovalComponent_nb_card_0_div_13_button_2_Template(rf, ctx) { if (rf & 1) {
    const _r10 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "button", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("click", function DiscountApprovalComponent_nb_card_0_div_13_button_2_Template_button_click_0_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r10); const ctx_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](3); return ctx_r9.candidateApproval(false); });
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("disabled", ctx_r7.loading.save_approval || !(ctx_r7.rows[0] == null ? null : ctx_r7.rows[0].allow_approval) || ctx_r7.selectedCandidates.length === 0)("nbSpinner", ctx_r7.loading.save_approval);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](2, 3, "other.menu_admission.candidate.list.discount_approval.reject"), " ");
} }
function DiscountApprovalComponent_nb_card_0_div_13_button_4_Template(rf, ctx) { if (rf & 1) {
    const _r12 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "button", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("click", function DiscountApprovalComponent_nb_card_0_div_13_button_4_Template_button_click_0_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r12); const ctx_r11 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](3); return ctx_r11.candidateApproval(true); });
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r8 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("disabled", ctx_r8.loading.save_approval || !(ctx_r8.rows[0] == null ? null : ctx_r8.rows[0].allow_approval) || ctx_r8.selectedCandidates.length === 0)("nbSpinner", ctx_r8.loading.save_approval);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](2, 3, "other.menu_admission.candidate.list.discount_approval.approve"), " ");
} }
function DiscountApprovalComponent_nb_card_0_div_13_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "div", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](1, "div", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](2, DiscountApprovalComponent_nb_card_0_div_13_button_2_Template, 3, 5, "button", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](3, "div", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](4, DiscountApprovalComponent_nb_card_0_div_13_button_4_Template, 3, 5, "button", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", ctx_r4.authService.userPermission[ctx_r4.permissions.approve]);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", ctx_r4.authService.userPermission[ctx_r4.permissions.approve]);
} }
function DiscountApprovalComponent_nb_card_0_div_14_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "div", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](1, "div", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](2, "nb-alert", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("textContent", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](3, 1, "other.menu_admission.discount_approval.academic_year_school_location_validation"));
} }
function DiscountApprovalComponent_nb_card_0_ng_container_15_ng_container_1_ng_template_5_Template(rf, ctx) { }
function DiscountApprovalComponent_nb_card_0_ng_container_15_ng_container_1_ng_template_8_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](0);
} if (rf & 2) {
    const value_r23 = ctx.value;
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"](" ", value_r23, " ");
} }
function DiscountApprovalComponent_nb_card_0_ng_container_15_ng_container_1_ng_template_10_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](0);
} if (rf & 2) {
    const value_r24 = ctx.value;
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"](" ", value_r24, " ");
} }
function DiscountApprovalComponent_nb_card_0_ng_container_15_ng_container_1_ng_template_13_Template(rf, ctx) { if (rf & 1) {
    const _r28 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "span", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("click", function DiscountApprovalComponent_nb_card_0_ng_container_15_ng_container_1_ng_template_13_Template_span_click_0_listener() { const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r28); const row_r26 = restoredCtx.row; const ctx_r27 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](4); return ctx_r27.onDetailCandidate(row_r26); });
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
} if (rf & 2) {
    const index_r25 = ctx.rowIndex;
    const ctx_r18 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"](" ", ctx_r18.rows[index_r25].candidate_name, " ");
} }
function DiscountApprovalComponent_nb_card_0_ng_container_15_ng_container_1_ng_template_16_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](2, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
} if (rf & 2) {
    const value_r29 = ctx.value;
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"]("Rp.", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](2, 1, value_r29), "");
} }
function DiscountApprovalComponent_nb_card_0_ng_container_15_ng_container_1_ng_template_19_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](2, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
} if (rf & 2) {
    const value_r30 = ctx.value;
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"]("Rp.", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](2, 1, value_r30), "");
} }
function DiscountApprovalComponent_nb_card_0_ng_container_15_ng_container_1_ng_template_22_ng_container_0_Template(rf, ctx) { if (rf & 1) {
    const _r36 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](1, "button", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("click", function DiscountApprovalComponent_nb_card_0_ng_container_15_ng_container_1_ng_template_22_ng_container_0_Template_button_click_1_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r36); const row_r31 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]().row; const ctx_r34 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](4); return ctx_r34.getCandidateFeeRelation(row_r31); });
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](3, 1, "other.menu_admission.candidate.list.discount_approval.detail"), " ");
} }
function DiscountApprovalComponent_nb_card_0_ng_container_15_ng_container_1_ng_template_22_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](0, DiscountApprovalComponent_nb_card_0_ng_container_15_ng_container_1_ng_template_22_ng_container_0_Template, 4, 3, "ng-container", 0);
} if (rf & 2) {
    const row_r31 = ctx.row;
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", row_r31.allow_approval);
} }
function DiscountApprovalComponent_nb_card_0_ng_container_15_ng_container_1_Template(rf, ctx) { if (rf & 1) {
    const _r38 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](1, "ngx-datatable", 24, 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("select", function DiscountApprovalComponent_nb_card_0_ng_container_15_ng_container_1_Template_ngx_datatable_select_1_listener($event) { _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r38); const ctx_r37 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](3); return ctx_r37.onSelectCandidate($event); })("sort", function DiscountApprovalComponent_nb_card_0_ng_container_15_ng_container_1_Template_ngx_datatable_sort_1_listener($event) { _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r38); const ctx_r39 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](3); return ctx_r39.setPageSort($event); })("page", function DiscountApprovalComponent_nb_card_0_ng_container_15_ng_container_1_Template_ngx_datatable_page_1_listener($event) { _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r38); const ctx_r40 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](3); return ctx_r40.setPage($event); });
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](3, " Column Templates ");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](4, "ngx-datatable-column", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](5, DiscountApprovalComponent_nb_card_0_ng_container_15_ng_container_1_ng_template_5_Template, 0, 0, "ng-template", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](6, "ngx-datatable-column", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](7, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](8, DiscountApprovalComponent_nb_card_0_ng_container_15_ng_container_1_ng_template_8_Template, 1, 1, "ng-template", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](9, "ngx-datatable-column", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](10, DiscountApprovalComponent_nb_card_0_ng_container_15_ng_container_1_ng_template_10_Template, 1, 1, "ng-template", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](11, "ngx-datatable-column", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](12, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](13, DiscountApprovalComponent_nb_card_0_ng_container_15_ng_container_1_ng_template_13_Template, 2, 1, "ng-template", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](14, "ngx-datatable-column", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](15, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](16, DiscountApprovalComponent_nb_card_0_ng_container_15_ng_container_1_ng_template_16_Template, 3, 3, "ng-template", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](17, "ngx-datatable-column", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](18, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](19, DiscountApprovalComponent_nb_card_0_ng_container_15_ng_container_1_ng_template_19_Template, 3, 3, "ng-template", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](20, "ngx-datatable-column", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](21, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](22, DiscountApprovalComponent_nb_card_0_ng_container_15_ng_container_1_ng_template_22_Template, 1, 1, "ng-template", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("rows", ctx_r13.rows)("selectAllRowsOnPage", false)("selected", ctx_r13.selectedCandidates)("selectionType", "checkbox")("loadingIndicator", ctx_r13.loading.candidateList)("headerHeight", 40)("scrollbarV", true)("scrollbarH", true)("footerHeight", 30)("rowHeight", 40)("externalPaging", true)("externalSorting", true)("sortType", ctx_r13.sortType.multi)("count", ctx_r13.pageParam.total_elements)("offset", ctx_r13.pageParam.page_number)("sorts", ctx_r13.pageParam.sorts);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("checkboxable", !!(ctx_r13.rows[0] == null ? null : ctx_r13.rows[0].allow_approval))("headerCheckboxable", !!(ctx_r13.rows[0] == null ? null : ctx_r13.rows[0].allow_approval))("maxWidth", 35)("flexGrow", 0.3)("sortable", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpropertyInterpolate"]("name", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](7, 38, "other.menu_admission.test_score.school_level"));
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("flexGrow", 1)("sortable", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("flexGrow", 1)("sortable", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpropertyInterpolate"]("name", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](12, 40, "other.menu_admission.candidate.list.registration.candidate_name"));
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("flexGrow", 1)("sortable", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpropertyInterpolate"]("name", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](15, 42, "other.menu_admission.candidate.list.all_candidate.total_fee"));
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("flexGrow", 1)("sortable", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpropertyInterpolate"]("name", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](18, 44, "other.menu_admission.candidate.list.all_candidate.total_fee_before_discount"));
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("flexGrow", 1)("sortable", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpropertyInterpolate"]("name", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](21, 46, "main.action"));
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("flexGrow", 1)("sortable", false);
} }
function DiscountApprovalComponent_nb_card_0_ng_container_15_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](1, DiscountApprovalComponent_nb_card_0_ng_container_15_ng_container_1_Template, 23, 48, "ng-container", 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", ctx_r6.rows);
} }
function DiscountApprovalComponent_nb_card_0_Template(rf, ctx) { if (rf & 1) {
    const _r42 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "nb-card");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](1, "nb-card-body");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](2, "div", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](3, "div", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementContainerStart"](4, 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](5, "div", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](6, "skr-select-academic-year", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("academicYearChanged", function DiscountApprovalComponent_nb_card_0_Template_skr_select_academic_year_academicYearChanged_6_listener($event) { _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r42); const ctx_r41 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](); return ctx_r41.onChangeAcademicYear($event); });
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](7, "div", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](8, "skr-select-school-level-and-location-filtered", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("schoolLevelAndLocationChanged", function DiscountApprovalComponent_nb_card_0_Template_skr_select_school_level_and_location_filtered_schoolLevelAndLocationChanged_8_listener($event) { _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r42); const ctx_r43 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](); return ctx_r43.onChangeSchoolLevelAndLocation($event); });
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](9, "div", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](10, "skr-select-batch", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("batchChanged", function DiscountApprovalComponent_nb_card_0_Template_skr_select_batch_batchChanged_10_listener($event) { _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r42); const ctx_r44 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](); return ctx_r44.onChangeBatch($event); });
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](11, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementContainerEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](12, DiscountApprovalComponent_nb_card_0_div_12_Template, 6, 6, "div", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](13, DiscountApprovalComponent_nb_card_0_div_13_Template, 5, 2, "div", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](14, DiscountApprovalComponent_nb_card_0_div_14_Template, 4, 3, "div", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](15, DiscountApprovalComponent_nb_card_0_ng_container_15_Template, 2, 1, "ng-container", 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("formGroup", ctx_r0.paramForm);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("isDisabled", !ctx_r0.paramForm.get("academic_year").value)("academicYear", ctx_r0.paramForm.get("academic_year").value)("usingLocalStorage", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("academicYear", ctx_r0.paramForm.controls["academic_year"].value)("isDisabled", !ctx_r0.paramForm.controls["school_location_id"].value)("schoolLevelId", ctx_r0.paramForm.controls["school_level_id"].value)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](11, 14, "other.menu_admission.test_schedule.add.all_registration_batch"))("isUsedForRead", true)("schoolLocationId", ctx_r0.paramForm.controls["school_location_id"].value);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", ctx_r0.paramForm.controls["academic_year"].value);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", ctx_r0.paramForm.controls["academic_year"].value && ctx_r0.paramForm.controls["school_location_id"].value && ctx_r0.rows);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", !ctx_r0.paramForm.controls["academic_year"].value || !ctx_r0.paramForm.controls["school_location_id"].value);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", ctx_r0.paramForm.controls["academic_year"].value && ctx_r0.paramForm.controls["school_location_id"].value);
} }
function DiscountApprovalComponent_ng_template_2_div_9_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "div", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](1, "div", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](2, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r47 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](4, 1, ctx_r47.error.no_data_found));
} }
function DiscountApprovalComponent_ng_template_2_ng_container_32_tr_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "tr");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](1, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](3, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](5, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](6, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](8, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](9, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](11, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](12, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](13);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](14, "date");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
} if (rf & 2) {
    const feeRelation_r54 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](feeRelation_r54.fee_name);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"]("Rp.", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](5, 5, feeRelation_r54.before_discount), "");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"]("Rp.", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](8, 7, feeRelation_r54.fee_amount), "");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"]("Rp.", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](11, 9, feeRelation_r54.payment), "");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind2"](14, 11, feeRelation_r54.due_date, "dd LLLL yyyy"));
} }
function DiscountApprovalComponent_ng_template_2_ng_container_32_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](1, DiscountApprovalComponent_ng_template_2_ng_container_32_tr_1_Template, 15, 14, "tr", 50);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r48 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngForOf", ctx_r48.feeRelations);
} }
function DiscountApprovalComponent_ng_template_2_tr_33_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "tr");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](1, "td", 51);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](3, 1, "No Data"));
} }
function DiscountApprovalComponent_ng_template_2_tfoot_34_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "tfoot", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](1, "tr");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](2, "td", 52);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](3, "div", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](4, "div", 53);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](6, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](7, "div", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](8, ":");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](9, "div", 54);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](11, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r50 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](6, 2, "Total Remaining"));
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"]("Rp.", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](11, 4, ctx_r50.totalRemaining), "");
} }
function DiscountApprovalComponent_ng_template_2_button_36_Template(rf, ctx) { if (rf & 1) {
    const _r57 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "button", 55);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("click", function DiscountApprovalComponent_ng_template_2_button_36_Template_button_click_0_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r57); const ctx_r56 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](2); return ctx_r56.candidateApproval(false, ctx_r56.candidateId); });
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r51 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("disabled", ctx_r51.loading.save_approval)("nbSpinner", ctx_r51.loading.save_approval);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](2, 3, "other.menu_admission.candidate.list.discount_approval.reject"), " ");
} }
function DiscountApprovalComponent_ng_template_2_button_37_Template(rf, ctx) { if (rf & 1) {
    const _r59 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "button", 56);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("click", function DiscountApprovalComponent_ng_template_2_button_37_Template_button_click_0_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r59); const ctx_r58 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](2); return ctx_r58.candidateApproval(true, ctx_r58.candidateId); });
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r52 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("disabled", ctx_r52.loading.save_approval)("nbSpinner", ctx_r52.loading.save_approval);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](2, 3, "other.menu_admission.candidate.list.discount_approval.approve"), " ");
} }
function DiscountApprovalComponent_ng_template_2_Template(rf, ctx) { if (rf & 1) {
    const _r61 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "div", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](1, "h5", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](4, "button", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("click", function DiscountApprovalComponent_ng_template_2_Template_button_click_4_listener() { const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r61); const d_r46 = restoredCtx.dismiss; return d_r46("dismiss"); });
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](5, "span", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](6, "\u00D7");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementContainerStart"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](8, "div", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](9, DiscountApprovalComponent_ng_template_2_div_9_Template, 5, 3, "div", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](10, "div", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](11, "div", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](12, "div", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](13, "table", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](14, "thead", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](15, "tr");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](16, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](17);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](18, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](19, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](20);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](21, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](22, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](23);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](24, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](25, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](26);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](27, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](28, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](29);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](30, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](31, "tbody", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](32, DiscountApprovalComponent_ng_template_2_ng_container_32_Template, 2, 1, "ng-container", 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](33, DiscountApprovalComponent_ng_template_2_tr_33_Template, 4, 3, "tr", 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](34, DiscountApprovalComponent_ng_template_2_tfoot_34_Template, 12, 6, "tfoot", 46);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementContainerEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](35, "div", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](36, DiscountApprovalComponent_ng_template_2_button_36_Template, 3, 5, "button", 48);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](37, DiscountApprovalComponent_ng_template_2_button_37_Template, 3, 5, "button", 49);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](3, 12, "other.menu_admission.candidate.list.discount_approval.detail_discount"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", !ctx_r2.loading.relation && !ctx_r2.feeRelations);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](18, 14, "other.menu_admission.candidate.list.completed.name_of_payment"));
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](21, 16, "other.menu_admission.candidate.list.completed.amount"));
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](24, 18, "other.menu_admission.mapping_discount.amount_after_discount"));
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](27, 20, "other.menu_admission.candidate.list.completed.payment"));
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](30, 22, "other.menu_admission.candidate.list.completed.due_date"));
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", ctx_r2.feeRelations);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", !ctx_r2.feeRelations);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", ctx_r2.feeRelations);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", ctx_r2.authService.userPermission[ctx_r2.permissions.approve]);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", ctx_r2.authService.userPermission[ctx_r2.permissions.approve]);
} }
class DiscountApprovalComponent {
    constructor(router, route, authService, admissionService, financeService, translate, toastr, ref, modal) {
        this.router = router;
        this.route = route;
        this.authService = authService;
        this.admissionService = admissionService;
        this.financeService = financeService;
        this.translate = translate;
        this.toastr = toastr;
        this.ref = ref;
        this.modal = modal;
        this.pageParam = new _core_data_page__WEBPACK_IMPORTED_MODULE_2__.PageParam({
            sorts: [
                { prop: 'school_location_name', dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_11__.SortDirection.asc },
                { prop: 'username', dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_11__.SortDirection.asc },
                { prop: 'candidate_name', dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_11__.SortDirection.asc },
                { prop: 'gender', dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_11__.SortDirection.asc },
                { prop: 'date_of_birth', dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_11__.SortDirection.asc },
                { prop: 'current_status', dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_11__.SortDirection.asc },
                { prop: 'participant_category', dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_11__.SortDirection.asc },
            ],
        });
        this.sortType = _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_11__.SortType;
        this.loading = {
            candidateList: false,
            discountList: [],
            submit: false,
            relation: false,
            save_discount: [],
            save_approval: false,
        };
        this.subscriber = {
            discount_list: null,
            submit: null,
            relation: null,
        };
        this.error = {
            academic_year: 'Please select Academic Year',
            no_data_found: 'No Data Found!',
            list: null,
        };
        this.permissions = {
            view: _core_data_permissions__WEBPACK_IMPORTED_MODULE_0__.PERMISSION_ADMISSION_DISCOUNT_APPROVAL_VIEW,
            approve: _core_data_permissions__WEBPACK_IMPORTED_MODULE_0__.PERMISSION_ADMISSION_DISCOUNT_APPROVAL_APPROVE,
        };
        this.search = new _angular_forms__WEBPACK_IMPORTED_MODULE_12__.FormControl(null);
        this.rows = [];
        this.cache = {};
        this.open = false;
        this.candidateId = null;
        this.feeRelations = [];
        this.totalRemaining = 0;
        this.isCompleted = false;
        this.isTotallyPaid = false;
        this.editing = false;
        this.discountCandidate = null;
        this.summary = false;
        this.selectedCandidates = [];
    }
    ngOnInit() {
        this.initParamForm();
        this.filter();
    }
    ngOnDestroy() {
        this.modal.dismissAll();
    }
    filter() {
        if (this.searchSubscription) {
            this.searchSubscription.unsubscribe();
        }
        this.searchSubscription =
            this
                .search
                .valueChanges
                .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_13__.debounceTime)(1000))
                .subscribe(res => {
                this.setPage(null, true);
            });
    }
    initParamForm() {
        this.paramForm = new _angular_forms__WEBPACK_IMPORTED_MODULE_12__.FormGroup({
            academic_year: new _angular_forms__WEBPACK_IMPORTED_MODULE_12__.FormControl(null),
            school_level_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_12__.FormControl(null),
            school_level_name: new _angular_forms__WEBPACK_IMPORTED_MODULE_12__.FormControl(null),
            school_location_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_12__.FormControl(null),
            school_location_name: new _angular_forms__WEBPACK_IMPORTED_MODULE_12__.FormControl(null),
            batch_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_12__.FormControl(null),
            batch_name: new _angular_forms__WEBPACK_IMPORTED_MODULE_12__.FormControl(null),
            search: new _angular_forms__WEBPACK_IMPORTED_MODULE_12__.FormControl(null),
        });
    }
    onChangeAcademicYear(item) {
        this.paramForm.controls['academic_year'].setValue(item ? item.academic_year_val : null);
        this.paramForm.controls['school_location_id'].setValue(null);
        this.paramForm.controls['school_location_name'].setValue(null);
        this.paramForm.controls['school_level_id'].setValue(null);
        this.paramForm.controls['school_level_name'].setValue(null);
        this.paramForm.controls['batch_id'].setValue(null);
        this.paramForm.controls['batch_name'].setValue(null);
    }
    onChangeSchoolLevelAndLocation(item) {
        this.paramForm.controls['school_location_id'].markAsTouched();
        this.paramForm.controls['school_location_id'].setValue(item ? item.school_location_id : null);
        this.paramForm.controls['school_location_name'].setValue(item ? item.school_location_name : null);
        this.paramForm.controls['school_level_id'].markAsTouched();
        this.paramForm.controls['school_level_id'].setValue(item ? item.school_level_id : null);
        this.paramForm.controls['school_level_name'].setValue(item ? item.school_level_name : null);
        this.paramForm.controls['batch_id'].setValue(null);
        this.paramForm.controls['batch_name'].setValue(null);
        this.setPage(null, true);
    }
    onChangeBatch(item) {
        this.paramForm.controls['batch_id'].setValue(item ? item.batch_id : null);
        this.paramForm.controls['batch_name'].setValue(item ? item.batch_name : null);
        this.setPage(null, true);
    }
    getCandidateList() {
        return this.admissionService.candidateList(Object.assign(Object.assign({}, _core_data_page__WEBPACK_IMPORTED_MODULE_2__.PageParam.encode(this.pageParam)), { search: this.search.value, academic_year: this.paramForm.value.academic_year, school_location_id: this.paramForm.value.school_location_id, school_level_id: this.paramForm.value.school_level_id, batch_id: this.paramForm.value.batch_id, step: 'Discount Approval' }))
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_14__.map)(i => {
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
                this.error.list = i.message;
                this.toastr.danger(i.message, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error);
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
        if (!this.paramForm.controls['academic_year'].value && !this.paramForm.controls['school_location_id'].value) {
            return;
        }
        if (reset) {
            // reset Page
            pageInfo = this.pageParam.resetPage(20);
            this.rows = [];
            this.cache = [];
            this.selectedCandidates = [];
        }
        // current page number is determined by last call to setPage
        this.pageParam.fromPageInfo(pageInfo);
        // don't load same data twice
        if (this.cache[this.pageParam.page_number]) {
            return;
        }
        this.cache[this.pageParam.page_number] = true;
        // counter of pages loading
        this.loading.candidateList = true;
        this.ref.detectChanges();
        this.getCandidateList()
            .subscribe(pagedData => {
            if (!pagedData) {
                this.loading.candidateList = false;
                this.ref.detectChanges();
                return;
            }
            // update total count
            this.pageParam.total_elements = pagedData.page.total_elements;
            // create array to store data if missing
            if (!this.rows || this.rows.length === 0) {
                // length should be total count
                this.rows = new Array(pagedData.page.total_elements || 0);
            }
            // calc starting index
            const start = pagedData.page.offset - pagedData.page.size;
            // add new items in correct position
            const rows = [...this.rows];
            // Insert new rows into correct position
            rows.splice(start, pagedData.page.size, ...pagedData.data);
            // Set rows to our new rows for display
            this.rows = rows;
            this.loading.candidateList = false;
            // detect changes
            this.ref.detectChanges();
        }, error => {
            this.loading.candidateList = false;
            // detect changes
            this.ref.detectChanges();
        });
    }
    openModal() {
        this.open = !this.open;
    }
    closeModal(item) {
        this.open = !item;
    }
    onDetailCandidate(row) {
        this.router.navigate([`./information/${row.candidate_id}/profile`], { relativeTo: this.route });
    }
    close() {
        this.modal.dismissAll();
    }
    getCandidateFeeRelation(row, edit = false) {
        this.editing = edit;
        if (this.subscriber.relation) {
            this.subscriber.relation.unsubscribe();
        }
        this.candidateId = row.candidate_id;
        this.discountCandidate = row;
        this.loading.relation = true;
        this.subscriber.relation =
            this
                .admissionService
                .candidateFeeRelation(this.candidateId, { discount: true, discount_approval: true })
                .subscribe(res => {
                var _a, _b, _c, _d;
                if (res.status) {
                    this.feeRelations = ((_a = res.data) === null || _a === void 0 ? void 0 : _a.fees) || [];
                    this.isCompleted = ((_b = res.data) === null || _b === void 0 ? void 0 : _b.is_completed) || false;
                    this.totalRemaining = ((_c = res.data) === null || _c === void 0 ? void 0 : _c.total_remaining) || 0;
                    this.feeRelations.forEach(item => {
                        item.payment = item.fee_amount - item.remaining;
                    });
                    if (((_d = res.data) === null || _d === void 0 ? void 0 : _d.total_remaining) < 1) {
                        this.isTotallyPaid = true;
                    }
                    this.modalRef = this.modal.open(this.modalTableShowFeeRelation, {
                        ariaLabelledBy: 'modal-basic-title',
                        keyboard: false,
                        backdrop: 'static',
                        fullscreen: true,
                        centered: true,
                        size: 'xl',
                    });
                }
                else {
                    this.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error);
                }
                this.loading.relation = false;
                this.ref.detectChanges();
            }, err => {
                this.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error);
                this.loading.relation = false;
                this.ref.detectChanges();
            });
    }
    onSelectCandidate(items) {
        this.selectedCandidates = [];
        this.selectedCandidates.push(...items.selected);
    }
    candidateApproval(approval, candidateId = null) {
        this.loading.save_approval = true;
        if (candidateId) {
            this.selectedCandidates = [];
            this.selectedCandidates.push(candidateId);
        }
        this.admissionService.candidateFeeDiscountApproval({
            candidate_ids: candidateId ? this.selectedCandidates : this.selectedCandidates.map(candidate => candidate.candidate_id),
            school_location_id: this.paramForm.controls['school_location_id'].value,
            approval: approval,
        }).subscribe(response => {
            if (response.status) {
                this.toastr.success(_core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.success.data_saved, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.success.success);
                this.modal.dismissAll();
                this.setPage(null, true);
            }
            this.loading.save_approval = false;
            this.ref.detectChanges();
        }, error => {
            this.loading.save_approval = false;
            this.error.list = error.message;
            this.toastr.danger(error.message, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error);
            this.ref.detectChanges();
        });
    }
}
DiscountApprovalComponent.ɵfac = function DiscountApprovalComponent_Factory(t) { return new (t || DiscountApprovalComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_15__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_15__.ActivatedRoute), _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdirectiveInject"](_core_api_auth_service__WEBPACK_IMPORTED_MODULE_3__.AuthService), _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdirectiveInject"](_core_api_admission_service__WEBPACK_IMPORTED_MODULE_4__.AdmissionService), _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdirectiveInject"](_core_api_finance_service__WEBPACK_IMPORTED_MODULE_5__.FinanceService), _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdirectiveInject"](_ngx_translate_core__WEBPACK_IMPORTED_MODULE_16__.TranslateService), _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_17__.NbToastrService), _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_10__.ChangeDetectorRef), _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdirectiveInject"](_ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_18__.NgbModal)); };
DiscountApprovalComponent.ɵcmp = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdefineComponent"]({ type: DiscountApprovalComponent, selectors: [["skr-discount-approval"]], viewQuery: function DiscountApprovalComponent_Query(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵviewQuery"](_c0, 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵviewQuery"](_c1, 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵviewQuery"](_c2, 5);
    } if (rf & 2) {
        let _t;
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵloadQuery"]()) && (ctx.table = _t.first);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵloadQuery"]()) && (ctx.modalTableAddDiscount = _t.first);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵloadQuery"]()) && (ctx.modalTableShowFeeRelation = _t.first);
    } }, decls: 4, vars: 9, consts: [[4, "ngIf"], ["step", "Discount", 3, "academicYear", "batchId", "batchName", "open", "schoolLevelId", "schoolLevelName", "schoolLocationId", "schoolLocationName", "close"], ["modalTableShowFeeRelation", ""], [1, "col-md-12", "mt-3"], [1, "row"], [3, "formGroup"], [1, "col-md-3", "mb-3", "pl-0"], [3, "academicYearChanged"], [3, "isDisabled", "academicYear", "usingLocalStorage", "schoolLevelAndLocationChanged"], [3, "academicYear", "isDisabled", "schoolLevelId", "placeholder", "isUsedForRead", "schoolLocationId", "batchChanged"], ["class", "col-md-3 mb-3 pl-0", 4, "ngIf"], ["class", "row mt-3", 4, "ngIf"], [1, "align-self-lg-end"], ["type", "text", "f", "", "fullWidth", "", "nbInput", "", 3, "formControl", "placeholder"], ["nbSuffix", "", "nbButton", "", "ghost", ""], ["pack", "eva", 3, "icon"], [1, "row", "mt-3"], [1, "col-md-1"], ["nbButton", "", "fullWidth", "", "status", "danger", "size", "small", "class", "mr-2", 3, "disabled", "nbSpinner", "click", 4, "ngIf"], ["nbButton", "", "fullWidth", "", "status", "success", "size", "small", 3, "disabled", "nbSpinner", "click", 4, "ngIf"], ["nbButton", "", "fullWidth", "", "status", "danger", "size", "small", 1, "mr-2", 3, "disabled", "nbSpinner", "click"], ["nbButton", "", "fullWidth", "", "status", "success", "size", "small", 3, "disabled", "nbSpinner", "click"], [1, "col-md-12"], ["status", "warning", 3, "textContent"], ["columnMode", "force", 1, "mt-3", "material", "expandable", 3, "rows", "selectAllRowsOnPage", "selected", "selectionType", "loadingIndicator", "headerHeight", "scrollbarV", "scrollbarH", "footerHeight", "rowHeight", "externalPaging", "externalSorting", "sortType", "count", "offset", "sorts", "select", "sort", "page"], ["tableCandidateList", ""], ["name", "", "canAutoResize", "false", "prop", "candidate_id", 1, "align-middle", 3, "checkboxable", "headerCheckboxable", "maxWidth", "flexGrow", "sortable"], ["ngx-datatable-cell-template", ""], ["prop", "school_location_name", "width", "200", "canAutoResize", "true", 3, "name", "flexGrow", "sortable"], ["name", "Username", "prop", "username", "width", "150", "canAutoResize", "true", 3, "flexGrow", "sortable"], ["prop", "candidate_id", "width", "200", "canAutoResize", "true", 3, "name", "flexGrow", "sortable"], ["prop", "total_remaining", "width", "150", "canAutoResize", "true", 3, "name", "flexGrow", "sortable"], ["prop", "total_remaining_before_discount", "width", "150", "canAutoResize", "true", 3, "name", "flexGrow", "sortable"], ["prop", "discount_id", "width", "150", "canAutoResize", "true", 3, "name", "flexGrow", "sortable"], [1, "font-weight-bold", "cursor-pointer", 3, "click"], ["nbButton", "", "status", "success", "size", "small", 3, "click"], [1, "modal-header"], [1, "modal-title"], ["aria-label", "Close", "type", "button", 1, "close", 3, "click"], ["aria-hidden", "true"], [1, "modal-body"], ["class", "row", 4, "ngIf"], [1, "table-responsive", "overflow-hidden"], [1, "table", "table-bordered"], [1, "text-center", "thead-dark"], [1, "text-center"], ["class", "text-center", 4, "ngIf"], [1, "modal-footer", "d-flex", "justify-content-end"], ["nbButton", "", "status", "danger", "class", "mr-2", 3, "disabled", "nbSpinner", "click", 4, "ngIf"], ["nbButton", "", "status", "success", 3, "disabled", "nbSpinner", "click", 4, "ngIf"], [4, "ngFor", "ngForOf"], ["colspan", "6", 1, "font-weight-bold"], ["colspan", "6"], [1, "col-md-3"], [1, "col-md-2"], ["nbButton", "", "status", "danger", 1, "mr-2", 3, "disabled", "nbSpinner", "click"], ["nbButton", "", "status", "success", 3, "disabled", "nbSpinner", "click"]], template: function DiscountApprovalComponent_Template(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](0, DiscountApprovalComponent_nb_card_0_Template, 16, 16, "nb-card", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](1, "skr-admission-candidate-export-excel", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("close", function DiscountApprovalComponent_Template_skr_admission_candidate_export_excel_close_1_listener($event) { return ctx.closeModal($event); });
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](2, DiscountApprovalComponent_ng_template_2_Template, 38, 24, "ng-template", null, 2, _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplateRefExtractor"]);
    } if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", ctx.authService.userPermission[ctx.permissions.view]);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("academicYear", ctx.paramForm.get("academic_year").value)("batchId", ctx.paramForm.get("batch_id").value)("batchName", ctx.paramForm.get("batch_name").value)("open", ctx.open)("schoolLevelId", ctx.paramForm.get("school_level_id").value)("schoolLevelName", ctx.paramForm.get("school_location_name").value)("schoolLocationId", ctx.paramForm.get("school_location_id").value)("schoolLocationName", ctx.paramForm.get("school_location_name").value);
    } }, directives: [_angular_common__WEBPACK_IMPORTED_MODULE_19__.NgIf, _core_components_admission_candidate_export_excel_admission_candidate_export_excel_component__WEBPACK_IMPORTED_MODULE_6__.AdmissionCandidateExportExcelComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_17__.NbCardComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_17__.NbCardBodyComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_12__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_12__.FormGroupDirective, _theme_components_select_options_academic_year_academic_year_component__WEBPACK_IMPORTED_MODULE_7__.AcademicYearComponent, _theme_components_select_options_school_level_and_location_filtered_school_level_and_location_filtered_component__WEBPACK_IMPORTED_MODULE_8__.SchoolLevelAndLocationFilteredComponent, _core_components_select_batch_select_batch_component__WEBPACK_IMPORTED_MODULE_9__.SelectBatchComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_17__.NbFormFieldComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_17__.NbInputDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_12__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_12__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_12__.FormControlDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_17__.NbButtonComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_17__.NbSuffixDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_17__.NbIconComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_17__.NbSpinnerDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_17__.NbAlertComponent, _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_11__.DatatableComponent, _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_11__.DataTableColumnDirective, _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_11__.DataTableColumnCellDirective, _angular_common__WEBPACK_IMPORTED_MODULE_19__.NgForOf], pipes: [_ngx_translate_core__WEBPACK_IMPORTED_MODULE_16__.TranslatePipe, _angular_common__WEBPACK_IMPORTED_MODULE_19__.DecimalPipe, _angular_common__WEBPACK_IMPORTED_MODULE_19__.DatePipe], styles: ["ngx-datatable[_ngcontent-%COMP%] {\n  min-height: 10rem;\n  height: calc(100vh - 4 * 5.3rem);\n}\n\n.ngx-datatable.scroll-vertical[_ngcontent-%COMP%]   .datatable-body[_ngcontent-%COMP%] {\n  overflow-x: hidden;\n}\n\n.ngx-datatable.fixed-header[_ngcontent-%COMP%]   .datatable-header[_ngcontent-%COMP%]   .datatable-header-inner[_ngcontent-%COMP%]   .datatable-header-cell[_ngcontent-%COMP%] {\n  overflow: hidden !important;\n  text-overflow: ellipsis !important;\n  white-space: normal !important;\n  text-align: center !important;\n  vertical-align: middle !important;\n}"], changeDetection: 0 });


/***/ }),

/***/ 75341:
/*!*********************************************************************!*\
  !*** ./src/app/pages/admission/discount/discount-routing.module.ts ***!
  \*********************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "DiscountRoutingModule": function() { return /* binding */ DiscountRoutingModule; }
/* harmony export */ });
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/router */ 29535);
/* harmony import */ var _discount_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./discount.component */ 71882);
/* harmony import */ var _master_discount_list_master_discount_list_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./master-discount-list/master-discount-list.component */ 58757);
/* harmony import */ var _mapping_discount_mapping_discount_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./mapping-discount/mapping-discount.component */ 32489);
/* harmony import */ var _mapping_discount_v2_mapping_discount_v2_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./mapping-discount-v2/mapping-discount-v2.component */ 323);
/* harmony import */ var _discount_approval_discount_approval_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./discount-approval/discount-approval.component */ 87534);
/* harmony import */ var _discount_approval_v2_discount_approval_v2_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./discount-approval-v2/discount-approval-v2.component */ 63477);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 42741);









const routes = [
    {
        path: '',
        component: _discount_component__WEBPACK_IMPORTED_MODULE_0__.DiscountComponent,
        data: {
            breadcrumb: {
                label: 'menu.discount.discount',
                info: 'percent-outline',
            },
        },
        children: [
            {
                path: 'master',
                component: _master_discount_list_master_discount_list_component__WEBPACK_IMPORTED_MODULE_1__.MasterDiscountListComponent,
                data: {
                    breadcrumb: {
                        label: 'menu.discount.master_discount',
                        info: 'settings-outline',
                    },
                },
            },
            {
                path: 'mapping',
                component: _mapping_discount_mapping_discount_component__WEBPACK_IMPORTED_MODULE_2__.MappingDiscountComponent,
                data: {
                    breadcrumb: {
                        label: 'menu.discount.mapping_discount',
                        info: 'settings-outline',
                    },
                },
            },
            {
                path: 'mapping-v2',
                component: _mapping_discount_v2_mapping_discount_v2_component__WEBPACK_IMPORTED_MODULE_3__.MappingDiscountV2Component,
                data: {
                    breadcrumb: {
                        label: 'menu.discount.mapping_discount',
                        info: 'settings-outline',
                    },
                },
            },
            {
                path: 'approval',
                component: _discount_approval_discount_approval_component__WEBPACK_IMPORTED_MODULE_4__.DiscountApprovalComponent,
                data: {
                    breadcrumb: {
                        label: 'menu.discount.discount_approval',
                        info: 'checkmark-square-outline',
                    },
                },
            },
            {
                path: 'approval-v2',
                component: _discount_approval_v2_discount_approval_v2_component__WEBPACK_IMPORTED_MODULE_5__.DiscountApprovalV2Component,
                data: {
                    breadcrumb: {
                        label: 'menu.discount.discount_approval',
                        info: 'checkmark-square-outline',
                    },
                },
            },
        ],
    },
];
class DiscountRoutingModule {
}
DiscountRoutingModule.ɵfac = function DiscountRoutingModule_Factory(t) { return new (t || DiscountRoutingModule)(); };
DiscountRoutingModule.ɵmod = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdefineNgModule"]({ type: DiscountRoutingModule });
DiscountRoutingModule.ɵinj = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdefineInjector"]({ imports: [[_angular_router__WEBPACK_IMPORTED_MODULE_7__.RouterModule.forChild(routes)], _angular_router__WEBPACK_IMPORTED_MODULE_7__.RouterModule] });
(function () { (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵsetNgModuleScope"](DiscountRoutingModule, { imports: [_angular_router__WEBPACK_IMPORTED_MODULE_7__.RouterModule], exports: [_angular_router__WEBPACK_IMPORTED_MODULE_7__.RouterModule] }); })();


/***/ }),

/***/ 71882:
/*!****************************************************************!*\
  !*** ./src/app/pages/admission/discount/discount.component.ts ***!
  \****************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "DiscountComponent": function() { return /* binding */ DiscountComponent; }
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 42741);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/router */ 29535);


class DiscountComponent {
    constructor() { }
    ngOnInit() {
    }
}
DiscountComponent.ɵfac = function DiscountComponent_Factory(t) { return new (t || DiscountComponent)(); };
DiscountComponent.ɵcmp = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({ type: DiscountComponent, selectors: [["skr-discount"]], decls: 1, vars: 0, template: function DiscountComponent_Template(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](0, "router-outlet");
    } }, directives: [_angular_router__WEBPACK_IMPORTED_MODULE_1__.RouterOutlet], styles: [""], changeDetection: 0 });


/***/ }),

/***/ 66674:
/*!*************************************************************!*\
  !*** ./src/app/pages/admission/discount/discount.module.ts ***!
  \*************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "DiscountModule": function() { return /* binding */ DiscountModule; }
/* harmony export */ });
/* harmony import */ var _discount_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./discount-routing.module */ 75341);
/* harmony import */ var _admission_shared_module__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../admission-shared.module */ 28483);
/* harmony import */ var _core_components_select_batch_target_select_batch_target_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../@core/components/select-batch-target/select-batch-target.module */ 6318);
/* harmony import */ var _core_components_select_master_discount_select_master_discount_module__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../@core/components/select-master-discount/select-master-discount.module */ 63013);
/* harmony import */ var _core_components_admission_candidate_discount_approval_admission_candidate_discount_approval_module__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../@core/components/admission-candidate-discount-approval/admission-candidate-discount-approval.module */ 30193);
/* harmony import */ var _core_components_admission_candidate_export_excel_admission_candidate_export_excel_module__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../@core/components/admission-candidate-export-excel/admission-candidate-export-excel.module */ 77745);
/* harmony import */ var _theme_theme_module__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../../@theme/theme.module */ 1230);
/* harmony import */ var _discount_component__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./discount.component */ 71882);
/* harmony import */ var _master_discount_list_master_discount_list_component__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./master-discount-list/master-discount-list.component */ 58757);
/* harmony import */ var _mapping_discount_mapping_discount_component__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./mapping-discount/mapping-discount.component */ 32489);
/* harmony import */ var _mapping_discount_v2_mapping_discount_v2_component__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./mapping-discount-v2/mapping-discount-v2.component */ 323);
/* harmony import */ var _discount_approval_discount_approval_component__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./discount-approval/discount-approval.component */ 87534);
/* harmony import */ var _discount_approval_v2_discount_approval_v2_component__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./discount-approval-v2/discount-approval-v2.component */ 63477);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @angular/core */ 42741);


// Additional modules





// Components







class DiscountModule {
}
DiscountModule.ɵfac = function DiscountModule_Factory(t) { return new (t || DiscountModule)(); };
DiscountModule.ɵmod = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵdefineNgModule"]({ type: DiscountModule });
DiscountModule.ɵinj = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵdefineInjector"]({ imports: [[
            _discount_routing_module__WEBPACK_IMPORTED_MODULE_0__.DiscountRoutingModule,
            _admission_shared_module__WEBPACK_IMPORTED_MODULE_1__.AdmissionSharedModule,
            _theme_theme_module__WEBPACK_IMPORTED_MODULE_6__.ThemeModule,
            _core_components_select_batch_target_select_batch_target_module__WEBPACK_IMPORTED_MODULE_2__.SelectBatchTargetModule,
            _core_components_select_master_discount_select_master_discount_module__WEBPACK_IMPORTED_MODULE_3__.SelectMasterDiscountModule,
            _core_components_admission_candidate_discount_approval_admission_candidate_discount_approval_module__WEBPACK_IMPORTED_MODULE_4__.AdmissionCandidateDiscountApprovalModule,
            _core_components_admission_candidate_export_excel_admission_candidate_export_excel_module__WEBPACK_IMPORTED_MODULE_5__.AdmissionCandidateExportExcelModule,
        ]] });
(function () { (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵsetNgModuleScope"](DiscountModule, { declarations: [_discount_component__WEBPACK_IMPORTED_MODULE_7__.DiscountComponent,
        _master_discount_list_master_discount_list_component__WEBPACK_IMPORTED_MODULE_8__.MasterDiscountListComponent,
        _mapping_discount_mapping_discount_component__WEBPACK_IMPORTED_MODULE_9__.MappingDiscountComponent,
        _mapping_discount_v2_mapping_discount_v2_component__WEBPACK_IMPORTED_MODULE_10__.MappingDiscountV2Component,
        _discount_approval_discount_approval_component__WEBPACK_IMPORTED_MODULE_11__.DiscountApprovalComponent,
        _discount_approval_v2_discount_approval_v2_component__WEBPACK_IMPORTED_MODULE_12__.DiscountApprovalV2Component], imports: [_discount_routing_module__WEBPACK_IMPORTED_MODULE_0__.DiscountRoutingModule,
        _admission_shared_module__WEBPACK_IMPORTED_MODULE_1__.AdmissionSharedModule,
        _theme_theme_module__WEBPACK_IMPORTED_MODULE_6__.ThemeModule,
        _core_components_select_batch_target_select_batch_target_module__WEBPACK_IMPORTED_MODULE_2__.SelectBatchTargetModule,
        _core_components_select_master_discount_select_master_discount_module__WEBPACK_IMPORTED_MODULE_3__.SelectMasterDiscountModule,
        _core_components_admission_candidate_discount_approval_admission_candidate_discount_approval_module__WEBPACK_IMPORTED_MODULE_4__.AdmissionCandidateDiscountApprovalModule,
        _core_components_admission_candidate_export_excel_admission_candidate_export_excel_module__WEBPACK_IMPORTED_MODULE_5__.AdmissionCandidateExportExcelModule] }); })();


/***/ }),

/***/ 323:
/*!***********************************************************************************************!*\
  !*** ./src/app/pages/admission/discount/mapping-discount-v2/mapping-discount-v2.component.ts ***!
  \***********************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "MappingDiscountV2Component": function() { return /* binding */ MappingDiscountV2Component; }
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! tslib */ 65353);
/* harmony import */ var _core_data_permissions__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../@core/data/permissions */ 19414);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @angular/forms */ 93324);
/* harmony import */ var _core_data_code__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../@core/data/code */ 93605);
/* harmony import */ var _core_data_page__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../@core/data/page */ 63784);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! rxjs/operators */ 37299);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! rxjs/operators */ 88561);
/* harmony import */ var _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @swimlane/ngx-datatable */ 85297);
/* harmony import */ var sweetalert2__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! sweetalert2 */ 3420);
/* harmony import */ var sweetalert2__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(sweetalert2__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _core_utils_scroll_layout__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../../@core/utils/scroll-layout */ 68049);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @angular/core */ 42741);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! @angular/router */ 29535);
/* harmony import */ var _core_api_auth_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../../@core/api/auth.service */ 20586);
/* harmony import */ var _core_api_admission_service__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../../../@core/api/admission.service */ 78891);
/* harmony import */ var _core_api_finance_service__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../../../@core/api/finance.service */ 27735);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! @ngx-translate/core */ 81633);
/* harmony import */ var _nebular_theme__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! @nebular/theme */ 53881);
/* harmony import */ var _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! @ng-bootstrap/ng-bootstrap */ 72075);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! @angular/common */ 16274);
/* harmony import */ var _core_components_admission_candidate_export_excel_admission_candidate_export_excel_component__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../../../@core/components/admission-candidate-export-excel/admission-candidate-export-excel.component */ 86770);
/* harmony import */ var _theme_components_select_options_academic_year_academic_year_component__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../../../@theme/components/select-options/academic-year/academic-year.component */ 51266);
/* harmony import */ var _theme_components_select_options_school_level_and_location_filtered_school_level_and_location_filtered_component__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../../../@theme/components/select-options/school-level-and-location-filtered/school-level-and-location-filtered.component */ 23414);
/* harmony import */ var _core_components_select_batch_select_batch_component__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../../../@core/components/select-batch/select-batch.component */ 35860);
/* harmony import */ var _theme_components_status_loading_status_loading_component__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../../../@theme/components/status-loading/status-loading.component */ 43107);
/* harmony import */ var _theme_components_pagination_pagination_component__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../../../@theme/components/pagination/pagination.component */ 91301);
/* harmony import */ var _theme_directives_sortable_column_directive__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../../../@theme/directives/sortable-column.directive */ 16410);


























const _c0 = ["dataTable"];
const _c1 = ["modalTableAddDiscount"];
const _c2 = ["modalTableShowFeeRelation"];
function MappingDiscountV2Component_nb_card_0_div_12_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](0, "div", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](1, "nb-form-field", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelement"](2, "input", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](4, "button", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelement"](5, "nb-icon", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind1"](3, 4, "other.menu_admission.batch.list.search"));
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("formControl", ctx_r5.search);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("icon", "search-outline");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵattribute"]("aria-label", "search data  ");
} }
function MappingDiscountV2Component_nb_card_0_div_13_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](0, "div", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](1, "div", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelement"](2, "nb-alert", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("textContent", _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind1"](3, 1, "other.menu_admission.admission_report.academic_year_validation"));
} }
function MappingDiscountV2Component_nb_card_0_ng_container_14_ng_container_1_th_8_span_4_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelement"](0, "span", 31);
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"]();
    const _r14 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵreference"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵclassProp"]("asc", _r14.dir === "asc")("desc", _r14.dir === "desc");
} }
function MappingDiscountV2Component_nb_card_0_ng_container_14_ng_container_1_th_8_Template(rf, ctx) { if (rf & 1) {
    const _r17 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](0, "th", 28, 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵlistener"]("sort", function MappingDiscountV2Component_nb_card_0_ng_container_14_ng_container_1_th_8_Template_th_sort_0_listener($event) { _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵrestoreView"](_r17); const ctx_r16 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"](4); return ctx_r16.onSort($event); });
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtemplate"](4, MappingDiscountV2Component_nb_card_0_ng_container_14_ng_container_1_th_8_span_4_Template, 1, 4, "span", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
} if (rf & 2) {
    const col_r13 = ctx.$implicit;
    const ctx_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵclassProp"]("sortable", col_r13.sortable);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("skrSortableColumn", col_r13)("pageParam", ctx_r10.pageParam);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind1"](3, 6, col_r13.header), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("ngIf", col_r13.sortable);
} }
function MappingDiscountV2Component_nb_card_0_ng_container_14_ng_container_1_tr_13_ng_container_13_button_2_Template(rf, ctx) { if (rf & 1) {
    const _r25 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](0, "button", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵlistener"]("click", function MappingDiscountV2Component_nb_card_0_ng_container_14_ng_container_1_tr_13_ng_container_13_button_2_Template_button_click_0_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵrestoreView"](_r25); const ctx_r24 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"](2); const row_r18 = ctx_r24.$implicit; const rowIndex_r19 = ctx_r24.index; const ctx_r23 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"](4); return ctx_r23.getCandidateFeeRelationV2(row_r18, rowIndex_r19, false, true); });
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelement"](1, "nb-icon", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind1"](3, 1, "other.menu_admission.mapping_discount.add_discount"), " ");
} }
function MappingDiscountV2Component_nb_card_0_ng_container_14_ng_container_1_tr_13_ng_container_13_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](1, "div", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtemplate"](2, MappingDiscountV2Component_nb_card_0_ng_container_14_ng_container_1_tr_13_ng_container_13_button_2_Template, 4, 3, "button", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r20 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("ngIf", ctx_r20.authService.userPermission[ctx_r20.permissions.add]);
} }
function MappingDiscountV2Component_nb_card_0_ng_container_14_ng_container_1_tr_13_ng_container_14_button_2_Template(rf, ctx) { if (rf & 1) {
    const _r29 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](0, "button", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵlistener"]("click", function MappingDiscountV2Component_nb_card_0_ng_container_14_ng_container_1_tr_13_ng_container_14_button_2_Template_button_click_0_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵrestoreView"](_r29); const ctx_r28 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"](2); const row_r18 = ctx_r28.$implicit; const rowIndex_r19 = ctx_r28.index; const ctx_r27 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"](4); return ctx_r27.getCandidateFeeRelationV2(row_r18, rowIndex_r19, true, true); });
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelement"](1, "nb-icon", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind1"](3, 1, "other.menu_admission.mapping_discount.edit_discount"), " ");
} }
function MappingDiscountV2Component_nb_card_0_ng_container_14_ng_container_1_tr_13_ng_container_14_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](1, "div", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtemplate"](2, MappingDiscountV2Component_nb_card_0_ng_container_14_ng_container_1_tr_13_ng_container_14_button_2_Template, 4, 3, "button", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r21 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("ngIf", ctx_r21.authService.userPermission[ctx_r21.permissions.edit]);
} }
function MappingDiscountV2Component_nb_card_0_ng_container_14_ng_container_1_tr_13_Template(rf, ctx) { if (rf & 1) {
    const _r31 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](0, "tr");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](1, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](3, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](5, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](6, "span", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵlistener"]("click", function MappingDiscountV2Component_nb_card_0_ng_container_14_ng_container_1_tr_13_Template_span_click_6_listener() { const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵrestoreView"](_r31); const row_r18 = restoredCtx.$implicit; const ctx_r30 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"](4); return ctx_r30.onDetailCandidate(row_r18); });
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](8, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](10, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](11);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](12, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtemplate"](13, MappingDiscountV2Component_nb_card_0_ng_container_14_ng_container_1_tr_13_ng_container_13_Template, 3, 1, "ng-container", 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtemplate"](14, MappingDiscountV2Component_nb_card_0_ng_container_14_ng_container_1_tr_13_ng_container_14_Template, 3, 1, "ng-container", 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
} if (rf & 2) {
    const row_r18 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate"](row_r18.school_location_name);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate"](row_r18.username);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate1"](" ", row_r18.candidate_name, " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate"](row_r18.gender);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate"](row_r18.current_status_label);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("ngIf", !row_r18.filtered_discount_ids || row_r18.filtered_discount_ids.length === 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("ngIf", row_r18.filtered_discount_ids && row_r18.filtered_discount_ids.length > 0);
} }
function MappingDiscountV2Component_nb_card_0_ng_container_14_ng_container_1_tr_14_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](0, "tr");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](1, "td", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵattribute"]("colspan", ctx_r12.columns.length + 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind1"](3, 2, "main.data_not_found"), " ");
} }
function MappingDiscountV2Component_nb_card_0_ng_container_14_ng_container_1_Template(rf, ctx) { if (rf & 1) {
    const _r33 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](1, "div", 19, 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelement"](3, "skr-status-loading", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](4, "div", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](5, "table", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](6, "thead", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](7, "tr");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtemplate"](8, MappingDiscountV2Component_nb_card_0_ng_container_14_ng_container_1_th_8_Template, 5, 8, "th", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](9, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](11, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](12, "tbody");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtemplate"](13, MappingDiscountV2Component_nb_card_0_ng_container_14_ng_container_1_tr_13_Template, 15, 7, "tr", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtemplate"](14, MappingDiscountV2Component_nb_card_0_ng_container_14_ng_container_1_tr_14_Template, 4, 4, "tr", 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](15, "skr-pagination", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵlistener"]("pageChange", function MappingDiscountV2Component_nb_card_0_ng_container_14_ng_container_1_Template_skr_pagination_pageChange_15_listener($event) { _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵrestoreView"](_r33); const ctx_r32 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"](3); return ctx_r32.setPage($event); });
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r8 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("show", ctx_r8.loading.candidateList > 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("ngForOf", ctx_r8.columns);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind1"](11, 8, "main.action"));
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("ngForOf", ctx_r8.rows);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("ngIf", (ctx_r8.rows == null ? null : ctx_r8.rows.length) === 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("currentPage", ctx_r8.currentPage)("totalElements", ctx_r8.pageParam.total_elements)("pageSize", 50);
} }
function MappingDiscountV2Component_nb_card_0_ng_container_14_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtemplate"](1, MappingDiscountV2Component_nb_card_0_ng_container_14_ng_container_1_Template, 16, 10, "ng-container", 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("ngIf", !ctx_r7.datatableHide);
} }
function MappingDiscountV2Component_nb_card_0_Template(rf, ctx) { if (rf & 1) {
    const _r35 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](0, "nb-card");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](1, "nb-card-body");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](2, "div", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](3, "div", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementContainerStart"](4, 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](5, "div", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](6, "skr-select-academic-year", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵlistener"]("academicYearChanged", function MappingDiscountV2Component_nb_card_0_Template_skr_select_academic_year_academicYearChanged_6_listener($event) { _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵrestoreView"](_r35); const ctx_r34 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"](); return ctx_r34.onChangeAcademicYear($event); });
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](7, "div", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](8, "skr-select-school-level-and-location-filtered", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵlistener"]("schoolLevelAndLocationChanged", function MappingDiscountV2Component_nb_card_0_Template_skr_select_school_level_and_location_filtered_schoolLevelAndLocationChanged_8_listener($event) { _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵrestoreView"](_r35); const ctx_r36 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"](); return ctx_r36.onChangeSchoolLevelAndLocation($event); });
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](9, "div", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](10, "skr-select-batch", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵlistener"]("batchChanged", function MappingDiscountV2Component_nb_card_0_Template_skr_select_batch_batchChanged_10_listener($event) { _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵrestoreView"](_r35); const ctx_r37 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"](); return ctx_r37.onChangeBatch($event); });
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](11, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementContainerEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtemplate"](12, MappingDiscountV2Component_nb_card_0_div_12_Template, 6, 6, "div", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtemplate"](13, MappingDiscountV2Component_nb_card_0_div_13_Template, 4, 3, "div", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtemplate"](14, MappingDiscountV2Component_nb_card_0_ng_container_14_Template, 2, 1, "ng-container", 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("formGroup", ctx_r0.paramForm);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("tag", "mapping_discount_v2");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("isDisabled", !ctx_r0.paramForm.get("academic_year").value)("academicYear", ctx_r0.paramForm.get("academic_year").value)("usingLocalStorage", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("academicYear", ctx_r0.paramForm.controls["academic_year"].value)("isDisabled", !ctx_r0.paramForm.controls["school_location_id"].value)("schoolLevelId", ctx_r0.paramForm.controls["school_level_id"].value)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind1"](11, 14, "other.menu_admission.test_schedule.add.all_registration_batch"))("isUsedForRead", true)("schoolLocationId", ctx_r0.paramForm.controls["school_location_id"].value);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("ngIf", ctx_r0.paramForm.controls["academic_year"].value);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("ngIf", !ctx_r0.paramForm.controls["academic_year"].value);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("ngIf", ctx_r0.paramForm.controls["academic_year"].value);
} }
function MappingDiscountV2Component_ng_template_2_div_6_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](0, "div", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](1, "div", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](2, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r40 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind1"](4, 1, ctx_r40.error.no_data_found));
} }
function MappingDiscountV2Component_ng_template_2_ng_container_38_tr_1_ng_container_14_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](1, "label", 54);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind1"](3, 1, "other.menu_admission.candidate.list.discount_approval.approved"));
} }
function MappingDiscountV2Component_ng_template_2_ng_container_38_tr_1_ng_container_15_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](1, "label", 55);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind1"](3, 1, "other.menu_admission.candidate.list.discount_approval.rejected"));
} }
function MappingDiscountV2Component_ng_template_2_ng_container_38_tr_1_ng_container_16_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](1, "label", 56);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind1"](3, 1, "other.menu_admission.candidate.list.discount_approval.unapproved"));
} }
function MappingDiscountV2Component_ng_template_2_ng_container_38_tr_1_ng_container_24_Template(rf, ctx) { if (rf & 1) {
    const _r54 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](1, "button", 57);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵlistener"]("click", function MappingDiscountV2Component_ng_template_2_ng_container_38_tr_1_ng_container_24_Template_button_click_1_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵrestoreView"](_r54); const ctx_r53 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"](); const feeIndex_r46 = ctx_r53.index; const feeRelation_r45 = ctx_r53.$implicit; const ctx_r52 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"](3); return ctx_r52.onAddDiscount(feeIndex_r46, feeRelation_r45, false); });
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelement"](2, "nb-icon", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r55 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"]();
    const feeIndex_r46 = ctx_r55.index;
    const feeRelation_r45 = ctx_r55.$implicit;
    const ctx_r50 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("disabled", ctx_r50.loading.save_discount[feeIndex_r46] || +feeRelation_r45.before_discount === 0 || !feeRelation_r45.before_discount || feeRelation_r45.installment_description !== null)("nbSpinner", ctx_r50.loading.save_discount[feeIndex_r46]);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind1"](4, 3, "other.menu_admission.mapping_discount.add_discount"), " ");
} }
function MappingDiscountV2Component_ng_template_2_ng_container_38_tr_1_ng_container_25_Template(rf, ctx) { if (rf & 1) {
    const _r58 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](1, "button", 58);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵlistener"]("click", function MappingDiscountV2Component_ng_template_2_ng_container_38_tr_1_ng_container_25_Template_button_click_1_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵrestoreView"](_r58); const ctx_r57 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"](); const feeIndex_r46 = ctx_r57.index; const feeRelation_r45 = ctx_r57.$implicit; const ctx_r56 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"](3); return ctx_r56.onAddDiscount(feeIndex_r46, feeRelation_r45, true, feeRelation_r45.discounts); });
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelement"](2, "nb-icon", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r59 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"]();
    const feeIndex_r46 = ctx_r59.index;
    const feeRelation_r45 = ctx_r59.$implicit;
    const ctx_r51 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("disabled", ctx_r51.loading.save_discount[feeIndex_r46] || +feeRelation_r45.before_discount === 0 || !feeRelation_r45.before_discount || feeRelation_r45.installment_description !== null)("nbSpinner", ctx_r51.loading.save_discount[feeIndex_r46]);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind1"](4, 3, "other.menu_admission.mapping_discount.edit_discount"), " ");
} }
function MappingDiscountV2Component_ng_template_2_ng_container_38_tr_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](0, "tr");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](1, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](3, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](5, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](7, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](9, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](10, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](11);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](12, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelement"](13, "br");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtemplate"](14, MappingDiscountV2Component_ng_template_2_ng_container_38_tr_1_ng_container_14_Template, 4, 3, "ng-container", 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtemplate"](15, MappingDiscountV2Component_ng_template_2_ng_container_38_tr_1_ng_container_15_Template, 4, 3, "ng-container", 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtemplate"](16, MappingDiscountV2Component_ng_template_2_ng_container_38_tr_1_ng_container_16_Template, 4, 3, "ng-container", 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](17, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](18);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](19, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](20, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](21);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](22, "date");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](23, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtemplate"](24, MappingDiscountV2Component_ng_template_2_ng_container_38_tr_1_ng_container_24_Template, 5, 5, "ng-container", 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtemplate"](25, MappingDiscountV2Component_ng_template_2_ng_container_38_tr_1_ng_container_25_Template, 5, 5, "ng-container", 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
} if (rf & 2) {
    const feeRelation_r45 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate"](feeRelation_r45.fee_name);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate"](feeRelation_r45.va_number ? feeRelation_r45.va_number : "-");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate"](feeRelation_r45.bank_code ? feeRelation_r45.bank_code : "-");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate1"]("Rp.", _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind1"](9, 12, feeRelation_r45.before_discount || 0), "");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate1"](" Rp.", _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind1"](12, 14, feeRelation_r45.fee_amount), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("ngIf", feeRelation_r45.all_approved === "true" && feeRelation_r45.discounts.length > 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("ngIf", feeRelation_r45.all_approved === "false");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("ngIf", feeRelation_r45.all_approved === "unapproved");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate1"]("Rp.", _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind1"](19, 16, feeRelation_r45.total_payment), "");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind2"](22, 18, feeRelation_r45.due_date, "dd LLLL yyyy"));
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("ngIf", feeRelation_r45.discounts.length === 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("ngIf", feeRelation_r45.discounts.length > 0);
} }
function MappingDiscountV2Component_ng_template_2_ng_container_38_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtemplate"](1, MappingDiscountV2Component_ng_template_2_ng_container_38_tr_1_Template, 26, 21, "tr", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r41 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("ngForOf", ctx_r41.feeRelations);
} }
function MappingDiscountV2Component_ng_template_2_tr_39_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](0, "tr");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](1, "td", 59);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind1"](3, 1, "No Data"));
} }
function MappingDiscountV2Component_ng_template_2_tfoot_40_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](0, "tfoot", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](1, "tr");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](2, "td", 60);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](3, "div", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](4, "div", 61);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](6, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](7, "div", 62);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](8, ":");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](9, "div", 63);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](11, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r43 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind1"](6, 2, "Total Remaining"));
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate1"]("Rp.", _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind1"](11, 4, ctx_r43.totalRemaining), "");
} }
function MappingDiscountV2Component_ng_template_2_Template(rf, ctx) { if (rf & 1) {
    const _r61 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](0, "div", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](1, "h5", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementContainerStart"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](5, "div", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtemplate"](6, MappingDiscountV2Component_ng_template_2_div_6_Template, 5, 3, "div", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](7, "div", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](8, "div", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](9, "div", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](10, "table", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](11, "thead", 46);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](12, "tr");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](13, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](14);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](15, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](16, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](17);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](18, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](19, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](20);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](21, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](22, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](23);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](24, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](25, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](26);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](27, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](28, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](29);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](30, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](31, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](32);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](33, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](34, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](35);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](36, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](37, "tbody", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtemplate"](38, MappingDiscountV2Component_ng_template_2_ng_container_38_Template, 2, 1, "ng-container", 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtemplate"](39, MappingDiscountV2Component_ng_template_2_tr_39_Template, 4, 3, "tr", 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtemplate"](40, MappingDiscountV2Component_ng_template_2_tfoot_40_Template, 12, 6, "tfoot", 48);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementContainerEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](41, "div", 49);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](42, "button", 50);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵlistener"]("click", function MappingDiscountV2Component_ng_template_2_Template_button_click_42_listener() { const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵrestoreView"](_r61); const c_r38 = restoredCtx.close; return c_r38("close"); });
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelement"](43, "nb-icon", 51);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](44);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](45, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](46, "button", 52);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵlistener"]("click", function MappingDiscountV2Component_ng_template_2_Template_button_click_46_listener() { const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵrestoreView"](_r61); const c_r38 = restoredCtx.close; return c_r38("close"); });
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelement"](47, "nb-icon", 53);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](48);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](49, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind1"](3, 15, ctx_r2.editing === false ? "other.menu_admission.master_discount.list.add_master_discount" : "other.menu_admission.master_discount.list.edit_master_discount"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("ngIf", !ctx_r2.loading.relation && !ctx_r2.feeRelations);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind1"](15, 17, "other.menu_admission.candidate.list.completed.name_of_payment"));
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind1"](18, 19, "other.menu_admission.admission_fee_transaction.va_number"));
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind1"](21, 21, "other.menu_admission.admission_fee_transaction.bank_code"));
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind1"](24, 23, "other.menu_admission.candidate.list.completed.amount"));
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind1"](27, 25, "other.menu_admission.mapping_discount.amount_after_discount"));
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind1"](30, 27, "other.menu_admission.candidate.list.completed.payment"));
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind1"](33, 29, "other.menu_admission.candidate.list.completed.due_date"));
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind1"](36, 31, "main.action"));
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("ngIf", ctx_r2.feeRelations);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("ngIf", !ctx_r2.feeRelations);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("ngIf", ctx_r2.feeRelations);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind1"](45, 33, "main.close"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind1"](49, 35, "main.done"), " ");
} }
function MappingDiscountV2Component_ng_template_4_ng_container_27_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](1, "tr");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](2, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](4, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](6, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](7, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](9, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r65 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate"](ctx_r65.activeFeeRelation.fee_name);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate1"]("Rp.", _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind1"](6, 3, ctx_r65.activeFeeRelation.before_discount), "");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate1"]("Rp.", _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind1"](9, 5, ctx_r65.activeFeeRelation.after_discount), "");
} }
function MappingDiscountV2Component_ng_template_4_tr_44_ng_container_3_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const discount_r67 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate"](discount_r67.order + 1);
} }
function MappingDiscountV2Component_ng_template_4_tr_44_Template(rf, ctx) { if (rf & 1) {
    const _r72 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](0, "tr");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](1, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](2, "nb-checkbox", 68);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵlistener"]("checkedChange", function MappingDiscountV2Component_ng_template_4_tr_44_Template_nb_checkbox_checkedChange_2_listener($event) { const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵrestoreView"](_r72); const index_r68 = restoredCtx.index; const ctx_r71 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"](2); return ctx_r71.onCheckDiscount($event, index_r68); });
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtemplate"](3, MappingDiscountV2Component_ng_template_4_tr_44_ng_container_3_Template, 2, 1, "ng-container", 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](4, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](6, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](8, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](9, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](11, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
} if (rf & 2) {
    const discount_r67 = ctx.$implicit;
    const ctx_r66 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("disabled", ctx_r66.calculateLiveDiscount(discount_r67) && !discount_r67.checked)("checked", discount_r67.checked);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("ngIf", discount_r67.checked);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate"](discount_r67.discount_name);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind1"](8, 8, discount_r67.discount_type === true ? "other.menu_admission.master_discount.percentage" : "other.menu_admission.master_discount.nominal"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate3"](" ", discount_r67.discount_type === false ? "Rp." : null, "", _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind1"](11, 10, discount_r67.discount_value), "", discount_r67.discount_type === true ? "%" : null, " ");
} }
function MappingDiscountV2Component_ng_template_4_Template(rf, ctx) { if (rf & 1) {
    const _r74 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](0, "div", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](1, "h5", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](4, "button", 64);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵlistener"]("click", function MappingDiscountV2Component_ng_template_4_Template_button_click_4_listener() { const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵrestoreView"](_r74); const d_r64 = restoredCtx.dismiss; return d_r64("dismiss"); });
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](5, "span", 65);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](6, "\u00D7");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementContainerStart"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](8, "div", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](9, "div", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](10, "div", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](11, "div", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](12, "div", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](13, "div", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](14, "table", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](15, "thead", 46);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](16, "tr");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](17, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](18);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](19, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](20, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](21);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](22, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](23, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](24);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](25, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](26, "tbody", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtemplate"](27, MappingDiscountV2Component_ng_template_4_ng_container_27_Template, 10, 7, "ng-container", 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](28, "div", 66);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](29, "div", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](30, "table", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](31, "thead", 67);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](32, "tr");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelement"](33, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](34, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](35);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](36, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](37, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](38);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](39, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](40, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](41);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](42, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](43, "tbody", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtemplate"](44, MappingDiscountV2Component_ng_template_4_tr_44_Template, 12, 12, "tr", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](45, "div", 49);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](46, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](47, "button", 50);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵlistener"]("click", function MappingDiscountV2Component_ng_template_4_Template_button_click_47_listener() { const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵrestoreView"](_r74); const c_r63 = restoredCtx.close; return c_r63("close"); });
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelement"](48, "nb-icon", 51);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](49);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](50, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](51, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](52, "button", 52);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵlistener"]("click", function MappingDiscountV2Component_ng_template_4_Template_button_click_52_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵrestoreView"](_r74); const ctx_r76 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"](); return ctx_r76.onAddDiscountToFee(ctx_r76.activeFeeIndex, true); });
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelement"](53, "nb-icon", 53);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](54);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](55, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind1"](3, 11, "other.menu_admission.mapping_discount.select_discount"));
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](16);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind1"](19, 13, "other.menu_admission.candidate.list.completed.name_of_payment"));
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind1"](22, 15, "other.menu_admission.mapping_discount.amount_before_discount"));
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind1"](25, 17, "other.menu_admission.mapping_discount.amount_after_discount"));
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("ngIf", ctx_r4.activeFeeRelation);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind1"](36, 19, "other.menu_admission.master_discount.discount_name"));
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind1"](39, 21, "other.menu_admission.master_discount.discount_type"));
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind1"](42, 23, "other.menu_admission.master_discount.discount_value"));
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("ngForOf", ctx_r4.discounts);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind1"](50, 25, "main.cancel"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind1"](55, 27, "main.save"), " ");
} }
class MappingDiscountV2Component {
    constructor(router, route, authService, admissionService, financeService, translate, toastr, ref, modal) {
        this.router = router;
        this.route = route;
        this.authService = authService;
        this.admissionService = admissionService;
        this.financeService = financeService;
        this.translate = translate;
        this.toastr = toastr;
        this.ref = ref;
        this.modal = modal;
        this.pageParam = new _core_data_page__WEBPACK_IMPORTED_MODULE_2__.PageParam({
            sorts: [
                { prop: 'school_location_name', dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_16__.SortDirection.asc },
                { prop: 'username', dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_16__.SortDirection.asc },
                { prop: 'candidate_name', dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_16__.SortDirection.asc },
                { prop: 'gender', dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_16__.SortDirection.asc },
                { prop: 'date_of_birth', dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_16__.SortDirection.asc },
                { prop: 'current_status', dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_16__.SortDirection.asc },
                { prop: 'participant_category', dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_16__.SortDirection.asc },
            ],
        });
        this.columns = [
            { prop: 'school_location_name', header: 'other.menu_admission.test_score.school_level', sortable: true },
            { prop: 'username', header: 'Username', sortable: false },
            { prop: 'candidate_name', header: 'other.menu_admission.candidate.list.registration.candidate_name', sortable: false },
            { prop: 'gender', header: 'other.menu_admission.test_attendance.gender', sortable: false },
            { prop: 'current_status_label', header: 'other.menu_admission.candidate.list.all_candidate.current_status', sortable: false },
        ];
        this.loading = {
            candidateList: 0,
            discountList: [],
            submit: false,
            relation: false,
            save_discount: [],
            check_payment_integration: false,
        };
        this.subscriber = {
            discount_list: null,
            submit: null,
            relation: null,
        };
        this.error = {
            academic_year: 'Please select Academic Year',
            no_data_found: 'No Data Found!',
            list: null,
        };
        this.permissions = {
            add: _core_data_permissions__WEBPACK_IMPORTED_MODULE_0__.PERMISSION_ADMISSION_DISCOUNT_MAPPING_ADD,
            edit: _core_data_permissions__WEBPACK_IMPORTED_MODULE_0__.PERMISSION_ADMISSION_DISCOUNT_MAPPING_EDIT,
            delete: _core_data_permissions__WEBPACK_IMPORTED_MODULE_0__.PERMISSION_ADMISSION_DISCOUNT_MAPPING_DELETE,
            view: _core_data_permissions__WEBPACK_IMPORTED_MODULE_0__.PERMISSION_ADMISSION_DISCOUNT_MAPPING_VIEW,
        };
        this.search = new _angular_forms__WEBPACK_IMPORTED_MODULE_17__.FormControl(null);
        this.rows = [];
        this.currentPage = 1;
        this.open = false;
        this.candidateId = null;
        this.feeRelations = [];
        this.totalRemaining = 0;
        this.isCompleted = false;
        this.isTotallyPaid = false;
        this.paymentIntegrationData = null;
        this.isPaymentGateway = false;
        this.integrations = [];
        this.isVaActive = false;
        this.bankCode = null;
        this.discounts = [];
        this.editing = false;
        this.discountCandidate = null;
        this.summary = false;
        this.activeFeeRelation = null;
        this.tempDiscountOrder = [];
        this.activeFeeIndex = null;
        this.datatableHide = false;
    }
    ngOnInit() {
        this.initParamForm();
        this.filter();
        this.checkPaymentIntegration();
    }
    ngOnDestroy() {
        this.modal.dismissAll();
    }
    filter() {
        if (this.searchSubscription) {
            this.searchSubscription.unsubscribe();
        }
        this.searchSubscription = this.search.valueChanges.pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_18__.debounceTime)(1000)).subscribe((res) => {
            this.setPage(null, true);
        });
    }
    initParamForm() {
        this.paramForm = new _angular_forms__WEBPACK_IMPORTED_MODULE_17__.FormGroup({
            academic_year: new _angular_forms__WEBPACK_IMPORTED_MODULE_17__.FormControl(null),
            school_level_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_17__.FormControl(null),
            school_level_name: new _angular_forms__WEBPACK_IMPORTED_MODULE_17__.FormControl(null),
            school_location_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_17__.FormControl(null),
            school_location_name: new _angular_forms__WEBPACK_IMPORTED_MODULE_17__.FormControl(null),
            batch_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_17__.FormControl(null),
            batch_name: new _angular_forms__WEBPACK_IMPORTED_MODULE_17__.FormControl(null),
            search: new _angular_forms__WEBPACK_IMPORTED_MODULE_17__.FormControl(null),
        });
    }
    onChangeAcademicYear(item) {
        this.paramForm.controls['academic_year'].setValue(item ? item.academic_year_val : null);
        this.paramForm.controls['school_location_id'].setValue(null);
        this.paramForm.controls['school_location_name'].setValue(null);
        this.paramForm.controls['school_level_id'].setValue(null);
        this.paramForm.controls['school_level_name'].setValue(null);
        this.paramForm.controls['batch_id'].setValue(null);
        this.paramForm.controls['batch_name'].setValue(null);
        this.setPage(null, true);
    }
    onChangeSchoolLevelAndLocation(item) {
        this.paramForm.controls['school_location_id'].markAsTouched();
        this.paramForm.controls['school_location_id'].setValue(item ? item.school_location_id : null);
        this.paramForm.controls['school_location_name'].setValue(item ? item.school_location_name : null);
        this.paramForm.controls['school_level_id'].markAsTouched();
        this.paramForm.controls['school_level_id'].setValue(item ? item.school_level_id : null);
        this.paramForm.controls['school_level_name'].setValue(item ? item.school_level_name : null);
        this.paramForm.controls['batch_id'].setValue(null);
        this.paramForm.controls['batch_name'].setValue(null);
        this.setPage(null, true);
    }
    onChangeBatch(item) {
        this.paramForm.controls['batch_id'].setValue(item ? item.batch_id : null);
        this.paramForm.controls['batch_name'].setValue(item ? item.batch_name : null);
        this.setPage(null, true);
    }
    getCandidateListV2() {
        return this.admissionService
            .candidateListV2(Object.assign(Object.assign({}, _core_data_page__WEBPACK_IMPORTED_MODULE_2__.PageParam.encode(this.pageParam)), { search: this.search.value, academic_year: this.paramForm.value.academic_year, school_location_id: this.paramForm.value.school_location_id, school_level_id: this.paramForm.value.school_level_id, batch_id: this.paramForm.value.batch_id, step: 'Discount' }))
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
                this.error.list = i.message;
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
            { prop: event.prop, dir: event.dir === _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_16__.SortDirection.desc ? _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_16__.SortDirection.desc : _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_16__.SortDirection.asc },
        ];
        // get data & reset page
        this.setPage(1, true);
    }
    setPage(pageNumber = 1, reset = false, openDetail = false) {
        pageNumber = reset ? 1 : (pageNumber || this.currentPage || 1);
        if (!this.paramForm.controls['academic_year'].value) {
            return;
        }
        if (reset) {
            this.datatableHide = true;
            this.loading.candidateList = 0;
            this.pageParam.resetPage(50);
            this.rows = [];
            this.currentPage = 1;
        }
        this.currentPage = pageNumber;
        this.pageParam.page_number = pageNumber - 1;
        this.pageParam.size = 50;
        this.pageParam.offset = (pageNumber - 1) * 15;
        this.loading.candidateList++;
        this.ref.detectChanges();
        this.getCandidateListV2().subscribe((pagedData) => {
            if (!pagedData) {
                this.loading.candidateList--;
                this.ref.detectChanges();
                return;
            }
            // update total count
            this.pageParam.total_elements = pagedData.page.total_elements;
            // replace rows with current page data
            this.rows = pagedData.data || [];
            this.loading.candidateList--;
            this.datatableHide = false;
            // detect changes
            this.ref.detectChanges();
            if (openDetail) {
                this.getCandidateFeeRelationV2(this.discountCandidate.row, this.discountCandidate.index, true);
            }
            else {
                this.scrollTableToTop();
            }
        }, (error) => {
            this.datatableHide = false;
            this.loading.candidateList--;
            // detect changes
            this.ref.detectChanges();
        });
    }
    scrollTableToTop() {
        (0,_core_utils_scroll_layout__WEBPACK_IMPORTED_MODULE_4__.scrollLayoutToTop)();
    }
    openModal() {
        this.open = !this.open;
    }
    closeModal(item) {
        this.open = !item;
    }
    onDetailCandidate(row) {
        this.router.navigate([`../../candidate-v2/information-v2/${row.candidate_id}/profile`], { relativeTo: this.route });
    }
    onAddDiscount(feeIndex, feeRelation, edit = false, feeSelectedDiscount = null) {
        this.loading.discountList[feeIndex] = true;
        this.tempDiscountOrder = [];
        this.activeFeeRelation = feeRelation;
        this.activeFeeRelation.after_discount = feeRelation.before_discount;
        this.activeFeeRelation.total_payment = feeRelation.total_payment;
        this.editing = edit;
        this.activeFeeIndex = feeIndex;
        this.candidateId = this.discountCandidate.row.candidate_id;
        this.subscriber.discount_list = this.financeService
            .admissionDiscountSelectList({
            school_location_id: this.discountCandidate.row.enroll_school_location_id,
        })
            .subscribe((response) => {
            if (response.status) {
                this.discounts = response.data;
                if (edit === true) {
                    feeSelectedDiscount.forEach((i) => {
                        const index = this.discounts.findIndex((j) => +i.discount_id === +j.discount_id);
                        this.discounts[index].checked = index !== -1;
                        if (this.discounts[index].checked === true) {
                            this.discounts[index].order = this.tempDiscountOrder.length;
                            this.tempDiscountOrder.push(this.discounts[index]);
                        }
                    });
                    this.calculateDiscount();
                }
                this.modalRef = this.modal.open(this.modalTableAddDiscount, {
                    ariaLabelledBy: 'modal-basic-title',
                    size: 'lg',
                    centered: true,
                });
                this.ref.detectChanges();
            }
            this.loading.discountList[feeIndex] = false;
            this.ref.detectChanges();
        }, (error) => {
            this.error.list = error.message;
            this.toastr.danger(error.message, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error);
            this.ref.detectChanges();
        });
    }
    onCheckDiscount(item, index) {
        this.discounts[index].checked = item;
        if (item === true) {
            this.discounts[index].order = this.tempDiscountOrder.length;
            this.tempDiscountOrder.push(this.discounts[index]);
        }
        else {
            this.discounts[index].order = null;
            const tempDiscountIndex = this.tempDiscountOrder.indexOf(this.discounts[index]);
            this.tempDiscountOrder.splice(tempDiscountIndex, 1);
        }
        let counter = 0;
        this.tempDiscountOrder.forEach((discount) => {
            if (discount !== null) {
                discount.order = counter++;
            }
        });
        const temp = this.calculateDiscount();
        if (this.discounts[index].checked) {
            this.discounts[index].success = temp;
        }
    }
    close() {
        this.modal.dismissAll();
    }
    calculateDiscount() {
        this.activeFeeRelation.after_discount = this.activeFeeRelation.before_discount;
        this.tempDiscountOrder.forEach((discount) => {
            if (discount.discount_type === false) {
                this.activeFeeRelation.after_discount = this.activeFeeRelation.after_discount - discount.discount_value;
            }
            else {
                this.activeFeeRelation.after_discount =
                    this.activeFeeRelation.after_discount * (1 - discount.discount_value / 100);
            }
        });
    }
    calculateLiveDiscount(discount) {
        if (discount.discount_type === false) {
            if (this.activeFeeRelation.after_discount - discount.discount_value - this.activeFeeRelation.total_payment < 0) {
                return true;
            }
        }
        else {
            if ((this.activeFeeRelation.after_discount * (1 - discount.discount_value / 100)) - this.activeFeeRelation.total_payment < 0 && this.activeFeeRelation.after_discount > 0) {
                return true;
            }
        }
        return false;
    }
    onAddDiscountToFee(feeIndex) {
        this.translate
            .get([
            'other.menu_admission.mapping_discount.discount',
            'other.menu_admission.mapping_discount.confirm_save_discount_text',
        ])
            .subscribe((translations) => {
            sweetalert2__WEBPACK_IMPORTED_MODULE_3___default().fire({
                icon: 'warning',
                title: translations['other.menu_admission.mapping_discount.discount'],
                text: translations['other.menu_admission.mapping_discount.confirm_save_discount_text'],
                showCancelButton: true,
                confirmButtonText: 'Yes',
                allowOutsideClick: false,
                reverseButtons: true,
            })
                .then((result) => (0,tslib__WEBPACK_IMPORTED_MODULE_20__.__awaiter)(this, void 0, void 0, function* () {
                if (result.isConfirmed) {
                    this.modalRef.close('modalTableAddDiscount');
                    this.loading.save_discount[feeIndex] = true;
                    this.subscriber.discount_list = this.admissionService
                        .candidateFeeDiscountCreateV2({
                        candidate_id: this.candidateId,
                        fee_relation_id: this.feeRelations[feeIndex].fee_relation_id,
                        discounts: this.tempDiscountOrder,
                        school_location_id: this.feeRelations[feeIndex].school_location_id,
                        payment_category_id: this.feeRelations[feeIndex].payment_category_id,
                        accumulation: this.feeRelations[feeIndex].accumulation,
                    })
                        .subscribe((response) => {
                        if (response.status) {
                            this.tempDiscountOrder = [];
                            this.toastr.success(_core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.success.data_saved, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.success.success);
                            this.close();
                            this.rows[this.discountCandidate.index] = undefined;
                            this.setPage(null, false, true);
                        }
                        else {
                            this.toastr.danger(response.message, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error);
                        }
                        this.loading.save_discount[feeIndex] = false;
                        this.ref.detectChanges();
                    }, (error) => {
                        this.loading.save_discount[feeIndex] = false;
                        this.error.list = error.message;
                        this.toastr.danger(error.message, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error);
                        this.ref.detectChanges();
                    });
                }
            }));
        });
    }
    checkPaymentIntegration() {
        this.loading.check_payment_integration = true;
        this
            .admissionService
            .checkPaymentIntegration()
            .subscribe(res => {
            if (res.status) {
                this.loading.check_payment_integration = false;
                this.paymentIntegrationData = res.data;
                if (this.paymentIntegrationData) {
                    const isEmpty = Object.keys(this.paymentIntegrationData).length === 0;
                    if (!isEmpty) {
                        this.isPaymentGateway = true;
                        this.integrations = Object.values(this.paymentIntegrationData);
                    }
                }
                if (this.isPaymentGateway) {
                    // cek apakah payment gateway VA BCA aktif atau tidak
                    for (const integration of this.integrations) {
                        if (integration.code === 'BCA' && integration.connected) {
                            this.isVaActive = true;
                            this.bankCode = integration.code;
                        }
                        // if (integration.code === 'XENDIT' && integration.connected) {
                        //   this.isNonVaActive = true;
                        // }
                    }
                }
                // harus panggil fungsi ini di sini supaya bisa cek apakah VA BCA aktif
                // this.getCandidateFeeRelation();
            }
            else {
                this.loading.check_payment_integration = false;
                this.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error);
            }
            this.ref.detectChanges();
        }, err => {
            this.toastr.danger(this.error, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error);
            this.loading.check_payment_integration = false;
            this.ref.detectChanges();
        });
    }
    getCandidateFeeRelationV2(row, rowIndex, edit = false) {
        this.editing = edit;
        if (this.subscriber.relation) {
            this.subscriber.relation.unsubscribe();
        }
        this.candidateId = row.candidate_id;
        this.discountCandidate = { row, index: rowIndex };
        this.loading.relation = true;
        const query = {
            is_va_active: this.isVaActive,
            bank_code: this.bankCode,
        };
        this.subscriber.relation = this.admissionService
            .candidateFeeRelationV2(this.candidateId, { discount: true }, query)
            .subscribe((res) => {
            var _a, _b, _c, _d;
            if (res.status) {
                this.feeRelations = ((_a = res.data) === null || _a === void 0 ? void 0 : _a.fees) || [];
                this.isCompleted = ((_b = res.data) === null || _b === void 0 ? void 0 : _b.is_completed) || false;
                this.totalRemaining = ((_c = res.data) === null || _c === void 0 ? void 0 : _c.total_remaining) || 0;
                this.feeRelations.forEach((item) => {
                    item.payment = item.fee_amount - item.remaining;
                });
                if (((_d = res.data) === null || _d === void 0 ? void 0 : _d.total_remaining) < 1) {
                    this.isTotallyPaid = true;
                }
                this.modalRef = this.modal.open(this.modalTableShowFeeRelation, {
                    ariaLabelledBy: 'modal-basic-title',
                    keyboard: false,
                    backdrop: 'static',
                    fullscreen: true,
                    centered: true,
                    size: 'xl',
                });
            }
            else {
                this.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error);
            }
            this.loading.relation = false;
            this.ref.detectChanges();
        }, (err) => {
            this.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error);
            this.loading.relation = false;
            this.ref.detectChanges();
        });
    }
}
MappingDiscountV2Component.ɵfac = function MappingDiscountV2Component_Factory(t) { return new (t || MappingDiscountV2Component)(_angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_21__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_21__.ActivatedRoute), _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵdirectiveInject"](_core_api_auth_service__WEBPACK_IMPORTED_MODULE_5__.AuthService), _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵdirectiveInject"](_core_api_admission_service__WEBPACK_IMPORTED_MODULE_6__.AdmissionService), _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵdirectiveInject"](_core_api_finance_service__WEBPACK_IMPORTED_MODULE_7__.FinanceService), _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵdirectiveInject"](_ngx_translate_core__WEBPACK_IMPORTED_MODULE_22__.TranslateService), _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_23__.NbToastrService), _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_15__.ChangeDetectorRef), _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵdirectiveInject"](_ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_24__.NgbModal)); };
MappingDiscountV2Component.ɵcmp = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵdefineComponent"]({ type: MappingDiscountV2Component, selectors: [["skr-mapping-discount-v2"]], viewQuery: function MappingDiscountV2Component_Query(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵviewQuery"](_c0, 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵviewQuery"](_c1, 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵviewQuery"](_c2, 5);
    } if (rf & 2) {
        let _t;
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵloadQuery"]()) && (ctx.dataTable = _t.first);
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵloadQuery"]()) && (ctx.modalTableAddDiscount = _t.first);
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵloadQuery"]()) && (ctx.modalTableShowFeeRelation = _t.first);
    } }, decls: 6, vars: 9, consts: [[4, "ngIf"], ["step", "Discount", 3, "academicYear", "batchId", "batchName", "open", "schoolLevelId", "schoolLevelName", "schoolLocationId", "schoolLocationName", "close"], ["modalTableShowFeeRelation", ""], ["modalTableAddDiscount", ""], [1, "col-md-12", "mt-3"], [1, "row"], [3, "formGroup"], [1, "col-md-3", "mb-3", "pl-0"], [3, "tag", "academicYearChanged"], [3, "isDisabled", "academicYear", "usingLocalStorage", "schoolLevelAndLocationChanged"], [3, "academicYear", "isDisabled", "schoolLevelId", "placeholder", "isUsedForRead", "schoolLocationId", "batchChanged"], ["class", "col-md-3 mb-3 pl-0", 4, "ngIf"], ["class", "row", 4, "ngIf"], [1, "align-self-lg-end"], ["type", "text", "fullWidth", "", "nbInput", "", 3, "formControl", "placeholder"], ["nbSuffix", "", "nbButton", "", "ghost", ""], ["pack", "eva", 3, "icon"], [1, "col-md-12"], ["status", "warning", 3, "textContent"], [1, "skr-data-table", "mt-3"], ["dataTable", ""], [3, "show"], [1, "table-responsive"], [1, "table", "table-bordered", "table-sm"], [1, "text-center", "thead-dark", "text-nowrap"], [3, "skrSortableColumn", "pageParam", "sortable", "sort", 4, "ngFor", "ngForOf"], [4, "ngFor", "ngForOf"], [3, "currentPage", "totalElements", "pageSize", "pageChange"], [3, "skrSortableColumn", "pageParam", "sort"], ["colHeader", "skrSortableColumn"], ["class", "skr-sort-icon", 3, "asc", "desc", 4, "ngIf"], [1, "skr-sort-icon"], [1, "font-weight-bold", "cursor-pointer", 3, "click"], [1, "d-flex", "flex-column"], ["nbButton", "", "status", "primary", "size", "small", 3, "click", 4, "ngIf"], ["nbButton", "", "status", "primary", "size", "small", 3, "click"], ["icon", "plus-outline", 1, "mr-1"], ["nbButton", "", "status", "warning", "size", "small", 3, "click", 4, "ngIf"], ["nbButton", "", "status", "warning", "size", "small", 3, "click"], ["icon", "edit-outline", 1, "mr-1"], [1, "text-center", "text-muted", "py-4"], [1, "modal-header"], [1, "modal-title"], [1, "modal-body"], [1, "table-responsive", "overflow-hidden"], [1, "table", "table-bordered"], [1, "text-center", "thead-dark"], [1, "text-center"], ["class", "text-center", 4, "ngIf"], [1, "modal-footer", "d-flex", "justify-content-between"], ["nbButton", "", "status", "warning", 3, "click"], ["icon", "close-outline", 1, "mr-1"], ["nbButton", "", "status", "success", 3, "click"], ["icon", "checkmark-outline", 1, "mr-1"], [1, "text-success"], [1, "text-danger"], [1, "text-warning"], ["nbButton", "", "status", "success", "size", "small", 3, "disabled", "nbSpinner", "click"], ["nbButton", "", "status", "warning", "size", "small", 3, "disabled", "nbSpinner", "click"], ["colspan", "6", 1, "font-weight-bold"], ["colspan", "6"], [1, "col-md-3"], [1, "col-md-1"], [1, "col-md-2"], ["aria-label", "Close", "type", "button", 1, "close", 3, "click"], ["aria-hidden", "true"], [1, "row", "mt-2"], [1, "thead-dark", "text-center"], [3, "disabled", "checked", "checkedChange"]], template: function MappingDiscountV2Component_Template(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtemplate"](0, MappingDiscountV2Component_nb_card_0_Template, 15, 16, "nb-card", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](1, "skr-admission-candidate-export-excel", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵlistener"]("close", function MappingDiscountV2Component_Template_skr_admission_candidate_export_excel_close_1_listener($event) { return ctx.closeModal($event); });
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtemplate"](2, MappingDiscountV2Component_ng_template_2_Template, 50, 37, "ng-template", null, 2, _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtemplateRefExtractor"]);
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtemplate"](4, MappingDiscountV2Component_ng_template_4_Template, 56, 29, "ng-template", null, 3, _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtemplateRefExtractor"]);
    } if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("ngIf", ctx.authService.userPermission[ctx.permissions.view]);
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](1);
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("academicYear", ctx.paramForm.get("academic_year").value)("batchId", ctx.paramForm.get("batch_id").value)("batchName", ctx.paramForm.get("batch_name").value)("open", ctx.open)("schoolLevelId", ctx.paramForm.get("school_level_id").value)("schoolLevelName", ctx.paramForm.get("school_location_name").value)("schoolLocationId", ctx.paramForm.get("school_location_id").value)("schoolLocationName", ctx.paramForm.get("school_location_name").value);
    } }, directives: [_angular_common__WEBPACK_IMPORTED_MODULE_25__.NgIf, _core_components_admission_candidate_export_excel_admission_candidate_export_excel_component__WEBPACK_IMPORTED_MODULE_8__.AdmissionCandidateExportExcelComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_23__.NbCardComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_23__.NbCardBodyComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_17__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_17__.FormGroupDirective, _theme_components_select_options_academic_year_academic_year_component__WEBPACK_IMPORTED_MODULE_9__.AcademicYearComponent, _theme_components_select_options_school_level_and_location_filtered_school_level_and_location_filtered_component__WEBPACK_IMPORTED_MODULE_10__.SchoolLevelAndLocationFilteredComponent, _core_components_select_batch_select_batch_component__WEBPACK_IMPORTED_MODULE_11__.SelectBatchComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_23__.NbFormFieldComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_23__.NbInputDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_17__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_17__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_17__.FormControlDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_23__.NbButtonComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_23__.NbSuffixDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_23__.NbIconComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_23__.NbAlertComponent, _theme_components_status_loading_status_loading_component__WEBPACK_IMPORTED_MODULE_12__.StatusLoadingComponent, _angular_common__WEBPACK_IMPORTED_MODULE_25__.NgForOf, _theme_components_pagination_pagination_component__WEBPACK_IMPORTED_MODULE_13__.PaginationComponent, _theme_directives_sortable_column_directive__WEBPACK_IMPORTED_MODULE_14__.SortableColumnDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_23__.NbSpinnerDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_23__.NbCheckboxComponent], pipes: [_ngx_translate_core__WEBPACK_IMPORTED_MODULE_22__.TranslatePipe, _angular_common__WEBPACK_IMPORTED_MODULE_25__.DecimalPipe, _angular_common__WEBPACK_IMPORTED_MODULE_25__.DatePipe], styles: [""], changeDetection: 0 });


/***/ }),

/***/ 32489:
/*!*****************************************************************************************!*\
  !*** ./src/app/pages/admission/discount/mapping-discount/mapping-discount.component.ts ***!
  \*****************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "MappingDiscountComponent": function() { return /* binding */ MappingDiscountComponent; }
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! tslib */ 65353);
/* harmony import */ var _core_data_permissions__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../@core/data/permissions */ 19414);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @angular/forms */ 93324);
/* harmony import */ var _core_data_code__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../@core/data/code */ 93605);
/* harmony import */ var _core_data_page__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../@core/data/page */ 63784);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! rxjs/operators */ 37299);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! rxjs/operators */ 88561);
/* harmony import */ var _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @swimlane/ngx-datatable */ 85297);
/* harmony import */ var sweetalert2__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! sweetalert2 */ 3420);
/* harmony import */ var sweetalert2__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(sweetalert2__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/core */ 42741);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @angular/router */ 29535);
/* harmony import */ var _core_api_auth_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../../@core/api/auth.service */ 20586);
/* harmony import */ var _core_api_admission_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../../@core/api/admission.service */ 78891);
/* harmony import */ var _core_api_finance_service__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../../../@core/api/finance.service */ 27735);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @ngx-translate/core */ 81633);
/* harmony import */ var _nebular_theme__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @nebular/theme */ 53881);
/* harmony import */ var _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! @ng-bootstrap/ng-bootstrap */ 72075);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! @angular/common */ 16274);
/* harmony import */ var _core_components_admission_candidate_export_excel_admission_candidate_export_excel_component__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../../../@core/components/admission-candidate-export-excel/admission-candidate-export-excel.component */ 86770);
/* harmony import */ var _theme_components_select_options_academic_year_academic_year_component__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../../../@theme/components/select-options/academic-year/academic-year.component */ 51266);
/* harmony import */ var _theme_components_select_options_school_level_and_location_filtered_school_level_and_location_filtered_component__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../../../@theme/components/select-options/school-level-and-location-filtered/school-level-and-location-filtered.component */ 23414);
/* harmony import */ var _core_components_select_batch_select_batch_component__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../../../@core/components/select-batch/select-batch.component */ 35860);























const _c0 = ["tableCandidateList"];
const _c1 = ["modalTableAddDiscount"];
const _c2 = ["modalTableShowFeeRelation"];
function MappingDiscountComponent_nb_card_0_div_12_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "nb-form-field", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](2, "input", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](4, "button", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](5, "nb-icon", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](3, 4, "other.menu_admission.batch.list.search"));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("formControl", ctx_r5.search);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("icon", "search-outline");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵattribute"]("aria-label", "search data  ");
} }
function MappingDiscountComponent_nb_card_0_div_13_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "div", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](2, "nb-alert", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("textContent", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](3, 1, "other.menu_admission.admission_report.academic_year_validation"));
} }
function MappingDiscountComponent_nb_card_0_ng_container_14_ng_container_1_ng_template_5_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](0);
} if (rf & 2) {
    const value_r16 = ctx.value;
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", value_r16, " ");
} }
function MappingDiscountComponent_nb_card_0_ng_container_14_ng_container_1_ng_template_7_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](0);
} if (rf & 2) {
    const value_r17 = ctx.value;
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", value_r17, " ");
} }
function MappingDiscountComponent_nb_card_0_ng_container_14_ng_container_1_ng_template_10_Template(rf, ctx) { if (rf & 1) {
    const _r21 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "span", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function MappingDiscountComponent_nb_card_0_ng_container_14_ng_container_1_ng_template_10_Template_span_click_0_listener() { const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r21); const row_r19 = restoredCtx.row; const ctx_r20 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](4); return ctx_r20.onDetailCandidate(row_r19); });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} if (rf & 2) {
    const index_r18 = ctx.rowIndex;
    const ctx_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", ctx_r12.rows[index_r18].candidate_name, " ");
} }
function MappingDiscountComponent_nb_card_0_ng_container_14_ng_container_1_ng_template_13_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} if (rf & 2) {
    const value_r22 = ctx.value;
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](value_r22);
} }
function MappingDiscountComponent_nb_card_0_ng_container_14_ng_container_1_ng_template_16_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} if (rf & 2) {
    const value_r23 = ctx.value;
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](value_r23);
} }
function MappingDiscountComponent_nb_card_0_ng_container_14_ng_container_1_ng_template_19_ng_container_0_button_2_Template(rf, ctx) { if (rf & 1) {
    const _r32 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "button", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function MappingDiscountComponent_nb_card_0_ng_container_14_ng_container_1_ng_template_19_ng_container_0_button_2_Template_button_click_0_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r32); const ctx_r31 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2); const row_r24 = ctx_r31.row; const rowIndex_r26 = ctx_r31.rowIndex; const ctx_r30 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](4); return ctx_r30.getCandidateFeeRelation(row_r24, rowIndex_r26); });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1, " ADD DISCOUNT ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} }
function MappingDiscountComponent_nb_card_0_ng_container_14_ng_container_1_ng_template_19_ng_container_0_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "div", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](2, MappingDiscountComponent_nb_card_0_ng_container_14_ng_container_1_ng_template_19_ng_container_0_button_2_Template, 2, 0, "button", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r27 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r27.authService.userPermission[ctx_r27.permissions.add]);
} }
function MappingDiscountComponent_nb_card_0_ng_container_14_ng_container_1_ng_template_19_ng_container_1_button_2_Template(rf, ctx) { if (rf & 1) {
    const _r36 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "button", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function MappingDiscountComponent_nb_card_0_ng_container_14_ng_container_1_ng_template_19_ng_container_1_button_2_Template_button_click_0_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r36); const ctx_r35 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2); const row_r24 = ctx_r35.row; const rowIndex_r26 = ctx_r35.rowIndex; const ctx_r34 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](4); return ctx_r34.getCandidateFeeRelation(row_r24, rowIndex_r26, true); });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1, " EDIT DISCOUNT ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} }
function MappingDiscountComponent_nb_card_0_ng_container_14_ng_container_1_ng_template_19_ng_container_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "div", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](2, MappingDiscountComponent_nb_card_0_ng_container_14_ng_container_1_ng_template_19_ng_container_1_button_2_Template, 2, 0, "button", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r28 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r28.authService.userPermission[ctx_r28.permissions.edit]);
} }
function MappingDiscountComponent_nb_card_0_ng_container_14_ng_container_1_ng_template_19_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](0, MappingDiscountComponent_nb_card_0_ng_container_14_ng_container_1_ng_template_19_ng_container_0_Template, 3, 1, "ng-container", 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](1, MappingDiscountComponent_nb_card_0_ng_container_14_ng_container_1_ng_template_19_ng_container_1_Template, 3, 1, "ng-container", 0);
} if (rf & 2) {
    const value_r25 = ctx.value;
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", !value_r25 || value_r25.length === 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", value_r25 && value_r25.length > 0);
} }
function MappingDiscountComponent_nb_card_0_ng_container_14_ng_container_1_Template(rf, ctx) { if (rf & 1) {
    const _r38 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "ngx-datatable", 19, 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("sort", function MappingDiscountComponent_nb_card_0_ng_container_14_ng_container_1_Template_ngx_datatable_sort_1_listener($event) { _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r38); const ctx_r37 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](3); return ctx_r37.setPageSort($event); })("page", function MappingDiscountComponent_nb_card_0_ng_container_14_ng_container_1_Template_ngx_datatable_page_1_listener($event) { _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r38); const ctx_r39 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](3); return ctx_r39.setPage($event); });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](3, "ngx-datatable-column", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](5, MappingDiscountComponent_nb_card_0_ng_container_14_ng_container_1_ng_template_5_Template, 1, 1, "ng-template", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](6, "ngx-datatable-column", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](7, MappingDiscountComponent_nb_card_0_ng_container_14_ng_container_1_ng_template_7_Template, 1, 1, "ng-template", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](8, "ngx-datatable-column", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](9, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](10, MappingDiscountComponent_nb_card_0_ng_container_14_ng_container_1_ng_template_10_Template, 2, 1, "ng-template", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](11, "ngx-datatable-column", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](12, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](13, MappingDiscountComponent_nb_card_0_ng_container_14_ng_container_1_ng_template_13_Template, 2, 1, "ng-template", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](14, "ngx-datatable-column", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](15, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](16, MappingDiscountComponent_nb_card_0_ng_container_14_ng_container_1_ng_template_16_Template, 2, 1, "ng-template", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](17, "ngx-datatable-column", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](18, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](19, MappingDiscountComponent_nb_card_0_ng_container_14_ng_container_1_ng_template_19_Template, 2, 2, "ng-template", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r8 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("rows", ctx_r8.rows)("loadingIndicator", ctx_r8.loading.candidateList > 0)("headerHeight", 40)("scrollbarV", true)("scrollbarH", true)("footerHeight", 30)("rowHeight", 40)("externalPaging", true)("externalSorting", true)("sortType", ctx_r8.sortType.multi)("count", ctx_r8.pageParam.total_elements)("offset", ctx_r8.pageParam.page_number)("sorts", ctx_r8.pageParam.sorts);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpropertyInterpolate"]("name", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](4, 30, "other.menu_admission.test_score.school_level"));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("flexGrow", 1)("sortable", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("flexGrow", 1)("sortable", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpropertyInterpolate"]("name", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](9, 32, "other.menu_admission.candidate.list.registration.candidate_name"));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("flexGrow", 1)("sortable", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpropertyInterpolate"]("name", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](12, 34, "other.menu_admission.test_attendance.gender"));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("flexGrow", 1)("sortable", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpropertyInterpolate"]("name", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](15, 36, "other.menu_admission.candidate.list.all_candidate.current_status"));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("flexGrow", 1)("sortable", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpropertyInterpolate"]("name", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](18, 38, "main.action"));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("flexGrow", 1)("sortable", false);
} }
function MappingDiscountComponent_nb_card_0_ng_container_14_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](1, MappingDiscountComponent_nb_card_0_ng_container_14_ng_container_1_Template, 20, 40, "ng-container", 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", !ctx_r7.datatableHide);
} }
function MappingDiscountComponent_nb_card_0_Template(rf, ctx) { if (rf & 1) {
    const _r41 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "nb-card");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "nb-card-body");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](2, "div", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](3, "div", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](4, 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](5, "div", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](6, "skr-select-academic-year", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("academicYearChanged", function MappingDiscountComponent_nb_card_0_Template_skr_select_academic_year_academicYearChanged_6_listener($event) { _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r41); const ctx_r40 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](); return ctx_r40.onChangeAcademicYear($event); });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](7, "div", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](8, "skr-select-school-level-and-location-filtered", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("schoolLevelAndLocationChanged", function MappingDiscountComponent_nb_card_0_Template_skr_select_school_level_and_location_filtered_schoolLevelAndLocationChanged_8_listener($event) { _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r41); const ctx_r42 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](); return ctx_r42.onChangeSchoolLevelAndLocation($event); });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](9, "div", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](10, "skr-select-batch", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("batchChanged", function MappingDiscountComponent_nb_card_0_Template_skr_select_batch_batchChanged_10_listener($event) { _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r41); const ctx_r43 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](); return ctx_r43.onChangeBatch($event); });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](11, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](12, MappingDiscountComponent_nb_card_0_div_12_Template, 6, 6, "div", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](13, MappingDiscountComponent_nb_card_0_div_13_Template, 4, 3, "div", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](14, MappingDiscountComponent_nb_card_0_ng_container_14_Template, 2, 1, "ng-container", 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("formGroup", ctx_r0.paramForm);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("isDisabled", !ctx_r0.paramForm.get("academic_year").value)("academicYear", ctx_r0.paramForm.get("academic_year").value)("usingLocalStorage", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("academicYear", ctx_r0.paramForm.controls["academic_year"].value)("isDisabled", !ctx_r0.paramForm.controls["school_location_id"].value)("schoolLevelId", ctx_r0.paramForm.controls["school_level_id"].value)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](11, 13, "other.menu_admission.test_schedule.add.all_registration_batch"))("isUsedForRead", true)("schoolLocationId", ctx_r0.paramForm.controls["school_location_id"].value);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r0.paramForm.controls["academic_year"].value);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", !ctx_r0.paramForm.controls["academic_year"].value);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r0.paramForm.controls["academic_year"].value);
} }
function MappingDiscountComponent_ng_template_2_div_6_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "div", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](2, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r46 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](4, 1, ctx_r46.error.no_data_found));
} }
function MappingDiscountComponent_ng_template_2_ng_container_38_tr_1_ng_container_14_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "label", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](3, 1, "other.menu_admission.candidate.list.discount_approval.approved"));
} }
function MappingDiscountComponent_ng_template_2_ng_container_38_tr_1_ng_container_15_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "label", 48);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](3, 1, "other.menu_admission.candidate.list.discount_approval.rejected"));
} }
function MappingDiscountComponent_ng_template_2_ng_container_38_tr_1_ng_container_16_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "label", 49);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](3, 1, "other.menu_admission.candidate.list.discount_approval.unapproved"));
} }
function MappingDiscountComponent_ng_template_2_ng_container_38_tr_1_ng_container_24_Template(rf, ctx) { if (rf & 1) {
    const _r60 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "button", 50);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function MappingDiscountComponent_ng_template_2_ng_container_38_tr_1_ng_container_24_Template_button_click_1_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r60); const ctx_r59 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](); const feeIndex_r52 = ctx_r59.index; const feeRelation_r51 = ctx_r59.$implicit; const ctx_r58 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](3); return ctx_r58.onAddDiscount(feeIndex_r52, feeRelation_r51, false); });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r61 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();
    const feeIndex_r52 = ctx_r61.index;
    const feeRelation_r51 = ctx_r61.$implicit;
    const ctx_r56 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("disabled", ctx_r56.loading.save_discount[feeIndex_r52] || +feeRelation_r51.before_discount === 0 || !feeRelation_r51.before_discount || feeRelation_r51.installment_description !== null)("nbSpinner", ctx_r56.loading.save_discount[feeIndex_r52]);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](3, 3, "other.menu_admission.mapping_discount.add_discount"), " ");
} }
function MappingDiscountComponent_ng_template_2_ng_container_38_tr_1_ng_container_25_Template(rf, ctx) { if (rf & 1) {
    const _r64 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "button", 51);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function MappingDiscountComponent_ng_template_2_ng_container_38_tr_1_ng_container_25_Template_button_click_1_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r64); const ctx_r63 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](); const feeIndex_r52 = ctx_r63.index; const feeRelation_r51 = ctx_r63.$implicit; const ctx_r62 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](3); return ctx_r62.onAddDiscount(feeIndex_r52, feeRelation_r51, true, feeRelation_r51.discounts); });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r65 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();
    const feeIndex_r52 = ctx_r65.index;
    const feeRelation_r51 = ctx_r65.$implicit;
    const ctx_r57 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("disabled", ctx_r57.loading.save_discount[feeIndex_r52] || +feeRelation_r51.before_discount === 0 || !feeRelation_r51.before_discount || feeRelation_r51.installment_description !== null)("nbSpinner", ctx_r57.loading.save_discount[feeIndex_r52]);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](3, 3, "other.menu_admission.mapping_discount.edit_discount"), " ");
} }
function MappingDiscountComponent_ng_template_2_ng_container_38_tr_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "tr");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](3, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](5, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](7, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](9, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](10, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](11);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](12, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](13, "br");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](14, MappingDiscountComponent_ng_template_2_ng_container_38_tr_1_ng_container_14_Template, 4, 3, "ng-container", 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](15, MappingDiscountComponent_ng_template_2_ng_container_38_tr_1_ng_container_15_Template, 4, 3, "ng-container", 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](16, MappingDiscountComponent_ng_template_2_ng_container_38_tr_1_ng_container_16_Template, 4, 3, "ng-container", 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](17, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](18);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](19, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](20, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](21);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](22, "date");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](23, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](24, MappingDiscountComponent_ng_template_2_ng_container_38_tr_1_ng_container_24_Template, 4, 5, "ng-container", 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](25, MappingDiscountComponent_ng_template_2_ng_container_38_tr_1_ng_container_25_Template, 4, 5, "ng-container", 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} if (rf & 2) {
    const feeRelation_r51 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](feeRelation_r51.fee_name);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](feeRelation_r51.va_number ? feeRelation_r51.va_number : "-");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](feeRelation_r51.bank_code ? feeRelation_r51.bank_code : "-");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"]("Rp.", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](9, 12, feeRelation_r51.before_discount || 0), "");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" Rp.", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](12, 14, feeRelation_r51.fee_amount), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", feeRelation_r51.all_approved === "true" && feeRelation_r51.discounts.length > 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", feeRelation_r51.all_approved === "false");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", feeRelation_r51.all_approved === "unapproved");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"]("Rp.", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](19, 16, feeRelation_r51.total_payment), "");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind2"](22, 18, feeRelation_r51.due_date, "dd LLLL yyyy"));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", feeRelation_r51.discounts.length === 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", feeRelation_r51.discounts.length > 0);
} }
function MappingDiscountComponent_ng_template_2_ng_container_38_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](1, MappingDiscountComponent_ng_template_2_ng_container_38_tr_1_Template, 26, 21, "tr", 46);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r47 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngForOf", ctx_r47.feeRelations);
} }
function MappingDiscountComponent_ng_template_2_tr_39_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "tr");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "td", 52);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](3, 1, "No Data"));
} }
function MappingDiscountComponent_ng_template_2_tfoot_40_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "tfoot", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "tr");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](2, "td", 53);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](3, "div", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](4, "div", 54);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](6, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](7, "div", 55);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](8, ":");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](9, "div", 56);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](11, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r49 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](6, 2, "Total Remaining"));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"]("Rp.", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](11, 4, ctx_r49.totalRemaining), "");
} }
function MappingDiscountComponent_ng_template_2_Template(rf, ctx) { if (rf & 1) {
    const _r67 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "h5", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](5, "div", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](6, MappingDiscountComponent_ng_template_2_div_6_Template, 5, 3, "div", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](7, "div", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](8, "div", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](9, "div", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](10, "table", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](11, "thead", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](12, "tr");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](13, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](14);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](15, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](16, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](17);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](18, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](19, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](20);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](21, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](22, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](23);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](24, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](25, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](26);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](27, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](28, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](29);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](30, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](31, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](32);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](33, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](34, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](35);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](36, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](37, "tbody", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](38, MappingDiscountComponent_ng_template_2_ng_container_38_Template, 2, 1, "ng-container", 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](39, MappingDiscountComponent_ng_template_2_tr_39_Template, 4, 3, "tr", 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](40, MappingDiscountComponent_ng_template_2_tfoot_40_Template, 12, 6, "tfoot", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](41, "div", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](42, "button", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function MappingDiscountComponent_ng_template_2_Template_button_click_42_listener() { const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r67); const c_r44 = restoredCtx.close; return c_r44("close"); });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](43);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](44, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](45, "button", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function MappingDiscountComponent_ng_template_2_Template_button_click_45_listener() { const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r67); const c_r44 = restoredCtx.close; return c_r44("close"); });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](46);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](47, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](3, 15, ctx_r2.editing === false ? "other.menu_admission.master_discount.list.add_master_discount" : "other.menu_admission.master_discount.list.edit_master_discount"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", !ctx_r2.loading.relation && !ctx_r2.feeRelations);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](15, 17, "other.menu_admission.candidate.list.completed.name_of_payment"));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](18, 19, "other.menu_admission.admission_fee_transaction.va_number"));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](21, 21, "other.menu_admission.admission_fee_transaction.bank_code"));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](24, 23, "other.menu_admission.candidate.list.completed.amount"));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](27, 25, "other.menu_admission.mapping_discount.amount_after_discount"));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](30, 27, "other.menu_admission.candidate.list.completed.payment"));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](33, 29, "other.menu_admission.candidate.list.completed.due_date"));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](36, 31, "main.action"));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r2.feeRelations);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", !ctx_r2.feeRelations);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r2.feeRelations);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](44, 33, "main.close"));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](47, 35, "main.done"));
} }
function MappingDiscountComponent_ng_template_4_ng_container_27_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "tr");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](2, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](4, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](6, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](7, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](9, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r71 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](ctx_r71.activeFeeRelation.fee_name);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"]("Rp.", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](6, 3, ctx_r71.activeFeeRelation.before_discount), "");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"]("Rp.", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](9, 5, ctx_r71.activeFeeRelation.after_discount), "");
} }
function MappingDiscountComponent_ng_template_4_tr_44_ng_container_3_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const discount_r73 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](discount_r73.order + 1);
} }
function MappingDiscountComponent_ng_template_4_tr_44_Template(rf, ctx) { if (rf & 1) {
    const _r78 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "tr");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](2, "nb-checkbox", 61);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("checkedChange", function MappingDiscountComponent_ng_template_4_tr_44_Template_nb_checkbox_checkedChange_2_listener($event) { const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r78); const index_r74 = restoredCtx.index; const ctx_r77 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2); return ctx_r77.onCheckDiscount($event, index_r74); });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](3, MappingDiscountComponent_ng_template_4_tr_44_ng_container_3_Template, 2, 1, "ng-container", 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](4, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](6, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](8, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](9, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](11, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} if (rf & 2) {
    const discount_r73 = ctx.$implicit;
    const ctx_r72 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("disabled", ctx_r72.calculateLiveDiscount(discount_r73) && !discount_r73.checked)("checked", discount_r73.checked);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", discount_r73.checked);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](discount_r73.discount_name);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](8, 8, discount_r73.discount_type === true ? "other.menu_admission.master_discount.percentage" : "other.menu_admission.master_discount.nominal"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate3"](" ", discount_r73.discount_type === false ? "Rp." : null, "", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](11, 10, discount_r73.discount_value), "", discount_r73.discount_type === true ? "%" : null, " ");
} }
function MappingDiscountComponent_ng_template_4_Template(rf, ctx) { if (rf & 1) {
    const _r80 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "h5", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](4, "button", 57);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function MappingDiscountComponent_ng_template_4_Template_button_click_4_listener() { const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r80); const d_r70 = restoredCtx.dismiss; return d_r70("dismiss"); });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](5, "span", 58);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](6, "\u00D7");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](8, "div", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](9, "div", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](10, "div", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](11, "div", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](12, "div", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](13, "div", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](14, "table", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](15, "thead", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](16, "tr");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](17, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](18);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](19, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](20, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](21);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](22, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](23, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](24);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](25, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](26, "tbody", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](27, MappingDiscountComponent_ng_template_4_ng_container_27_Template, 10, 7, "ng-container", 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](28, "div", 59);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](29, "div", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](30, "table", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](31, "thead", 60);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](32, "tr");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](33, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](34, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](35);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](36, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](37, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](38);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](39, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](40, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](41);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](42, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](43, "tbody", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](44, MappingDiscountComponent_ng_template_4_tr_44_Template, 12, 12, "tr", 46);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](45, "div", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](46, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](47, "button", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function MappingDiscountComponent_ng_template_4_Template_button_click_47_listener() { const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r80); const c_r69 = restoredCtx.close; return c_r69("close"); });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](48);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](49, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](50, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](51, "button", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function MappingDiscountComponent_ng_template_4_Template_button_click_51_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r80); const ctx_r82 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](); return ctx_r82.onAddDiscountToFee(ctx_r82.activeFeeIndex); });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](52);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](53, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](3, 11, "other.menu_admission.mapping_discount.select_discount"));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](16);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](19, 13, "other.menu_admission.candidate.list.completed.name_of_payment"));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](22, 15, "other.menu_admission.mapping_discount.amount_before_discount"));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](25, 17, "other.menu_admission.mapping_discount.amount_after_discount"));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r4.activeFeeRelation);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](36, 19, "other.menu_admission.master_discount.discount_name"));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](39, 21, "other.menu_admission.master_discount.discount_type"));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](42, 23, "other.menu_admission.master_discount.discount_value"));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngForOf", ctx_r4.discounts);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](49, 25, "main.cancel"));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](53, 27, "main.save"), " ");
} }
class MappingDiscountComponent {
    constructor(router, route, authService, admissionService, financeService, translate, toastr, ref, modal) {
        this.router = router;
        this.route = route;
        this.authService = authService;
        this.admissionService = admissionService;
        this.financeService = financeService;
        this.translate = translate;
        this.toastr = toastr;
        this.ref = ref;
        this.modal = modal;
        this.pageParam = new _core_data_page__WEBPACK_IMPORTED_MODULE_2__.PageParam({
            sorts: [
                { prop: 'school_location_name', dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_12__.SortDirection.asc },
                { prop: 'username', dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_12__.SortDirection.asc },
                { prop: 'candidate_name', dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_12__.SortDirection.asc },
                { prop: 'gender', dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_12__.SortDirection.asc },
                { prop: 'date_of_birth', dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_12__.SortDirection.asc },
                { prop: 'current_status', dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_12__.SortDirection.asc },
                { prop: 'participant_category', dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_12__.SortDirection.asc },
            ],
        });
        this.sortType = _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_12__.SortType;
        this.loading = {
            candidateList: 0,
            discountList: [],
            submit: false,
            relation: false,
            save_discount: [],
            check_payment_integration: false,
        };
        this.subscriber = {
            discount_list: null,
            submit: null,
            relation: null,
        };
        this.error = {
            academic_year: 'Please select Academic Year',
            no_data_found: 'No Data Found!',
            list: null,
        };
        this.permissions = {
            add: _core_data_permissions__WEBPACK_IMPORTED_MODULE_0__.PERMISSION_ADMISSION_DISCOUNT_MAPPING_ADD,
            edit: _core_data_permissions__WEBPACK_IMPORTED_MODULE_0__.PERMISSION_ADMISSION_DISCOUNT_MAPPING_EDIT,
            delete: _core_data_permissions__WEBPACK_IMPORTED_MODULE_0__.PERMISSION_ADMISSION_DISCOUNT_MAPPING_DELETE,
            view: _core_data_permissions__WEBPACK_IMPORTED_MODULE_0__.PERMISSION_ADMISSION_DISCOUNT_MAPPING_VIEW,
        };
        this.search = new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null);
        this.rows = [];
        this.cache = [];
        this.open = false;
        this.candidateId = null;
        this.feeRelations = [];
        this.totalRemaining = 0;
        this.isCompleted = false;
        this.isTotallyPaid = false;
        this.paymentIntegrationData = null;
        this.isPaymentGateway = false;
        this.integrations = [];
        this.isVaActive = false;
        this.bankCode = null;
        this.discounts = [];
        this.editing = false;
        this.discountCandidate = null;
        this.summary = false;
        this.activeFeeRelation = null;
        this.tempDiscountOrder = [];
        this.activeFeeIndex = null;
        this.datatableHide = false;
    }
    ngOnInit() {
        this.initParamForm();
        this.filter();
        this.checkPaymentIntegration();
    }
    ngOnDestroy() {
        this.modal.dismissAll();
    }
    filter() {
        if (this.searchSubscription) {
            this.searchSubscription.unsubscribe();
        }
        this.searchSubscription = this.search.valueChanges.pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_14__.debounceTime)(1000)).subscribe((res) => {
            this.setPage(null, true);
        });
    }
    initParamForm() {
        this.paramForm = new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormGroup({
            academic_year: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null),
            school_level_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null),
            school_level_name: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null),
            school_location_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null),
            school_location_name: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null),
            batch_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null),
            batch_name: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null),
            search: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null),
        });
    }
    onChangeAcademicYear(item) {
        this.paramForm.controls['academic_year'].setValue(item ? item.academic_year_val : null);
        this.paramForm.controls['school_location_id'].setValue(null);
        this.paramForm.controls['school_location_name'].setValue(null);
        this.paramForm.controls['school_level_id'].setValue(null);
        this.paramForm.controls['school_level_name'].setValue(null);
        this.paramForm.controls['batch_id'].setValue(null);
        this.paramForm.controls['batch_name'].setValue(null);
        this.setPage(null, true);
    }
    onChangeSchoolLevelAndLocation(item) {
        this.paramForm.controls['school_location_id'].markAsTouched();
        this.paramForm.controls['school_location_id'].setValue(item ? item.school_location_id : null);
        this.paramForm.controls['school_location_name'].setValue(item ? item.school_location_name : null);
        this.paramForm.controls['school_level_id'].markAsTouched();
        this.paramForm.controls['school_level_id'].setValue(item ? item.school_level_id : null);
        this.paramForm.controls['school_level_name'].setValue(item ? item.school_level_name : null);
        this.paramForm.controls['batch_id'].setValue(null);
        this.paramForm.controls['batch_name'].setValue(null);
        this.setPage(null, true);
    }
    onChangeBatch(item) {
        this.paramForm.controls['batch_id'].setValue(item ? item.batch_id : null);
        this.paramForm.controls['batch_name'].setValue(item ? item.batch_name : null);
        this.setPage(null, true);
    }
    getCandidateList() {
        return this.admissionService
            .candidateList(Object.assign(Object.assign({}, _core_data_page__WEBPACK_IMPORTED_MODULE_2__.PageParam.encode(this.pageParam)), { search: this.search.value, academic_year: this.paramForm.value.academic_year, school_location_id: this.paramForm.value.school_location_id, school_level_id: this.paramForm.value.school_level_id, batch_id: this.paramForm.value.batch_id, step: 'Discount' }))
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_15__.map)((i) => {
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
                this.error.list = i.message;
                this.toastr.danger(i.message, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error);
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
    setPage(pageInfo = null, reset = false, openDetail = false) {
        var _a;
        if (reset) {
            this.datatableHide = true;
            this.loading.candidateList = 0;
            // reset Page
            pageInfo = this.pageParam.resetPage((_a = this.table) === null || _a === void 0 ? void 0 : _a.pageSize);
            this.rows = [];
            this.cache = [];
        }
        // current page number is determined by last call to setPage
        this.pageParam.fromPageInfo(pageInfo);
        const tempRows = this.rows.slice(this.pageParam.offset, this.pageParam.size * (this.pageParam.page_number + 1));
        if (tempRows.some((value) => !value) && this.loading.candidateList === 0) {
            this.cache[this.pageParam.page_number] = false;
        }
        // don't load same data twice
        if (this.cache[this.pageParam.page_number]) {
            return;
        }
        this.cache[this.pageParam.page_number] = true;
        // counter of pages loading
        this.loading.candidateList++;
        this.getCandidateList().subscribe((pagedData) => {
            if (!pagedData) {
                this.loading.candidateList--;
                this.ref.detectChanges();
                return;
            }
            // update total count
            this.pageParam.total_elements = pagedData.page.total_elements;
            // create array to store data if missing
            if (!this.rows || this.rows.length === 0) {
                // length should be total count
                this.rows = new Array(pagedData.page.total_elements || 0);
            }
            // calc starting index
            const start = pagedData.page.offset - pagedData.page.size;
            // add new items in correct position
            const rows = [...this.rows];
            // Insert new rows into correct position
            rows.splice(start, pagedData.page.size, ...pagedData.data);
            // Set rows to our new rows for display
            this.rows = rows;
            this.loading.candidateList--;
            this.datatableHide = false;
            // detect changes
            this.ref.detectChanges();
            if (openDetail) {
                this.getCandidateFeeRelation(this.discountCandidate.row, true);
            }
        }, (error) => {
            this.datatableHide = false;
            this.cache[this.pageParam.page_number] = false;
            this.loading.candidateList--; // detect changes
            this.ref.detectChanges();
        });
    }
    openModal() {
        this.open = !this.open;
    }
    closeModal(item) {
        this.open = !item;
    }
    onDetailCandidate(row) {
        this.router.navigate([`./information/${row.candidate_id}/profile`], { relativeTo: this.route });
    }
    onAddDiscount(feeIndex, feeRelation, edit = false, feeSelectedDiscount = null) {
        this.loading.discountList[feeIndex] = true;
        this.tempDiscountOrder = [];
        this.activeFeeRelation = feeRelation;
        this.activeFeeRelation.after_discount = feeRelation.before_discount;
        this.activeFeeRelation.total_payment = feeRelation.total_payment;
        this.editing = edit;
        this.activeFeeIndex = feeIndex;
        this.candidateId = this.discountCandidate.row.candidate_id;
        this.subscriber.discount_list = this.financeService
            .admissionDiscountSelectList({
            school_location_id: this.discountCandidate.row.enroll_school_location_id,
        })
            .subscribe((response) => {
            if (response.status) {
                this.discounts = response.data;
                if (edit === true) {
                    feeSelectedDiscount.forEach((i) => {
                        const index = this.discounts.findIndex((j) => +i.discount_id === +j.discount_id);
                        this.discounts[index].checked = index !== -1;
                        if (this.discounts[index].checked === true) {
                            this.discounts[index].order = this.tempDiscountOrder.length;
                            this.tempDiscountOrder.push(this.discounts[index]);
                        }
                    });
                    this.calculateDiscount();
                }
                this.modalRef = this.modal.open(this.modalTableAddDiscount, {
                    ariaLabelledBy: 'modal-basic-title',
                    size: 'lg',
                    centered: true,
                });
                this.ref.detectChanges();
            }
            this.loading.discountList[feeIndex] = false;
            this.ref.detectChanges();
        }, (error) => {
            this.error.list = error.message;
            this.toastr.danger(error.message, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error);
            this.ref.detectChanges();
        });
    }
    onCheckDiscount(item, index) {
        this.discounts[index].checked = item;
        if (item === true) {
            this.discounts[index].order = this.tempDiscountOrder.length;
            this.tempDiscountOrder.push(this.discounts[index]);
        }
        else {
            this.discounts[index].order = null;
            const tempDiscountIndex = this.tempDiscountOrder.indexOf(this.discounts[index]);
            this.tempDiscountOrder.splice(tempDiscountIndex, 1);
        }
        let counter = 0;
        this.tempDiscountOrder.forEach((discount) => {
            if (discount !== null) {
                discount.order = counter++;
            }
        });
        const temp = this.calculateDiscount();
        if (this.discounts[index].checked) {
            this.discounts[index].success = temp;
        }
    }
    close() {
        this.modal.dismissAll();
    }
    calculateDiscount() {
        this.activeFeeRelation.after_discount = this.activeFeeRelation.before_discount;
        this.tempDiscountOrder.forEach((discount) => {
            if (discount.discount_type === false) {
                this.activeFeeRelation.after_discount = this.activeFeeRelation.after_discount - discount.discount_value;
            }
            else {
                this.activeFeeRelation.after_discount =
                    this.activeFeeRelation.after_discount * (1 - discount.discount_value / 100);
            }
        });
    }
    calculateLiveDiscount(discount) {
        if (discount.discount_type === false) {
            if (this.activeFeeRelation.after_discount - discount.discount_value - this.activeFeeRelation.total_payment < 0) {
                return true;
            }
        }
        else {
            if ((this.activeFeeRelation.after_discount * (1 - discount.discount_value / 100)) - this.activeFeeRelation.total_payment < 0 && this.activeFeeRelation.after_discount > 0) {
                return true;
            }
        }
        return false;
    }
    onAddDiscountToFee(feeIndex) {
        this.translate
            .get([
            'other.menu_admission.mapping_discount.discount',
            'other.menu_admission.mapping_discount.confirm_save_discount_text',
        ])
            .subscribe((translations) => {
            sweetalert2__WEBPACK_IMPORTED_MODULE_3___default().fire({
                icon: 'warning',
                title: translations['other.menu_admission.mapping_discount.discount'],
                text: translations['other.menu_admission.mapping_discount.confirm_save_discount_text'],
                showCancelButton: true,
                confirmButtonText: 'Yes',
                allowOutsideClick: false,
                reverseButtons: true,
            })
                .then((result) => (0,tslib__WEBPACK_IMPORTED_MODULE_16__.__awaiter)(this, void 0, void 0, function* () {
                if (result.isConfirmed) {
                    this.modalRef.close('modalTableAddDiscount');
                    this.loading.save_discount[feeIndex] = true;
                    this.subscriber.discount_list = this.admissionService
                        .candidateFeeDiscountCreate({
                        candidate_id: this.candidateId,
                        fee_relation_id: this.feeRelations[feeIndex].fee_relation_id,
                        discounts: this.tempDiscountOrder,
                        school_location_id: this.feeRelations[feeIndex].school_location_id,
                        payment_category_id: this.feeRelations[feeIndex].payment_category_id,
                        accumulation: this.feeRelations[feeIndex].accumulation,
                    })
                        .subscribe((response) => {
                        if (response.status) {
                            this.tempDiscountOrder = [];
                            this.toastr.success(_core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.success.data_saved, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.success.success);
                            this.close();
                            this.rows[this.discountCandidate.index] = undefined;
                            this.setPage(null, false, true);
                        }
                        else {
                            this.toastr.danger(response.message, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error);
                        }
                        this.loading.save_discount[feeIndex] = false;
                        this.ref.detectChanges();
                    }, (error) => {
                        this.loading.save_discount[feeIndex] = false;
                        this.error.list = error.message;
                        this.toastr.danger(error.message, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error);
                        this.ref.detectChanges();
                    });
                }
            }));
        });
    }
    checkPaymentIntegration() {
        this.loading.check_payment_integration = true;
        this
            .admissionService
            .checkPaymentIntegration()
            .subscribe(res => {
            if (res.status) {
                this.loading.check_payment_integration = false;
                this.paymentIntegrationData = res.data;
                if (this.paymentIntegrationData) {
                    const isEmpty = Object.keys(this.paymentIntegrationData).length === 0;
                    if (!isEmpty) {
                        this.isPaymentGateway = true;
                        this.integrations = Object.values(this.paymentIntegrationData);
                    }
                }
                if (this.isPaymentGateway) {
                    // cek apakah payment gateway VA BCA aktif atau tidak
                    for (const integration of this.integrations) {
                        if (integration.code === 'BCA' && integration.connected) {
                            this.isVaActive = true;
                            this.bankCode = integration.code;
                        }
                        // if (integration.code === 'XENDIT' && integration.connected) {
                        //   this.isNonVaActive = true;
                        // }
                    }
                }
                // harus panggil fungsi ini di sini supaya bisa cek apakah VA BCA aktif
                // this.getCandidateFeeRelation();
            }
            else {
                this.loading.check_payment_integration = false;
                this.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error);
            }
            this.ref.detectChanges();
        }, err => {
            this.toastr.danger(this.error, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error);
            this.loading.check_payment_integration = false;
            this.ref.detectChanges();
        });
    }
    getCandidateFeeRelation(row, rowIndex, edit = false) {
        this.editing = edit;
        if (this.subscriber.relation) {
            this.subscriber.relation.unsubscribe();
        }
        this.candidateId = row.candidate_id;
        this.discountCandidate = { row, index: rowIndex };
        this.loading.relation = true;
        const query = {
            is_va_active: this.isVaActive,
            bank_code: this.bankCode,
        };
        this.subscriber.relation = this.admissionService
            .candidateFeeRelation(this.candidateId, { discount: true }, query)
            .subscribe((res) => {
            var _a, _b, _c, _d;
            if (res.status) {
                this.feeRelations = ((_a = res.data) === null || _a === void 0 ? void 0 : _a.fees) || [];
                this.isCompleted = ((_b = res.data) === null || _b === void 0 ? void 0 : _b.is_completed) || false;
                this.totalRemaining = ((_c = res.data) === null || _c === void 0 ? void 0 : _c.total_remaining) || 0;
                this.feeRelations.forEach((item) => {
                    item.payment = item.fee_amount - item.remaining;
                });
                if (((_d = res.data) === null || _d === void 0 ? void 0 : _d.total_remaining) < 1) {
                    this.isTotallyPaid = true;
                }
                this.modalRef = this.modal.open(this.modalTableShowFeeRelation, {
                    ariaLabelledBy: 'modal-basic-title',
                    keyboard: false,
                    backdrop: 'static',
                    fullscreen: true,
                    centered: true,
                    size: 'xl',
                });
            }
            else {
                this.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error);
            }
            this.loading.relation = false;
            this.ref.detectChanges();
        }, (err) => {
            this.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error);
            this.loading.relation = false;
            this.ref.detectChanges();
        });
    }
}
MappingDiscountComponent.ɵfac = function MappingDiscountComponent_Factory(t) { return new (t || MappingDiscountComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_17__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_17__.ActivatedRoute), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_core_api_auth_service__WEBPACK_IMPORTED_MODULE_4__.AuthService), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_core_api_admission_service__WEBPACK_IMPORTED_MODULE_5__.AdmissionService), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_core_api_finance_service__WEBPACK_IMPORTED_MODULE_6__.FinanceService), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_ngx_translate_core__WEBPACK_IMPORTED_MODULE_18__.TranslateService), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_19__.NbToastrService), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_11__.ChangeDetectorRef), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_20__.NgbModal)); };
MappingDiscountComponent.ɵcmp = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdefineComponent"]({ type: MappingDiscountComponent, selectors: [["skr-mapping-discount"]], viewQuery: function MappingDiscountComponent_Query(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵviewQuery"](_c0, 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵviewQuery"](_c1, 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵviewQuery"](_c2, 5);
    } if (rf & 2) {
        let _t;
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵloadQuery"]()) && (ctx.table = _t.first);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵloadQuery"]()) && (ctx.modalTableAddDiscount = _t.first);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵloadQuery"]()) && (ctx.modalTableShowFeeRelation = _t.first);
    } }, decls: 6, vars: 9, consts: [[4, "ngIf"], ["step", "Discount", 3, "academicYear", "batchId", "batchName", "open", "schoolLevelId", "schoolLevelName", "schoolLocationId", "schoolLocationName", "close"], ["modalTableShowFeeRelation", ""], ["modalTableAddDiscount", ""], [1, "col-md-12", "mt-3"], [1, "row"], [3, "formGroup"], [1, "col-md-3", "mb-3", "pl-0"], [3, "academicYearChanged"], [3, "isDisabled", "academicYear", "usingLocalStorage", "schoolLevelAndLocationChanged"], [3, "academicYear", "isDisabled", "schoolLevelId", "placeholder", "isUsedForRead", "schoolLocationId", "batchChanged"], ["class", "col-md-3 mb-3 pl-0", 4, "ngIf"], ["class", "row", 4, "ngIf"], [1, "align-self-lg-end"], ["type", "text", "fullWidth", "", "nbInput", "", 3, "formControl", "placeholder"], ["nbSuffix", "", "nbButton", "", "ghost", ""], ["pack", "eva", 3, "icon"], [1, "col-md-12"], ["status", "warning", 3, "textContent"], ["columnMode", "force", 1, "mt-3", "material", "expandable", 3, "rows", "loadingIndicator", "headerHeight", "scrollbarV", "scrollbarH", "footerHeight", "rowHeight", "externalPaging", "externalSorting", "sortType", "count", "offset", "sorts", "sort", "page"], ["tableCandidateList", ""], ["prop", "school_location_name", "width", "200", "canAutoResize", "true", 3, "name", "flexGrow", "sortable"], ["ngx-datatable-cell-template", ""], ["name", "Username", "prop", "username", "width", "150", "canAutoResize", "true", 3, "flexGrow", "sortable"], ["prop", "candidate_id", "width", "200", "canAutoResize", "true", 3, "name", "flexGrow", "sortable"], ["prop", "gender", "width", "100", "canAutoResize", "true", 3, "name", "flexGrow", "sortable"], ["prop", "current_status_label", "width", "150", "canAutoResize", "true", 3, "name", "flexGrow", "sortable"], ["prop", "filtered_discount_ids", "width", "150", "canAutoResize", "true", 3, "name", "flexGrow", "sortable"], [1, "font-weight-bold", "cursor-pointer", 3, "click"], [1, "d-flex", "flex-column", "||", "value.length", "===", "0"], ["nbButton", "", "status", "success", "size", "small", 3, "click", 4, "ngIf"], ["nbButton", "", "status", "success", "size", "small", 3, "click"], [1, "d-flex", "flex-column"], ["nbButton", "", "status", "warning", "size", "small", 3, "click", 4, "ngIf"], ["nbButton", "", "status", "warning", "size", "small", 3, "click"], [1, "modal-header"], [1, "modal-title"], [1, "modal-body"], [1, "table-responsive", "overflow-hidden"], [1, "table", "table-bordered"], [1, "text-center", "thead-dark"], [1, "text-center"], ["class", "text-center", 4, "ngIf"], [1, "modal-footer", "d-flex", "justify-content-between"], ["nbButton", "", "status", "warning", 3, "click"], ["nbButton", "", "status", "success", 3, "click"], [4, "ngFor", "ngForOf"], [1, "text-success"], [1, "text-danger"], [1, "text-warning"], ["nbButton", "", "status", "success", "size", "small", 3, "disabled", "nbSpinner", "click"], ["nbButton", "", "status", "warning", "size", "small", 3, "disabled", "nbSpinner", "click"], ["colspan", "6", 1, "font-weight-bold"], ["colspan", "6"], [1, "col-md-3"], [1, "col-md-1"], [1, "col-md-2"], ["aria-label", "Close", "type", "button", 1, "close", 3, "click"], ["aria-hidden", "true"], [1, "row", "mt-2"], [1, "thead-dark", "text-center"], [3, "disabled", "checked", "checkedChange"]], template: function MappingDiscountComponent_Template(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](0, MappingDiscountComponent_nb_card_0_Template, 15, 15, "nb-card", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "skr-admission-candidate-export-excel", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("close", function MappingDiscountComponent_Template_skr_admission_candidate_export_excel_close_1_listener($event) { return ctx.closeModal($event); });
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](2, MappingDiscountComponent_ng_template_2_Template, 48, 37, "ng-template", null, 2, _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplateRefExtractor"]);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](4, MappingDiscountComponent_ng_template_4_Template, 54, 29, "ng-template", null, 3, _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplateRefExtractor"]);
    } if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx.authService.userPermission[ctx.permissions.view]);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("academicYear", ctx.paramForm.get("academic_year").value)("batchId", ctx.paramForm.get("batch_id").value)("batchName", ctx.paramForm.get("batch_name").value)("open", ctx.open)("schoolLevelId", ctx.paramForm.get("school_level_id").value)("schoolLevelName", ctx.paramForm.get("school_location_name").value)("schoolLocationId", ctx.paramForm.get("school_location_id").value)("schoolLocationName", ctx.paramForm.get("school_location_name").value);
    } }, directives: [_angular_common__WEBPACK_IMPORTED_MODULE_21__.NgIf, _core_components_admission_candidate_export_excel_admission_candidate_export_excel_component__WEBPACK_IMPORTED_MODULE_7__.AdmissionCandidateExportExcelComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_19__.NbCardComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_19__.NbCardBodyComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormGroupDirective, _theme_components_select_options_academic_year_academic_year_component__WEBPACK_IMPORTED_MODULE_8__.AcademicYearComponent, _theme_components_select_options_school_level_and_location_filtered_school_level_and_location_filtered_component__WEBPACK_IMPORTED_MODULE_9__.SchoolLevelAndLocationFilteredComponent, _core_components_select_batch_select_batch_component__WEBPACK_IMPORTED_MODULE_10__.SelectBatchComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_19__.NbFormFieldComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_19__.NbInputDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControlDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_19__.NbButtonComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_19__.NbSuffixDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_19__.NbIconComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_19__.NbAlertComponent, _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_12__.DatatableComponent, _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_12__.DataTableColumnDirective, _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_12__.DataTableColumnCellDirective, _angular_common__WEBPACK_IMPORTED_MODULE_21__.NgForOf, _nebular_theme__WEBPACK_IMPORTED_MODULE_19__.NbSpinnerDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_19__.NbCheckboxComponent], pipes: [_ngx_translate_core__WEBPACK_IMPORTED_MODULE_18__.TranslatePipe, _angular_common__WEBPACK_IMPORTED_MODULE_21__.DecimalPipe, _angular_common__WEBPACK_IMPORTED_MODULE_21__.DatePipe], styles: ["ngx-datatable[_ngcontent-%COMP%] {\n  min-height: 10rem;\n  height: calc(100vh - 4 * 4.6rem);\n}\n\n.ngx-datatable.scroll-vertical[_ngcontent-%COMP%]   .datatable-body[_ngcontent-%COMP%] {\n  overflow-x: hidden;\n}\n\n.ngx-datatable.fixed-header[_ngcontent-%COMP%]   .datatable-header[_ngcontent-%COMP%]   .datatable-header-inner[_ngcontent-%COMP%]   .datatable-header-cell[_ngcontent-%COMP%] {\n  overflow: hidden !important;\n  text-overflow: ellipsis !important;\n  white-space: normal !important;\n  text-align: center !important;\n  vertical-align: middle !important;\n}"], changeDetection: 0 });


/***/ }),

/***/ 58757:
/*!*************************************************************************************************!*\
  !*** ./src/app/pages/admission/discount/master-discount-list/master-discount-list.component.ts ***!
  \*************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "MasterDiscountListComponent": function() { return /* binding */ MasterDiscountListComponent; }
/* harmony export */ });
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @angular/forms */ 93324);
/* harmony import */ var _core_data_code__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../@core/data/code */ 93605);
/* harmony import */ var _core_data_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../@core/data/page */ 63784);
/* harmony import */ var _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @swimlane/ngx-datatable */ 85297);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! rxjs/operators */ 37299);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! rxjs/operators */ 88561);
/* harmony import */ var sweetalert2__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! sweetalert2 */ 3420);
/* harmony import */ var sweetalert2__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(sweetalert2__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _core_data_permissions__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../@core/data/permissions */ 19414);
/* harmony import */ var _core_utils_scroll_layout__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../../@core/utils/scroll-layout */ 68049);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/core */ 42741);
/* harmony import */ var _core_api_auth_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../../@core/api/auth.service */ 20586);
/* harmony import */ var _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @ng-bootstrap/ng-bootstrap */ 72075);
/* harmony import */ var _core_api_finance_service__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../../../@core/api/finance.service */ 27735);
/* harmony import */ var _nebular_theme__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @nebular/theme */ 53881);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @angular/common */ 16274);
/* harmony import */ var _theme_components_select_options_school_level_and_location_filtered_school_level_and_location_filtered_component__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../../../@theme/components/select-options/school-level-and-location-filtered/school-level-and-location-filtered.component */ 23414);
/* harmony import */ var _theme_components_status_loading_status_loading_component__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../../../@theme/components/status-loading/status-loading.component */ 43107);
/* harmony import */ var _theme_components_pagination_pagination_component__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../../../@theme/components/pagination/pagination.component */ 91301);
/* harmony import */ var _theme_directives_sortable_column_directive__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../../../@theme/directives/sortable-column.directive */ 16410);
/* harmony import */ var _sweetalert2_ngx_sweetalert2__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @sweetalert2/ngx-sweetalert2 */ 38402);
/* harmony import */ var _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! @ng-select/ng-select */ 21499);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! @ngx-translate/core */ 81633);






















const _c0 = ["dataTable"];
const _c1 = ["templateAddMasterDiscount"];
const _c2 = ["templateEditMasterDiscount"];
function MasterDiscountListComponent_nb_card_0_button_4_Template(rf, ctx) { if (rf & 1) {
    const _r8 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "button", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function MasterDiscountListComponent_nb_card_0_button_4_Template_button_click_0_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r8); const ctx_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2); return ctx_r7.onClickAddMasterDiscount(); });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](1, "nb-icon", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](3, 1, "other.menu_admission.master_discount.list.add_master_discount"), " ");
} }
function MasterDiscountListComponent_nb_card_0_ng_container_16_th_8_span_4_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](0, "span", 28);
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();
    const _r14 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵreference"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵclassProp"]("asc", _r14.dir === "asc")("desc", _r14.dir === "desc");
} }
function MasterDiscountListComponent_nb_card_0_ng_container_16_th_8_Template(rf, ctx) { if (rf & 1) {
    const _r17 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "th", 25, 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("sort", function MasterDiscountListComponent_nb_card_0_ng_container_16_th_8_Template_th_sort_0_listener($event) { _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r17); const ctx_r16 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](3); return ctx_r16.onSort($event); });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](4, MasterDiscountListComponent_nb_card_0_ng_container_16_th_8_span_4_Template, 1, 4, "span", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} if (rf & 2) {
    const col_r13 = ctx.$implicit;
    const ctx_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵclassProp"]("sortable", col_r13.sortable);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("skrSortableColumn", col_r13)("pageParam", ctx_r10.pageParam);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](3, 6, col_r13.header), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", col_r13.sortable);
} }
function MasterDiscountListComponent_nb_card_0_ng_container_16_tr_13_button_13_Template(rf, ctx) { if (rf & 1) {
    const _r23 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "button", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function MasterDiscountListComponent_nb_card_0_ng_container_16_tr_13_button_13_Template_button_click_0_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r23); const row_r18 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]().$implicit; const ctx_r21 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](3); return ctx_r21.edit(row_r18.discount_id); });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](1, "nb-icon", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} if (rf & 2) {
    const row_r18 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]().$implicit;
    const ctx_r19 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("nbSpinner", !!ctx_r19.loading.edit[row_r18.discount_id]);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](3, 2, "main.edit"), " ");
} }
const _c3 = function (a0, a1, a7, a8) { return { title: a0, text: a1, showCloseButton: true, showCancelButton: true, confirmButtonColor: "#3085d6", cancelButtonColor: "#cc8800", icon: "warning", cancelButtonText: a7, confirmButtonText: a8, reverseButtons: true }; };
function MasterDiscountListComponent_nb_card_0_ng_container_16_tr_13_button_14_Template(rf, ctx) { if (rf & 1) {
    const _r27 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "button", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("confirm", function MasterDiscountListComponent_nb_card_0_ng_container_16_tr_13_button_14_Template_button_confirm_0_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r27); const row_r18 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]().$implicit; const ctx_r25 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](3); return ctx_r25.delete(row_r18.discount_id); });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](5, "nb-icon", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](7, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} if (rf & 2) {
    const row_r18 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]().$implicit;
    const ctx_r20 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("nbSpinner", !!ctx_r20.loading.delete[row_r18.discount_id])("swal", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpureFunction4"](13, _c3, _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](1, 3, "main.confirmation"), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](2, 5, "other.menu_admission.master_discount.list.confirmation_delete"), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](3, 7, "main.cancel"), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](4, 9, "main.yes")));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](7, 11, "main.delete"), " ");
} }
function MasterDiscountListComponent_nb_card_0_ng_container_16_tr_13_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "tr");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](3, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](5, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](7, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](8, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](10, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](11, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](12, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](13, MasterDiscountListComponent_nb_card_0_ng_container_16_tr_13_button_13_Template, 4, 4, "button", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](14, MasterDiscountListComponent_nb_card_0_ng_container_16_tr_13_button_14_Template, 8, 18, "button", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} if (rf & 2) {
    const row_r18 = ctx.$implicit;
    const ctx_r11 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](row_r18.school_location_name);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](row_r18.discount_name);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](7, 8, row_r18.discount_type === true ? "other.menu_admission.master_discount.percentage" : "other.menu_admission.master_discount.nominal"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate3"](" ", row_r18.discount_type === false ? "Rp." : null, "", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](10, 10, row_r18.discount_value), "", row_r18.discount_type === true ? "%" : null, " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r11.auth.userPermission[ctx_r11.permissions.edit]);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r11.auth.userPermission[ctx_r11.permissions.delete]);
} }
function MasterDiscountListComponent_nb_card_0_ng_container_16_tr_14_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "tr");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "td", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵattribute"]("colspan", ctx_r12.columns.length + 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](3, 2, "main.data_not_found"), " ");
} }
function MasterDiscountListComponent_nb_card_0_ng_container_16_Template(rf, ctx) { if (rf & 1) {
    const _r30 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "div", 16, 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](3, "skr-status-loading", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](4, "div", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](5, "table", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](6, "thead", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](7, "tr");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](8, MasterDiscountListComponent_nb_card_0_ng_container_16_th_8_Template, 5, 8, "th", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](9, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](11, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](12, "tbody");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](13, MasterDiscountListComponent_nb_card_0_ng_container_16_tr_13_Template, 15, 12, "tr", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](14, MasterDiscountListComponent_nb_card_0_ng_container_16_tr_14_Template, 4, 4, "tr", 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](15, "skr-pagination", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("pageChange", function MasterDiscountListComponent_nb_card_0_ng_container_16_Template_skr_pagination_pageChange_15_listener($event) { _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r30); const ctx_r29 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2); return ctx_r29.setPage($event); });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("show", ctx_r6.loading.page > 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngForOf", ctx_r6.columns);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](11, 8, "main.action"));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngForOf", ctx_r6.rows);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", (ctx_r6.rows == null ? null : ctx_r6.rows.length) === 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("currentPage", ctx_r6.currentPage)("totalElements", ctx_r6.pageParam.total_elements)("pageSize", 50);
} }
function MasterDiscountListComponent_nb_card_0_Template(rf, ctx) { if (rf & 1) {
    const _r32 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "nb-card");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "nb-card-body");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](2, "div", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](3, "div", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](4, MasterDiscountListComponent_nb_card_0_button_4_Template, 4, 3, "button", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](5, "div", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](6, "nb-form-field", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](7, "input", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](8, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](9, "button", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](10, "nb-icon", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](11, "div", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](12, "div", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](13, "skr-select-school-level-and-location-filtered", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("schoolLevelAndLocationChanged", function MasterDiscountListComponent_nb_card_0_Template_skr_select_school_level_and_location_filtered_schoolLevelAndLocationChanged_13_listener($event) { _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r32); const ctx_r31 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](); return ctx_r31.onChangeSchoolLevelAndLocation($event); });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](14, "br");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](15, "br");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](16, MasterDiscountListComponent_nb_card_0_ng_container_16_Template, 16, 10, "ng-container", 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r0.auth.userPermission[ctx_r0.permissions.add]);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](8, 6, "other.menu_admission.master_discount.list.search"));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("formControl", ctx_r0.search);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("icon", "search-outline");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵattribute"]("aria-label", "search data  ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", !ctx_r0.datatableHide);
} }
function MasterDiscountListComponent_ng_template_1_ng_container_25_span_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "span", 53);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](2, 1, "other.menu_admission.master_discount.add.discount_name_required"), " ");
} }
function MasterDiscountListComponent_ng_template_1_ng_container_25_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](1, MasterDiscountListComponent_ng_template_1_ng_container_25_span_1_Template, 3, 3, "span", 52);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r35 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r35.masterDiscountForm.controls["discount_name"].errors["required"]);
} }
function MasterDiscountListComponent_ng_template_1_ng_container_35_span_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "span", 53);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](2, 1, "other.menu_admission.master_discount.add.discount_type_required"), " ");
} }
function MasterDiscountListComponent_ng_template_1_ng_container_35_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](1, MasterDiscountListComponent_ng_template_1_ng_container_35_span_1_Template, 3, 3, "span", 52);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r36 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r36.masterDiscountForm.controls["discount_type"].errors["required"]);
} }
function MasterDiscountListComponent_ng_template_1_ng_container_45_span_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "span", 53);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](2, 1, "other.menu_admission.master_discount.add.discount_value_required"), " ");
} }
function MasterDiscountListComponent_ng_template_1_ng_container_45_span_2_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "span", 53);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](2, 1, "other.menu_admission.master_discount.add.discount_value_max"), " ");
} }
function MasterDiscountListComponent_ng_template_1_ng_container_45_span_3_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "span", 53);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](2, 1, "other.menu_admission.master_discount.add.discount_value_pattern"), " ");
} }
function MasterDiscountListComponent_ng_template_1_ng_container_45_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](1, MasterDiscountListComponent_ng_template_1_ng_container_45_span_1_Template, 3, 3, "span", 52);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](2, MasterDiscountListComponent_ng_template_1_ng_container_45_span_2_Template, 3, 3, "span", 52);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](3, MasterDiscountListComponent_ng_template_1_ng_container_45_span_3_Template, 3, 3, "span", 52);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r37 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r37.masterDiscountForm.controls["discount_value"].errors["required"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r37.masterDiscountForm.controls["discount_value"].errors["max"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r37.masterDiscountForm.controls["discount_value"].errors["pattern"]);
} }
function MasterDiscountListComponent_ng_template_1_Template(rf, ctx) { if (rf & 1) {
    const _r44 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "h5", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](5, "div", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](6, "form", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](7, "div", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](8, "div", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](9, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](11, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](12, "span", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](13, "*");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](14, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](15, "skr-select-school-level-and-location-filtered", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("schoolLevelAndLocationChanged", function MasterDiscountListComponent_ng_template_1_Template_skr_select_school_level_and_location_filtered_schoolLevelAndLocationChanged_15_listener($event) { _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r44); const ctx_r43 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](); return ctx_r43.onChangeSchoolLevelAndLocation($event); });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](16, "div", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](17, "div", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](18, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](19);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](20, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](21, "span", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](22, "*");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](23, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](24, "input", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](25, MasterDiscountListComponent_ng_template_1_ng_container_25_Template, 2, 1, "ng-container", 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](26, "div", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](27, "div", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](28, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](29);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](30, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](31, "span", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](32, "*");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](33, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](34, "ng-select", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](35, MasterDiscountListComponent_ng_template_1_ng_container_35_Template, 2, 1, "ng-container", 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](36, "div", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](37, "div", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](38, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](39);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](40, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](41, "span", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](42, "*");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](43, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](44, "input", 46);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](45, MasterDiscountListComponent_ng_template_1_ng_container_45_Template, 4, 3, "ng-container", 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](46, "div", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](47, "button", 48);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function MasterDiscountListComponent_ng_template_1_Template_button_click_47_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r44); const ctx_r45 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](); return ctx_r45.closeModal(); });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](48, "nb-icon", 49);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](49);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](50, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](51, "button", 50);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function MasterDiscountListComponent_ng_template_1_Template_button_click_51_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r44); const ctx_r46 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](); return ctx_r46.submit(); });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](52, "nb-icon", 51);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](53);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](54, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](3, 14, ctx_r2.editing ? "other.menu_admission.master_discount.add.edit" : "other.menu_admission.master_discount.add.add"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("formGroup", ctx_r2.masterDiscountForm);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"]("", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](11, 16, "other.menu_admission.master_discount.school_location"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("usingLocalStorage", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"]("", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](20, 18, "other.menu_admission.master_discount.discount_name"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r2.masterDiscountForm.controls["discount_name"].touched && ctx_r2.masterDiscountForm.controls["discount_name"].invalid);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"]("", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](30, 20, "other.menu_admission.master_discount.discount_type"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("items", ctx_r2.discounts);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r2.masterDiscountForm.controls["discount_type"].touched && ctx_r2.masterDiscountForm.controls["discount_type"].invalid);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"]("", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](40, 22, "other.menu_admission.master_discount.discount_value"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r2.masterDiscountForm.controls["discount_value"].touched && ctx_r2.masterDiscountForm.controls["discount_value"].invalid);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](50, 24, "main.cancel"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("disabled", ctx_r2.masterDiscountForm.invalid);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](54, 26, "main.submit"), " ");
} }
function MasterDiscountListComponent_ng_template_3_ng_container_16_span_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "span", 53);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](2, 1, "other.menu_admission.master_discount.add.discount_name_required"), " ");
} }
function MasterDiscountListComponent_ng_template_3_ng_container_16_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](1, MasterDiscountListComponent_ng_template_3_ng_container_16_span_1_Template, 3, 3, "span", 52);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r49 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r49.masterDiscountForm.controls["discount_name"].errors["required"]);
} }
function MasterDiscountListComponent_ng_template_3_ng_container_26_span_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "span", 53);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](2, 1, "other.menu_admission.master_discount.add.discount_name_required"), " ");
} }
function MasterDiscountListComponent_ng_template_3_ng_container_26_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](1, MasterDiscountListComponent_ng_template_3_ng_container_26_span_1_Template, 3, 3, "span", 52);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r50 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r50.masterDiscountForm.controls["discount_name"].errors["required"]);
} }
function MasterDiscountListComponent_ng_template_3_ng_container_36_span_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "span", 53);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](2, 1, "other.menu_admission.master_discount.add.discount_type_required"), " ");
} }
function MasterDiscountListComponent_ng_template_3_ng_container_36_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](1, MasterDiscountListComponent_ng_template_3_ng_container_36_span_1_Template, 3, 3, "span", 52);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r51 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r51.masterDiscountForm.controls["discount_type"].errors["required"]);
} }
function MasterDiscountListComponent_ng_template_3_ng_container_46_span_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "span", 53);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](2, 1, "other.menu_admission.master_discount.add.discount_value_required"), " ");
} }
function MasterDiscountListComponent_ng_template_3_ng_container_46_span_2_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "span", 53);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](2, 1, "other.menu_admission.master_discount.add.discount_value_max"), " ");
} }
function MasterDiscountListComponent_ng_template_3_ng_container_46_span_3_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "span", 53);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](2, 1, "other.menu_admission.master_discount.add.discount_value_pattern"), " ");
} }
function MasterDiscountListComponent_ng_template_3_ng_container_46_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](1, MasterDiscountListComponent_ng_template_3_ng_container_46_span_1_Template, 3, 3, "span", 52);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](2, MasterDiscountListComponent_ng_template_3_ng_container_46_span_2_Template, 3, 3, "span", 52);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](3, MasterDiscountListComponent_ng_template_3_ng_container_46_span_3_Template, 3, 3, "span", 52);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r52 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r52.masterDiscountForm.controls["discount_value"].errors["required"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r52.masterDiscountForm.controls["discount_value"].errors["max"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r52.masterDiscountForm.controls["discount_value"].errors["pattern"]);
} }
function MasterDiscountListComponent_ng_template_3_Template(rf, ctx) { if (rf & 1) {
    const _r60 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "h5", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](5, "div", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](6, "form", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](7, "div", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](8, "div", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](9, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](11, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](12, "span", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](13, "*");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](14, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](15, "skr-select-school-level-and-location-filtered", 54);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("schoolLevelAndLocationChanged", function MasterDiscountListComponent_ng_template_3_Template_skr_select_school_level_and_location_filtered_schoolLevelAndLocationChanged_15_listener($event) { _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r60); const ctx_r59 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](); return ctx_r59.onChangeSchoolLevelAndLocation($event); });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](16, MasterDiscountListComponent_ng_template_3_ng_container_16_Template, 2, 1, "ng-container", 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](17, "div", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](18, "div", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](19, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](20);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](21, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](22, "span", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](23, "*");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](24, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](25, "input", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](26, MasterDiscountListComponent_ng_template_3_ng_container_26_Template, 2, 1, "ng-container", 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](27, "div", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](28, "div", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](29, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](30);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](31, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](32, "span", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](33, "*");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](34, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](35, "ng-select", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](36, MasterDiscountListComponent_ng_template_3_ng_container_36_Template, 2, 1, "ng-container", 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](37, "div", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](38, "div", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](39, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](40);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](41, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](42, "span", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](43, "*");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](44, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](45, "input", 46);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](46, MasterDiscountListComponent_ng_template_3_ng_container_46_Template, 4, 3, "ng-container", 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](47, "div", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](48, "button", 48);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function MasterDiscountListComponent_ng_template_3_Template_button_click_48_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r60); const ctx_r61 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](); return ctx_r61.closeModal(); });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](49, "nb-icon", 49);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](50);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](51, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](52, "button", 50);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function MasterDiscountListComponent_ng_template_3_Template_button_click_52_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r60); const ctx_r62 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](); return ctx_r62.submit(); });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](53, "nb-icon", 51);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](54);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](55, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](3, 16, ctx_r4.editing ? "other.menu_admission.master_discount.add.edit" : "other.menu_admission.master_discount.add.add"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("formGroup", ctx_r4.masterDiscountForm);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"]("", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](11, 18, "other.menu_admission.master_discount.school_location"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("usingLocalStorage", false)("schoolLocationId", ctx_r4.masterDiscountForm.controls["school_location_id"].value);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r4.masterDiscountForm.controls["discount_name"].touched && ctx_r4.masterDiscountForm.controls["discount_name"].invalid);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"]("", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](21, 20, "other.menu_admission.master_discount.discount_name"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r4.masterDiscountForm.controls["discount_name"].touched && ctx_r4.masterDiscountForm.controls["discount_name"].invalid);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"]("", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](31, 22, "other.menu_admission.master_discount.discount_type"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("items", ctx_r4.discounts);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r4.masterDiscountForm.controls["discount_type"].touched && ctx_r4.masterDiscountForm.controls["discount_type"].invalid);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"]("", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](41, 24, "other.menu_admission.master_discount.discount_value"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r4.masterDiscountForm.controls["discount_value"].touched && ctx_r4.masterDiscountForm.controls["discount_value"].invalid);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](51, 26, "main.cancel"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("disabled", ctx_r4.masterDiscountForm.invalid);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](55, 28, "main.submit"), " ");
} }
class MasterDiscountListComponent {
    constructor(auth, modal, financeService, toastr, ref) {
        this.auth = auth;
        this.modal = modal;
        this.financeService = financeService;
        this.toastr = toastr;
        this.ref = ref;
        this.pageParam = new _core_data_page__WEBPACK_IMPORTED_MODULE_1__.PageParam({
            sorts: [
                { prop: 'discount_name', dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_12__.SortDirection.asc },
                { prop: 'discount_type', dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_12__.SortDirection.asc },
                { prop: 'discount_value', dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_12__.SortDirection.asc },
            ],
        });
        this.loading = {
            view: false,
            save: false,
            delete: {},
            edit: false,
            page: 0,
            buttonStatus: {},
            buttonEdit: {},
            checkParticipant: {},
        };
        this.subscription = {
            list: null,
            save: null,
            delete: null,
            check: null,
            search: null,
        };
        this.permissions = {
            add: _core_data_permissions__WEBPACK_IMPORTED_MODULE_3__.PERMISSION_ADMISSION_DISCOUNT_MASTER_ADD,
            edit: _core_data_permissions__WEBPACK_IMPORTED_MODULE_3__.PERMISSION_ADMISSION_DISCOUNT_MASTER_EDIT,
            delete: _core_data_permissions__WEBPACK_IMPORTED_MODULE_3__.PERMISSION_ADMISSION_DISCOUNT_MASTER_DELETE,
            view: _core_data_permissions__WEBPACK_IMPORTED_MODULE_3__.PERMISSION_ADMISSION_DISCOUNT_MASTER_VIEW,
        };
        this.masterDiscountValidation = {
            school_location_id_touched: false,
        };
        this.editing = false;
        this.error = null;
        this.rows = [];
        this.currentPage = 1;
        this.columns = [
            { prop: 'school_location_name', header: 'other.menu_admission.master_discount.school_location', sortable: false },
            { prop: 'discount_name', header: 'other.menu_admission.master_discount.discount_name', sortable: true },
            { prop: 'discount_type', header: 'other.menu_admission.master_discount.discount_type', sortable: true },
            { prop: 'discount_value', header: 'other.menu_admission.master_discount.discount_value', sortable: true },
        ];
        this.search = new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null);
        this.discounts = [
            {
                id: true,
                value: 'Percentage',
            },
            {
                id: false,
                value: 'Nominal',
            },
        ];
        this.datatableHide = false;
    }
    ngOnInit() {
        this.initMasterDiscountForm();
        this.filter();
        // Trigger the initial load so the list shows data immediately on first render.
        // Previously only filter/search changes called setPage(), leaving the table empty.
        this.setPage(null, true);
    }
    filter() {
        if (this.subscription.search) {
            this.subscription.search.unsubscribe();
        }
        this.subscription.search = this.search.valueChanges.pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_14__.debounceTime)(1000)).subscribe((res) => {
            this.setPage(null, true);
        });
    }
    getMasterDiscounts() {
        return this.financeService
            .admissionMasterDiscountList(Object.assign(Object.assign({}, _core_data_page__WEBPACK_IMPORTED_MODULE_1__.PageParam.encode(this.pageParam)), { school_location_id: this.masterDiscountForm.get('school_location_id').value, search: this.search.value }))
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_15__.map)((i) => {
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
                this.error = i.message;
                this.toastr.danger(i.message, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
            }
        }));
    }
    initMasterDiscountForm() {
        this.masterDiscountForm = new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormGroup({
            discount_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null),
            school_location_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null, [_angular_forms__WEBPACK_IMPORTED_MODULE_13__.Validators.required]),
            discount_name: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null, [_angular_forms__WEBPACK_IMPORTED_MODULE_13__.Validators.required]),
            discount_type: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(true, [_angular_forms__WEBPACK_IMPORTED_MODULE_13__.Validators.required]),
            discount_value: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null, [_angular_forms__WEBPACK_IMPORTED_MODULE_13__.Validators.required, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.Validators.pattern(/^\d+$/)]),
        });
        this.masterDiscountForm.get('discount_type').valueChanges.subscribe((value) => {
            this.discountValueValidators(value);
        });
        // Initialize validation
        this.discountValueValidators(this.masterDiscountForm.get('discount_type').value);
    }
    onChangeSchoolLevelAndLocation(item) {
        this.masterDiscountForm.controls['school_location_id'].markAsTouched();
        this.masterDiscountValidation.school_location_id_touched = true;
        this.masterDiscountForm.controls['school_location_id'].setValue(item ? item.school_location_id : null);
        this.setPage(null, true);
    }
    discountValueValidators(isControl1True) {
        const discountValue = this.masterDiscountForm.get('discount_value');
        if (isControl1True) {
            discountValue.setValidators([_angular_forms__WEBPACK_IMPORTED_MODULE_13__.Validators.required, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.Validators.pattern(/^\d+$/), _angular_forms__WEBPACK_IMPORTED_MODULE_13__.Validators.max(100)]);
        }
        else {
            discountValue.setValidators([_angular_forms__WEBPACK_IMPORTED_MODULE_13__.Validators.required, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.Validators.pattern(/^\d+$/)]);
        }
        discountValue.updateValueAndValidity();
    }
    onSort(event) {
        if (!event) {
            return;
        }
        this.pageParam.sorts = [
            { prop: event.prop, dir: event.dir === _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_12__.SortDirection.desc ? _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_12__.SortDirection.desc : _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_12__.SortDirection.asc },
        ];
        // get data & reset page
        this.setPage(1, true);
    }
    setPage(pageNumber = 1, reset = false) {
        pageNumber = reset ? 1 : (pageNumber || this.currentPage || 1);
        if (reset) {
            this.datatableHide = true;
            this.loading.page = 0;
            this.pageParam.resetPage(50);
            this.rows = [];
            this.currentPage = 1;
        }
        this.currentPage = pageNumber;
        this.pageParam.page_number = pageNumber - 1;
        this.pageParam.size = 50;
        this.pageParam.offset = (pageNumber - 1) * 15;
        this.loading.page++;
        this.ref.detectChanges();
        this.getMasterDiscounts().subscribe((pagedData) => {
            if (!pagedData) {
                this.loading.page--;
                this.ref.detectChanges();
                return;
            }
            // update total count
            this.pageParam.total_elements = pagedData.page.total_elements;
            // replace rows with current page data
            this.rows = pagedData.data || [];
            this.loading.page--;
            this.datatableHide = false;
            // detect changes
            this.ref.detectChanges();
            this.scrollTableToTop();
        }, (error) => {
            this.datatableHide = false;
            this.loading.page--;
            // detect changes
            this.ref.detectChanges();
        });
    }
    scrollTableToTop() {
        (0,_core_utils_scroll_layout__WEBPACK_IMPORTED_MODULE_4__.scrollLayoutToTop)();
    }
    onClickAddMasterDiscount() {
        this.editing = false;
        this.masterDiscountForm.get('discount_id').patchValue(null);
        this.masterDiscountForm.get('discount_name').patchValue(null);
        this.masterDiscountForm.get('discount_type').patchValue(true);
        this.masterDiscountForm.get('discount_value').patchValue(null);
        this.modalRef = this.modal.open(this.modalTemplateAddMasterDiscount, {
            ariaLabelledBy: 'modal-basic-title',
            keyboard: false,
            backdrop: 'static',
            size: 'lg',
        });
    }
    edit(discountId) {
        if (this.subscription.save) {
            this.subscription.save.unsubscribe();
        }
        this.loading.save = true;
        this.subscription.save = this.financeService.admissionMasterDiscountDetail(discountId).subscribe((res) => {
            if (res.status) {
                this.masterDiscountForm.get('discount_id').patchValue(discountId);
                this.masterDiscountForm.get('school_location_id').patchValue(res.data.school_location_id);
                this.masterDiscountForm.get('discount_name').patchValue(res.data.discount_name);
                this.masterDiscountForm.get('discount_type').patchValue(res.data.discount_type);
                this.masterDiscountForm.get('discount_value').patchValue(res.data.discount_value);
                this.editing = true;
                this.modalRef = this.modal.open(this.modalTemplateEditMasterDiscount, {
                    ariaLabelledBy: 'modal-basic-title',
                    keyboard: false,
                    backdrop: 'static',
                    size: 'lg',
                });
            }
            else {
                this.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
                if (res.data && res.data.pop_up) {
                    sweetalert2__WEBPACK_IMPORTED_MODULE_2___default().fire({
                        icon: 'error',
                        title: 'Oops...',
                        text: res.message,
                        // footer: '<a href>Why do I have this issue?</a>'
                    });
                }
            }
            this.loading.save = false;
            this.ref.detectChanges();
        }, (err) => {
            this.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
            this.loading.save = false;
            this.ref.detectChanges();
        });
    }
    delete(discountId) {
        this.loading.delete[discountId] = true;
        this.subscription.delete = this.financeService.admissionMasterDiscountDelete(discountId).subscribe((res) => {
            if (res.status) {
                this.toastr.success(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.success.data_saved, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.success.success);
                this.closeModal();
                this.setPage(null, true);
            }
            else {
                this.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
                if (res.data && res.data.pop_up) {
                    sweetalert2__WEBPACK_IMPORTED_MODULE_2___default().fire({
                        icon: 'error',
                        title: 'Oops...',
                        text: res.message,
                        // footer: '<a href>Why do I have this issue?</a>'
                    });
                }
            }
            this.loading.delete[discountId] = false;
            this.ref.detectChanges();
        }, (err) => {
            this.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
            this.loading.delete[discountId] = false;
            this.ref.detectChanges();
        });
    }
    submit() {
        if (this.subscription.save) {
            this.subscription.save.unsubscribe();
        }
        this.loading.save = true;
        if (this.editing === false) {
            this.subscription.save = this.financeService
                .admissionMasterDiscountCreate(this.masterDiscountForm.value)
                .subscribe((res) => {
                if (res.status) {
                    this.toastr.success(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.success.data_saved, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.success.success);
                    this.closeModal();
                    this.setPage(null, true);
                }
                else {
                    this.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
                    if (res.data && res.data.pop_up) {
                        sweetalert2__WEBPACK_IMPORTED_MODULE_2___default().fire({
                            icon: 'error',
                            title: 'Oops...',
                            text: res.message,
                            // footer: '<a href>Why do I have this issue?</a>'
                        });
                    }
                }
                this.loading.save = false;
                this.ref.detectChanges();
            }, (err) => {
                this.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
                this.loading.save = false;
                this.ref.detectChanges();
            });
        }
        else {
            this.subscription.save = this.financeService
                .admissionMasterDiscountUpdate(this.masterDiscountForm.value)
                .subscribe((res) => {
                if (res.status) {
                    this.toastr.success(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.success.data_saved, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.success.success);
                    this.closeModal();
                    this.setPage(null, true);
                }
                else {
                    this.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
                    if (res.data && res.data.pop_up) {
                        sweetalert2__WEBPACK_IMPORTED_MODULE_2___default().fire({
                            icon: 'error',
                            title: 'Oops...',
                            text: res.message,
                            // footer: '<a href>Why do I have this issue?</a>'
                        });
                    }
                }
                this.loading.save = false;
                this.ref.detectChanges();
            }, (err) => {
                this.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
                this.loading.save = false;
                this.ref.detectChanges();
            });
        }
    }
    closeModal() {
        this.modal.dismissAll();
    }
}
MasterDiscountListComponent.ɵfac = function MasterDiscountListComponent_Factory(t) { return new (t || MasterDiscountListComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_core_api_auth_service__WEBPACK_IMPORTED_MODULE_5__.AuthService), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_16__.NgbModal), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_core_api_finance_service__WEBPACK_IMPORTED_MODULE_6__.FinanceService), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_17__.NbToastrService), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_11__.ChangeDetectorRef)); };
MasterDiscountListComponent.ɵcmp = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdefineComponent"]({ type: MasterDiscountListComponent, selectors: [["skr-master-discount-list"]], viewQuery: function MasterDiscountListComponent_Query(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵviewQuery"](_c0, 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵviewQuery"](_c1, 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵviewQuery"](_c2, 5);
    } if (rf & 2) {
        let _t;
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵloadQuery"]()) && (ctx.dataTable = _t.first);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵloadQuery"]()) && (ctx.modalTemplateAddMasterDiscount = _t.first);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵloadQuery"]()) && (ctx.modalTemplateEditMasterDiscount = _t.first);
    } }, decls: 5, vars: 1, consts: [[4, "ngIf"], ["templateAddMasterDiscount", ""], ["templateEditMasterDiscount", ""], [1, "row"], [1, "col-md-9", "col-6"], ["nbButton", "", "size", "medium", "status", "primary", 3, "click", 4, "ngIf"], [1, "col-md-3", "col-6"], [1, "align-self-lg-end"], ["type", "text", "fullWidth", "", "nbInput", "", 3, "formControl", "placeholder"], ["nbSuffix", "", "nbButton", "", "ghost", ""], ["pack", "eva", 3, "icon"], [1, "row", "mt-3"], [1, "col-md-3"], [3, "schoolLevelAndLocationChanged"], ["nbButton", "", "size", "medium", "status", "primary", 3, "click"], ["icon", "plus-outline", 1, "mr-1"], [1, "skr-data-table"], ["dataTable", ""], [3, "show"], [1, "table-responsive"], [1, "table", "table-bordered", "table-sm"], [1, "text-center", "thead-dark", "text-nowrap"], [3, "skrSortableColumn", "pageParam", "sortable", "sort", 4, "ngFor", "ngForOf"], [4, "ngFor", "ngForOf"], [3, "currentPage", "totalElements", "pageSize", "pageChange"], [3, "skrSortableColumn", "pageParam", "sort"], ["colHeader", "skrSortableColumn"], ["class", "skr-sort-icon", 3, "asc", "desc", 4, "ngIf"], [1, "skr-sort-icon"], ["nbButton", "", "status", "warning", "size", "small", "class", "mr-2", 3, "nbSpinner", "click", 4, "ngIf"], ["nbButton", "", "status", "danger", "size", "small", "class", "mr-2", 3, "nbSpinner", "swal", "confirm", 4, "ngIf"], ["nbButton", "", "status", "warning", "size", "small", 1, "mr-2", 3, "nbSpinner", "click"], ["icon", "edit-outline"], ["nbButton", "", "status", "danger", "size", "small", 1, "mr-2", 3, "nbSpinner", "swal", "confirm"], ["icon", "trash-2-outline"], [1, "text-center", "text-muted", "py-4"], [1, "modal-header"], [1, "modal-title"], [1, "modal-body"], [3, "formGroup"], [1, "row", "form-group"], [1, "col-md-5"], [1, "text-danger"], [3, "usingLocalStorage", "schoolLevelAndLocationChanged"], ["formControlName", "discount_name", "fullWidth", "", "nbInput", "", "type", "text"], ["bindLabel", "value", "bindValue", "id", "formControlName", "discount_type", "placeholder", "Select Year", 3, "items"], ["formControlName", "discount_value", "fullWidth", "", "nbInput", "", "type", "text"], [1, "modal-footer", "d-flex", "justify-content-between"], ["nbButton", "", "status", "warning", 3, "click"], ["icon", "close-outline", 1, "mr-1"], ["nbButton", "", "status", "success", 3, "disabled", "click"], ["icon", "checkmark-outline", 1, "mr-1"], ["class", "form-text text-danger text-xs", 4, "ngIf"], [1, "form-text", "text-danger", "text-xs"], [3, "usingLocalStorage", "schoolLocationId", "schoolLevelAndLocationChanged"]], template: function MasterDiscountListComponent_Template(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](0, MasterDiscountListComponent_nb_card_0_Template, 17, 8, "nb-card", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](1, MasterDiscountListComponent_ng_template_1_Template, 55, 28, "ng-template", null, 1, _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplateRefExtractor"]);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](3, MasterDiscountListComponent_ng_template_3_Template, 56, 30, "ng-template", null, 2, _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplateRefExtractor"]);
    } if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx.auth.userPermission[ctx.permissions.view]);
    } }, directives: [_angular_common__WEBPACK_IMPORTED_MODULE_18__.NgIf, _nebular_theme__WEBPACK_IMPORTED_MODULE_17__.NbCardComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_17__.NbCardBodyComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_17__.NbFormFieldComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_17__.NbInputDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControlDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_17__.NbButtonComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_17__.NbSuffixDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_17__.NbIconComponent, _theme_components_select_options_school_level_and_location_filtered_school_level_and_location_filtered_component__WEBPACK_IMPORTED_MODULE_7__.SchoolLevelAndLocationFilteredComponent, _theme_components_status_loading_status_loading_component__WEBPACK_IMPORTED_MODULE_8__.StatusLoadingComponent, _angular_common__WEBPACK_IMPORTED_MODULE_18__.NgForOf, _theme_components_pagination_pagination_component__WEBPACK_IMPORTED_MODULE_9__.PaginationComponent, _theme_directives_sortable_column_directive__WEBPACK_IMPORTED_MODULE_10__.SortableColumnDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_17__.NbSpinnerDirective, _sweetalert2_ngx_sweetalert2__WEBPACK_IMPORTED_MODULE_19__.SwalDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_13__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_13__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormGroupDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControlName, _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_20__.NgSelectComponent], pipes: [_ngx_translate_core__WEBPACK_IMPORTED_MODULE_21__.TranslatePipe, _angular_common__WEBPACK_IMPORTED_MODULE_18__.DecimalPipe], styles: [".ng-dropdown-panel .ng-option {\n  white-space: normal !important;\n  word-wrap: break-word;\n  line-height: 1.4;\n  padding: 8px 12px;\n  height: auto;\n  min-height: auto;\n}\n\n  .ng-dropdown-panel .ng-option.ng-option-highlighted {\n  white-space: normal !important;\n}"], changeDetection: 0 });


/***/ })

}]);