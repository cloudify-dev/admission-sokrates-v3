(self["webpackChunksokrates_admission_frontend"] = self["webpackChunksokrates_admission_frontend"] || []).push([["default-src_app_core_components_select-multiple-school-location_select-multiple-school-locati-2b95de"],{

/***/ 47911:
/*!***************************************************************************************************************!*\
  !*** ./src/app/@core/components/select-multiple-school-location/select-multiple-school-location.component.ts ***!
  \***************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SelectMultipleSchoolLocationComponent": function() { return /* binding */ SelectMultipleSchoolLocationComponent; }
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! tslib */ 65353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 42741);
/* harmony import */ var _data_code__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../data/code */ 93605);
/* harmony import */ var _api_admission_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../api/admission.service */ 78891);
/* harmony import */ var _api_auth_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../api/auth.service */ 20586);
/* harmony import */ var _nebular_theme__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @nebular/theme */ 53881);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ngx-translate/core */ 81633);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/common */ 16274);
/* harmony import */ var _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @ng-select/ng-select */ 21499);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/forms */ 93324);











function SelectMultipleSchoolLocationComponent_div_0_li_7_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "li");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
} if (rf & 2) {
    const location_r3 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](location_r3.school_location_name);
} }
function SelectMultipleSchoolLocationComponent_div_0_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](1, "label", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](4, "div", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](6, "ul");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](7, SelectMultipleSchoolLocationComponent_div_0_li_7_Template, 2, 1, "li", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](8, "small", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](10, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate2"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](3, 5, "other.menu_admission.school_location_setup.in_use"), " (", ctx_r0.lockedSchoolLocations.length, ") ");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵattribute"]("aria-label", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](5, 7, "other.menu_admission.school_location_setup.in_use"));
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngForOf", ctx_r0.lockedSchoolLocations);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](10, 9, "other.menu_admission.school_location_setup.locked_help"));
} }
function SelectMultipleSchoolLocationComponent_label_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "label", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](2, 1, "other.menu_admission.school_location_setup.additional"), "\n");
} }
class SelectMultipleSchoolLocationComponent {
    constructor(admissionService, authService, toastr, ref, translate) {
        this.admissionService = admissionService;
        this.authService = authService;
        this.toastr = toastr;
        this.ref = ref;
        this.translate = translate;
        this.allOptionId = -1;
        this.isDisabled = false;
        this.placeholder = 'Select School Location';
        this.groupBy = 'school_name';
        this.selectedSchoolLocationIds = [];
        this.lockedSchoolLocations = [];
        this.schoolLocationChanged = new _angular_core__WEBPACK_IMPORTED_MODULE_3__.EventEmitter();
        this.selectedSchoolLocationIdsChange = new _angular_core__WEBPACK_IMPORTED_MODULE_3__.EventEmitter();
        this.loading = false;
        this.items = [];
        this.selectableItems = [];
        this.availableItems = [];
        this.allSelectedItems = [];
        this.selectedValues = [];
        this.subscription = null;
    }
    ngOnInit() {
        this.selectedValues = this.normalizeIds(this.selectedSchoolLocationIds);
        this.getSchoolLocations();
    }
    ngOnChanges(changes) {
        if (changes.lockedSchoolLocations) {
            this.updateSelectableItems();
        }
        if (changes.selectedSchoolLocationIds || changes.lockedSchoolLocations) {
            this.syncSelectedValues();
        }
    }
    ngOnDestroy() {
        if (this.subscription) {
            this.subscription.unsubscribe();
        }
    }
    getSchoolLocations() {
        if (this.subscription) {
            this.subscription.unsubscribe();
        }
        this.loading = true;
        this.subscription = this.admissionService
            .getAdmissionFilteredSchoolLevelAndLocations({
            academic_year: null,
            is_multiple_period: false,
            period_id: null,
            period_ids: [],
            angkatan: null,
            skip_user_access_validation: false,
        })
            .subscribe((res) => (0,tslib__WEBPACK_IMPORTED_MODULE_4__.__awaiter)(this, void 0, void 0, function* () {
            if (res.status) {
                const rows = yield this.authService.filterItemsByUserAccess(res.data || []);
                this.setSchoolLocations(rows);
            }
            else {
                this.toastr.danger(res.message, _data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
            }
            this.loading = false;
            this.ref.detectChanges();
        }), () => {
            this.toastr.danger(_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
            this.loading = false;
            this.ref.detectChanges();
        });
    }
    setSchoolLocations(rows) {
        const uniqueLocations = {};
        rows.forEach((row) => {
            const id = +row.school_location_id;
            if (!id || uniqueLocations[id]) {
                return;
            }
            uniqueLocations[id] = {
                school_location_id: id,
                school_location_name: row.school_location_name || row.school_short_name || row.school_name || '-',
                school_name: row.school_name || '-',
            };
        });
        this.items = [
            {
                school_location_id: this.allOptionId,
                school_location_name: this.translate.instant('main.all'),
                school_name: this.translate.instant('main.all'),
            },
            ...Object.keys(uniqueLocations)
                .map((id) => uniqueLocations[id])
                .sort((a, b) => a.school_location_name.localeCompare(b.school_location_name)),
        ];
        this.updateSelectableItems();
        this.syncSelectedValues();
    }
    onChangeSchoolLocation(values) {
        const normalizedValues = this.normalizeIds(values);
        const selectedAll = normalizedValues.includes(this.allOptionId);
        const previouslySelectedAll = this.selectedValues.includes(this.allOptionId);
        let selectedIds;
        if (selectedAll && !previouslySelectedAll) {
            this.selectedValues = [this.allOptionId];
            selectedIds = this.getAllSchoolLocationIds();
        }
        else {
            selectedIds = normalizedValues.filter((id) => id !== this.allOptionId);
            this.selectedValues = selectedIds;
        }
        const combinedIds = Array.from(new Set([...this.lockedSchoolLocationIds, ...selectedIds]));
        this.selectedSchoolLocationIds = combinedIds;
        this.updateDropdownItems();
        this.selectedSchoolLocationIdsChange.emit([...combinedIds]);
        this.schoolLocationChanged.emit([...combinedIds]);
        this.ref.markForCheck();
    }
    syncSelectedValues() {
        const selectedIds = this.normalizeIds(this.selectedSchoolLocationIds).filter((id) => !this.lockedSchoolLocationIds.includes(id));
        const allIds = this.getAllSchoolLocationIds();
        this.selectedValues =
            allIds.length > 0 && allIds.every((id) => selectedIds.includes(id)) ? [this.allOptionId] : selectedIds;
        this.updateDropdownItems();
        this.ref.markForCheck();
    }
    getAllSchoolLocationIds() {
        return this.availableItems.map((item) => +item.school_location_id).filter((id) => id > 0);
    }
    get lockedSchoolLocationIds() {
        return this.normalizeIds((this.lockedSchoolLocations || []).map((location) => location.school_location_id));
    }
    updateSelectableItems() {
        const lockedIds = this.lockedSchoolLocationIds;
        const available = this.items.filter((item) => item.school_location_id > 0 && !lockedIds.includes(item.school_location_id));
        this.availableItems = available.length
            ? [this.items.find((item) => item.school_location_id === this.allOptionId), ...available].filter(Boolean)
            : [];
        this.allSelectedItems = this.availableItems.filter((item) => item.school_location_id === this.allOptionId);
        this.updateDropdownItems();
    }
    updateDropdownItems() {
        // Keep All available for rendering its chip; hideSelected hides it in the dropdown.
        // Store the full available list separately so the payload still includes every ID.
        this.selectableItems = this.selectedValues.includes(this.allOptionId) ? this.allSelectedItems : this.availableItems;
    }
    normalizeIds(values) {
        const ids = Array.isArray(values) ? values : [];
        return Array.from(new Set(ids.map(Number).filter((id) => Number.isInteger(id))));
    }
}
SelectMultipleSchoolLocationComponent.ɵfac = function SelectMultipleSchoolLocationComponent_Factory(t) { return new (t || SelectMultipleSchoolLocationComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_api_admission_service__WEBPACK_IMPORTED_MODULE_1__.AdmissionService), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_api_auth_service__WEBPACK_IMPORTED_MODULE_2__.AuthService), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_5__.NbToastrService), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_3__.ChangeDetectorRef), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_ngx_translate_core__WEBPACK_IMPORTED_MODULE_6__.TranslateService)); };
SelectMultipleSchoolLocationComponent.ɵcmp = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineComponent"]({ type: SelectMultipleSchoolLocationComponent, selectors: [["skr-select-multiple-school-location"]], inputs: { isDisabled: "isDisabled", placeholder: "placeholder", groupBy: "groupBy", selectedSchoolLocationIds: "selectedSchoolLocationIds", lockedSchoolLocations: "lockedSchoolLocations" }, outputs: { schoolLocationChanged: "schoolLocationChanged", selectedSchoolLocationIdsChange: "selectedSchoolLocationIdsChange" }, features: [_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵNgOnChangesFeature"]], decls: 4, vars: 15, consts: [["class", "mb-3", 4, "ngIf"], ["class", "label", 4, "ngIf"], ["bindLabel", "school_location_name", "bindValue", "school_location_id", 1, "school-location-multi-select", 3, "ngModel", "disabled", "groupBy", "items", "loading", "multiple", "hideSelected", "notFoundText", "closeOnSelect", "clearable", "placeholder", "ngModelChange"], [1, "mb-3"], [1, "label"], ["tabindex", "0", "role", "region", 1, "locked-school-locations"], [4, "ngFor", "ngForOf"], [1, "d-block", "mt-2"]], template: function SelectMultipleSchoolLocationComponent_Template(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](0, SelectMultipleSchoolLocationComponent_div_0_Template, 11, 11, "div", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](1, SelectMultipleSchoolLocationComponent_label_1_Template, 3, 3, "label", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](2, "ng-select", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("ngModelChange", function SelectMultipleSchoolLocationComponent_Template_ng_select_ngModelChange_2_listener($event) { return ctx.onChangeSchoolLocation($event); });
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](3, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    } if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx.lockedSchoolLocations.length);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx.lockedSchoolLocations.length);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngModel", ctx.selectedValues)("disabled", ctx.isDisabled)("groupBy", ctx.groupBy)("items", ctx.selectableItems)("loading", ctx.loading)("multiple", true)("hideSelected", ctx.selectableItems.length > 0)("notFoundText", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](3, 13, !ctx.selectableItems.length || ctx.selectedValues.includes(ctx.allOptionId) ? "other.menu_admission.school_location_setup.no_available_locations" : "main.data_not_found"))("closeOnSelect", false)("clearable", true)("placeholder", ctx.placeholder);
    } }, directives: [_angular_common__WEBPACK_IMPORTED_MODULE_7__.NgIf, _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_8__.NgSelectComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.NgModel, _angular_common__WEBPACK_IMPORTED_MODULE_7__.NgForOf], pipes: [_ngx_translate_core__WEBPACK_IMPORTED_MODULE_6__.TranslatePipe], styles: [".ng-dropdown-panel .ng-option {\n  white-space: normal !important;\n  word-wrap: break-word;\n  line-height: 1.4;\n  padding: 8px 12px;\n  height: auto;\n  min-height: auto;\n}\n\n  .ng-dropdown-panel .ng-option.ng-option-highlighted {\n  white-space: normal !important;\n}\n\n[_nghost-%COMP%]     .school-location-multi-select.ng-select-multiple .ng-select-container {\n  max-height: 7.5rem;\n  overflow: hidden;\n}\n\n[_nghost-%COMP%]     .school-location-multi-select.ng-select-multiple .ng-value-container {\n  max-height: 7.25rem;\n  overflow-y: auto;\n  align-content: flex-start;\n}\n\n[_nghost-%COMP%]   .locked-school-locations[_ngcontent-%COMP%] {\n  max-height: 12rem;\n  overflow-y: auto;\n  overscroll-behavior: contain;\n  border: 1px solid #e4e9f2;\n  border-radius: 0.25rem;\n}\n\n[_nghost-%COMP%]   .locked-school-locations[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%] {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n}\n\n[_nghost-%COMP%]   .locked-school-locations[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  padding: 0.5rem 0.75rem;\n  overflow-wrap: anywhere;\n}\n\n[_nghost-%COMP%]   .locked-school-locations[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]    + li[_ngcontent-%COMP%] {\n  border-top: 1px solid #e4e9f2;\n}"], changeDetection: 0 });


