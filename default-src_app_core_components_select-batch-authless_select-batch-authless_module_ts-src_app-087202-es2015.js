(self["webpackChunksokrates_admission_frontend"] = self["webpackChunksokrates_admission_frontend"] || []).push([["default-src_app_core_components_select-batch-authless_select-batch-authless_module_ts-src_app-087202"],{

/***/ 90130:
/*!*******************************************************************************************!*\
  !*** ./src/app/@core/components/select-batch-authless/select-batch-authless.component.ts ***!
  \*******************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SelectBatchAuthlessComponent": function() { return /* binding */ SelectBatchAuthlessComponent; }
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










class SelectBatchAuthlessComponent {
    constructor(admissionService, toastr, ref) {
        this.admissionService = admissionService;
        this.toastr = toastr;
        this.ref = ref;
        this.placeholder = 'All Registration Batch';
        this.academicYear = null;
        this.schoolLevelId = null;
        this.schoolLocationId = null;
        this.isReadOnly = null;
        this.batchId = null;
        this.status = null;
        this.stepName = null;
        this.isDisabled = false;
        this.filterBatchId = null;
        // @Input()
        // quotaReached = false;
        this.setTimer = 0;
        this.tenantUuid = null;
        this.filterStartEndDatetime = false;
        this.yearLevelId = null;
        this.menu = null;
        this.batchChanged = new _angular_core__WEBPACK_IMPORTED_MODULE_3__.EventEmitter();
        this.batches = new _angular_core__WEBPACK_IMPORTED_MODULE_3__.EventEmitter();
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
        if (this.isDisabled && this.menu !== 'register_ppdb_parent') {
            return;
        }
        if (this.subscriber) {
            this.subscriber.unsubscribe();
        }
        this.loading = true;
        this.subscriber = this.admissionService
            .batchAuthlessFiltered({
            tenant_uuid: this.tenantUuid,
            school_level_id: this.schoolLevelId,
            school_location_id: this.schoolLocationId,
            filter_start_end_datetime: this.filterStartEndDatetime,
            year_level_id: this.yearLevelId,
        })
            .subscribe((res) => {
            if (res.status) {
                this.items = res.data;
                this.batches.emit(this.items);
                const index = this.items.findIndex((i) => +i.batch_id === +this.filterBatchId);
                if (index !== -1) {
                    this.items.splice(index, 1);
                }
                if (this.batchId) {
                    this.item = this.items.find((i) => +i.batch_id === +this.batchId);
                    this.onChangeBatch(this.item);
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
            if (item.batch_full) {
                sweetalert2__WEBPACK_IMPORTED_MODULE_1___default().fire({
                    title: 'Batch is Full',
                    text: 'Please Select Another Batch',
                    icon: 'warning',
                    confirmButtonColor: '#3085d6',
                    confirmButtonText: 'OK',
                    allowOutsideClick: false,
                })
                    .then((result) => {
                    this.selectBatch.handleClearClick();
                    return;
                });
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
            changes.filterBatchId ||
            changes.yearLevelId) {
            this.getBatches();
        }
    }
}
SelectBatchAuthlessComponent.ɵfac = function SelectBatchAuthlessComponent_Factory(t) { return new (t || SelectBatchAuthlessComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_api_admission_service__WEBPACK_IMPORTED_MODULE_2__.AdmissionService), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_5__.NbToastrService), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_3__.ChangeDetectorRef)); };
SelectBatchAuthlessComponent.ɵcmp = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineComponent"]({ type: SelectBatchAuthlessComponent, selectors: [["skr-select-batch-authless"]], viewQuery: function SelectBatchAuthlessComponent_Query(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵviewQuery"](_ng_select_ng_select__WEBPACK_IMPORTED_MODULE_6__.NgSelectComponent, 5);
    } if (rf & 2) {
        let _t;
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵloadQuery"]()) && (ctx.selectBatch = _t.first);
    } }, inputs: { placeholder: "placeholder", academicYear: "academicYear", schoolLevelId: "schoolLevelId", schoolLocationId: "schoolLocationId", isReadOnly: "isReadOnly", batchId: "batchId", status: "status", stepName: "stepName", isDisabled: "isDisabled", filterBatchId: "filterBatchId", setTimer: "setTimer", tenantUuid: "tenantUuid", filterStartEndDatetime: "filterStartEndDatetime", yearLevelId: "yearLevelId", menu: "menu" }, outputs: { batchChanged: "batchChanged", batches: "batches" }, features: [_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵNgOnChangesFeature"]], decls: 2, vars: 6, consts: [["bindLabel", "label", 3, "ngModel", "disabled", "items", "loading", "placeholder", "readonly", "change", "ngModelChange"], ["selectBatch", ""]], template: function SelectBatchAuthlessComponent_Template(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "ng-select", 0, 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("change", function SelectBatchAuthlessComponent_Template_ng_select_change_0_listener($event) { return ctx.onChangeBatch($event); })("ngModelChange", function SelectBatchAuthlessComponent_Template_ng_select_ngModelChange_0_listener($event) { return ctx.item = $event; });
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    } if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngModel", ctx.item)("disabled", ctx.isDisabled)("items", ctx.items)("loading", ctx.loading)("placeholder", ctx.placeholder)("readonly", ctx.isReadOnly);
    } }, directives: [_ng_select_ng_select__WEBPACK_IMPORTED_MODULE_6__.NgSelectComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_7__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_7__.NgModel], styles: [".ng-dropdown-panel .ng-option {\n  white-space: normal !important;\n  word-wrap: break-word;\n  line-height: 1.4;\n  padding: 8px 12px;\n  height: auto;\n  min-height: auto;\n}\n\n  .ng-dropdown-panel .ng-option.ng-option-highlighted {\n  white-space: normal !important;\n}"], changeDetection: 0 });


