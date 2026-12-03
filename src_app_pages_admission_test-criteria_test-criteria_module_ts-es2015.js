(self["webpackChunksokrates_admission_frontend"] = self["webpackChunksokrates_admission_frontend"] || []).push([["src_app_pages_admission_test-criteria_test-criteria_module_ts"],{

/***/ 65561:
/*!****************************************************************************************************************************!*\
  !*** ./src/app/pages/admission/test-criteria/test-criteria-add-from-existing/test-criteria-add-from-existing.component.ts ***!
  \****************************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "TestCriteriaAddFromExistingComponent": function() { return /* binding */ TestCriteriaAddFromExistingComponent; }
/* harmony export */ });
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/forms */ 93324);
/* harmony import */ var sweetalert2__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! sweetalert2 */ 3420);
/* harmony import */ var sweetalert2__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(sweetalert2__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _core_data_code__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../@core/data/code */ 93605);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 42741);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/router */ 29535);
/* harmony import */ var _nebular_theme__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @nebular/theme */ 53881);
/* harmony import */ var _core_api_admission_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../@core/api/admission.service */ 78891);
/* harmony import */ var _theme_components_select_options_academic_year_academic_year_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../@theme/components/select-options/academic-year/academic-year.component */ 51266);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/common */ 16274);
/* harmony import */ var _theme_components_select_options_school_level_and_location_filtered_school_level_and_location_filtered_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../../@theme/components/select-options/school-level-and-location-filtered/school-level-and-location-filtered.component */ 23414);
/* harmony import */ var _sweetalert2_ngx_sweetalert2__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @sweetalert2/ngx-sweetalert2 */ 38402);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @ngx-translate/core */ 81633);













function TestCriteriaAddFromExistingComponent_ng_container_16_span_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "span", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipeBind1"](2, 1, "other.menu_admission.batch.add.required_academic_year"), " ");
} }
function TestCriteriaAddFromExistingComponent_ng_container_16_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](1, TestCriteriaAddFromExistingComponent_ng_container_16_span_1_Template, 3, 3, "span", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx_r0.form.controls["origin_academic_year"].errors["required"]);
} }
function TestCriteriaAddFromExistingComponent_ng_container_24_span_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "span", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipeBind1"](2, 1, "other.menu_admission.test_criteria.add.school_level_validation"), " ");
} }
function TestCriteriaAddFromExistingComponent_ng_container_24_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](1, TestCriteriaAddFromExistingComponent_ng_container_24_span_1_Template, 3, 3, "span", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx_r1.form.controls["origin_school_level_id"].errors["required"]);
} }
function TestCriteriaAddFromExistingComponent_ng_container_38_span_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "span", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipeBind1"](2, 1, "other.menu_admission.batch.add.required_academic_year"), " ");
} }
function TestCriteriaAddFromExistingComponent_ng_container_38_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](1, TestCriteriaAddFromExistingComponent_ng_container_38_span_1_Template, 3, 3, "span", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx_r2.form.controls["destination_academic_year"].errors["required"]);
} }
function TestCriteriaAddFromExistingComponent_ng_container_46_span_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "span", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipeBind1"](2, 1, "other.menu_admission.test_criteria.add.school_level_validation"), " ");
} }
function TestCriteriaAddFromExistingComponent_ng_container_46_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](1, TestCriteriaAddFromExistingComponent_ng_container_46_span_1_Template, 3, 3, "span", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx_r3.form.controls["destination_school_level_id"].errors["required"]);
} }
const _c0 = function (a0, a1, a7, a8) { return { title: a0, text: a1, showCloseButton: true, cancelButtonColor: "#cc8800", confirmButtonColor: "#3085d6", showCancelButton: true, icon: "warning", confirmButtonText: a7, cancelButtonText: a8, reverseButtons: true }; };
class TestCriteriaAddFromExistingComponent {
    constructor(router, route, toastr, admissionService, ref) {
        this.router = router;
        this.route = route;
        this.toastr = toastr;
        this.admissionService = admissionService;
        this.ref = ref;
        this.loading = {
            save: false,
        };
        this.subscriber = {
            save: null,
        };
        this.error = null;
    }
    ngOnInit() {
        this.initForm();
    }
    initForm() {
        this.form = new _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormGroup({
            origin_academic_year: new _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.Validators.required),
            origin_school_level_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.Validators.required),
            origin_school_location_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.Validators.required),
            destination_academic_year: new _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.Validators.required),
            destination_school_level_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.Validators.required),
            destination_school_location_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.Validators.required),
        });
    }
    onChangeAcademicYear(item, tag) {
        if (tag === 'origin') {
            this.form.controls['origin_academic_year'].markAsTouched();
            this.form.controls['origin_academic_year'].setValue(item ? item.academic_year_val : null);
            this.form.controls['origin_school_level_id'].setValue(null);
            this.form.controls['origin_school_location_id'].setValue(null);
            return;
        }
        this.form.controls['destination_academic_year'].markAsTouched();
        this.form.controls['destination_academic_year'].setValue(item ? item.academic_year_val : null);
        this.form.controls['destination_school_level_id'].setValue(null);
        this.form.controls['destination_school_location_id'].setValue(null);
    }
    onChangeSchoolLevelAndLocation(item, tag) {
        if (tag === 'origin') {
            this.form.controls['origin_school_level_id'].markAsTouched();
            this.form.controls['origin_school_level_id'].setValue(item ? item.school_level_id : null);
            this.form.controls['origin_school_location_id'].markAsTouched();
            this.form.controls['origin_school_location_id'].setValue(item ? item.school_location_id : null);
            return;
        }
        this.form.controls['destination_school_level_id'].markAsTouched();
        this.form.controls['destination_school_level_id'].setValue(item ? item.school_level_id : null);
        this.form.controls['destination_school_location_id'].markAsTouched();
        this.form.controls['destination_school_location_id'].setValue(item ? item.school_location_id : null);
    }
    onCancel() {
        this.router.navigate([`../`], { relativeTo: this.route });
    }
    onValidateParams() {
        if (this.form.controls['origin_academic_year'].value === this.form.controls['destination_academic_year'].value
            && this.form.controls['origin_school_level_id'].value === this.form.controls['destination_school_level_id'].value
            && this.form.controls['origin_school_location_id'].value === this.form.controls['destination_school_location_id'].value) {
            return false;
        }
        return true;
    }
    onSubmitForm() {
        if (this.form.invalid) {
            return;
        }
        if (!this.onValidateParams()) {
            sweetalert2__WEBPACK_IMPORTED_MODULE_0___default().fire({
                title: 'Warning!',
                text: 'Cannot copy data to the same source!',
                icon: 'warning',
                confirmButtonColor: '#3085d6',
                confirmButtonText: 'OK',
                allowOutsideClick: false,
            });
            return;
        }
        sweetalert2__WEBPACK_IMPORTED_MODULE_0___default().fire({
            title: 'Are you sure?',
            text: 'Are you sure want to add this Test Criteria?',
            icon: 'warning',
            showCancelButton: true,
            showCloseButton: true,
            cancelButtonColor: '#cc8800',
            confirmButtonColor: '#3085d6',
            cancelButtonText: 'Cancel',
            confirmButtonText: 'OK',
            allowOutsideClick: false,
            reverseButtons: true,
        }).then(res => {
            if (res.isConfirmed) {
                this.onSave();
            }
        });
    }
    onSave() {
        if (this.subscriber.save) {
            this.subscriber.save.unsubscribe();
        }
        this.loading.save = true;
        this.subscriber.save =
            this
                .admissionService
                .criteriaAddFromExisting(this.form.value)
                .subscribe(res => {
                if (res.status) {
                    this.toastr.success(_core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.success.data_saved, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.success.success);
                    this.onCancel();
                }
                else {
                    this.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error);
                }
                this.loading.save = false;
                this.ref.detectChanges();
            }, err => {
                this.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error);
                this.loading.save = false;
                this.ref.detectChanges();
            });
    }
}
TestCriteriaAddFromExistingComponent.ɵfac = function TestCriteriaAddFromExistingComponent_Factory(t) { return new (t || TestCriteriaAddFromExistingComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_7__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_7__.ActivatedRoute), _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_8__.NbToastrService), _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdirectiveInject"](_core_api_admission_service__WEBPACK_IMPORTED_MODULE_2__.AdmissionService), _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_5__.ChangeDetectorRef)); };
TestCriteriaAddFromExistingComponent.ɵcmp = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdefineComponent"]({ type: TestCriteriaAddFromExistingComponent, selectors: [["skr-test-criteria-add-from-existing"]], decls: 59, vars: 51, consts: [[3, "formGroup"], [1, "row"], [1, "col-md-6"], [1, "font-weight-bold"], [1, "form-group"], [1, "label"], [1, "text-danger"], [3, "usingLocalStorage", "academicYearChanged"], [4, "ngIf"], [3, "academicYear", "usingLocalStorage", "schoolLevelAndLocationChanged"], [1, "row", "mt-3"], ["nbButton", "", "status", "warning", "type", "button", 1, "mr-3", 3, "swal", "confirm"], ["nbButton", "", "status", "success", 3, "disabled", "nbSpinner", "click"], ["class", "form-text text-danger text-xs", 4, "ngIf"], [1, "form-text", "text-danger", "text-xs"]], template: function TestCriteriaAddFromExistingComponent_Template(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "nb-card");
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](1, "nb-card-body");
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](2, "form", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](3, "div", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](4, "div", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](5, "p", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](6);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipe"](7, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](8, "div", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](9, "label", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](10);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipe"](11, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](12, "span", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](13, "*");
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](14, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](15, "skr-select-academic-year", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("academicYearChanged", function TestCriteriaAddFromExistingComponent_Template_skr_select_academic_year_academicYearChanged_15_listener($event) { return ctx.onChangeAcademicYear($event, "origin"); });
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](16, TestCriteriaAddFromExistingComponent_ng_container_16_Template, 2, 1, "ng-container", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](17, "div", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](18, "label", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](19);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipe"](20, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](21, "span", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](22, "*");
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](23, "skr-select-school-level-and-location-filtered", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("schoolLevelAndLocationChanged", function TestCriteriaAddFromExistingComponent_Template_skr_select_school_level_and_location_filtered_schoolLevelAndLocationChanged_23_listener($event) { return ctx.onChangeSchoolLevelAndLocation($event, "origin"); });
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](24, TestCriteriaAddFromExistingComponent_ng_container_24_Template, 2, 1, "ng-container", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](25, "div", 10);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](26, "div", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](27, "p", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](28);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipe"](29, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](30, "div", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](31, "label", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](32);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipe"](33, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](34, "span", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](35, "*");
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](36, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](37, "skr-select-academic-year", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("academicYearChanged", function TestCriteriaAddFromExistingComponent_Template_skr_select_academic_year_academicYearChanged_37_listener($event) { return ctx.onChangeAcademicYear($event, "destination"); });
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](38, TestCriteriaAddFromExistingComponent_ng_container_38_Template, 2, 1, "ng-container", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](39, "div", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](40, "label", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](41);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipe"](42, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](43, "span", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](44, "*");
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](45, "skr-select-school-level-and-location-filtered", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("schoolLevelAndLocationChanged", function TestCriteriaAddFromExistingComponent_Template_skr_select_school_level_and_location_filtered_schoolLevelAndLocationChanged_45_listener($event) { return ctx.onChangeSchoolLevelAndLocation($event, "destination"); });
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](46, TestCriteriaAddFromExistingComponent_ng_container_46_Template, 2, 1, "ng-container", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](47, "div", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](48, "div", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](49, "button", 11);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("confirm", function TestCriteriaAddFromExistingComponent_Template_button_confirm_49_listener() { return ctx.onCancel(); });
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipe"](50, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipe"](51, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipe"](52, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipe"](53, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](54);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipe"](55, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](56, "button", 12);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("click", function TestCriteriaAddFromExistingComponent_Template_button_click_56_listener() { return ctx.onSubmitForm(); });
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](57);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipe"](58, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    } if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("formGroup", ctx.form);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate1"]("", _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipeBind1"](7, 22, "other.menu_admission.test_criteria.add_from_existing.from"), ": ");
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipeBind1"](11, 24, "other.menu_admission.batch.add.academic_year"), "");
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](5);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("usingLocalStorage", false);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx.form.controls["origin_academic_year"].touched && ctx.form.controls["origin_academic_year"].invalid);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipeBind1"](20, 26, "other.menu_admission.test_criteria.list.school_level"), "");
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("academicYear", ctx.form.value.origin_academic_year)("usingLocalStorage", false);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx.form.controls["origin_school_level_id"].touched && ctx.form.controls["origin_school_level_id"].invalid);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate1"]("", _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipeBind1"](29, 28, "other.menu_admission.test_criteria.add_from_existing.to"), ": ");
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipeBind1"](33, 30, "other.menu_admission.batch.add.academic_year"), " ");
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](5);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("usingLocalStorage", false);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx.form.controls["destination_academic_year"].touched && ctx.form.controls["destination_academic_year"].invalid);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipeBind1"](42, 32, "other.menu_admission.test_criteria.list.school_level"), "");
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("academicYear", ctx.form.value.destination_academic_year)("usingLocalStorage", false);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx.form.controls["destination_school_level_id"].touched && ctx.form.controls["destination_school_level_id"].invalid);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("swal", _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpureFunction4"](46, _c0, _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipeBind1"](50, 34, "main.confirmation"), _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipeBind1"](51, 36, "other.menu_admission.batch.add.your_change_will_not_be_saved"), _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipeBind1"](52, 38, "other.menu_admission.batch.add.yes"), _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipeBind1"](53, 40, "main.cancel")));
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](5);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipeBind1"](55, 42, "main.cancel"), " ");
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("disabled", ctx.form.invalid)("nbSpinner", ctx.loading.save);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipeBind1"](58, 44, "main.save"), " ");
    } }, directives: [_nebular_theme__WEBPACK_IMPORTED_MODULE_8__.NbCardComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_8__.NbCardBodyComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_6__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_6__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormGroupDirective, _theme_components_select_options_academic_year_academic_year_component__WEBPACK_IMPORTED_MODULE_3__.AcademicYearComponent, _angular_common__WEBPACK_IMPORTED_MODULE_9__.NgIf, _theme_components_select_options_school_level_and_location_filtered_school_level_and_location_filtered_component__WEBPACK_IMPORTED_MODULE_4__.SchoolLevelAndLocationFilteredComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_8__.NbButtonComponent, _sweetalert2_ngx_sweetalert2__WEBPACK_IMPORTED_MODULE_10__.SwalDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_8__.NbSpinnerDirective], pipes: [_ngx_translate_core__WEBPACK_IMPORTED_MODULE_11__.TranslatePipe], styles: [""], changeDetection: 0 });