/***/ }),

/***/ 96274:
/*!************************************************************************************************************!*\
  !*** ./src/app/@core/components/select-multiple-school-location/select-multiple-school-location.module.ts ***!
  \************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SelectMultipleSchoolLocationModule": function() { return /* binding */ SelectMultipleSchoolLocationModule; }
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common */ 16274);
/* harmony import */ var _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @ng-select/ng-select */ 21499);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/forms */ 93324);
/* harmony import */ var _select_multiple_school_location_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./select-multiple-school-location.component */ 47911);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @ngx-translate/core */ 81633);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 42741);






class SelectMultipleSchoolLocationModule {
}
SelectMultipleSchoolLocationModule.ɵfac = function SelectMultipleSchoolLocationModule_Factory(t) { return new (t || SelectMultipleSchoolLocationModule)(); };
SelectMultipleSchoolLocationModule.ɵmod = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineNgModule"]({ type: SelectMultipleSchoolLocationModule });
SelectMultipleSchoolLocationModule.ɵinj = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineInjector"]({ imports: [[_angular_common__WEBPACK_IMPORTED_MODULE_2__.CommonModule, _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_3__.NgSelectModule, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormsModule, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_5__.TranslateModule]] });
(function () { (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵsetNgModuleScope"](SelectMultipleSchoolLocationModule, { declarations: [_select_multiple_school_location_component__WEBPACK_IMPORTED_MODULE_0__.SelectMultipleSchoolLocationComponent], imports: [_angular_common__WEBPACK_IMPORTED_MODULE_2__.CommonModule, _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_3__.NgSelectModule, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormsModule, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_5__.TranslateModule], exports: [_select_multiple_school_location_component__WEBPACK_IMPORTED_MODULE_0__.SelectMultipleSchoolLocationComponent] }); })();


/***/ })

}]);