/***/ }),

/***/ 83598:
/*!****************************************************************************************!*\
  !*** ./src/app/@core/components/select-batch-authless/select-batch-authless.module.ts ***!
  \****************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SelectBatchAuthlessModule": function() { return /* binding */ SelectBatchAuthlessModule; }
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/common */ 16274);
/* harmony import */ var _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ng-select/ng-select */ 21499);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @ngx-translate/core */ 81633);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/forms */ 93324);
/* harmony import */ var _select_batch_authless_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./select-batch-authless.component */ 90130);
/* harmony import */ var _api_admission_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../api/admission.service */ 78891);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 42741);







class SelectBatchAuthlessModule {
}
SelectBatchAuthlessModule.ɵfac = function SelectBatchAuthlessModule_Factory(t) { return new (t || SelectBatchAuthlessModule)(); };
SelectBatchAuthlessModule.ɵmod = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineNgModule"]({ type: SelectBatchAuthlessModule });
SelectBatchAuthlessModule.ɵinj = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineInjector"]({ providers: [
        _api_admission_service__WEBPACK_IMPORTED_MODULE_1__.AdmissionService,
    ], imports: [[
            _angular_common__WEBPACK_IMPORTED_MODULE_3__.CommonModule,
            _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_4__.NgSelectModule,
            _ngx_translate_core__WEBPACK_IMPORTED_MODULE_5__.TranslateModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormsModule,
        ]] });
(function () { (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵsetNgModuleScope"](SelectBatchAuthlessModule, { declarations: [_select_batch_authless_component__WEBPACK_IMPORTED_MODULE_0__.SelectBatchAuthlessComponent], imports: [_angular_common__WEBPACK_IMPORTED_MODULE_3__.CommonModule,
        _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_4__.NgSelectModule,
        _ngx_translate_core__WEBPACK_IMPORTED_MODULE_5__.TranslateModule,
        _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormsModule], exports: [_select_batch_authless_component__WEBPACK_IMPORTED_MODULE_0__.SelectBatchAuthlessComponent] }); })();


/***/ }),

/***/ 35860:
/*!*************************************************************************!*\
  !*** ./src/app/@core/components/select-batch/select-batch.component.ts ***!
  \*************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SelectBatchComponent": function() { return /* binding */ SelectBatchComponent; }
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 42741);
/* harmony import */ var _data_code__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../data/code */ 93605);
/* harmony import */ var sweetalert2__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! sweetalert2 */ 3420);
/* harmony import */ var sweetalert2__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(sweetalert2__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! rxjs */ 49688);
/* harmony import */ var _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @ng-select/ng-select */ 21499);
/* harmony import */ var _api_admission_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../api/admission.service */ 78891);
/* harmony import */ var _nebular_theme__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @nebular/theme */ 53881);
/* harmony import */ var _utils_config_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../utils/config.service */ 95698);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/forms */ 93324);