/***/ }),

/***/ 81765:
/*!************************************************************************************************!*\
  !*** ./src/app/pages/admission/test-criteria/test-criteria-add/test-criteria-add.component.ts ***!
  \************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "TestCriteriaAddComponent": function() { return /* binding */ TestCriteriaAddComponent; }
/* harmony export */ });
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ 93324);
/* harmony import */ var _core_data_code__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../@core/data/code */ 93605);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 42741);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/router */ 29535);
/* harmony import */ var _nebular_theme__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @nebular/theme */ 53881);
/* harmony import */ var _core_api_admission_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../@core/api/admission.service */ 78891);
/* harmony import */ var _theme_components_select_options_academic_year_academic_year_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../@theme/components/select-options/academic-year/academic-year.component */ 51266);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/common */ 16274);
/* harmony import */ var _theme_components_select_options_school_level_and_location_filtered_school_level_and_location_filtered_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../@theme/components/select-options/school-level-and-location-filtered/school-level-and-location-filtered.component */ 23414);
/* harmony import */ var _sweetalert2_ngx_sweetalert2__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @sweetalert2/ngx-sweetalert2 */ 38402);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @ngx-translate/core */ 81633);












function TestCriteriaAddComponent_ng_container_12_span_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "span", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipeBind1"](2, 1, "other.menu_admission.batch.add.required_academic_year"), " ");
} }
function TestCriteriaAddComponent_ng_container_12_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](1, TestCriteriaAddComponent_ng_container_12_span_1_Template, 3, 3, "span", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ctx_r0.testCriteriaForm.controls["academic_year"].errors["required"]);
} }
function TestCriteriaAddComponent_ng_container_21_span_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "span", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipeBind1"](2, 1, "other.menu_admission.test_criteria.add.school_level_validation"), " ");
} }
function TestCriteriaAddComponent_ng_container_21_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](1, TestCriteriaAddComponent_ng_container_21_span_1_Template, 3, 3, "span", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ctx_r1.testCriteriaForm.controls["school_level_id"].errors["required"]);
} }
function TestCriteriaAddComponent_ng_container_39_ng_container_7_span_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "span", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipeBind1"](2, 1, "other.menu_admission.batch.add.required_criteria_name"), " ");
} }
function TestCriteriaAddComponent_ng_container_39_ng_container_7_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](1, TestCriteriaAddComponent_ng_container_39_ng_container_7_span_1_Template, 3, 3, "span", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const criteriaIdx_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]().index;
    const ctx_r8 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ctx_r8.onGetCriteria().at(criteriaIdx_r7).get("criteria_name").errors["required"]);
} }
function TestCriteriaAddComponent_ng_container_39_ng_container_11_span_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "span", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipeBind1"](2, 1, "other.menu_admission.batch.add.required_criteria_score"), " ");
} }
function TestCriteriaAddComponent_ng_container_39_ng_container_11_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](1, TestCriteriaAddComponent_ng_container_39_ng_container_11_span_1_Template, 3, 3, "span", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const criteriaIdx_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]().index;
    const ctx_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ctx_r9.onGetCriteria().at(criteriaIdx_r7).get("criteria_min_score").errors["required"]);
} }
function TestCriteriaAddComponent_ng_container_39_ng_container_16_ng_container_6_span_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "span", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipeBind1"](2, 1, "other.menu_admission.batch.add.required_testing_assessment"), " ");
} }
function TestCriteriaAddComponent_ng_container_39_ng_container_16_ng_container_6_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](1, TestCriteriaAddComponent_ng_container_39_ng_container_16_ng_container_6_span_1_Template, 3, 3, "span", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const assessmentIdx_r17 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]().index;
    const criteriaIdx_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]().index;
    const ctx_r18 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ctx_r18.onGetAssessments(criteriaIdx_r7).at(assessmentIdx_r17).get("assessment_name").errors["required"]);
} }
function TestCriteriaAddComponent_ng_container_39_ng_container_16_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementContainerStart"](1, 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](2, "tr");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](3, "td", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](4, "input", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](6, TestCriteriaAddComponent_ng_container_39_ng_container_16_ng_container_6_Template, 2, 1, "ng-container", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementContainerEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const assessmentIdx_r17 = ctx.index;
    const criteriaIdx_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]().index;
    const ctx_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("formGroupName", assessmentIdx_r17);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipeBind1"](5, 3, "other.menu_admission.batch.add.input_testing_assessment"));
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ctx_r10.onGetAssessments(criteriaIdx_r7).at(assessmentIdx_r17).get("assessment_name").touched && ctx_r10.onGetAssessments(criteriaIdx_r7).at(assessmentIdx_r17).get("assessment_name").invalid);
} }
function TestCriteriaAddComponent_ng_container_39_button_19_Template(rf, ctx) { if (rf & 1) {
    const _r25 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "button", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("click", function TestCriteriaAddComponent_ng_container_39_button_19_Template_button_click_0_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r25); const criteriaIdx_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]().index; const ctx_r23 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"](); return ctx_r23.onPopAssessments(criteriaIdx_r7); });
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](1, "-");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
} }
function TestCriteriaAddComponent_ng_container_39_Template(rf, ctx) { if (rf & 1) {
    const _r27 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementContainerStart"](1, 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](2, "tr");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](3, "td", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](4, "div", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](5, "input", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipe"](6, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](7, TestCriteriaAddComponent_ng_container_39_ng_container_7_Template, 2, 1, "ng-container", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](8, "div", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](9, "input", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipe"](10, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](11, TestCriteriaAddComponent_ng_container_39_ng_container_11_Template, 2, 1, "ng-container", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](12, "td", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](13, "table", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](14, "tbody");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementContainerStart"](15, 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](16, TestCriteriaAddComponent_ng_container_39_ng_container_16_Template, 7, 5, "ng-container", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](17, "tr");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](18, "td", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](19, TestCriteriaAddComponent_ng_container_39_button_19_Template, 2, 0, "button", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](20, "button", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("click", function TestCriteriaAddComponent_ng_container_39_Template_button_click_20_listener() { const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r27); const criteriaIdx_r7 = restoredCtx.index; const ctx_r26 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"](); return ctx_r26.onPushAssessments(criteriaIdx_r7); });
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](21, "+");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementContainerEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementContainerEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const criteriaIdx_r7 = ctx.index;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("formGroupName", criteriaIdx_r7);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipeBind1"](6, 7, "other.menu_admission.batch.add.input_criteria_name"));
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ctx_r2.onGetCriteria().at(criteriaIdx_r7).get("criteria_name").touched && ctx_r2.onGetCriteria().at(criteriaIdx_r7).get("criteria_name").invalid);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipeBind1"](10, 9, "other.menu_admission.batch.add.input_criteria_score"));
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ctx_r2.onGetCriteria().at(criteriaIdx_r7).get("criteria_min_score").touched && ctx_r2.onGetCriteria().at(criteriaIdx_r7).get("criteria_min_score").invalid);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngForOf", ctx_r2.onGetAssessments(criteriaIdx_r7).controls);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ctx_r2.onGetAssessments(criteriaIdx_r7).length > 1);
} }
function TestCriteriaAddComponent_button_42_Template(rf, ctx) { if (rf & 1) {
    const _r29 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "button", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("click", function TestCriteriaAddComponent_button_42_Template_button_click_0_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r29); const ctx_r28 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"](); return ctx_r28.onPopCriteria(); });
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](1, "-");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
} }
const _c0 = function (a0, a1, a7, a8) { return { title: a0, text: a1, showCloseButton: true, showCancelButton: true, cancelButtonColor: "#cc8800", confirmButtonColor: "#3085d6", icon: "warning", confirmButtonText: a7, cancelButtonText: a8, reverseButtons: true }; };
const _c1 = function (a0, a1, a7, a8) { return { title: a0, text: a1, showCloseButton: true, showCancelButton: true, icon: "warning", cancelButtonColor: "#cc8800", confirmButtonColor: "#3085d6", confirmButtonText: a7, cancelButtonText: a8, reverseButtons: true }; };
class TestCriteriaAddComponent {
    constructor(router, route, toastr, admissionService, ref) {
        this.router = router;
        this.route = route;
        this.toastr = toastr;
        this.admissionService = admissionService;
        this.ref = ref;
        this.subscriber = {
            save: null,
        };
        this.loading = {
            save: false,
        };
        this.error = null;
    }
    ngOnInit() {
        this.initTestCriteriaForm();
    }
    initTestCriteriaForm() {
        this.testCriteriaForm = new _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormGroup({
            academic_year: new _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.Validators.required),
            school_location_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormControl(null),
            school_level_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.Validators.required),
            criteria: new _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormArray([
                this.onNewCriteria(),
            ]),
        });
    }
    onNewCriteria(criteria = null) {
        if (criteria !== null) {
            return new _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormGroup({
                'criteria_name': new _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormControl(criteria ? criteria.criteria_name : null, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.Validators.required),
                'criteria_min_score': new _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormControl(criteria ? criteria.criteria_min_score : null, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.Validators.required),
                'assessments': new _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormArray([]),
            });
        }
        else {
            return new _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormGroup({
                'criteria_name': new _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormControl(criteria ? criteria.criteria_name : null, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.Validators.required),
                'criteria_min_score': new _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormControl(criteria ? criteria.criteria_min_score : null, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.Validators.required),
                'assessments': new _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormArray([
                    this.onNewAssessments(),
                ]),
            });
        }
    }
    onNewAssessments(assessment = null) {
        return new _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormGroup({
            'assessment_name': new _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormControl(assessment ? assessment.assessment_name : null, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.Validators.required),
        });
    }
    onGetCriteria() {
        return (this.testCriteriaForm.controls['criteria']);
    }
    onGetAssessments(index) {
        return this.onGetCriteria().at(index).get('assessments');
    }
    onPopCriteria() {
        this.onGetCriteria().removeAt(this.onGetCriteria().length - 1);
    }
    onPushCriteria(criteria = null) {
        this.onGetCriteria().push(this.onNewCriteria(criteria));
    }
    onPopAssessments(index) {
        this.onGetAssessments(index).removeAt(this.onGetAssessments(index).length - 1);
    }
    onPushAssessments(index, assessment = null) {
        this.onGetAssessments(index).push(this.onNewAssessments(assessment));
    }
    onChangeAcademicYear(item) {
        this.testCriteriaForm.controls['academic_year'].markAsTouched();
        this.testCriteriaForm.controls['academic_year'].setValue(item ? item.academic_year_val : null);
        this.testCriteriaForm.controls['school_level_id'].setValue(null);
        this.testCriteriaForm.controls['school_location_id'].setValue(null);
    }
    onChangeSchoolLevelAndLocation(item) {
        this.testCriteriaForm.controls['school_level_id'].markAsTouched();
        this.testCriteriaForm.controls['school_level_id'].setValue(item ? +item.school_level_id : null);
        this.testCriteriaForm.controls['school_location_id'].markAsTouched();
        this.testCriteriaForm.controls['school_location_id'].setValue(item ? +item.school_location_id : null);
    }
    onCancel() {
        this.router.navigate([`../`], { relativeTo: this.route });
    }
    onSubmit() {
        if (this.testCriteriaForm.invalid) {
            return;
        }
        if (this.subscriber.save) {
            this.subscriber.save.unsubscribe();
        }
        this.loading.save = true;
        this.subscriber.save =
            this
                .admissionService
                .criteriaAdd(this.testCriteriaForm.value)
                .subscribe(res => {
                if (res.status) {
                    this.toastr.success(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.success.data_saved, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.success.success);
                    this.onCancel();
                }
                else {
                    this.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
                }
                this.loading.save = false;
                this.ref.detectChanges();
            }, err => {
                this.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
                this.loading.save = false;
                this.ref.detectChanges();
            });
    }
}
TestCriteriaAddComponent.ɵfac = function TestCriteriaAddComponent_Factory(t) { return new (t || TestCriteriaAddComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_6__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_6__.ActivatedRoute), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_7__.NbToastrService), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](_core_api_admission_service__WEBPACK_IMPORTED_MODULE_1__.AdmissionService), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_4__.ChangeDetectorRef)); };
TestCriteriaAddComponent.ɵcmp = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdefineComponent"]({ type: TestCriteriaAddComponent, selectors: [["skr-test-criteria-add"]], decls: 61, vars: 56, consts: [[3, "formGroup"], [1, "row"], [1, "col-md-6", "form-group"], [1, "label"], [1, "text-danger"], [3, "usingLocalStorage", "academicYearChanged"], [4, "ngIf"], [3, "academicYear", "usingLocalStorage", "schoolLevelAndLocationChanged"], [1, "col-md-12"], ["id", "criteria-form", 1, "table", "table-bordered"], [1, "text-center", "thead-dark", "text-nowrap"], ["formArrayName", "criteria"], [4, "ngFor", "ngForOf"], ["colspan", "4", 1, "text-right"], ["class", "mr-3", "nbButton", "", "size", "small", "status", "danger", "type", "button", 3, "click", 4, "ngIf"], ["nbButton", "", "size", "small", "status", "success", "type", "button", 3, "click"], [1, "col-md-6"], ["nbButton", "", "status", "warning", "type", "button", 1, "mr-3", 3, "swal", "confirm"], ["nbButton", "", "status", "success", 3, "disabled", "nbSpinner", "swal", "confirm"], ["class", "form-text text-danger text-xs", 4, "ngIf"], [1, "form-text", "text-danger", "text-xs"], [3, "formGroupName"], [1, "align-middle", "text-center"], [1, "form-group"], ["formControlName", "criteria_name", "fullWidth", "", "nbInput", "", "size", "small", "type", "text", 3, "placeholder"], ["formControlName", "criteria_min_score", "fullWidth", "", "nbInput", "", "size", "small", "type", "number", 3, "placeholder"], [1, "text-center"], [1, "table", "table-borderless"], ["formArrayName", "assessments"], ["formControlName", "assessment_name", "fullWidth", "", "nbInput", "", "size", "small", "type", "text", 3, "placeholder"], ["nbButton", "", "size", "small", "status", "danger", "type", "button", 1, "mr-3", 3, "click"]], template: function TestCriteriaAddComponent_Template(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "nb-card");
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](1, "nb-card-body");
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](2, "form", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](3, "div", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](4, "div", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](5, "label", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](6);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipe"](7, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](8, "span", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](9, "*");
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](10, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](11, "skr-select-academic-year", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("academicYearChanged", function TestCriteriaAddComponent_Template_skr_select_academic_year_academicYearChanged_11_listener($event) { return ctx.onChangeAcademicYear($event); });
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](12, TestCriteriaAddComponent_ng_container_12_Template, 2, 1, "ng-container", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](13, "div", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](14, "div", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](15, "label", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](16);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipe"](17, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](18, "span", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](19, "*");
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](20, "skr-select-school-level-and-location-filtered", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("schoolLevelAndLocationChanged", function TestCriteriaAddComponent_Template_skr_select_school_level_and_location_filtered_schoolLevelAndLocationChanged_20_listener($event) { return ctx.onChangeSchoolLevelAndLocation($event); });
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](21, TestCriteriaAddComponent_ng_container_21_Template, 2, 1, "ng-container", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](22, "div", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](23, "div", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](24, "table", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](25, "thead", 10);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](26, "tr");
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](27, "th");
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](28);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipe"](29, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](30, "span", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](31, "*");
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](32, "th");
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](33);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipe"](34, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](35, "span", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](36, "*");
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](37, "tbody");
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementContainerStart"](38, 11);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](39, TestCriteriaAddComponent_ng_container_39_Template, 22, 11, "ng-container", 12);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](40, "tr");
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](41, "td", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](42, TestCriteriaAddComponent_button_42_Template, 2, 0, "button", 14);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](43, "button", 15);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("click", function TestCriteriaAddComponent_Template_button_click_43_listener() { return ctx.onPushCriteria(); });
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](44, "+");
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementContainerEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](45, "div", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](46, "div", 16);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](47, "button", 17);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("confirm", function TestCriteriaAddComponent_Template_button_confirm_47_listener() { return ctx.onCancel(); });
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipe"](48, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipe"](49, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipe"](50, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipe"](51, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](52);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipe"](53, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](54, "button", 18);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("confirm", function TestCriteriaAddComponent_Template_button_confirm_54_listener() { return ctx.onSubmit(); });
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipe"](55, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipe"](56, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipe"](57, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipe"](58, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](59);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipe"](60, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    } if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("formGroup", ctx.testCriteriaForm);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipeBind1"](7, 18, "other.menu_admission.batch.add.academic_year"), " ");
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](5);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("usingLocalStorage", false);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ctx.testCriteriaForm.controls["academic_year"].touched && ctx.testCriteriaForm.controls["academic_year"].invalid);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipeBind1"](17, 20, "other.menu_admission.test_criteria.list.school_level"), "");
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("academicYear", ctx.testCriteriaForm.value.academic_year)("usingLocalStorage", false);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ctx.testCriteriaForm.controls["school_level_id"].touched && ctx.testCriteriaForm.controls["school_level_id"].invalid);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](7);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipeBind1"](29, 22, "other.menu_admission.batch.add.criteria"), " ");
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](5);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipeBind1"](34, 24, "other.menu_admission.batch.add.testing_assessment"), " ");
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](6);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngForOf", ctx.onGetCriteria().controls);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ctx.onGetCriteria().length > 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](5);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("swal", _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpureFunction4"](46, _c0, _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipeBind1"](48, 26, "main.confirmation"), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipeBind1"](49, 28, "other.menu_admission.batch.add.your_change_will_not_be_saved"), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipeBind1"](50, 30, "other.menu_admission.batch.add.yes"), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipeBind1"](51, 32, "main.cancel")));
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](5);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipeBind1"](53, 34, "main.cancel"), " ");
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("disabled", ctx.testCriteriaForm.invalid)("nbSpinner", ctx.loading.save)("swal", _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpureFunction4"](51, _c1, _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipeBind1"](55, 36, "main.confirmation"), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipeBind1"](56, 38, "other.menu_admission.test_criteria.add.add_criteria_validation"), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipeBind1"](57, 40, "OK"), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipeBind1"](58, 42, "main.cancel")));
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](5);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipeBind1"](60, 44, "main.save"), " ");
    } }, directives: [_nebular_theme__WEBPACK_IMPORTED_MODULE_7__.NbCardComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_7__.NbCardBodyComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_5__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_5__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormGroupDirective, _theme_components_select_options_academic_year_academic_year_component__WEBPACK_IMPORTED_MODULE_2__.AcademicYearComponent, _angular_common__WEBPACK_IMPORTED_MODULE_8__.NgIf, _theme_components_select_options_school_level_and_location_filtered_school_level_and_location_filtered_component__WEBPACK_IMPORTED_MODULE_3__.SchoolLevelAndLocationFilteredComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormArrayName, _angular_common__WEBPACK_IMPORTED_MODULE_8__.NgForOf, _nebular_theme__WEBPACK_IMPORTED_MODULE_7__.NbButtonComponent, _sweetalert2_ngx_sweetalert2__WEBPACK_IMPORTED_MODULE_9__.SwalDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_7__.NbSpinnerDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormGroupName, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.DefaultValueAccessor, _nebular_theme__WEBPACK_IMPORTED_MODULE_7__.NbInputDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormControlName, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.NumberValueAccessor], pipes: [_ngx_translate_core__WEBPACK_IMPORTED_MODULE_10__.TranslatePipe], styles: [""], changeDetection: 0 });