class SelectBatchComponent {
    constructor(admissionService, toastr, ref, config) {
        this.admissionService = admissionService;
        this.toastr = toastr;
        this.ref = ref;
        this.config = config;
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
        this.isUsedForRead = false; // ini validasi kalau dipakainya di list/detail, atau di form yang memang hanya untuk read saja
        this.setTimer = 0;
        this.filterStartEndDatetime = false;
        this.yearLevelId = null;
        this.showParticipantCategory = false;
        this.groupBy = 'participant_category';
        this.usingLocalStorage = false;
        this.localStorageName = 'client.select_batch';
        this.batchChanged = new _angular_core__WEBPACK_IMPORTED_MODULE_4__.EventEmitter();
        this.batches = new _angular_core__WEBPACK_IMPORTED_MODULE_4__.EventEmitter();
        this.loading = false;
        this.subscriber = null;
        this.items = [];
        this.item = null;
        this.error = null;
    }
    ngOnInit() {
        this.setTimer = +this.setTimer * 1000;
        (0,rxjs__WEBPACK_IMPORTED_MODULE_5__.timer)(+this.setTimer).subscribe(() => {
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
        this.subscriber = this.admissionService
            .batchFiltered({
            academic_year: this.academicYear,
            school_level_id: this.schoolLevelId,
            school_location_id: this.schoolLocationId,
            status: this.status,
            step_name: this.stepName,
            filter_start_end_datetime: this.filterStartEndDatetime,
            year_level_id: this.yearLevelId,
            show_participant_category: this.showParticipantCategory,
        })
            .subscribe((res) => {
            if (res.status) {
                this.items = res.data;
                this.batches.emit(this.items);
                // filterBatchId adalah batchId yang akan dihilangkan dari list batch
                if (this.filterBatchId) {
                    const index = this.items.findIndex((i) => +i.batch_id === this.filterBatchId);
                    if (index !== -1) {
                        this.items.splice(index, 1);
                    }
                }
                // batchId adalah batchId yang akan dipilih
                if (this.batchId) {
                    this.item = this.items.find((i) => +i.batch_id === +this.batchId);
                    this.onChangeBatch(this.item);
                }
                else {
                    // Check local storage if no batchId provided
                    this.onCheckLocalStorage();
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
            this.onSaveLocalStorage();
        }
        else {
            this.batchChanged.emit(null);
            this.onClearLocalStorage();
        }
    }
    onCheckLocalStorage() {
        if (!this.localStorageName || !this.usingLocalStorage) {
            return;
        }
        const val = this.config.getConfig(this.localStorageName);
        if (!val) {
            return;
        }
        try {
            const val_json = JSON.parse(val);
            this.item = this.items.find((batch) => +batch.batch_id === +val_json.batch_id);
            if (this.item) {
                this.batchChanged.emit(this.item);
            }
            this.ref.detectChanges();
        }
        catch (error) {
            console.error('Error parsing local storage:', error);
        }
    }
    onSaveLocalStorage() {
        if (!this.usingLocalStorage || !this.item) {
            return;
        }
        this.config.setConfig(this.localStorageName, JSON.stringify({
            batch_id: this.item.batch_id,
            batch_name: this.item.batch_name,
        }));
    }
    onClearLocalStorage() {
        if (!this.usingLocalStorage) {
            return;
        }
        this.config.unsetConfig(this.localStorageName);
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
            changes.filterBatchId ||
            changes.yearLevelId ||
            changes.showParticipantCategory) {
            this.getBatches();
        }
    }
}
SelectBatchComponent.ɵfac = function SelectBatchComponent_Factory(t) { return new (t || SelectBatchComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](_api_admission_service__WEBPACK_IMPORTED_MODULE_2__.AdmissionService), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_6__.NbToastrService), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_4__.ChangeDetectorRef), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](_utils_config_service__WEBPACK_IMPORTED_MODULE_3__.ConfigService)); };
SelectBatchComponent.ɵcmp = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdefineComponent"]({ type: SelectBatchComponent, selectors: [["skr-select-batch"]], viewQuery: function SelectBatchComponent_Query(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵviewQuery"](_ng_select_ng_select__WEBPACK_IMPORTED_MODULE_7__.NgSelectComponent, 5);
    } if (rf & 2) {
        let _t;
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵloadQuery"]()) && (ctx.selectBatch = _t.first);
    } }, inputs: { placeholder: "placeholder", academicYear: "academicYear", schoolLevelId: "schoolLevelId", schoolLocationId: "schoolLocationId", batchId: "batchId", status: "status", stepName: "stepName", isDisabled: "isDisabled", isReadOnly: "isReadOnly", filterBatchId: "filterBatchId", isUsedForRead: "isUsedForRead", setTimer: "setTimer", filterStartEndDatetime: "filterStartEndDatetime", yearLevelId: "yearLevelId", showParticipantCategory: "showParticipantCategory", groupBy: "groupBy", usingLocalStorage: "usingLocalStorage", localStorageName: "localStorageName" }, outputs: { batchChanged: "batchChanged", batches: "batches" }, features: [_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵNgOnChangesFeature"]], decls: 2, vars: 7, consts: [["bindLabel", "label", 3, "ngModel", "disabled", "items", "loading", "placeholder", "readonly", "groupBy", "change", "ngModelChange"], ["selectBatch", ""]], template: function SelectBatchComponent_Template(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "ng-select", 0, 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("change", function SelectBatchComponent_Template_ng_select_change_0_listener($event) { return ctx.onChangeBatch($event); })("ngModelChange", function SelectBatchComponent_Template_ng_select_ngModelChange_0_listener($event) { return ctx.item = $event; });
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    } if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngModel", ctx.item)("disabled", ctx.isDisabled)("items", ctx.items)("loading", ctx.loading)("placeholder", ctx.placeholder)("readonly", ctx.isReadOnly)("groupBy", ctx.groupBy);
    } }, directives: [_ng_select_ng_select__WEBPACK_IMPORTED_MODULE_7__.NgSelectComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_8__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_8__.NgModel], styles: [".ng-dropdown-panel .ng-option {\n  white-space: normal !important;\n  word-wrap: break-word;\n  line-height: 1.4;\n  padding: 8px 12px;\n  height: auto;\n  min-height: auto;\n}\n\n  .ng-dropdown-panel .ng-option.ng-option-highlighted {\n  white-space: normal !important;\n}"], changeDetection: 0 });