/***/ }),

/***/ 18793:
/*!**************************************************************************************************!*\
  !*** ./src/app/pages/admission/test-criteria/test-criteria-edit/test-criteria-edit.component.ts ***!
  \**************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "TestCriteriaEditComponent": function() { return /* binding */ TestCriteriaEditComponent; }
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! tslib */ 65353);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/forms */ 93324);
/* harmony import */ var _core_data_code__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../@core/data/code */ 93605);
/* harmony import */ var sweetalert2__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! sweetalert2 */ 3420);
/* harmony import */ var sweetalert2__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(sweetalert2__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 42741);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/router */ 29535);
/* harmony import */ var _nebular_theme__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @nebular/theme */ 53881);
/* harmony import */ var _core_api_admission_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../@core/api/admission.service */ 78891);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/common */ 16274);
/* harmony import */ var _sweetalert2_ngx_sweetalert2__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @sweetalert2/ngx-sweetalert2 */ 38402);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @ngx-translate/core */ 81633);












function TestCriteriaEditComponent_ng_container_49_ng_container_7_span_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "span", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](2, 1, "other.menu_admission.batch.add.required_criteria_name"), " ");
} }
function TestCriteriaEditComponent_ng_container_49_ng_container_7_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](1, TestCriteriaEditComponent_ng_container_49_ng_container_7_span_1_Template, 3, 3, "span", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const criteriaIdx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]().index;
    const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx_r4.onGetCriteria().at(criteriaIdx_r3).get("criteria_name").errors["required"]);
} }
function TestCriteriaEditComponent_ng_container_49_ng_container_11_span_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "span", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](2, 1, "other.menu_admission.batch.add.required_criteria_score"), " ");
} }
function TestCriteriaEditComponent_ng_container_49_ng_container_11_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](1, TestCriteriaEditComponent_ng_container_49_ng_container_11_span_1_Template, 3, 3, "span", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const criteriaIdx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]().index;
    const ctx_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx_r5.onGetCriteria().at(criteriaIdx_r3).get("criteria_min_score").errors["required"]);
} }
function TestCriteriaEditComponent_ng_container_49_ng_container_16_ng_container_6_span_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "span", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](2, 1, "other.menu_admission.batch.add.required_testing_assessment"), " ");
} }
function TestCriteriaEditComponent_ng_container_49_ng_container_16_ng_container_6_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](1, TestCriteriaEditComponent_ng_container_49_ng_container_16_ng_container_6_span_1_Template, 3, 3, "span", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const assessmentIdx_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]().index;
    const criteriaIdx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]().index;
    const ctx_r14 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx_r14.onGetAssessments(criteriaIdx_r3).at(assessmentIdx_r13).get("assessment_name").errors["required"]);
} }
function TestCriteriaEditComponent_ng_container_49_ng_container_16_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementContainerStart"](1, 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](2, "tr");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](3, "td", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](4, "input", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](6, TestCriteriaEditComponent_ng_container_49_ng_container_16_ng_container_6_Template, 2, 1, "ng-container", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementContainerEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const assessmentIdx_r13 = ctx.index;
    const criteriaIdx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]().index;
    const ctx_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("formGroupName", assessmentIdx_r13);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](5, 3, "other.menu_admission.batch.add.input_testing_assessment"));
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx_r6.onGetAssessments(criteriaIdx_r3).at(assessmentIdx_r13).get("assessment_name").touched && ctx_r6.onGetAssessments(criteriaIdx_r3).at(assessmentIdx_r13).get("assessment_name").invalid);
} }
function TestCriteriaEditComponent_ng_container_49_button_19_Template(rf, ctx) { if (rf & 1) {
    const _r21 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "button", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function TestCriteriaEditComponent_ng_container_49_button_19_Template_button_click_0_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r21); const criteriaIdx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]().index; const ctx_r19 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](); return ctx_r19.criteriaCheckSchedule("assessment", criteriaIdx_r3); });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1, " - ");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
} }
const _c0 = function (a0, a7, a8) { return { title: a0, text: "Are you sure to update this Test Criteria?", showCloseButton: true, showCancelButton: true, icon: "warning", cancelButtonColor: "#cc8800", confirmButtonColor: "#3085d6", confirmButtonText: a7, cancelButtonText: a8, reverseButtons: true }; };
function TestCriteriaEditComponent_ng_container_49_Template(rf, ctx) { if (rf & 1) {
    const _r23 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementContainerStart"](1, 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](2, "tr");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](3, "td", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](4, "div", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](5, "input", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](6, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](7, TestCriteriaEditComponent_ng_container_49_ng_container_7_Template, 2, 1, "ng-container", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](8, "div", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](9, "input", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](10, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](11, TestCriteriaEditComponent_ng_container_49_ng_container_11_Template, 2, 1, "ng-container", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](12, "td", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](13, "table", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](14, "tbody");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementContainerStart"](15, 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](16, TestCriteriaEditComponent_ng_container_49_ng_container_16_Template, 7, 5, "ng-container", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](17, "tr");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](18, "td", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](19, TestCriteriaEditComponent_ng_container_49_button_19_Template, 2, 0, "button", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](20, "button", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function TestCriteriaEditComponent_ng_container_49_Template_button_click_20_listener() { const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r23); const criteriaIdx_r3 = restoredCtx.index; const ctx_r22 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](); return ctx_r22.onPushAssessments(criteriaIdx_r3); });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](21, " + ");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementContainerEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](22, "td", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](23, "button", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("confirm", function TestCriteriaEditComponent_ng_container_49_Template_button_confirm_23_listener() { const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r23); const criteriaIdx_r3 = restoredCtx.index; const ctx_r24 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](); return ctx_r24.criteriaCheckSchedule("criteria", criteriaIdx_r3); });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](24, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](25, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](26, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](27);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](28, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementContainerEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const criteriaIdx_r3 = ctx.index;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("formGroupName", criteriaIdx_r3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](6, 10, "other.menu_admission.batch.add.input_criteria_name"));
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx_r0.onGetCriteria().at(criteriaIdx_r3).get("criteria_name").touched && ctx_r0.onGetCriteria().at(criteriaIdx_r3).get("criteria_name").invalid);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](10, 12, "other.menu_admission.batch.add.input_criteria_score"));
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx_r0.onGetCriteria().at(criteriaIdx_r3).get("criteria_min_score").touched && ctx_r0.onGetCriteria().at(criteriaIdx_r3).get("criteria_min_score").invalid);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngForOf", ctx_r0.onGetAssessments(criteriaIdx_r3).controls);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx_r0.onGetAssessments(criteriaIdx_r3).length > 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("nbSpinner", ctx_r0.loading.save)("swal", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpureFunction3"](22, _c0, _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](24, 14, "main.confirmation"), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](25, 16, "OK"), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](26, 18, "main.cancel")));
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](28, 20, "main.delete"), " ");
} }
function TestCriteriaEditComponent_button_52_Template(rf, ctx) { if (rf & 1) {
    const _r26 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "button", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function TestCriteriaEditComponent_button_52_Template_button_click_0_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r26); const ctx_r25 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](); return ctx_r25.criteriaCheckSchedule("criteria", null); });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1, " - ");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
} }
const _c1 = function (a0, a1, a7, a8) { return { title: a0, text: a1, showCloseButton: true, showCancelButton: true, icon: "warning", cancelButtonColor: "#cc8800", confirmButtonColor: "#3085d6", confirmButtonText: a7, cancelButtonText: a8, reverseButtons: true }; };
class TestCriteriaEditComponent {
    constructor(router, route, toastr, admissionService, ref) {
        this.router = router;
        this.route = route;
        this.toastr = toastr;
        this.admissionService = admissionService;
        this.ref = ref;
        this.loading = {
            save: false,
            init: false,
            criteria_check_schedule: false,
        };
        this.subscriber = {
            save: null,
            init: null,
            criteria_check_schedule: null,
        };
        this.criteria = {
            delete: [],
            update: [],
            create: [],
        };
        this.assessment = {
            create: [],
            update: [],
            delete: [],
        };
        this.error = null;
        this.isSafeToDelete = false;
        this.criteriaBody = null;
    }
    ngOnInit() {
        this.initform();
        this.route.params
            .subscribe(params => {
            this.criteriaBody = {
                academic_year: params.academic_year,
                school_level_id: +params.school_level_id,
                school_location_id: +params.school_location_id,
            };
            this.getTestCriteria(this.criteriaBody);
        });
    }
    initform() {
        this.form = new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormGroup({
            academic_year: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
            school_location_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
            school_location_name: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
            school_location_address: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
            school_level_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
            school_level_name: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
            criteria: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormArray([]),
        });
    }
    getTestCriteria(body) {
        if (this.subscriber.init) {
            this.subscriber.init.unsubscribe();
        }
        this.loading.init = true;
        this.subscriber.init =
            this
                .admissionService
                .criteriaDetail(body)
                .subscribe(res => {
                if (res.status) {
                    this.patchValue(res.data);
                }
                else {
                    this.error = res.message;
                    this.toastr.danger(this.error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
                }
                this.loading.init = false;
                this.ref.detectChanges();
            }, err => {
                this.error = _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error;
                this.toastr.danger(this.error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
                this.loading.init = false;
                this.ref.detectChanges();
            });
    }
    patchValue(data) {
        this.form.patchValue({
            academic_year: data.academic_year,
            school_location_id: data.school_location_id,
            school_location_name: data.school_location_name,
            school_location_address: data.school_location_address,
            school_level_id: data.school_level_id,
            school_level_name: data.school_level_name,
        });
        for (let i = 0; i < data.criterias.length; i++) {
            this.criteria.update.push(data.criterias[i]);
            this.onGetCriteria().push(this.onNewCriteria(data.criterias[i]));
        }
        for (const assessment of data.assessments) {
            const index = this.onGetCriteria().value.findIndex(i => i.criteria_id === assessment.criteria_id);
            if (index !== -1) {
                this.onGetAssessments(index).push(this.onNewAssessments(assessment));
                this.assessment.update.push(assessment);
            }
        }
    }
    onGetCriteria() {
        return (this.form.controls['criteria']);
    }
    onGetAssessments(index) {
        return (this.onGetCriteria().at(index).get('assessments'));
    }
    onNewCriteria(criteria = null) {
        return new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormGroup({
            'criteria_id': new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(criteria ? criteria.criteria_id : null),
            'criteria_name': new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(criteria ? criteria.criteria_name : null, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.required),
            'criteria_min_score': new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(criteria ? criteria.criteria_min_score : null, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.required),
            'assessments': new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormArray([]),
        });
    }
    onNewAssessments(assessment = null) {
        return new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormGroup({
            'criteria_id': new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(assessment ? assessment.criteria_id : null),
            'assessment_id': new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(assessment ? assessment.assessment_id : null),
            'assessment_name': new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(assessment ? assessment.assessment_name : null, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.required),
        });
    }
    onPopCriteria(criteriaIndex = null) {
        if (this.isSafeToDelete) {
            const criteria = this.onGetCriteria().at(criteriaIndex !== null ? criteriaIndex : this.onGetCriteria().length - 1).value;
            const index = this.criteria.update.findIndex(i => +i.criteria_id === +criteria.criteria_id);
            if (index !== -1) {
                this.criteria.update.splice(index, 1);
            }
            this.criteria.delete.push(criteria);
            this.onGetCriteria().removeAt(criteriaIndex !== null ? criteriaIndex : this.onGetCriteria().length - 1);
        }
        this.ref.detectChanges();
    }
    onPushCriteria(criteria = null) {
        this.onGetCriteria().push(this.onNewCriteria(criteria));
        this.onPushAssessments(this.onGetCriteria().length - 1);
    }
    onPopAssessments(index) {
        if (this.isSafeToDelete) {
            const assessment = this.onGetAssessments(index).at(this.onGetAssessments(index).length - 1).value;
            const assessmentIndex = this.assessment.update.findIndex(i => +i.assessment_id === +assessment.assessment_id);
            if (assessmentIndex !== -1) {
                this.assessment.delete.push(assessment);
                this.assessment.update.splice(assessmentIndex, 1);
                this.onGetAssessments(index).removeAt(this.onGetAssessments(index).length - 1);
            }
            else {
                this.onGetAssessments(index).removeAt(this.onGetAssessments(index).length - 1);
            }
        }
    }
    onPushAssessments(index = null, assessment = null) {
        const criteriaId = this.onGetCriteria().at(index).value.criteria_id;
        this.onGetAssessments(index).push(this.onNewAssessments(Object.assign({ criteria_id: criteriaId }, assessment)));
    }
    criteriaCheckSchedule(tag, index = null) {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_5__.__awaiter)(this, void 0, void 0, function* () {
            if (this.subscriber.criteria_check_schedule) {
                this.subscriber.criteria_check_schedule.unsubscribe();
            }
            let dataToBeDeleted = null;
            if (tag === 'assessment') {
                dataToBeDeleted = this.onGetAssessments(index).at(this.onGetAssessments(index).length - 1).value;
            }
            else if (tag === 'criteria') {
                dataToBeDeleted = this.onGetCriteria().at(index !== null ? index : this.onGetCriteria().length - 1).value;
            }
            else {
                this.toastr.danger('No tags matches!', _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
                return;
            }
            this.loading.criteria_check_schedule = true;
            return new Promise((resolve, reject) => {
                this.subscriber.criteria_check_schedule = this.admissionService.criteriaCheck({
                    tag,
                    data: dataToBeDeleted,
                }).subscribe((res) => (0,tslib__WEBPACK_IMPORTED_MODULE_5__.__awaiter)(this, void 0, void 0, function* () {
                    let swalTitle = null;
                    let swalText = null;
                    if (res.status) {
                        this.isSafeToDelete = res.data.length === 0; // Set isSafeToDelete based on response data
                        if (!this.isSafeToDelete) {
                            if (tag === 'assessment') {
                                swalTitle = 'Assessment is Scheduled!';
                                swalText = `Assessment ${res.data[0].assessment_name} is already scheduled!`;
                            }
                            else if (tag === 'criteria') {
                                swalTitle = 'Criteria is Scheduled!';
                                swalText = `Criteria ${res.data[0].criteria_name} is already scheduled!`;
                            }
                            else {
                                this.toastr.danger('No tags matches!', _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
                                reject('No tags matches!');
                            }
                        }
                    }
                    else {
                        this.isSafeToDelete = false;
                        this.error = res.message;
                        // this.toastr.danger(this.error, code.error.error);
                        swalTitle = _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error;
                        swalText = this.error;
                    }
                    if (!this.isSafeToDelete) {
                        sweetalert2__WEBPACK_IMPORTED_MODULE_1___default().fire({
                            title: swalTitle,
                            text: swalText,
                            icon: 'error',
                            confirmButtonColor: '#3085d6',
                            confirmButtonText: 'OK',
                        });
                    }
                    else if (tag === 'assessment') {
                        this.onPopAssessments(index);
                    }
                    else if (tag === 'criteria') {
                        this.onPopCriteria(index);
                    }
                    else {
                        this.toastr.danger('No tags matches!', _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
                        reject('No tags matches!');
                    }
                    this.loading.criteria_check_schedule = false;
                    this.ref.detectChanges();
                    resolve(); // Resolve the promise after subscription completes
                }), (err) => {
                    this.isSafeToDelete = false;
                    this.error = _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error;
                    sweetalert2__WEBPACK_IMPORTED_MODULE_1___default().fire({
                        title: _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error,
                        text: this.error,
                        icon: 'error',
                        confirmButtonColor: '#3085d6',
                        confirmButtonText: 'OK',
                    });
                    this.loading.criteria_check_schedule = false;
                    this.ref.detectChanges();
                    reject(err); // Reject the promise if an error occurs
                });
            });
        });
    }
    onCancel() {
        this.router.navigate([`../../../../`], { relativeTo: this.route });
    }
    onSubmit() {
        this.criteria.create = [];
        this.assessment.create = [];
        const criteria = this.form.value.criteria;
        criteria.forEach(i => {
            if (i.criteria_id === null) {
                this.criteria.create.push(i);
            }
            const criteriaIndex = this.criteria.update.findIndex(item => +item.criteria_id === +i.criteria_id);
            if (criteriaIndex !== -1) {
                this.criteria.update[criteriaIndex].criteria_name = i.criteria_name;
                this.criteria.update[criteriaIndex].criteria_min_score = i.criteria_min_score;
            }
            i.assessments.forEach(j => {
                if (j.assessment_id === null) {
                    this.assessment.create.push(j);
                }
                const assessmentIndex = this.assessment.update.findIndex(item => +item.assessment_id === +j.assessment_id);
                if (assessmentIndex !== -1) {
                    this.assessment.update[assessmentIndex].assessment_name = j.assessment_name;
                }
            });
        });
        if (this.form.invalid) {
            return;
        }
        if (this.subscriber.save) {
            this.subscriber.save.unsubscribe();
        }
        this.loading.save = true;
        this.subscriber.save =
            this
                .admissionService
                .criteriaUpdate({
                academic_year: this.form.value.academic_year,
                school_level_id: this.form.value.school_level_id,
                school_location_id: this.form.value.school_location_id,
                criteria: this.criteria,
                assessment: this.assessment,
            }).subscribe(res => {
                let swalTitle = null;
                let swalText = null;
                if (res.status) {
                    this.toastr.success(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.success.data_updated, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.success.success);
                    this.onCancel();
                }
                else {
                    if (res.message.includes(' || ')) {
                        const splitResMessage = res.message.split(' || ');
                        swalTitle = splitResMessage[0];
                        swalText = splitResMessage[1];
                        sweetalert2__WEBPACK_IMPORTED_MODULE_1___default().fire({
                            title: swalTitle,
                            text: swalText,
                            icon: 'error',
                            confirmButtonColor: '#3085d6',
                            confirmButtonText: 'OK',
                        });
                    }
                    else {
                        this.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
                    }
                }
                this.loading.save = false;
                this.ref.detectChanges();
            }, err => {
                this.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
                this.loading.save = false;
                this.ref.detectChanges();
            });
    }
}
TestCriteriaEditComponent.ɵfac = function TestCriteriaEditComponent_Factory(t) { return new (t || TestCriteriaEditComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_6__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_6__.ActivatedRoute), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_7__.NbToastrService), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_core_api_admission_service__WEBPACK_IMPORTED_MODULE_2__.AdmissionService), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_3__.ChangeDetectorRef)); };
TestCriteriaEditComponent.ɵcmp = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineComponent"]({ type: TestCriteriaEditComponent, selectors: [["skr-test-criteria-edit"]], decls: 70, vars: 59, consts: [["nbSpinnerSize", "giant", 3, "nbSpinner"], [3, "formGroup"], [1, "row"], [1, "col-md-6"], [1, "font-weight-bold"], [1, "row", "mt-3"], [1, "text-xs"], [1, "col-md-12"], ["id", "criteria-form", 1, "table", "table-bordered"], [1, "text-center", "thead-dark", "text-nowrap"], [1, "w-50"], [1, "text-danger"], [1, "w-75"], [1, "w-25"], ["formArrayName", "criteria"], [4, "ngFor", "ngForOf"], ["colspan", "4", 1, "text-right"], ["class", "mr-3", "nbButton", "", "size", "small", "status", "danger", "type", "button", 3, "click", 4, "ngIf"], ["nbButton", "", "size", "small", "status", "success", "type", "button", 3, "click"], ["nbButton", "", "status", "warning", "type", "button", 1, "mr-3", 3, "swal", "confirm"], ["nbButton", "", "status", "success", 3, "disabled", "nbSpinner", "swal", "confirm"], [3, "formGroupName"], [1, "align-middle", "text-center"], [1, "form-group"], ["formControlName", "criteria_name", "fullWidth", "", "nbInput", "", "size", "small", "type", "text", 3, "placeholder"], [4, "ngIf"], ["formControlName", "criteria_min_score", "fullWidth", "", "nbInput", "", "size", "small", "type", "number", 3, "placeholder"], [1, "text-center"], [1, "table", "table-borderless"], ["formArrayName", "assessments"], [2, "text-align", "center"], ["nbButton", "", "status", "danger", 3, "nbSpinner", "swal", "confirm"], ["class", "form-text text-danger text-xs", 4, "ngIf"], [1, "form-text", "text-danger", "text-xs"], ["formControlName", "assessment_name", "fullWidth", "", "nbInput", "", "size", "small", "type", "text", 3, "placeholder"], ["nbButton", "", "size", "small", "status", "danger", "type", "button", 1, "mr-3", 3, "click"]], template: function TestCriteriaEditComponent_Template(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "nb-card", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](1, "nb-card-body");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](2, "form", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](3, "div", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](4, "div", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](5, "div", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](6, "div", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](7);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](8, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](9, "div", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](10, "span", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](11);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](12, "div", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](13, "div", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](14);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](15, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](16, "div", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](17, "span", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](18);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](19, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](20, "span", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](21);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](22, "div", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](23, "div", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](24);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](25, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](26, "div", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](27, "span", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](28);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](29, "div", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](30, "div", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](31, "table", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](32, "thead", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](33, "tr");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](34, "th", 10);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](35);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](36, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](37, "span", 11);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](38, "*");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](39, "th", 12);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](40);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](41, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](42, "span", 11);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](43, "*");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](44, "th", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](45);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](46, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](47, "tbody");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementContainerStart"](48, 14);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](49, TestCriteriaEditComponent_ng_container_49_Template, 29, 26, "ng-container", 15);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](50, "tr");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](51, "td", 16);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](52, TestCriteriaEditComponent_button_52_Template, 2, 0, "button", 17);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](53, "button", 18);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function TestCriteriaEditComponent_Template_button_click_53_listener() { return ctx.onPushCriteria(); });
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](54, "+");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementContainerEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](55, "div", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](56, "div", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](57, "button", 19);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("confirm", function TestCriteriaEditComponent_Template_button_confirm_57_listener() { return ctx.onCancel(); });
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](58, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](59, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](60, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](61, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](62);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](63, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](64, "button", 20);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("confirm", function TestCriteriaEditComponent_Template_button_confirm_64_listener() { return ctx.onSubmit(); });
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](65, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](66, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](67, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](68);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](69, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    } if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("nbSpinner", ctx.loading.init);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("formGroup", ctx.form);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](5);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](8, 20, "other.menu_admission.batch.add.academic_year"), " ");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](ctx.form.controls["academic_year"].value);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](15, 22, "other.menu_admission.batch.add.school_location"), " ");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](ctx.form.controls["school_location_name"].value);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](ctx.form.controls["school_location_address"].value);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](25, 24, "other.menu_admission.test_criteria.list.school_level"), " ");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](ctx.form.controls["school_level_name"].value);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](7);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](36, 26, "other.menu_admission.batch.add.criteria"), " ");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](5);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](41, 28, "other.menu_admission.batch.add.testing_assessment"), " ");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](5);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](46, 30, "other.menu_admission.batch.add.action"), " ");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngForOf", ctx.onGetCriteria().controls);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx.onGetCriteria().length > 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](5);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("swal", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpureFunction4"](50, _c1, _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](58, 32, "main.confirmation"), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](59, 34, "other.menu_admission.batch.add.your_change_will_not_be_saved"), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](60, 36, "other.menu_admission.batch.add.yes"), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](61, 38, "main.cancel")));
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](5);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](63, 40, "main.cancel"), " ");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("disabled", ctx.form.invalid)("nbSpinner", ctx.loading.save)("swal", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpureFunction3"](55, _c0, _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](65, 42, "main.confirmation"), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](66, 44, "OK"), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](67, 46, "main.cancel")));
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](69, 48, "main.save"), " ");
    } }, directives: [_nebular_theme__WEBPACK_IMPORTED_MODULE_7__.NbCardComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_7__.NbSpinnerDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_7__.NbCardBodyComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_4__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_4__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormGroupDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormArrayName, _angular_common__WEBPACK_IMPORTED_MODULE_8__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_8__.NgIf, _nebular_theme__WEBPACK_IMPORTED_MODULE_7__.NbButtonComponent, _sweetalert2_ngx_sweetalert2__WEBPACK_IMPORTED_MODULE_9__.SwalDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormGroupName, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.DefaultValueAccessor, _nebular_theme__WEBPACK_IMPORTED_MODULE_7__.NbInputDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControlName, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.NumberValueAccessor], pipes: [_ngx_translate_core__WEBPACK_IMPORTED_MODULE_10__.TranslatePipe], styles: [""], changeDetection: 0 });


/***/ }),

/***/ 94721:
/*!**************************************************************************************************!*\
  !*** ./src/app/pages/admission/test-criteria/test-criteria-list/test-criteria-list.component.ts ***!
  \**************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "TestCriteriaListComponent": function() { return /* binding */ TestCriteriaListComponent; }
/* harmony export */ });
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @angular/forms */ 93324);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! rxjs/operators */ 88561);
/* harmony import */ var _core_data_code__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../@core/data/code */ 93605);
/* harmony import */ var _core_data_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../@core/data/page */ 63784);
/* harmony import */ var _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @swimlane/ngx-datatable */ 85297);
/* harmony import */ var _core_data_permissions__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../@core/data/permissions */ 19414);
/* harmony import */ var _core_utils_scroll_layout__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../@core/utils/scroll-layout */ 68049);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @angular/core */ 42741);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @angular/router */ 29535);
/* harmony import */ var _core_api_auth_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../../@core/api/auth.service */ 20586);
/* harmony import */ var _nebular_theme__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @nebular/theme */ 53881);
/* harmony import */ var _core_api_admission_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../../@core/api/admission.service */ 78891);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @ngx-translate/core */ 81633);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @angular/common */ 16274);
/* harmony import */ var _theme_components_select_options_academic_year_academic_year_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../../../@theme/components/select-options/academic-year/academic-year.component */ 51266);
/* harmony import */ var _theme_components_select_options_school_level_and_location_filtered_school_level_and_location_filtered_component__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../../../@theme/components/select-options/school-level-and-location-filtered/school-level-and-location-filtered.component */ 23414);
/* harmony import */ var _theme_components_status_loading_status_loading_component__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../../../@theme/components/status-loading/status-loading.component */ 43107);
/* harmony import */ var _core_components_split_button_split_button_component__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../../../@core/components/split-button/split-button.component */ 33315);
/* harmony import */ var _theme_directives_sortable_column_directive__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../../../@theme/directives/sortable-column.directive */ 16410);
/* harmony import */ var _theme_components_pagination_pagination_component__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../../../@theme/components/pagination/pagination.component */ 91301);




