/***/ }),

/***/ 28490:
/*!**********************************************************************!*\
  !*** ./src/app/@core/components/select-batch/select-batch.module.ts ***!
  \**********************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SelectBatchModule": function() { return /* binding */ SelectBatchModule; }
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/common */ 16274);
/* harmony import */ var _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ng-select/ng-select */ 21499);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @ngx-translate/core */ 81633);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/forms */ 93324);
/* harmony import */ var _select_batch_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./select-batch.component */ 35860);
/* harmony import */ var _api_admission_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../api/admission.service */ 78891);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 42741);







class SelectBatchModule {
}
SelectBatchModule.ɵfac = function SelectBatchModule_Factory(t) { return new (t || SelectBatchModule)(); };
SelectBatchModule.ɵmod = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineNgModule"]({ type: SelectBatchModule });
SelectBatchModule.ɵinj = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineInjector"]({ providers: [
        _api_admission_service__WEBPACK_IMPORTED_MODULE_1__.AdmissionService,
    ], imports: [[
            _angular_common__WEBPACK_IMPORTED_MODULE_3__.CommonModule,
            _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_4__.NgSelectModule,
            _ngx_translate_core__WEBPACK_IMPORTED_MODULE_5__.TranslateModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormsModule,
        ]] });
(function () { (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵsetNgModuleScope"](SelectBatchModule, { declarations: [_select_batch_component__WEBPACK_IMPORTED_MODULE_0__.SelectBatchComponent], imports: [_angular_common__WEBPACK_IMPORTED_MODULE_3__.CommonModule,
        _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_4__.NgSelectModule,
        _ngx_translate_core__WEBPACK_IMPORTED_MODULE_5__.TranslateModule,
        _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormsModule], exports: [_select_batch_component__WEBPACK_IMPORTED_MODULE_0__.SelectBatchComponent] }); })();


/***/ }),

/***/ 80627:
/*!*****************************************************************************************************************************!*\
  !*** ./src/app/@core/components/select-year-level-batch-quota-authless/select-year-level-batch-quota-authless.component.ts ***!
  \*****************************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SelectYearLevelBatchQuotaAuthlessComponent": function() { return /* binding */ SelectYearLevelBatchQuotaAuthlessComponent; }
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 42741);
/* harmony import */ var _data_code__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../data/code */ 93605);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! rxjs */ 49688);
/* harmony import */ var sweetalert2__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! sweetalert2 */ 3420);
/* harmony import */ var sweetalert2__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(sweetalert2__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ng-select/ng-select */ 21499);
/* harmony import */ var _api_admission_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../api/admission.service */ 78891);
/* harmony import */ var _nebular_theme__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @nebular/theme */ 53881);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/forms */ 93324);