const _c0 = ["dataTable"];
function TestCriteriaListComponent_nb_card_0_skr_split_button_7_Template(rf, ctx) { if (rf & 1) {
    const _r6 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "skr-split-button", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵlistener"]("actionSelect", function TestCriteriaListComponent_nb_card_0_skr_split_button_7_Template_skr_split_button_actionSelect_0_listener($event) { _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵrestoreView"](_r6); const ctx_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"](2); return ctx_r5.onAddActionSelect($event); });
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("label", _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind1"](1, 2, "main.add"))("actions", ctx_r2.addActions);
} }
function TestCriteriaListComponent_nb_card_0_ng_container_15_div_1_th_4_Template(rf, ctx) { if (rf & 1) {
    const _r15 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "th", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵlistener"]("sort", function TestCriteriaListComponent_nb_card_0_ng_container_15_div_1_th_4_Template_th_sort_0_listener($event) { _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵrestoreView"](_r15); const ctx_r14 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"](4); return ctx_r14.onSort($event); });
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
} if (rf & 2) {
    const col_r13 = ctx.$implicit;
    const ctx_r11 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵclassProp"]("is-sortable", col_r13.sortable)("skr-list-table__action-col", col_r13.prop === "actions");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("skrSortableColumn", col_r13)("pageParam", ctx_r11.pageParam);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind1"](2, 7, col_r13.header), " ");
} }
function TestCriteriaListComponent_nb_card_0_ng_container_15_div_1_tr_6_Template(rf, ctx) { if (rf & 1) {
    const _r18 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "tr");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](1, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](2, "button", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵlistener"]("click", function TestCriteriaListComponent_nb_card_0_ng_container_15_div_1_tr_6_Template_button_click_2_listener() { const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵrestoreView"](_r18); const row_r16 = restoredCtx.$implicit; const ctx_r17 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"](4); return ctx_r17.toggleExpandRow(row_r16); });
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelement"](3, "i", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](4, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](6, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](8, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](9, "span", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](11, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](12, "span", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](13);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](14, "td", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](15, "div", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](16, "button", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵlistener"]("click", function TestCriteriaListComponent_nb_card_0_ng_container_15_div_1_tr_6_Template_button_click_16_listener() { const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵrestoreView"](_r18); const row_r16 = restoredCtx.$implicit; const ctx_r19 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"](4); return ctx_r19.onClickEdit(row_r16.academic_year, row_r16.school_level_id, row_r16.school_location_id); });
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](17, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelement"](18, "i", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
} if (rf & 2) {
    const row_r16 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngClass", row_r16.expanded ? "skr-list-icon-btn--warning" : "skr-list-icon-btn--info")("title", row_r16.expanded ? "Collapse" : "Expand");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngClass", row_r16.expanded ? "fa-chevron-down" : "fa-chevron-right");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate"](row_r16.academic_year || "-");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate"](row_r16.school_location_name || "-");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate"]((row_r16.criterias == null ? null : row_r16.criterias.length) ? row_r16.criterias.length + " Kriteria" : "-");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate"](row_r16.total_assessment ? row_r16.total_assessment + " Penilaian" : "-");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("title", _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind1"](17, 8, "main.edit"));
} }
function TestCriteriaListComponent_nb_card_0_ng_container_15_div_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "div", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](1, "table", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](2, "thead");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](3, "tr");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplate"](4, TestCriteriaListComponent_nb_card_0_ng_container_15_div_1_th_4_Template, 3, 9, "th", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](5, "tbody");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplate"](6, TestCriteriaListComponent_nb_card_0_ng_container_15_div_1_tr_6_Template, 19, 10, "tr", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngForOf", ctx_r7.columns);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngForOf", ctx_r7.rows);
} }
function TestCriteriaListComponent_nb_card_0_ng_container_15_ng_template_2_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "div", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind1"](2, 1, "main.data_not_found"));
} }
function TestCriteriaListComponent_nb_card_0_ng_container_15_div_4_tr_15_li_7_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "li");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
} if (rf & 2) {
    const assessment_r23 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate"](assessment_r23.assessment_name);
} }
function TestCriteriaListComponent_nb_card_0_ng_container_15_div_4_tr_15_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "tr");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](1, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](3, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](5, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](6, "ul");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplate"](7, TestCriteriaListComponent_nb_card_0_ng_container_15_div_4_tr_15_li_7_Template, 2, 1, "li", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
} if (rf & 2) {
    const criteria_r21 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate"](criteria_r21.criteria_name);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate"](criteria_r21.criteria_min_score);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngForOf", criteria_r21.assessments);
} }
function TestCriteriaListComponent_nb_card_0_ng_container_15_div_4_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "div", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](1, "div", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](2, "table", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](3, "thead");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](4, "tr");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](5, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](7, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](8, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](10, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](11, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](12);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](13, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](14, "tbody");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplate"](15, TestCriteriaListComponent_nb_card_0_ng_container_15_div_4_tr_15_Template, 8, 3, "tr", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind1"](7, 4, "other.menu_admission.test_criteria.list.criteria_name"));
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind1"](10, 6, "other.menu_admission.test_criteria.list.minimum_score"));
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind1"](13, 8, "other.menu_admission.test_criteria.list.assessment_name"));
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngForOf", ctx_r10.expandedDetailRow.criterias);
} }
function TestCriteriaListComponent_nb_card_0_ng_container_15_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplate"](1, TestCriteriaListComponent_nb_card_0_ng_container_15_div_1_Template, 7, 2, "div", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplate"](2, TestCriteriaListComponent_nb_card_0_ng_container_15_ng_template_2_Template, 3, 3, "ng-template", null, 16, _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplateRefExtractor"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplate"](4, TestCriteriaListComponent_nb_card_0_ng_container_15_div_4_Template, 16, 10, "div", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const _r8 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵreference"](3);
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngIf", ctx_r3.rows == null ? null : ctx_r3.rows.length)("ngIfElse", _r8);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngIf", ctx_r3.expandedDetailRow);
} }
function TestCriteriaListComponent_nb_card_0_div_16_Template(rf, ctx) { if (rf & 1) {
    const _r25 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "div", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](1, "skr-pagination", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵlistener"]("pageChange", function TestCriteriaListComponent_nb_card_0_div_16_Template_skr_pagination_pageChange_1_listener($event) { _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵrestoreView"](_r25); const ctx_r24 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"](2); return ctx_r24.setPage($event); });
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("currentPage", ctx_r4.currentPage)("totalElements", ctx_r4.pageParam.total_elements)("pageSize", 50);
} }
function TestCriteriaListComponent_nb_card_0_Template(rf, ctx) { if (rf & 1) {
    const _r27 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "nb-card");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](1, "nb-card-body");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](2, "div", 1, 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](4, "div", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](5, "div", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](6, "div", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplate"](7, TestCriteriaListComponent_nb_card_0_skr_split_button_7_Template, 2, 4, "skr-split-button", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](8, "div", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](9, "div", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](10, "div", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](11, "skr-select-academic-year", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵlistener"]("academicYearChanged", function TestCriteriaListComponent_nb_card_0_Template_skr_select_academic_year_academicYearChanged_11_listener($event) { _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵrestoreView"](_r27); const ctx_r26 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"](); return ctx_r26.onChangeAcademicYear($event); });
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](12, "div", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](13, "skr-select-school-level-and-location-filtered", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵlistener"]("schoolLevelAndLocationChanged", function TestCriteriaListComponent_nb_card_0_Template_skr_select_school_level_and_location_filtered_schoolLevelAndLocationChanged_13_listener($event) { _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵrestoreView"](_r27); const ctx_r28 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"](); return ctx_r28.onChangeSchoolLevelAndLocation($event); });
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelement"](14, "skr-status-loading", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplate"](15, TestCriteriaListComponent_nb_card_0_ng_container_15_Template, 5, 3, "ng-container", 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplate"](16, TestCriteriaListComponent_nb_card_0_div_16_Template, 2, 3, "div", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngIf", ctx_r0.auth.userPermission[ctx_r0.permissions.add]);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("tag", "test_criteria_list");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("academicYear", ctx_r0.paramForm.value.academic_year)("isDisabled", !ctx_r0.paramForm.value.academic_year)("usingLocalStorage", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("show", ctx_r0.loading.list > 0 || ctx_r0.datatableHide);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngIf", !ctx_r0.datatableHide);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngIf", !ctx_r0.datatableHide);
} }
class TestCriteriaListComponent {
    constructor(router, route, auth, dialogService, admissionService, toastr, ref, translate) {
        this.router = router;
        this.route = route;
        this.auth = auth;
        this.dialogService = dialogService;
        this.admissionService = admissionService;
        this.toastr = toastr;
        this.ref = ref;
        this.translate = translate;
        this.pageParam = new _core_data_page__WEBPACK_IMPORTED_MODULE_1__.PageParam();
        this.permissions = {
            add: _core_data_permissions__WEBPACK_IMPORTED_MODULE_2__.PERMISSION_ADMISSION_TEST_CRITERIA_ADD,
            add_from_existing: _core_data_permissions__WEBPACK_IMPORTED_MODULE_2__.PERMISSION_ADMISSION_TEST_CRITERIA_ADD_EXISTING,
            delete: _core_data_permissions__WEBPACK_IMPORTED_MODULE_2__.PERMISSION_ADMISSION_TEST_CRITERIA_REMOVE,
            view: _core_data_permissions__WEBPACK_IMPORTED_MODULE_2__.PERMISSION_ADMISSION_TEST_CRITERIA_VIEW,
            edit: _core_data_permissions__WEBPACK_IMPORTED_MODULE_2__.PERMISSION_ADMISSION_TEST_CRITERIA_EDIT,
        };
        this.rows = [];
        this.currentPage = 1;
        this.columns = [
            { prop: '_expand', header: '', sortable: false },
            { prop: 'academic_year', header: 'other.menu_admission.test_criteria.list.academic_year', sortable: false },
            { prop: 'school_location_name', header: 'other.menu_admission.test_criteria.list.school_location', sortable: false },
            { prop: 'criterias', header: 'other.menu_admission.test_criteria.list.total_criteria', sortable: false },
            { prop: 'total_assessment', header: 'other.menu_admission.test_criteria.list.total_assessment', sortable: false },
            { prop: 'actions', header: 'other.menu_admission.test_criteria.list.action', sortable: false },
        ];
        this.error = null;
        this.criteria = null;
        this.loading = {
            list: 0,
            criteria: {},
            assessment: {},
        };
        this.subscriber = {
            list: null,
            criteria: null,
            assessment: null,
            language: null,
        };
        this.initialize = false;
        this.datatableHide = false;
        /** Dropdown actions for the "Tambah Kriteria" split button. */
        this.addActions = [];
        this.expandedDetailRow = null;
    }
    ngOnInit() {
        this.buildAddActions();
        this.subscriber.language = this.translate.onLangChange.subscribe(() => {
            this.buildAddActions();
            this.ref.markForCheck();
        });
        this.initParamForm();
        // Trigger the initial load so the list shows data immediately on first render.
        // Previously only filter changes called setPage(), leaving the table empty.
        this.setPage(null, true);
    }
    ngOnDestroy() {
        Object.values(this.subscriber).forEach(sub => sub && sub.unsubscribe());
    }
    buildAddActions() {
        this.addActions = [
            {
                id: 'add',
                label: this.translate.instant('other.menu_admission.test_criteria.list.add_criteria'),
                icon: 'file-add-outline',
            },
            {
                id: 'add-from-existing',
                label: this.translate.instant('other.menu_admission.test_criteria.list.add_from_existing'),
                icon: 'archive-outline',
                disabled: !this.auth.userPermission[this.permissions.add_from_existing],
            },
        ];
    }
    onAddActionSelect(action) {
        if (action.id === 'add') {
            this.router.navigate(['./add'], { relativeTo: this.route });
        }
        else if (action.id === 'add-from-existing') {
            this.router.navigate(['./add-from-existing'], { relativeTo: this.route });
        }
    }
    initParamForm() {
        this.paramForm = new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormGroup({
            'academic_year': new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null),
            'school_location_id': new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null),
            'school_level_id': new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null),
            'year_level_id': new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null),
            'pathway_id': new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null),
        });
    }
    onChangeAcademicYear(item) {
        this.paramForm.controls['academic_year'].setValue(item ? item.academic_year_val : null);
        this.paramForm.controls['school_location_id'].setValue(null);
        this.paramForm.controls['school_level_id'].setValue(null);
        this.setPage(null, true);
    }
    onChangeSchoolLevelAndLocation(item) {
        this.paramForm.controls['school_location_id'].setValue(item ? item.school_location_id : null);
        this.paramForm.controls['school_level_id'].setValue(item ? item.school_level_id : null);
        this.setPage(null, true);
    }
    toggleExpandRow(row) {
        row.expanded = !row.expanded;
        this.expandedDetailRow = row.expanded ? row : null;
        this.ref.markForCheck();
    }
    onSort(event) {
        if (!event) {
            return;
        }
        this.pageParam.sorts = [
            { prop: event.prop, dir: event.dir === _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_14__.SortDirection.desc ? _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_14__.SortDirection.desc : _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_14__.SortDirection.asc },
        ];
        // get data & reset page
        this.setPage(1, true);
    }
    setPage(pageNumber = 1, reset = false) {
        pageNumber = reset ? 1 : (pageNumber || this.currentPage || 1);
        if (reset) {
            this.datatableHide = true;
            this.loading.list = 0;
            this.pageParam.resetPage(50);
            this.rows = [];
            this.currentPage = 1;
            this.expandedDetailRow = null;
        }
        this.currentPage = pageNumber;
        this.pageParam.page_number = pageNumber - 1;
        this.pageParam.size = 50;
        this.pageParam.offset = (pageNumber - 1) * 15;
        // counter of pages loading
        this.loading.list++;
        this.ref.detectChanges();
        if (this.subscriber.list) {
            this.subscriber.list.unsubscribe();
        }
        this.subscriber.list = this.getCriteriaList()
            .subscribe(pagedData => {
            if (!pagedData) {
                this.loading.list--;
                this.ref.detectChanges();
                return;
            }
            // update total count
            this.pageParam.total_elements = pagedData.page.total_elements;
            this.rows = pagedData.data || [];
            this.loading.list--;
            this.datatableHide = false;
            // detect changes
            this.ref.detectChanges();
            this.scrollTableToTop();
        }, error => {
            this.datatableHide = false;
            this.loading.list--;
            // detect changes
            this.ref.detectChanges();
        });
    }
    scrollTableToTop() {
        (0,_core_utils_scroll_layout__WEBPACK_IMPORTED_MODULE_3__.scrollLayoutToTop)();
    }
    getCriteriaList() {
        return this.admissionService.criteriaList(Object.assign(Object.assign({}, _core_data_page__WEBPACK_IMPORTED_MODULE_1__.PageParam.encode(this.pageParam)), { academic_year: this.paramForm.value.academic_year, school_level_id: this.paramForm.value.school_level_id, school_location_id: this.paramForm.value.school_location_id }))
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_15__.map)(i => {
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
    onClickEdit(academicYear, schoolLevelId, schoolLocationId) {
        this.router.navigate([`./${academicYear}/${schoolLevelId}/${schoolLocationId}/edit`], { relativeTo: this.route });
    }
    onDeleteCriteria(rowIndex, criteriaId) {
        if (this.subscriber.criteria) {
            this.subscriber.criteria.unsubscribe();
        }
        this.loading.criteria[rowIndex] = true;
        this.subscriber.criteria =
            this
                .admissionService
                .criteriaDelete(criteriaId)
                .subscribe(res => {
                if (res.status) {
                    this.rows.splice(rowIndex, 1);
                    this.toastr.success(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.success.data_deleted, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.success.success);
                }
                else {
                    this.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
                }
                this.loading.criteria[rowIndex] = false;
                this.ref.detectChanges();
            }, err => {
                this.loading.criteria[rowIndex] = false;
                this.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
                this.ref.detectChanges();
            });
    }
    onDeleteAssessment(rowIndex, assessmentId) {
        if (this.subscriber.assessment) {
            this.subscriber.assessment.unsubscribe();
        }
        this.subscriber.assessment =
            this
                .admissionService
                .assessmentDelete(assessmentId)
                .subscribe(res => {
                if (res.status) {
                    const index = this.rows[rowIndex].assessments.findIndex(i => +i.assessment_id === assessmentId);
                    if (index !== -1) {
                        this.rows[rowIndex].assessments.splice(index, 1);
                        this.toastr.success(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.success.data_deleted, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.success.success);
                    }
                }
                else {
                    this.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
                }
                this.ref.detectChanges();
            }, err => {
                this.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
                this.ref.detectChanges();
            });
    }
}
TestCriteriaListComponent.ɵfac = function TestCriteriaListComponent_Factory(t) { return new (t || TestCriteriaListComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_16__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_16__.ActivatedRoute), _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵdirectiveInject"](_core_api_auth_service__WEBPACK_IMPORTED_MODULE_4__.AuthService), _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_17__.NbDialogService), _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵdirectiveInject"](_core_api_admission_service__WEBPACK_IMPORTED_MODULE_5__.AdmissionService), _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_17__.NbToastrService), _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_12__.ChangeDetectorRef), _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵdirectiveInject"](_ngx_translate_core__WEBPACK_IMPORTED_MODULE_18__.TranslateService)); };
TestCriteriaListComponent.ɵcmp = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵdefineComponent"]({ type: TestCriteriaListComponent, selectors: [["skr-test-criteria-list"]], viewQuery: function TestCriteriaListComponent_Query(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵviewQuery"](_c0, 5);
    } if (rf & 2) {
        let _t;
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵloadQuery"]()) && (ctx.dataTable = _t.first);
    } }, decls: 1, vars: 1, consts: [[4, "ngIf"], [1, "skr-list-card"], ["dataTable", ""], [1, "skr-list-card__header"], [1, "skr-list-card__toolbar"], [1, "skr-list-card__actions"], ["variant", "primary", "startIcon", "plus-outline", 3, "label", "actions", "actionSelect", 4, "ngIf"], [1, "skr-list-filters"], [1, "row"], [1, "col-md-3", "col-12"], [3, "tag", "academicYearChanged"], [3, "academicYear", "isDisabled", "usingLocalStorage", "schoolLevelAndLocationChanged"], [3, "show"], ["class", "d-flex justify-content-center mt-3", 4, "ngIf"], ["variant", "primary", "startIcon", "plus-outline", 3, "label", "actions", "actionSelect"], ["class", "skr-list-table-scroll", 4, "ngIf", "ngIfElse"], ["emptyTestCriteriaList", ""], ["class", "row py-md-3 px-3", 4, "ngIf"], [1, "skr-list-table-scroll"], [1, "skr-list-table"], [3, "skrSortableColumn", "pageParam", "is-sortable", "skr-list-table__action-col", "sort", 4, "ngFor", "ngForOf"], [4, "ngFor", "ngForOf"], [3, "skrSortableColumn", "pageParam", "sort"], ["type", "button", 1, "skr-list-icon-btn", 3, "ngClass", "title", "click"], ["aria-hidden", "true", 1, "fas", 3, "ngClass"], [1, "font-weight-bold"], [1, "skr-list-table__action-col"], [1, "skr-list-action-group"], ["type", "button", 1, "skr-list-icon-btn", "skr-list-icon-btn--edit", 3, "title", "click"], ["aria-hidden", "true", 1, "fas", "fa-pen"], [1, "skr-list-empty-row"], [1, "row", "py-md-3", "px-3"], [1, "col-md-12"], [1, "table", "table-bordered", 2, "width", "100%"], [1, "d-flex", "justify-content-center", "mt-3"], [3, "currentPage", "totalElements", "pageSize", "pageChange"]], template: function TestCriteriaListComponent_Template(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplate"](0, TestCriteriaListComponent_nb_card_0_Template, 17, 8, "nb-card", 0);
    } if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngIf", ctx.auth.userPermission[ctx.permissions.view]);
    } }, directives: [_angular_common__WEBPACK_IMPORTED_MODULE_19__.NgIf, _nebular_theme__WEBPACK_IMPORTED_MODULE_17__.NbCardComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_17__.NbCardBodyComponent, _theme_components_select_options_academic_year_academic_year_component__WEBPACK_IMPORTED_MODULE_6__.AcademicYearComponent, _theme_components_select_options_school_level_and_location_filtered_school_level_and_location_filtered_component__WEBPACK_IMPORTED_MODULE_7__.SchoolLevelAndLocationFilteredComponent, _theme_components_status_loading_status_loading_component__WEBPACK_IMPORTED_MODULE_8__.StatusLoadingComponent, _core_components_split_button_split_button_component__WEBPACK_IMPORTED_MODULE_9__.SplitButtonComponent, _angular_common__WEBPACK_IMPORTED_MODULE_19__.NgForOf, _theme_directives_sortable_column_directive__WEBPACK_IMPORTED_MODULE_10__.SortableColumnDirective, _angular_common__WEBPACK_IMPORTED_MODULE_19__.NgClass, _theme_components_pagination_pagination_component__WEBPACK_IMPORTED_MODULE_11__.PaginationComponent], pipes: [_ngx_translate_core__WEBPACK_IMPORTED_MODULE_18__.TranslatePipe], styles: [".full-width[_ngcontent-%COMP%] {\n  width: 100%;\n}"], changeDetection: 0 });


/***/ }),

/***/ 69978:
/*!*******************************************************************************!*\
  !*** ./src/app/pages/admission/test-criteria/test-criteria-routing.module.ts ***!
  \*******************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "TestCriteriaRoutingModule": function() { return /* binding */ TestCriteriaRoutingModule; }
/* harmony export */ });
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/router */ 29535);
/* harmony import */ var _test_criteria_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./test-criteria.component */ 67990);
/* harmony import */ var _test_criteria_list_test_criteria_list_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./test-criteria-list/test-criteria-list.component */ 94721);
/* harmony import */ var _test_criteria_add_test_criteria_add_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./test-criteria-add/test-criteria-add.component */ 81765);
/* harmony import */ var _test_criteria_edit_test_criteria_edit_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./test-criteria-edit/test-criteria-edit.component */ 18793);
/* harmony import */ var _test_criteria_add_from_existing_test_criteria_add_from_existing_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./test-criteria-add-from-existing/test-criteria-add-from-existing.component */ 65561);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 42741);








const routes = [
    {
        path: '',
        component: _test_criteria_component__WEBPACK_IMPORTED_MODULE_0__.TestCriteriaComponent,
        data: {
            breadcrumb: {
                label: 'menu.admission.test_criteria',
                info: 'checkmark-square-outline',
            },
        },
        children: [
            {
                path: '',
                component: _test_criteria_list_test_criteria_list_component__WEBPACK_IMPORTED_MODULE_1__.TestCriteriaListComponent,
                data: {
                    breadcrumb: {
                        label: 'menu.admission.test_criteria',
                        info: 'checkmark-square-outline',
                    },
                },
            },
            {
                path: 'add',
                component: _test_criteria_add_test_criteria_add_component__WEBPACK_IMPORTED_MODULE_2__.TestCriteriaAddComponent,
                data: {
                    breadcrumb: {
                        label: 'other.menu_admission.test_criteria.list.add_criteria',
                        info: 'plus-outline',
                    },
                },
            },
            {
                path: 'add-from-existing',
                component: _test_criteria_add_from_existing_test_criteria_add_from_existing_component__WEBPACK_IMPORTED_MODULE_4__.TestCriteriaAddFromExistingComponent,
                data: {
                    breadcrumb: {
                        label: 'other.menu_admission.test_criteria.list.add_from_existing',
                        info: 'copy-outline',
                    },
                },
            },
            {
                path: ':academic_year/:school_level_id/:school_location_id/edit',
                component: _test_criteria_edit_test_criteria_edit_component__WEBPACK_IMPORTED_MODULE_3__.TestCriteriaEditComponent,
                data: {
                    breadcrumb: {
                        label: 'other.menu_admission.test_criteria.list.edit_test_criteria',
                        info: 'edit-outline',
                    },
                },
            },
        ],
    },
];
class TestCriteriaRoutingModule {
}
TestCriteriaRoutingModule.ɵfac = function TestCriteriaRoutingModule_Factory(t) { return new (t || TestCriteriaRoutingModule)(); };
TestCriteriaRoutingModule.ɵmod = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdefineNgModule"]({ type: TestCriteriaRoutingModule });
TestCriteriaRoutingModule.ɵinj = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdefineInjector"]({ imports: [[_angular_router__WEBPACK_IMPORTED_MODULE_6__.RouterModule.forChild(routes)], _angular_router__WEBPACK_IMPORTED_MODULE_6__.RouterModule] });
(function () { (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵsetNgModuleScope"](TestCriteriaRoutingModule, { imports: [_angular_router__WEBPACK_IMPORTED_MODULE_6__.RouterModule], exports: [_angular_router__WEBPACK_IMPORTED_MODULE_6__.RouterModule] }); })();


/***/ }),

/***/ 67990:
/*!**************************************************************************!*\
  !*** ./src/app/pages/admission/test-criteria/test-criteria.component.ts ***!
  \**************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "TestCriteriaComponent": function() { return /* binding */ TestCriteriaComponent; }
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 42741);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/router */ 29535);