function SelectYearLevelBatchQuotaAuthlessComponent_ng_template_2_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](0);
} if (rf & 2) {
    const item_r3 = ctx.item;
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"](" ", item_r3.school_name || "Unnamed group", " ");
} }
function SelectYearLevelBatchQuotaAuthlessComponent_ng_template_3_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](0);
} if (rf & 2) {
    const item_r4 = ctx.item;
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"](" ", item_r4.label || "Unnamed value", " ");
} }
class SelectYearLevelBatchQuotaAuthlessComponent {
    constructor(admissionService, toastr, ref) {
        this.admissionService = admissionService;
        this.toastr = toastr;
        this.ref = ref;
        // @Input() schoolLevelId = null;
        // @Input() schoolLocationId = null;
        this.batchId = null;
        this.yearLevelId = null;
        this.setTimer = 0;
        this.tenantUuid = null;
        this.isDisabled = false;
        this.placeholder = 'Select Year Level';
        this.yearLevelBatchQuotaChanged = new _angular_core__WEBPACK_IMPORTED_MODULE_3__.EventEmitter();
        this.subscription = {
            year_levels: null,
        };
        this.items = {
            year_level: null,
            year_levels: [],
        };
        this.loading = {
            year_levels: false,
        };
    }
    ngOnInit() {
        this.setTimer = +this.setTimer * 1000;
        (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.timer)(+this.setTimer).subscribe(() => {
            this.getYearLevelBatchQuota();
        });
    }
    ngOnChanges(changes) {
        this.items.year_levels = [];
        this.items.year_level = null;
        if (changes.batchId || changes.yearLevelId) {
            this.getYearLevelBatchQuota();
        }
    }
    onChangeYearLevel(item) {
        if (item) {
            if (item.year_level_batch_full) {
                sweetalert2__WEBPACK_IMPORTED_MODULE_1___default().fire({
                    title: 'Batch is Full',
                    text: 'Please Select Another Batch',
                    icon: 'warning',
                    confirmButtonColor: '#3085d6',
                    confirmButtonText: 'OK',
                    allowOutsideClick: false,
                })
                    .then((result) => {
                    this.selectBatchQuotaYearLevel.handleClearClick();
                    return;
                });
            }
            this.items.year_level = item;
            this.yearLevelBatchQuotaChanged.emit(item);
        }
        else {
            this.items.year_level = null;
            this.yearLevelBatchQuotaChanged.emit(null);
        }
    }
    getYearLevelBatchQuota() {
        if (this.subscription.year_levels) {
            this.subscription.year_levels.unsubscribe();
        }
        if (this.isDisabled) {
            return;
        }
        this.loading.year_levels = true;
        this.subscription.year_levels = this.admissionService
            .getAdmissionAuthlessYearLevelBatchQuota({
            tenant_uuid: this.tenantUuid,
            // school_location_id: this.schoolLocationId,
            // school_level_id: this.schoolLevelId,
            batch_id: this.batchId,
        })
            .subscribe((res) => {
            if (res.status) {
                this.items.year_levels = res.data;
                if (this.yearLevelId) {
                    const yearLevels = [];
                    this.items.year_levels.forEach((yearLevel) => {
                        yearLevels.push(yearLevel);
                    });
                    this.items.year_level = yearLevels.find((yearLevel) => +yearLevel.year_level_id === +this.yearLevelId);
                }
            }
            else {
                this.toastr.danger(res.message, _data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
            }
            this.loading.year_levels = false;
            this.ref.detectChanges();
        }, (err) => {
            this.toastr.danger(_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
            this.loading.year_levels = false;
            this.ref.detectChanges();
        });
    }
}
SelectYearLevelBatchQuotaAuthlessComponent.ɵfac = function SelectYearLevelBatchQuotaAuthlessComponent_Factory(t) { return new (t || SelectYearLevelBatchQuotaAuthlessComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_api_admission_service__WEBPACK_IMPORTED_MODULE_2__.AdmissionService), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_5__.NbToastrService), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_3__.ChangeDetectorRef)); };
SelectYearLevelBatchQuotaAuthlessComponent.ɵcmp = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineComponent"]({ type: SelectYearLevelBatchQuotaAuthlessComponent, selectors: [["skr-select-year-level-batch-quota-authless"]], viewQuery: function SelectYearLevelBatchQuotaAuthlessComponent_Query(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵviewQuery"](_ng_select_ng_select__WEBPACK_IMPORTED_MODULE_6__.NgSelectComponent, 5);
    } if (rf & 2) {
        let _t;
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵloadQuery"]()) && (ctx.selectBatchQuotaYearLevel = _t.first);
    } }, inputs: { batchId: "batchId", yearLevelId: "yearLevelId", setTimer: "setTimer", tenantUuid: "tenantUuid", isDisabled: "isDisabled", placeholder: "placeholder" }, outputs: { yearLevelBatchQuotaChanged: "yearLevelBatchQuotaChanged" }, features: [_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵNgOnChangesFeature"]], decls: 4, vars: 6, consts: [["bindLabel", "label", "dropdownPosition", "bottom", 3, "ngModel", "items", "loading", "placeholder", "disabled", "virtualScroll", "change", "ngModelChange"], ["selectBatchQuotaYearLevel", ""], ["ng-optgroup-tmp", ""], ["ng-option-tmp", ""]], template: function SelectYearLevelBatchQuotaAuthlessComponent_Template(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "ng-select", 0, 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("change", function SelectYearLevelBatchQuotaAuthlessComponent_Template_ng_select_change_0_listener($event) { return ctx.onChangeYearLevel($event); })("ngModelChange", function SelectYearLevelBatchQuotaAuthlessComponent_Template_ng_select_ngModelChange_0_listener($event) { return ctx.items.year_level = $event; });
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](2, SelectYearLevelBatchQuotaAuthlessComponent_ng_template_2_Template, 1, 1, "ng-template", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](3, SelectYearLevelBatchQuotaAuthlessComponent_ng_template_3_Template, 1, 1, "ng-template", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    } if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngModel", ctx.items.year_level)("items", ctx.items.year_levels)("loading", ctx.loading.year_levels)("placeholder", ctx.placeholder)("disabled", ctx.isDisabled)("virtualScroll", true);
    } }, directives: [_ng_select_ng_select__WEBPACK_IMPORTED_MODULE_6__.NgSelectComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_7__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_7__.NgModel, _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_6__["ɵg"], _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_6__["ɵf"]], styles: [".ng-dropdown-panel .ng-option {\n  white-space: normal !important;\n  word-wrap: break-word;\n  line-height: 1.4;\n  padding: 8px 12px;\n  height: auto;\n  min-height: auto;\n}\n\n  .ng-dropdown-panel .ng-option.ng-option-highlighted {\n  white-space: normal !important;\n}"], changeDetection: 0 });