class TestCriteriaComponent {
    constructor() { }
    ngOnInit() {
    }
}
TestCriteriaComponent.ɵfac = function TestCriteriaComponent_Factory(t) { return new (t || TestCriteriaComponent)(); };
TestCriteriaComponent.ɵcmp = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({ type: TestCriteriaComponent, selectors: [["skr-test-criteria"]], decls: 1, vars: 0, template: function TestCriteriaComponent_Template(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](0, "router-outlet");
    } }, directives: [_angular_router__WEBPACK_IMPORTED_MODULE_1__.RouterOutlet], styles: [""], changeDetection: 0 });


/***/ }),

/***/ 93716:
/*!***********************************************************************!*\
  !*** ./src/app/pages/admission/test-criteria/test-criteria.module.ts ***!
  \***********************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "TestCriteriaModule": function() { return /* binding */ TestCriteriaModule; }
/* harmony export */ });
/* harmony import */ var _test_criteria_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./test-criteria-routing.module */ 69978);
/* harmony import */ var _admission_shared_module__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../admission-shared.module */ 28483);
/* harmony import */ var _core_components_select_assessment_select_assessment_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../@core/components/select-assessment/select-assessment.module */ 30247);
/* harmony import */ var _test_criteria_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./test-criteria.component */ 67990);
/* harmony import */ var _test_criteria_list_test_criteria_list_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./test-criteria-list/test-criteria-list.component */ 94721);
/* harmony import */ var _test_criteria_add_test_criteria_add_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./test-criteria-add/test-criteria-add.component */ 81765);
/* harmony import */ var _test_criteria_edit_test_criteria_edit_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./test-criteria-edit/test-criteria-edit.component */ 18793);
/* harmony import */ var _test_criteria_add_from_existing_test_criteria_add_from_existing_component__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./test-criteria-add-from-existing/test-criteria-add-from-existing.component */ 65561);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/core */ 42741);