/***/ }),

/***/ 67419:
/*!**************************************************************************************************************************!*\
  !*** ./src/app/@core/components/select-year-level-batch-quota-authless/select-year-level-batch-quota-authless.module.ts ***!
  \**************************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SelectYearLevelBatchQuotaAuthlessModule": function() { return /* binding */ SelectYearLevelBatchQuotaAuthlessModule; }
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/common */ 16274);
/* harmony import */ var _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ng-select/ng-select */ 21499);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @ngx-translate/core */ 81633);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/forms */ 93324);
/* harmony import */ var _select_year_level_batch_quota_authless_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./select-year-level-batch-quota-authless.component */ 80627);
/* harmony import */ var _api_academic_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../api/academic.service */ 99013);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 42741);







class SelectYearLevelBatchQuotaAuthlessModule {
}
SelectYearLevelBatchQuotaAuthlessModule.ɵfac = function SelectYearLevelBatchQuotaAuthlessModule_Factory(t) { return new (t || SelectYearLevelBatchQuotaAuthlessModule)(); };
SelectYearLevelBatchQuotaAuthlessModule.ɵmod = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineNgModule"]({ type: SelectYearLevelBatchQuotaAuthlessModule });
SelectYearLevelBatchQuotaAuthlessModule.ɵinj = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineInjector"]({ providers: [_api_academic_service__WEBPACK_IMPORTED_MODULE_1__.AcademicService], imports: [[_angular_common__WEBPACK_IMPORTED_MODULE_3__.CommonModule, _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_4__.NgSelectModule, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_5__.TranslateModule, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormsModule]] });
(function () { (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵsetNgModuleScope"](SelectYearLevelBatchQuotaAuthlessModule, { declarations: [_select_year_level_batch_quota_authless_component__WEBPACK_IMPORTED_MODULE_0__.SelectYearLevelBatchQuotaAuthlessComponent], imports: [_angular_common__WEBPACK_IMPORTED_MODULE_3__.CommonModule, _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_4__.NgSelectModule, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_5__.TranslateModule, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormsModule], exports: [_select_year_level_batch_quota_authless_component__WEBPACK_IMPORTED_MODULE_0__.SelectYearLevelBatchQuotaAuthlessComponent] }); })();


/***/ })

}]);