// Additional modules

// Components






class TestCriteriaModule {
}
TestCriteriaModule.ɵfac = function TestCriteriaModule_Factory(t) { return new (t || TestCriteriaModule)(); };
TestCriteriaModule.ɵmod = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdefineNgModule"]({ type: TestCriteriaModule });
TestCriteriaModule.ɵinj = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdefineInjector"]({ imports: [[
            _test_criteria_routing_module__WEBPACK_IMPORTED_MODULE_0__.TestCriteriaRoutingModule,
            _admission_shared_module__WEBPACK_IMPORTED_MODULE_1__.AdmissionSharedModule,
            _core_components_select_assessment_select_assessment_module__WEBPACK_IMPORTED_MODULE_2__.SelectAssessmentModule,
        ]] });
(function () { (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵsetNgModuleScope"](TestCriteriaModule, { declarations: [_test_criteria_component__WEBPACK_IMPORTED_MODULE_3__.TestCriteriaComponent,
        _test_criteria_list_test_criteria_list_component__WEBPACK_IMPORTED_MODULE_4__.TestCriteriaListComponent,
        _test_criteria_add_test_criteria_add_component__WEBPACK_IMPORTED_MODULE_5__.TestCriteriaAddComponent,
        _test_criteria_edit_test_criteria_edit_component__WEBPACK_IMPORTED_MODULE_6__.TestCriteriaEditComponent,
        _test_criteria_add_from_existing_test_criteria_add_from_existing_component__WEBPACK_IMPORTED_MODULE_7__.TestCriteriaAddFromExistingComponent], imports: [_test_criteria_routing_module__WEBPACK_IMPORTED_MODULE_0__.TestCriteriaRoutingModule,
        _admission_shared_module__WEBPACK_IMPORTED_MODULE_1__.AdmissionSharedModule,
        _core_components_select_assessment_select_assessment_module__WEBPACK_IMPORTED_MODULE_2__.SelectAssessmentModule] }); })();


/***/ })

}]);