(self["webpackChunksokrates_admission_frontend"] = self["webpackChunksokrates_admission_frontend"] || []).push([["src_app_auth_auth_module_ts"],{

/***/ 31466:
/*!*************************************************************************!*\
  !*** ./node_modules/ng-otp-input/__ivy_ngcc__/fesm2015/ng-otp-input.js ***!
  \*************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "NgOtpInputComponent": function() { return /* binding */ NgOtpInputComponent; },
/* harmony export */   "NgOtpInputModule": function() { return /* binding */ NgOtpInputModule; },
/* harmony export */   "ɵa": function() { return /* binding */ KeysPipe; },
/* harmony export */   "ɵb": function() { return /* binding */ NumberOnlyDirective; }
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 42741);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/forms */ 93324);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common */ 16274);








function NgOtpInputComponent_div_0_input_1_Template(rf, ctx) { if (rf & 1) {
    const _r5 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "input", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("keydown", function NgOtpInputComponent_div_0_input_1_Template_input_keydown_0_listener($event) { _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r5); const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"](2); return ctx_r4.onKeyDown($event); })("keyup", function NgOtpInputComponent_div_0_input_1_Template_input_keyup_0_listener($event) { const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r5); const i_r3 = restoredCtx.index; const ctx_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"](2); return ctx_r6.onKeyUp($event, i_r3); });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
} if (rf & 2) {
    const item_r2 = ctx.$implicit;
    const i_r3 = ctx.index;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵclassMapInterpolate1"]("otp-input ", ctx_r1.config.inputClass, "");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpropertyInterpolate2"]("id", "otp_", i_r3, "_", ctx_r1.componentKey, "");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("pattern", ctx_r1.config.allowNumbersOnly ? "\\d*" : "")("type", ctx_r1.inputType)("placeholder", (ctx_r1.config == null ? null : ctx_r1.config.placeholder) || "")("disabledNumberOnly", !ctx_r1.config.allowNumbersOnly)("ngStyle", ctx_r1.config.inputStyles)("formControl", ctx_r1.otpForm.controls[item_r2]);
} }
function NgOtpInputComponent_div_0_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](1, NgOtpInputComponent_div_0_input_1_Template, 1, 11, "input", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpipe"](2, "keys");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵclassMapInterpolate1"]("wrapper ", ctx_r0.config.containerClass, "");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpropertyInterpolate1"]("id", "c_", ctx_r0.componentKey, "");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngStyle", ctx_r0.config.containerStyles);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngForOf", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpipeBind1"](2, 6, ctx_r0.otpForm == null ? null : ctx_r0.otpForm.controls));
} }
class KeysPipe {
    transform(value) {
        return Object.keys(value);
    }
}
KeysPipe.ɵfac = function KeysPipe_Factory(t) { return new (t || KeysPipe)(); };
KeysPipe.ɵpipe = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefinePipe"]({ name: "keys", type: KeysPipe, pure: true });
(function () { (typeof ngDevMode === "undefined" || ngDevMode) && _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵsetClassMetadata"](KeysPipe, [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_0__.Pipe,
        args: [{
                name: 'keys'
            }]
    }], null, null); })();

class Config {
}

class NgOtpInputComponent {
    constructor(keysPipe) {
        this.keysPipe = keysPipe;
        this.config = { length: 4 };
        // tslint:disable-next-line: no-output-on-prefix
        this.onInputChange = new _angular_core__WEBPACK_IMPORTED_MODULE_0__.EventEmitter();
        this.inputControls = new Array(this.config.length);
        this.componentKey = Math.random()
            .toString(36)
            .substring(2) + new Date().getTime().toString(36);
    }
    ngOnInit() {
        this.otpForm = new _angular_forms__WEBPACK_IMPORTED_MODULE_1__.FormGroup({});
        for (let index = 0; index < this.config.length; index++) {
            this.otpForm.addControl(this.getControlName(index), new _angular_forms__WEBPACK_IMPORTED_MODULE_1__.FormControl());
        }
        this.otpForm.valueChanges.subscribe((v) => {
            this.keysPipe.transform(this.otpForm.controls).forEach((k) => {
                var val = this.otpForm.controls[k].value;
                if (val && val.length > 1) {
                    if (val.length >= this.config.length) {
                        this.setValue(val);
                    }
                    else {
                        this.rebuildValue();
                    }
                }
            });
        });
        this.inputType = this.getInputType();
    }
    ngAfterViewInit() {
        if (!this.config.disableAutoFocus) {
            const containerItem = document.getElementById(`c_${this.componentKey}`);
            if (containerItem) {
                containerItem.addEventListener('paste', (evt) => this.handlePaste(evt));
                const ele = containerItem.getElementsByClassName('otp-input')[0];
                if (ele && ele.focus) {
                    ele.focus();
                }
            }
        }
    }
    getControlName(idx) {
        return `ctrl_${idx}`;
    }
    ifLeftArrow(event) {
        return this.ifKeyCode(event, 37);
    }
    ifRightArrow(event) {
        return this.ifKeyCode(event, 39);
    }
    ifBackspaceOrDelete(event) {
        return (event.key === 'Backspace' ||
            event.key === 'Delete' ||
            this.ifKeyCode(event, 8) ||
            this.ifKeyCode(event, 46));
    }
    ifKeyCode(event, targetCode) {
        const key = event.keyCode || event.charCode;
        // tslint:disable-next-line: triple-equals
        return key == targetCode ? true : false;
    }
    onKeyDown($event) {
        var isSpace = this.ifKeyCode($event, 32);
        if (isSpace) { // prevent space
            return false;
        }
    }
    onKeyUp($event, inputIdx) {
        const nextInputId = this.appendKey(`otp_${inputIdx + 1}`);
        const prevInputId = this.appendKey(`otp_${inputIdx - 1}`);
        if (this.ifRightArrow($event)) {
            this.setSelected(nextInputId);
            return;
        }
        if (this.ifLeftArrow($event)) {
            this.setSelected(prevInputId);
            return;
        }
        const isBackspace = this.ifBackspaceOrDelete($event);
        if (isBackspace && !$event.target.value) {
            this.setSelected(prevInputId);
            this.rebuildValue();
            return;
        }
        if (!$event.target.value) {
            return;
        }
        if (this.ifValidEntry($event)) {
            this.setSelected(nextInputId);
        }
        this.rebuildValue();
    }
    appendKey(id) {
        return `${id}_${this.componentKey}`;
    }
    setSelected(eleId) {
        this.focusTo(eleId);
        const ele = document.getElementById(eleId);
        if (ele && ele.setSelectionRange) {
            setTimeout(() => {
                ele.setSelectionRange(0, 1);
            }, 0);
        }
    }
    ifValidEntry(event) {
        const inp = String.fromCharCode(event.keyCode);
        const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
        return (isMobile ||
            /[a-zA-Z0-9-_]/.test(inp) ||
            (this.config.allowKeyCodes &&
                this.config.allowKeyCodes.includes(event.keyCode)) ||
            (event.keyCode >= 96 && event.keyCode <= 105));
    }
    focusTo(eleId) {
        const ele = document.getElementById(eleId);
        if (ele) {
            ele.focus();
        }
    }
    // method to set component value
    setValue(value) {
        if (this.config.allowNumbersOnly && isNaN(value)) {
            return;
        }
        this.otpForm.reset();
        if (!value) {
            this.rebuildValue();
            return;
        }
        value = value.toString().replace(/\s/g, ''); // remove whitespace
        Array.from(value).forEach((c, idx) => {
            if (this.otpForm.get(this.getControlName(idx))) {
                this.otpForm.get(this.getControlName(idx)).setValue(c);
            }
        });
        if (!this.config.disableAutoFocus) {
            const containerItem = document.getElementById(`c_${this.componentKey}`);
            var indexOfElementToFocus = value.length < this.config.length ? value.length : (this.config.length - 1);
            let ele = containerItem.getElementsByClassName('otp-input')[indexOfElementToFocus];
            if (ele && ele.focus) {
                ele.focus();
            }
        }
        this.rebuildValue();
    }
    rebuildValue() {
        let val = '';
        this.keysPipe.transform(this.otpForm.controls).forEach(k => {
            if (this.otpForm.controls[k].value) {
                let ctrlVal = this.otpForm.controls[k].value;
                let isLengthExceed = ctrlVal.length > 1;
                let isCaseTransformEnabled = !this.config.allowNumbersOnly && this.config.letterCase && (this.config.letterCase.toLocaleLowerCase() == 'upper' || this.config.letterCase.toLocaleLowerCase() == 'lower');
                ctrlVal = ctrlVal[0];
                let transformedVal = isCaseTransformEnabled ? this.config.letterCase.toLocaleLowerCase() == 'upper' ? ctrlVal.toUpperCase() : ctrlVal.toLowerCase() : ctrlVal;
                if (isCaseTransformEnabled && transformedVal == ctrlVal) {
                    isCaseTransformEnabled = false;
                }
                else {
                    ctrlVal = transformedVal;
                }
                val += ctrlVal;
                if (isLengthExceed || isCaseTransformEnabled) {
                    this.otpForm.controls[k].setValue(ctrlVal);
                }
            }
        });
        this.onInputChange.emit(val);
    }
    getInputType() {
        return this.config.isPasswordInput
            ? 'password'
            : this.config.allowNumbersOnly
                ? 'tel'
                : 'text';
    }
    handlePaste(e) {
        // Get pasted data via clipboard API
        let clipboardData = e.clipboardData || window['clipboardData'];
        if (clipboardData) {
            var pastedData = clipboardData.getData('Text');
        }
        // Stop data actually being pasted into div
        e.stopPropagation();
        e.preventDefault();
        if (!pastedData) {
            return;
        }
        this.setValue(pastedData);
    }
}
NgOtpInputComponent.ɵfac = function NgOtpInputComponent_Factory(t) { return new (t || NgOtpInputComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](KeysPipe)); };
NgOtpInputComponent.ɵcmp = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({ type: NgOtpInputComponent, selectors: [["ng-otp-input"]], inputs: { config: "config" }, outputs: { onInputChange: "onInputChange" }, decls: 1, vars: 1, consts: [[3, "class", "id", "ngStyle", 4, "ngIf"], [3, "id", "ngStyle"], ["numberOnly", "", "autocomplete", "one-time-code", 3, "pattern", "type", "placeholder", "disabledNumberOnly", "ngStyle", "class", "formControl", "id", "keydown", "keyup", 4, "ngFor", "ngForOf"], ["numberOnly", "", "autocomplete", "one-time-code", 3, "pattern", "type", "placeholder", "disabledNumberOnly", "ngStyle", "formControl", "id", "keydown", "keyup"]], template: function NgOtpInputComponent_Template(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](0, NgOtpInputComponent_div_0_Template, 3, 8, "div", 0);
    } if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ctx.otpForm == null ? null : ctx.otpForm.controls);
    } }, directives: function () { return [_angular_common__WEBPACK_IMPORTED_MODULE_2__.NgIf, _angular_common__WEBPACK_IMPORTED_MODULE_2__.NgStyle, _angular_common__WEBPACK_IMPORTED_MODULE_2__.NgForOf, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.DefaultValueAccessor, NumberOnlyDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.PatternValidator, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.FormControlDirective]; }, pipes: function () { return [KeysPipe]; }, styles: [".otp-input[_ngcontent-%COMP%]{width:50px;height:50px;border-radius:4px;border:solid 1px #c5c5c5;text-align:center;font-size:32px}.wrapper[_ngcontent-%COMP%]   .otp-input[_ngcontent-%COMP%]:not(:last-child){margin-right:8px}@media screen and (max-width: 767px){.otp-input[_ngcontent-%COMP%]{width:40px;font-size:24px;height:40px}}@media screen and (max-width: 420px){.otp-input[_ngcontent-%COMP%]{width:30px;font-size:18px;height:30px}}"] });
/**
 * @type {function(): !Array<(null|{
 *   type: ?,
 *   decorators: (undefined|!Array<{type: !Function, args: (undefined|!Array<?>)}>),
 * })>}
 * @nocollapse
 */
NgOtpInputComponent.ctorParameters = () => [
    { type: KeysPipe }
];
/** @type {!Object<string, !Array<{type: !Function, args: (undefined|!Array<?>)}>>} */
NgOtpInputComponent.propDecorators = {
    config: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_0__.Input }],
    onInputChange: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_0__.Output }]
};
(function () { (typeof ngDevMode === "undefined" || ngDevMode) && _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵsetClassMetadata"](NgOtpInputComponent, [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_0__.Component,
        args: [{
                // tslint:disable-next-line: component-selector
                selector: 'ng-otp-input',
                template: "<div class=\"wrapper {{config.containerClass}}\" id=\"c_{{componentKey}}\" *ngIf=\"otpForm?.controls\"\r\n  [ngStyle]=\"config.containerStyles\">\r\n  <input [pattern]=\"config.allowNumbersOnly ? '\\\\d*' : ''\" [type]=\"inputType\" numberOnly [placeholder]=\"config?.placeholder || ''\"\r\n    [disabledNumberOnly]=\"!config.allowNumbersOnly\" [ngStyle]=\"config.inputStyles\" \r\n    class=\"otp-input {{config.inputClass}}\" autocomplete=\"one-time-code\" *ngFor=\"let item of otpForm?.controls | keys;let i=index\"\r\n    [formControl]=\"otpForm.controls[item]\" id=\"otp_{{i}}_{{componentKey}}\" (keydown)=\"onKeyDown($event)\"\r\n    (keyup)=\"onKeyUp($event,i)\">\r\n</div>",
                styles: [".otp-input{width:50px;height:50px;border-radius:4px;border:solid 1px #c5c5c5;text-align:center;font-size:32px}.wrapper .otp-input:not(:last-child){margin-right:8px}@media screen and (max-width: 767px){.otp-input{width:40px;font-size:24px;height:40px}}@media screen and (max-width: 420px){.otp-input{width:30px;font-size:18px;height:30px}}\n"]
            }]
    }], function () { return [{ type: KeysPipe }]; }, { config: [{
            type: _angular_core__WEBPACK_IMPORTED_MODULE_0__.Input
        }], onInputChange: [{
            type: _angular_core__WEBPACK_IMPORTED_MODULE_0__.Output
        }] }); })();

class NumberOnlyDirective {
    constructor(_elRef, _renderer) {
        this._elRef = _elRef;
        this._renderer = _renderer;
    }
    ngOnInit() {
        if (!this.disabledNumberOnly) {
            this._renderer.setAttribute(this._elRef.nativeElement, 'onkeypress', 'return (event.charCode >= 48 && event.charCode <= 57) || event.charCode == 0');
        }
    }
}
NumberOnlyDirective.ɵfac = function NumberOnlyDirective_Factory(t) { return new (t || NumberOnlyDirective)(_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_0__.ElementRef), _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_0__.Renderer2)); };
NumberOnlyDirective.ɵdir = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineDirective"]({ type: NumberOnlyDirective, selectors: [["", "numberOnly", ""]], inputs: { disabledNumberOnly: "disabledNumberOnly" } });
/**
 * @type {function(): !Array<(null|{
 *   type: ?,
 *   decorators: (undefined|!Array<{type: !Function, args: (undefined|!Array<?>)}>),
 * })>}
 * @nocollapse
 */
NumberOnlyDirective.ctorParameters = () => [
    { type: _angular_core__WEBPACK_IMPORTED_MODULE_0__.ElementRef },
    { type: _angular_core__WEBPACK_IMPORTED_MODULE_0__.Renderer2 }
];
/** @type {!Object<string, !Array<{type: !Function, args: (undefined|!Array<?>)}>>} */
NumberOnlyDirective.propDecorators = {
    disabledNumberOnly: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_0__.Input }]
};
(function () { (typeof ngDevMode === "undefined" || ngDevMode) && _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵsetClassMetadata"](NumberOnlyDirective, [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_0__.Directive,
        args: [{
                selector: '[numberOnly]'
            }]
    }], function () { return [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_0__.ElementRef }, { type: _angular_core__WEBPACK_IMPORTED_MODULE_0__.Renderer2 }]; }, { disabledNumberOnly: [{
            type: _angular_core__WEBPACK_IMPORTED_MODULE_0__.Input
        }] }); })();

class NgOtpInputModule {
}
NgOtpInputModule.ɵfac = function NgOtpInputModule_Factory(t) { return new (t || NgOtpInputModule)(); };
NgOtpInputModule.ɵmod = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineNgModule"]({ type: NgOtpInputModule });
NgOtpInputModule.ɵinj = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineInjector"]({ providers: [KeysPipe], imports: [[
            _angular_common__WEBPACK_IMPORTED_MODULE_2__.CommonModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_1__.FormsModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_1__.ReactiveFormsModule
        ]] });
(function () { (typeof ngDevMode === "undefined" || ngDevMode) && _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵsetClassMetadata"](NgOtpInputModule, [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_0__.NgModule,
        args: [{
                imports: [
                    _angular_common__WEBPACK_IMPORTED_MODULE_2__.CommonModule,
                    _angular_forms__WEBPACK_IMPORTED_MODULE_1__.FormsModule,
                    _angular_forms__WEBPACK_IMPORTED_MODULE_1__.ReactiveFormsModule
                ],
                declarations: [NgOtpInputComponent, KeysPipe, NumberOnlyDirective],
                exports: [NgOtpInputComponent],
                providers: [KeysPipe]
            }]
    }], null, null); })();
(function () { (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵsetNgModuleScope"](NgOtpInputModule, { declarations: function () { return [NgOtpInputComponent, KeysPipe, NumberOnlyDirective]; }, imports: function () { return [_angular_common__WEBPACK_IMPORTED_MODULE_2__.CommonModule,
        _angular_forms__WEBPACK_IMPORTED_MODULE_1__.FormsModule,
        _angular_forms__WEBPACK_IMPORTED_MODULE_1__.ReactiveFormsModule]; }, exports: function () { return [NgOtpInputComponent]; } }); })();

/*
 * Public API Surface of ng-otp-input
 */

/**
 * Generated bundle index. Do not edit.
 */



//# sourceMappingURL=ng-otp-input.js.map

/***/ }),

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

/***/ 68434:
/*!*********************************************************************************************************************************!*\
  !*** ./src/app/@core/components/select-school-level-relation-authless-v2/select-school-level-relation-authless-v2.component.ts ***!
  \*********************************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SelectSchoolLevelRelationAuthlessV2Component": function() { return /* binding */ SelectSchoolLevelRelationAuthlessV2Component; }
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 42741);
/* harmony import */ var _data_code__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../data/code */ 93605);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! rxjs */ 49688);
/* harmony import */ var _api_admission_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../api/admission.service */ 78891);
/* harmony import */ var _nebular_theme__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @nebular/theme */ 53881);
/* harmony import */ var _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @ng-select/ng-select */ 21499);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/forms */ 93324);








function SelectSchoolLevelRelationAuthlessV2Component_ng_template_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](0);
} if (rf & 2) {
    const item_r2 = ctx.item;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", item_r2.school_name || "Unnamed group", " ");
} }
function SelectSchoolLevelRelationAuthlessV2Component_ng_template_2_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](0);
} if (rf & 2) {
    const item_r3 = ctx.item;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", item_r3.school_short_name || "Unnamed value", " ");
} }
class SelectSchoolLevelRelationAuthlessV2Component {
    constructor(admissionService, toastr, ref) {
        this.admissionService = admissionService;
        this.toastr = toastr;
        this.ref = ref;
        this.schoolLevelId = null;
        this.schoolLocationId = null;
        this.setTimer = 0;
        this.tenantUuid = null;
        this.schoolLevelRelationChanged = new _angular_core__WEBPACK_IMPORTED_MODULE_2__.EventEmitter();
        this.subscription = {
            schools: null,
        };
        this.items = {
            school: null,
            schools: [],
        };
        this.loading = {
            schools: false,
        };
    }
    ngOnInit() {
        this.setTimer = +this.setTimer * 1000;
        (0,rxjs__WEBPACK_IMPORTED_MODULE_3__.timer)(+this.setTimer).subscribe(() => {
            this.getSchoolLocations();
        });
    }
    ngOnChanges(changes) {
        this.items.schools = [];
        this.items.school = null;
        if (changes.schoolLevelId
            || changes.schoolLocationId) {
            this.getSchoolLocations();
        }
    }
    onChangeSchoolLevelAndLocation(item) {
        this.items.school = item;
        this.schoolLevelRelationChanged.emit(item);
    }
    getSchoolLocations() {
        if (this.subscription.schools) {
            this.subscription.schools.unsubscribe();
        }
        this.loading.schools = true;
        this.subscription.schools =
            this
                .admissionService
                .getAdmissionAuthlessFilteredSchoolLevelAndLocations({
                tenant_uuid: this.tenantUuid,
            })
                .subscribe(res => {
                if (res.status) {
                    this.items.schools = res.data;
                    if (this.schoolLevelId && this.schoolLocationId) {
                        const schoolLocations = [];
                        this.items.schools.forEach(school => {
                            schoolLocations.push(school);
                        });
                        this.items.school = schoolLocations.find(school => +school.school_level_id === +this.schoolLevelId
                            && +school.school_location_id === +this.schoolLocationId);
                    }
                }
                else {
                    this.toastr.danger(res.message, _data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
                }
                this.loading.schools = false;
                this.ref.detectChanges();
            }, err => {
                this.toastr.danger(_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
                this.loading.schools = false;
                this.ref.detectChanges();
            });
    }
}
SelectSchoolLevelRelationAuthlessV2Component.ɵfac = function SelectSchoolLevelRelationAuthlessV2Component_Factory(t) { return new (t || SelectSchoolLevelRelationAuthlessV2Component)(_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_api_admission_service__WEBPACK_IMPORTED_MODULE_1__.AdmissionService), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_4__.NbToastrService), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_2__.ChangeDetectorRef)); };
SelectSchoolLevelRelationAuthlessV2Component.ɵcmp = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineComponent"]({ type: SelectSchoolLevelRelationAuthlessV2Component, selectors: [["skr-select-school-level-relation-authless-v2"]], inputs: { schoolLevelId: "schoolLevelId", schoolLocationId: "schoolLocationId", setTimer: "setTimer", tenantUuid: "tenantUuid" }, outputs: { schoolLevelRelationChanged: "schoolLevelRelationChanged" }, features: [_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵNgOnChangesFeature"]], decls: 3, vars: 3, consts: [["bindLabel", "school_short_name", "groupBy", "school_name", "placeholder", "Select School Level", 3, "ngModel", "items", "loading", "change", "ngModelChange"], ["ng-optgroup-tmp", ""], ["ng-option-tmp", ""]], template: function SelectSchoolLevelRelationAuthlessV2Component_Template(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "ng-select", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("change", function SelectSchoolLevelRelationAuthlessV2Component_Template_ng_select_change_0_listener($event) { return ctx.onChangeSchoolLevelAndLocation($event); })("ngModelChange", function SelectSchoolLevelRelationAuthlessV2Component_Template_ng_select_ngModelChange_0_listener($event) { return ctx.items.school = $event; });
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](1, SelectSchoolLevelRelationAuthlessV2Component_ng_template_1_Template, 1, 1, "ng-template", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](2, SelectSchoolLevelRelationAuthlessV2Component_ng_template_2_Template, 1, 1, "ng-template", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    } if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngModel", ctx.items.school)("items", ctx.items.schools)("loading", ctx.loading.schools);
    } }, directives: [_ng_select_ng_select__WEBPACK_IMPORTED_MODULE_5__.NgSelectComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.NgModel, _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_5__["ɵg"], _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_5__["ɵf"]], styles: [".ng-dropdown-panel .ng-option {\n  white-space: normal !important;\n  word-wrap: break-word;\n  line-height: 1.4;\n  padding: 8px 12px;\n  height: auto;\n  min-height: auto;\n}\n\n  .ng-dropdown-panel .ng-option.ng-option-highlighted {\n  white-space: normal !important;\n}"], changeDetection: 0 });


/***/ }),

/***/ 22771:
/*!******************************************************************************************************************************!*\
  !*** ./src/app/@core/components/select-school-level-relation-authless-v2/select-school-level-relation-authless-v2.module.ts ***!
  \******************************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SelectSchoolLevelRelationAuthlessV2Module": function() { return /* binding */ SelectSchoolLevelRelationAuthlessV2Module; }
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/common */ 16274);
/* harmony import */ var _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ng-select/ng-select */ 21499);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @ngx-translate/core */ 81633);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/forms */ 93324);
/* harmony import */ var _select_school_level_relation_authless_v2_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./select-school-level-relation-authless-v2.component */ 68434);
/* harmony import */ var _api_academic_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../api/academic.service */ 99013);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 42741);







class SelectSchoolLevelRelationAuthlessV2Module {
}
SelectSchoolLevelRelationAuthlessV2Module.ɵfac = function SelectSchoolLevelRelationAuthlessV2Module_Factory(t) { return new (t || SelectSchoolLevelRelationAuthlessV2Module)(); };
SelectSchoolLevelRelationAuthlessV2Module.ɵmod = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineNgModule"]({ type: SelectSchoolLevelRelationAuthlessV2Module });
SelectSchoolLevelRelationAuthlessV2Module.ɵinj = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineInjector"]({ providers: [
        _api_academic_service__WEBPACK_IMPORTED_MODULE_1__.AcademicService,
    ], imports: [[
            _angular_common__WEBPACK_IMPORTED_MODULE_3__.CommonModule,
            _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_4__.NgSelectModule,
            _ngx_translate_core__WEBPACK_IMPORTED_MODULE_5__.TranslateModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormsModule,
        ]] });
(function () { (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵsetNgModuleScope"](SelectSchoolLevelRelationAuthlessV2Module, { declarations: [_select_school_level_relation_authless_v2_component__WEBPACK_IMPORTED_MODULE_0__.SelectSchoolLevelRelationAuthlessV2Component], imports: [_angular_common__WEBPACK_IMPORTED_MODULE_3__.CommonModule,
        _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_4__.NgSelectModule,
        _ngx_translate_core__WEBPACK_IMPORTED_MODULE_5__.TranslateModule,
        _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormsModule], exports: [_select_school_level_relation_authless_v2_component__WEBPACK_IMPORTED_MODULE_0__.SelectSchoolLevelRelationAuthlessV2Component] }); })();


/***/ }),

/***/ 27922:
/*!*********************************************!*\
  !*** ./src/app/@core/guards/login.guard.ts ***!
  \*********************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "LoginGuard": function() { return /* binding */ LoginGuard; }
/* harmony export */ });
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! rxjs/operators */ 88561);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! rxjs/operators */ 72072);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 42741);
/* harmony import */ var _api_auth_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../api/auth.service */ 20586);
/* harmony import */ var _utils_local_storage_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../utils/local-storage.service */ 74216);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/router */ 29535);





/**
 * LoginGuard - Simplified version
 *
 * Caching logic has been moved to AuthService.check()
 * This guard now only handles routing logic
 */
class LoginGuard {
    constructor(authService, localStorageService, router) {
        this.authService = authService;
        this.localStorageService = localStorageService;
        this.router = router;
    }
    canActivate(next, state) {
        if (next.queryParams['token']) {
            return true;
        }
        // AuthService.check() now handles caching internally
        return this.authService.check('login-guard').pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => {
            if (!res || !res.status) {
                return true;
            }
            this.router.navigate(['/pages']);
            return false;
        }), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)((err) => {
            this.authService.clearCheckCache(); // Clear cache on error
            throw err;
        }));
    }
}
LoginGuard.ɵfac = function LoginGuard_Factory(t) { return new (t || LoginGuard)(_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵinject"](_api_auth_service__WEBPACK_IMPORTED_MODULE_0__.AuthService), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵinject"](_utils_local_storage_service__WEBPACK_IMPORTED_MODULE_1__.LocalStorageService), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵinject"](_angular_router__WEBPACK_IMPORTED_MODULE_5__.Router)); };
LoginGuard.ɵprov = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdefineInjectable"]({ token: LoginGuard, factory: LoginGuard.ɵfac });


/***/ }),

/***/ 88205:
/*!*********************************************!*\
  !*** ./src/app/auth/auth-routing.module.ts ***!
  \*********************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "AuthRoutingModule": function() { return /* binding */ AuthRoutingModule; }
/* harmony export */ });
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/router */ 29535);
/* harmony import */ var _auth_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./auth.component */ 47601);
/* harmony import */ var _login_login_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./login/login.component */ 92443);
/* harmony import */ var _core_guards_login_guard__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../@core/guards/login.guard */ 27922);
/* harmony import */ var _reset_password_reset_password_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./reset-password/reset-password.component */ 69888);
/* harmony import */ var _core_guards_auth_guard__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../@core/guards/auth.guard */ 32623);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 42741);








const routes = [
    {
        path: '',
        component: _auth_component__WEBPACK_IMPORTED_MODULE_0__.AuthComponent,
        children: [
            {
                path: '',
                redirectTo: 'login',
            },
            {
                path: 'login',
                component: _login_login_component__WEBPACK_IMPORTED_MODULE_1__.LoginComponent,
                canActivate: [_core_guards_login_guard__WEBPACK_IMPORTED_MODULE_2__.LoginGuard],
            },
            {
                path: 'reset-password',
                component: _reset_password_reset_password_component__WEBPACK_IMPORTED_MODULE_3__.ResetPasswordComponent,
                canActivate: [_core_guards_auth_guard__WEBPACK_IMPORTED_MODULE_4__.AuthGuard],
            },
        ],
    },
];
class AuthRoutingModule {
}
AuthRoutingModule.ɵfac = function AuthRoutingModule_Factory(t) { return new (t || AuthRoutingModule)(); };
AuthRoutingModule.ɵmod = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdefineNgModule"]({ type: AuthRoutingModule });
AuthRoutingModule.ɵinj = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdefineInjector"]({ imports: [[_angular_router__WEBPACK_IMPORTED_MODULE_6__.RouterModule.forChild(routes)], _angular_router__WEBPACK_IMPORTED_MODULE_6__.RouterModule] });
(function () { (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵsetNgModuleScope"](AuthRoutingModule, { imports: [_angular_router__WEBPACK_IMPORTED_MODULE_6__.RouterModule], exports: [_angular_router__WEBPACK_IMPORTED_MODULE_6__.RouterModule] }); })();


/***/ }),

/***/ 47601:
/*!****************************************!*\
  !*** ./src/app/auth/auth.component.ts ***!
  \****************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "AuthComponent": function() { return /* binding */ AuthComponent; }
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 42741);
/* harmony import */ var _core_api_auth_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../@core/api/auth.service */ 20586);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ 29535);



class AuthComponent {
    constructor(authService) {
        this.authService = authService;
    }
    ngOnInit() {
    }
}
AuthComponent.ɵfac = function AuthComponent_Factory(t) { return new (t || AuthComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](_core_api_auth_service__WEBPACK_IMPORTED_MODULE_0__.AuthService)); };
AuthComponent.ɵcmp = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineComponent"]({ type: AuthComponent, selectors: [["skr-auth"]], decls: 1, vars: 0, template: function AuthComponent_Template(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](0, "router-outlet");
    } }, directives: [_angular_router__WEBPACK_IMPORTED_MODULE_2__.RouterOutlet], styles: [""] });


/***/ }),

/***/ 71661:
/*!*************************************!*\
  !*** ./src/app/auth/auth.module.ts ***!
  \*************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "AuthModule": function() { return /* binding */ AuthModule; }
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @angular/common */ 16274);
/* harmony import */ var _auth_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./auth-routing.module */ 88205);
/* harmony import */ var _auth_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./auth.component */ 47601);
/* harmony import */ var _login_login_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./login/login.component */ 92443);
/* harmony import */ var _nebular_theme__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @nebular/theme */ 53881);
/* harmony import */ var _core_api_tenant_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../@core/api/tenant.service */ 45737);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @angular/forms */ 93324);
/* harmony import */ var _core_guards_login_guard__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../@core/guards/login.guard */ 27922);
/* harmony import */ var _core_components_select_batch_select_batch_module__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../@core/components/select-batch/select-batch.module */ 28490);
/* harmony import */ var _theme_components_select_options_school_level_and_location_filtered_school_level_and_location_filtered_module__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../@theme/components/select-options/school-level-and-location-filtered/school-level-and-location-filtered.module */ 74338);
/* harmony import */ var _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @ng-select/ng-select */ 21499);
/* harmony import */ var _angular_platform_browser__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @angular/platform-browser */ 93220);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @ngx-translate/core */ 81633);
/* harmony import */ var _core_components_select_batch_authless_select_batch_authless_module__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../@core/components/select-batch-authless/select-batch-authless.module */ 83598);
/* harmony import */ var _core_components_select_school_level_relation_authless_v2_select_school_level_relation_authless_v2_module__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../@core/components/select-school-level-relation-authless-v2/select-school-level-relation-authless-v2.module */ 22771);
/* harmony import */ var _core_components_select_year_level_batch_quota_authless_select_year_level_batch_quota_authless_module__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../@core/components/select-year-level-batch-quota-authless/select-year-level-batch-quota-authless.module */ 67419);
/* harmony import */ var ng_otp_input__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ng-otp-input */ 31466);
/* harmony import */ var _reset_password_reset_password_component__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./reset-password/reset-password.component */ 69888);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/core */ 42741);



















class AuthModule {
}
AuthModule.ɵfac = function AuthModule_Factory(t) { return new (t || AuthModule)(); };
AuthModule.ɵmod = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdefineNgModule"]({ type: AuthModule });
AuthModule.ɵinj = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdefineInjector"]({ providers: [_core_api_tenant_service__WEBPACK_IMPORTED_MODULE_3__.TenantService, _core_guards_login_guard__WEBPACK_IMPORTED_MODULE_4__.LoginGuard, _angular_platform_browser__WEBPACK_IMPORTED_MODULE_12__.Title], imports: [[
            _angular_common__WEBPACK_IMPORTED_MODULE_13__.CommonModule,
            _auth_routing_module__WEBPACK_IMPORTED_MODULE_0__.AuthRoutingModule,
            _nebular_theme__WEBPACK_IMPORTED_MODULE_14__.NbLayoutModule,
            _nebular_theme__WEBPACK_IMPORTED_MODULE_14__.NbCardModule,
            _nebular_theme__WEBPACK_IMPORTED_MODULE_14__.NbSpinnerModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormsModule,
            _nebular_theme__WEBPACK_IMPORTED_MODULE_14__.NbIconModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_15__.ReactiveFormsModule,
            _nebular_theme__WEBPACK_IMPORTED_MODULE_14__.NbInputModule,
            _nebular_theme__WEBPACK_IMPORTED_MODULE_14__.NbFormFieldModule,
            _nebular_theme__WEBPACK_IMPORTED_MODULE_14__.NbButtonModule,
            _core_components_select_batch_select_batch_module__WEBPACK_IMPORTED_MODULE_5__.SelectBatchModule,
            _theme_components_select_options_school_level_and_location_filtered_school_level_and_location_filtered_module__WEBPACK_IMPORTED_MODULE_6__.SchoolLevelAndLocationFilteredModule,
            _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_16__.NgSelectModule,
            ng_otp_input__WEBPACK_IMPORTED_MODULE_17__.NgOtpInputModule,
            _ngx_translate_core__WEBPACK_IMPORTED_MODULE_18__.TranslateModule,
            _core_components_select_batch_authless_select_batch_authless_module__WEBPACK_IMPORTED_MODULE_7__.SelectBatchAuthlessModule,
            _core_components_select_school_level_relation_authless_v2_select_school_level_relation_authless_v2_module__WEBPACK_IMPORTED_MODULE_8__.SelectSchoolLevelRelationAuthlessV2Module,
            _core_components_select_year_level_batch_quota_authless_select_year_level_batch_quota_authless_module__WEBPACK_IMPORTED_MODULE_9__.SelectYearLevelBatchQuotaAuthlessModule,
        ]] });
(function () { (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵsetNgModuleScope"](AuthModule, { declarations: [_auth_component__WEBPACK_IMPORTED_MODULE_1__.AuthComponent, _login_login_component__WEBPACK_IMPORTED_MODULE_2__.LoginComponent, _reset_password_reset_password_component__WEBPACK_IMPORTED_MODULE_10__.ResetPasswordComponent], imports: [_angular_common__WEBPACK_IMPORTED_MODULE_13__.CommonModule,
        _auth_routing_module__WEBPACK_IMPORTED_MODULE_0__.AuthRoutingModule,
        _nebular_theme__WEBPACK_IMPORTED_MODULE_14__.NbLayoutModule,
        _nebular_theme__WEBPACK_IMPORTED_MODULE_14__.NbCardModule,
        _nebular_theme__WEBPACK_IMPORTED_MODULE_14__.NbSpinnerModule,
        _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormsModule,
        _nebular_theme__WEBPACK_IMPORTED_MODULE_14__.NbIconModule,
        _angular_forms__WEBPACK_IMPORTED_MODULE_15__.ReactiveFormsModule,
        _nebular_theme__WEBPACK_IMPORTED_MODULE_14__.NbInputModule,
        _nebular_theme__WEBPACK_IMPORTED_MODULE_14__.NbFormFieldModule,
        _nebular_theme__WEBPACK_IMPORTED_MODULE_14__.NbButtonModule,
        _core_components_select_batch_select_batch_module__WEBPACK_IMPORTED_MODULE_5__.SelectBatchModule,
        _theme_components_select_options_school_level_and_location_filtered_school_level_and_location_filtered_module__WEBPACK_IMPORTED_MODULE_6__.SchoolLevelAndLocationFilteredModule,
        _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_16__.NgSelectModule,
        ng_otp_input__WEBPACK_IMPORTED_MODULE_17__.NgOtpInputModule,
        _ngx_translate_core__WEBPACK_IMPORTED_MODULE_18__.TranslateModule,
        _core_components_select_batch_authless_select_batch_authless_module__WEBPACK_IMPORTED_MODULE_7__.SelectBatchAuthlessModule,
        _core_components_select_school_level_relation_authless_v2_select_school_level_relation_authless_v2_module__WEBPACK_IMPORTED_MODULE_8__.SelectSchoolLevelRelationAuthlessV2Module,
        _core_components_select_year_level_batch_quota_authless_select_year_level_batch_quota_authless_module__WEBPACK_IMPORTED_MODULE_9__.SelectYearLevelBatchQuotaAuthlessModule] }); })();


/***/ }),

/***/ 92443:
/*!***********************************************!*\
  !*** ./src/app/auth/login/login.component.ts ***!
  \***********************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "LoginComponent": function() { return /* binding */ LoginComponent; }
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! tslib */ 65353);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @angular/forms */ 93324);
/* harmony import */ var _environments_environment__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../environments/environment */ 24766);
/* harmony import */ var _core_data_code__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../@core/data/code */ 93605);
/* harmony import */ var sweetalert2__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! sweetalert2 */ 3420);
/* harmony import */ var sweetalert2__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(sweetalert2__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _core_data_roles__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../@core/data/roles */ 61871);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/core */ 42741);
/* harmony import */ var _angular_platform_browser__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @angular/platform-browser */ 93220);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @angular/router */ 29535);
/* harmony import */ var _core_api_tenant_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../@core/api/tenant.service */ 45737);
/* harmony import */ var _core_api_auth_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../@core/api/auth.service */ 20586);
/* harmony import */ var _core_utils_config_service__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../@core/utils/config.service */ 95698);
/* harmony import */ var _nebular_theme__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @nebular/theme */ 53881);
/* harmony import */ var _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @ng-bootstrap/ng-bootstrap */ 72075);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @ngx-translate/core */ 81633);
/* harmony import */ var _app_core_utils_local_storage_service__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./../../../app/@core/utils/local-storage.service */ 74216);
/* harmony import */ var _core_api_admission_service__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../@core/api/admission.service */ 78891);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @angular/common */ 16274);
/* harmony import */ var _core_components_select_school_level_relation_authless_v2_select_school_level_relation_authless_v2_component__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../@core/components/select-school-level-relation-authless-v2/select-school-level-relation-authless-v2.component */ 68434);
/* harmony import */ var _core_components_select_batch_authless_select_batch_authless_component__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../@core/components/select-batch-authless/select-batch-authless.component */ 90130);
/* harmony import */ var _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! @ng-select/ng-select */ 21499);
/* harmony import */ var ng_otp_input__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ng-otp-input */ 31466);























const _c0 = ["accountBlocked"];
const _c1 = ["accountNotVerified"];
const _c2 = ["inputCandidates"];
const _c3 = ["templateVerifyMFA"];
const _c4 = ["resetPasswordRequest"];
function LoginComponent_ng_container_13_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](2, "div", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](3, "div", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](4, "div", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](5, "div", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](6, "div", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](7, "div", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](8, "div", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
} }
function LoginComponent_ng_container_14_ng_container_2_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainer"](0);
} }
function LoginComponent_ng_container_14_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](2, LoginComponent_ng_container_14_ng_container_2_Template, 1, 0, "ng-container", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();
    const _r2 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵreference"](26);
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵreference"](28);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngTemplateOutlet", ctx_r1.loading.init ? _r2 : _r4);
} }
function LoginComponent_ng_template_25_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](0, "nb-spinner", 31);
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("size", "large");
} }
function LoginComponent_ng_template_27_ng_container_0_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainer"](0);
} }
function LoginComponent_ng_template_27_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](0, LoginComponent_ng_template_27_ng_container_0_Template, 1, 0, "ng-container", 30);
} if (rf & 2) {
    const ctx_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();
    const _r8 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵreference"](32);
    const _r6 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵreference"](30);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngTemplateOutlet", ctx_r5.page.login ? _r8 : _r6);
} }
function LoginComponent_ng_template_29_nb_spinner_11_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](0, "nb-spinner", 40);
} }
function LoginComponent_ng_template_29_div_12_span_8_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "span", 48);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1, "FQDN not found!");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} }
const _c5 = function () { return { standalone: true }; };
function LoginComponent_ng_template_29_div_12_Template(rf, ctx) { if (rf & 1) {
    const _r27 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "label", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](2, "FQDN");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](3, "div", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](4, "nb-form-field", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](5, "input", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("ngModelChange", function LoginComponent_ng_template_29_div_12_Template_input_ngModelChange_5_listener($event) { _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r27); const ctx_r26 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2); return ctx_r26.pageHostname.fqdn = $event; });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](6, "button", 46);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function LoginComponent_ng_template_29_div_12_Template_button_click_6_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r27); const ctx_r28 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2); return ctx_r28.hostnameCheck(); });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](7, "GO");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](8, LoginComponent_ng_template_29_div_12_span_8_Template, 2, 0, "span", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r24 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngModel", ctx_r24.pageHostname.fqdn)("disabled", ctx_r24.loading.hostname_check)("ngModelOptions", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpureFunction0"](4, _c5));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r24.pageHostname.message !== null);
} }
function LoginComponent_ng_template_29_Template(rf, ctx) { if (rf & 1) {
    const _r30 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "form", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "div", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](2, "h3", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](3, "nb-icon", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function LoginComponent_ng_template_29_Template_nb_icon_click_3_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r30); const ctx_r29 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](); return ctx_r29.pageHostname.show_fqdn = !ctx_r29.pageHostname.show_fqdn; });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](4, " \u00A0We\u2019ll be back soon! ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](5, "div", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](6, "p", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](7, " Sorry for the inconvenience but we\u2019re performing some maintenance at the moment. If you need to you can always ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](8, "a", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](9, "contact us");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](10, ", otherwise we\u2019ll be back online shortly! ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](11, LoginComponent_ng_template_29_nb_spinner_11_Template, 1, 0, "nb-spinner", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](12, LoginComponent_ng_template_29_div_12_Template, 9, 5, "div", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](11);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r7.loading.hostname_check);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r7.pageHostname.show_fqdn && !ctx_r7.loading.hostname_check);
} }
function LoginComponent_ng_template_31_div_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div", 51);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "div", 66);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](2, " Local dummy:");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](3, "br");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](4, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](6, " / ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](7, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r31 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](ctx_r31.dummyUsername);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](ctx_r31.dummyPassword);
} }
function LoginComponent_ng_template_31_ng_container_8_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "span", 67);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](2, "We'll never share your email with anyone else.");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
} }
function LoginComponent_ng_template_31_ng_container_9_span_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "span", 69);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1, " Username / Email is required ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} }
function LoginComponent_ng_template_31_ng_container_9_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](1, LoginComponent_ng_template_31_ng_container_9_span_1_Template, 2, 0, "span", 68);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r33 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r33.formLogin.get("username").errors["required"]);
} }
function LoginComponent_ng_template_31_ng_container_15_span_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "span", 71);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1, " Password is required ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} }
function LoginComponent_ng_template_31_ng_container_15_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](1, LoginComponent_ng_template_31_ng_container_15_span_1_Template, 2, 0, "span", 70);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r34 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r34.formLogin.get("password").errors["required"]);
} }
function LoginComponent_ng_template_31_ng_container_16_ng_container_4_ng_container_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "span", 78);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](2, "Captcha error");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
} }
function LoginComponent_ng_template_31_ng_container_16_ng_container_4_ng_container_2_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](1, "div", 79);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r43 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("innerHTML", ctx_r43.captcha.svg, _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵsanitizeHtml"]);
} }
function LoginComponent_ng_template_31_ng_container_16_ng_container_4_Template(rf, ctx) { if (rf & 1) {
    const _r45 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](1, LoginComponent_ng_template_31_ng_container_16_ng_container_4_ng_container_1_Template, 3, 0, "ng-container", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](2, LoginComponent_ng_template_31_ng_container_16_ng_container_4_ng_container_2_Template, 2, 1, "ng-container", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](3, "span", 77);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function LoginComponent_ng_template_31_ng_container_16_ng_container_4_Template_span_click_3_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r45); const ctx_r44 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](3); return ctx_r44.captchaRefresh(); });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](4, " Refresh captcha ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r39 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", !ctx_r39.captcha.svg);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r39.captcha.svg);
} }
function LoginComponent_ng_template_31_ng_container_16_ng_container_9_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "span", 80);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](2, "Please type the CAPTCHA what you see above.");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
} }
function LoginComponent_ng_template_31_ng_container_16_ng_container_10_span_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "span", 69);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1, " Captcha is required ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} }
function LoginComponent_ng_template_31_ng_container_16_ng_container_10_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](1, LoginComponent_ng_template_31_ng_container_16_ng_container_10_span_1_Template, 2, 0, "span", 68);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r41 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r41.formLogin.get("captcha").errors.required);
} }
const _c6 = function (a0) { return { "is-invalid": a0 }; };
function LoginComponent_ng_template_31_ng_container_16_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "div", 72);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](2, "nb-card", 73);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](3, "nb-card-body");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](4, LoginComponent_ng_template_31_ng_container_16_ng_container_4_Template, 5, 2, "ng-container", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](5, "div", 74);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](6, "label", 75);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](7, "Captcha");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](8, "input", 76);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](9, LoginComponent_ng_template_31_ng_container_16_ng_container_9_Template, 3, 0, "ng-container", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](10, LoginComponent_ng_template_31_ng_container_16_ng_container_10_Template, 2, 1, "ng-container", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r35 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("nbSpinner", ctx_r35.loading.captcha);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", !ctx_r35.loading.captcha);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("autocomplete", "off")("ngClass", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpureFunction1"](6, _c6, ctx_r35.formLogin.get("captcha").invalid && ctx_r35.formLogin.get("captcha").touched));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r35.formLogin.get("captcha").untouched);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r35.formLogin.get("captcha").invalid && ctx_r35.formLogin.get("captcha").touched);
} }
function LoginComponent_ng_template_31_ng_container_17_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "div", 81);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](2, "div", 82);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r36 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](ctx_r36.pageLogin.message);
} }
function LoginComponent_ng_template_31_Template(rf, ctx) { if (rf & 1) {
    const _r48 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "form", 49);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("ngSubmit", function LoginComponent_ng_template_31_Template_form_ngSubmit_0_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r48); const ctx_r47 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](); return ctx_r47.login(); });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](1, LoginComponent_ng_template_31_div_1_Template, 9, 2, "div", 50);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](2, "div", 51);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](3, "div", 52);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](4, "div", 53);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](5, "label", 54);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](6, "Username");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](7, "input", 55);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](8, LoginComponent_ng_template_31_ng_container_8_Template, 3, 0, "ng-container", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](9, LoginComponent_ng_template_31_ng_container_9_Template, 2, 1, "ng-container", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](10, "div", 53);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](11, "nb-form-field", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](12, "input", 56);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](13, "button", 57);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function LoginComponent_ng_template_31_Template_button_click_13_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r48); const ctx_r49 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](); return ctx_r49.pageLogin.password_shown = !ctx_r49.pageLogin.password_shown; });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](14, "nb-icon", 58);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](15, LoginComponent_ng_template_31_ng_container_15_Template, 2, 1, "ng-container", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](16, LoginComponent_ng_template_31_ng_container_16_Template, 11, 8, "ng-container", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](17, LoginComponent_ng_template_31_ng_container_17_Template, 4, 1, "ng-container", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](18, "div", 59);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](19, "div", 60);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](20, "div", 53);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](21, "button", 61);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](22, " LOGIN ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](23, "div", 53);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](24, "span", 62);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](25, " Forgot password?\u00A0 ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](26, "span", 63);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function LoginComponent_ng_template_31_Template_span_click_26_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r48); const ctx_r50 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](); return ctx_r50.onOpenResetPasswordRequestPopUp(); });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](27, "Reset password");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](28, "div", 64);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](29, "div", 60);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](30, "div", 51);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](31, "button", 65);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function LoginComponent_ng_template_31_Template_button_click_31_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r48); const ctx_r51 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](); ctx_r51.onClickPPDB(); return ctx_r51.clearFormRegister(); });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](32);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("formGroup", ctx_r9.formLogin);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r9.isLocalDummy);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngClass", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpureFunction1"](16, _c6, ctx_r9.formLogin.get("username").invalid && ctx_r9.formLogin.get("username").touched));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r9.formLogin.get("username").untouched && !ctx_r9.isLocalDummy);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r9.formLogin.get("username").invalid && ctx_r9.formLogin.get("username").touched);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("autocomplete", ctx_r9.pageLogin.password_shown ? "off" : "current-password")("type", ctx_r9.pageLogin.password_shown ? "text" : "password");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("icon", ctx_r9.pageLogin.password_shown ? "eye-outline" : "eye-off-2-outline");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵattribute"]("aria-label", ctx_r9.pageLogin.password_shown ? "hide password" : "show password");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r9.formLogin.get("password").invalid && ctx_r9.formLogin.get("password").touched);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", !ctx_r9.isLocalDummy);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", !!ctx_r9.pageLogin.message && ctx_r9.formLogin.untouched && !ctx_r9.isLocalDummy);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngClass", !!ctx_r9.pageLogin.message && ctx_r9.formLogin.untouched ? "mt-3" : "mt-5");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("disabled", ctx_r9.loading.login || ctx_r9.formLogin.invalid)("nbSpinner", ctx_r9.loading.login);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](11);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", ctx_r9.registerPPDB ? ctx_r9.registerPPDB : "Register PPDB", " ");
} }
function LoginComponent_ng_container_37_ng_container_15_span_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "span", 78);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1, " Full Name is required ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} }
function LoginComponent_ng_container_37_ng_container_15_span_2_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "span", 95);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1, " Full Name must be proper letters and spaces only (e.g., John Doe) ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} }
function LoginComponent_ng_container_37_ng_container_15_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](1, LoginComponent_ng_container_37_ng_container_15_span_1_Template, 2, 0, "span", 93);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](2, LoginComponent_ng_container_37_ng_container_15_span_2_Template, 2, 0, "span", 94);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r52 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r52.formRegister.get("candidate_name").errors["required"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r52.formRegister.get("candidate_name").errors["pattern"]);
} }
function LoginComponent_ng_container_37_ng_container_18_span_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "span", 78);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1, " Phone Number is required ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} }
function LoginComponent_ng_container_37_ng_container_18_span_2_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "span", 78);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1, " Phone number must be a valid Indonesia number (start with +62, 62, or 08, 10-13 digits long) and doesn't contain letters (a-z). ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} }
function LoginComponent_ng_container_37_ng_container_18_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](1, LoginComponent_ng_container_37_ng_container_18_span_1_Template, 2, 0, "span", 93);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](2, LoginComponent_ng_container_37_ng_container_18_span_2_Template, 2, 0, "span", 93);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r53 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r53.formRegister.get("phone_number").errors["required"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r53.formRegister.get("phone_number").errors["pattern"]);
} }
function LoginComponent_ng_container_37_ng_container_21_span_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "span", 78);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1, " Email is required ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} }
function LoginComponent_ng_container_37_ng_container_21_span_2_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "span", 78);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1, " Email must use a standard format (i.e, @gmail.com/@outlook.co, etc) ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} }
function LoginComponent_ng_container_37_ng_container_21_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](1, LoginComponent_ng_container_37_ng_container_21_span_1_Template, 2, 0, "span", 93);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](2, LoginComponent_ng_container_37_ng_container_21_span_2_Template, 2, 0, "span", 93);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r54 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r54.formRegister.get("email").errors["required"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r54.formRegister.get("email").errors["pattern"]);
} }
function LoginComponent_ng_container_37_ng_container_22_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "span", 78);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](2, "Email is already taken!");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
} }
function LoginComponent_ng_container_37_ng_container_25_span_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "span", 78);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1, " Password is required ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} }
function LoginComponent_ng_container_37_ng_container_25_span_2_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "span", 78);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1, " Password Minimum Length is 7 Characters ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} }
function LoginComponent_ng_container_37_ng_container_25_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](1, LoginComponent_ng_container_37_ng_container_25_span_1_Template, 2, 0, "span", 93);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](2, LoginComponent_ng_container_37_ng_container_25_span_2_Template, 2, 0, "span", 93);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r56 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r56.formRegister.get("password").errors["required"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r56.formRegister.get("password").errors["minlength"]);
} }
function LoginComponent_ng_container_37_ng_container_28_span_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "span", 78);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1, " Please confirm your password! ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} }
function LoginComponent_ng_container_37_ng_container_28_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](1, LoginComponent_ng_container_37_ng_container_28_span_1_Template, 2, 0, "span", 93);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r57 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r57.formRegister.get("confirm_password").errors["required"]);
} }
function LoginComponent_ng_container_37_ng_container_29_span_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "span", 78);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1, " Password doesn't match! ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} }
function LoginComponent_ng_container_37_ng_container_29_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](1, LoginComponent_ng_container_37_ng_container_29_span_1_Template, 2, 0, "span", 93);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r58 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r58.formRegister.get("confirm_password").value !== ctx_r58.formRegister.get("password").value);
} }
function LoginComponent_ng_container_37_ng_container_32_span_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "span", 78);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1, " Please input total candidate to be registered! ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} }
function LoginComponent_ng_container_37_ng_container_32_span_2_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "span", 78);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1, " You have to input minimum of 1 candidate! ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} }
function LoginComponent_ng_container_37_ng_container_32_span_3_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "span", 78);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1, " You can only input up to 5 total candidates! ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} }
function LoginComponent_ng_container_37_ng_container_32_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](1, LoginComponent_ng_container_37_ng_container_32_span_1_Template, 2, 0, "span", 93);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](2, LoginComponent_ng_container_37_ng_container_32_span_2_Template, 2, 0, "span", 93);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](3, LoginComponent_ng_container_37_ng_container_32_span_3_Template, 2, 0, "span", 93);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r59 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r59.formRegister.get("total_child").errors["required"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r59.formRegister.get("total_child").errors["min"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r59.formRegister.get("total_child").errors["max"]);
} }
function LoginComponent_ng_container_37_ng_container_33_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "div", 81);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](2, "div", 82);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r60 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](ctx_r60.pageRegister.message);
} }
function LoginComponent_ng_container_37_Template(rf, ctx) { if (rf & 1) {
    const _r75 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "nb-card", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](2, "nb-card-header", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](3, "div", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](4, "div", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](5, "img", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](6, "nb-card-body");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](7, "form", 83);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](8, "div", 51);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](9, "div", 52);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](10, "div", 51);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](11, "h6");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](12);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](13, "div", 74);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](14, "input", 84);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("input", function LoginComponent_ng_container_37_Template_input_input_14_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r75); const ctx_r74 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](); return ctx_r74.onInputCandidateName(ctx_r74.formRegister.get("candidate_name").value); });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](15, LoginComponent_ng_container_37_ng_container_15_Template, 3, 2, "ng-container", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](16, "div", 85);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](17, "input", 86);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](18, LoginComponent_ng_container_37_ng_container_18_Template, 3, 2, "ng-container", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](19, "div", 85);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](20, "input", 87);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("input", function LoginComponent_ng_container_37_Template_input_input_20_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r75); const ctx_r76 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](); return ctx_r76.checkEmailExists(); });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](21, LoginComponent_ng_container_37_ng_container_21_Template, 3, 2, "ng-container", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](22, LoginComponent_ng_container_37_ng_container_22_Template, 3, 0, "ng-container", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](23, "div", 85);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](24, "input", 88);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](25, LoginComponent_ng_container_37_ng_container_25_Template, 3, 2, "ng-container", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](26, "div", 85);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](27, "input", 89);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](28, LoginComponent_ng_container_37_ng_container_28_Template, 2, 1, "ng-container", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](29, LoginComponent_ng_container_37_ng_container_29_Template, 2, 1, "ng-container", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](30, "div", 85);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](31, "input", 90);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](32, LoginComponent_ng_container_37_ng_container_32_Template, 4, 3, "ng-container", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](33, LoginComponent_ng_container_37_ng_container_33_Template, 4, 1, "ng-container", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](34, "div", 59);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](35, "div", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](36, "div", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](37, "button", 91);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function LoginComponent_ng_container_37_Template_button_click_37_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r75); const ctx_r77 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](); return ctx_r77.onOpenCandidatesPopUp(); });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](38, " REGISTER ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](39, "div", 64);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](40, "div", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](41, "div", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](42, "button", 92);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function LoginComponent_ng_container_37_Template_button_click_42_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r75); const ctx_r78 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](); ctx_r78.onClickPPDB(); return ctx_r78.clearFormLogin(); });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](43, " Login ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](44, "nb-card-footer", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](45, "span", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](46, "Powered by\u00A0");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](47, "b");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](48, "a", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](49, "Sokrates");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](50, "br");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](51, "span", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](52, "a", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](53, "v-next");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();
    let tmp_9_0;
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("src", ctx_r10.logoUrl, _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵsanitizeUrl"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("formGroup", ctx_r10.formRegister);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](ctx_r10.registerPPDB ? ctx_r10.registerPPDB : "PPDB Registration");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r10.formRegister.get("candidate_name").invalid && ctx_r10.formRegister.get("candidate_name").touched);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r10.formRegister.get("phone_number").invalid && ctx_r10.formRegister.get("phone_number").touched);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r10.formRegister.get("email").invalid && (ctx_r10.formRegister.get("email").touched || ctx_r10.formRegister.get("email").dirty));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r10.emailExists && ctx_r10.formRegister.get("email").valid);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r10.formRegister.get("password").invalid && ctx_r10.formRegister.get("password").touched);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r10.formRegister.get("confirm_password").invalid && ctx_r10.formRegister.get("confirm_password").touched);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", !((tmp_9_0 = ctx_r10.formRegister.get("confirm_password")) == null ? null : tmp_9_0.errors == null ? null : tmp_9_0.errors.required) && ctx_r10.formRegister.get("confirm_password").value !== ctx_r10.formRegister.get("password").value && ctx_r10.formRegister.get("confirm_password").touched);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r10.formRegister.get("total_child").invalid && ctx_r10.formRegister.get("total_child").touched);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", !!ctx_r10.pageRegister.message && ctx_r10.formRegister.untouched);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngClass", !!ctx_r10.pageRegister.message && ctx_r10.formRegister.untouched ? "mt-3" : "mt-5");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("disabled", ctx_r10.formRegister.invalid || ctx_r10.emailExists);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("nbSpinner", ctx_r10.loading.register)("disabled", ctx_r10.loading.register);
} }
function LoginComponent_ng_template_38_Template(rf, ctx) { if (rf & 1) {
    const _r81 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div", 96);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "div", 97);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](2, "button", 98);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function LoginComponent_ng_template_38_Template_button_click_2_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r81); const ctx_r80 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](); return ctx_r80.closePopUp("account_blocked"); });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](3, "span", 99);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](4, "\u00D7");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](5, "div", 100);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](6, "div", 101);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](7, "div", 102);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](8, "nb-icon", 103);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](9, "br");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](10, "div", 101);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](11, "div", 102);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](12, "h2");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](13);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](14, "div", 101);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](15, "div", 102);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](16, "h5");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](17, "Please contact school administration.");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](18, "div", 100);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](19, "div", 104);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](20, "button", 105);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function LoginComponent_ng_template_38_Template_button_click_20_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r81); const ctx_r82 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](); return ctx_r82.closePopUp("account_blocked"); });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](21, "OK");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](13);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](ctx_r12.popUpMessage);
} }
function LoginComponent_ng_template_40_div_17_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div", 116);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r84 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", ctx_r84.resendVerificationMessage, " ");
} }
function LoginComponent_ng_template_40_div_18_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div", 117);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r85 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", ctx_r85.resendVerificationError, " ");
} }
function LoginComponent_ng_template_40_div_23_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div", 118);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r86 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" You can resend again in ", ctx_r86.resendVerificationCooldown, "s ");
} }
function LoginComponent_ng_template_40_Template(rf, ctx) { if (rf & 1) {
    const _r88 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div", 96);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "div", 97);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](2, "button", 98);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function LoginComponent_ng_template_40_Template_button_click_2_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r88); const ctx_r87 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](); return ctx_r87.closePopUp("account_not_verified"); });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](3, "span", 99);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](4, "\u00D7");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](5, "div", 100);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](6, "div", 106);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](7, "div", 102);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](8, "nb-icon", 107);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](9, "div", 108);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](10, "div", 102);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](11, "h4");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](12, "Account Not Verified");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](13, "div", 109);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](14, "div", 102);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](15, "p", 110);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](16, " Your account email is not verified yet. Please check your email inbox and verify your account before logging in. ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](17, LoginComponent_ng_template_40_div_17_Template, 2, 1, "div", 111);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](18, LoginComponent_ng_template_40_div_18_Template, 2, 1, "div", 112);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](19, "div", 113);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](20, "div", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](21, "button", 114);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function LoginComponent_ng_template_40_Template_button_click_21_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r88); const ctx_r89 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](); return ctx_r89.resendVerificationEmail(); });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](22, " Resend verification email ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](23, LoginComponent_ng_template_40_div_23_Template, 2, 1, "div", 115);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r14 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](17);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r14.resendVerificationMessage);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r14.resendVerificationError);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("disabled", ctx_r14.loading.resend_verification || ctx_r14.resendVerificationCooldown > 0)("nbSpinner", ctx_r14.loading.resend_verification);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r14.resendVerificationCooldown > 0);
} }
function LoginComponent_ng_template_42_ng_container_10_ng_container_27_span_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "span", 78);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](2, 1, "other.menu_admission.candidate.add.external.student_profile.registration_batch_required"), " ");
} }
function LoginComponent_ng_template_42_ng_container_10_ng_container_27_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](1, LoginComponent_ng_template_42_ng_container_10_ng_container_27_span_1_Template, 3, 3, "span", 93);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const studentIdx_r96 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]().index;
    const ctx_r97 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r97.onGetStudent().at(studentIdx_r96).get("batch_id").errors["required"]);
} }
function LoginComponent_ng_template_42_ng_container_10_div_28_ng_template_2_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](0);
} if (rf & 2) {
    const item_r104 = ctx.item;
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate2"](" ", item_r104.description, " (", item_r104.grade_description, ") ");
} }
function LoginComponent_ng_template_42_ng_container_10_div_28_ng_container_3_span_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "span", 78);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](2, 1, "other.menu_admission.candidate.add.internal.required_destination_school"), " ");
} }
function LoginComponent_ng_template_42_ng_container_10_div_28_ng_container_3_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](1, LoginComponent_ng_template_42_ng_container_10_div_28_ng_container_3_span_1_Template, 3, 3, "span", 93);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const studentIdx_r96 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2).index;
    const ctx_r103 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r103.onGetStudent().at(studentIdx_r96).get("enroll_year_level_id").errors["required"]);
} }
function LoginComponent_ng_template_42_ng_container_10_div_28_Template(rf, ctx) { if (rf & 1) {
    const _r109 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div", 134);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "ng-select", 144);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("change", function LoginComponent_ng_template_42_ng_container_10_div_28_Template_ng_select_change_1_listener($event) { _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r109); const studentIdx_r96 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]().index; const ctx_r107 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2); return ctx_r107.onYearLevelChange(studentIdx_r96, $event); });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](2, LoginComponent_ng_template_42_ng_container_10_div_28_ng_template_2_Template, 1, 2, "ng-template", 145);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](3, LoginComponent_ng_template_42_ng_container_10_div_28_ng_container_3_Template, 2, 1, "ng-container", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} if (rf & 2) {
    const studentIdx_r96 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]().index;
    const ctx_r98 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("items", ctx_r98.yearLevelsFiltered[studentIdx_r96])("disabled", ctx_r98.yearLevelsLoading[studentIdx_r96] || !ctx_r98.yearLevelsFiltered[studentIdx_r96] || ctx_r98.yearLevelsFiltered[studentIdx_r96].length === 0)("loading", ctx_r98.yearLevelsLoading[studentIdx_r96]);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r98.onGetStudent().at(studentIdx_r96).get("enroll_year_level_id").touched && ctx_r98.onGetStudent().at(studentIdx_r96).get("enroll_year_level_id").invalid);
} }
function LoginComponent_ng_template_42_ng_container_10_ng_container_44_span_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "span", 78);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](2, 1, "other.menu_admission.candidate.add.external.student_profile.student_full_name_required"), " ");
} }
function LoginComponent_ng_template_42_ng_container_10_ng_container_44_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](1, LoginComponent_ng_template_42_ng_container_10_ng_container_44_span_1_Template, 3, 3, "span", 93);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const studentIdx_r96 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]().index;
    const ctx_r99 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r99.onGetStudent().at(studentIdx_r96).get("candidate_name").errors["required"]);
} }
function LoginComponent_ng_template_42_ng_container_10_Template(rf, ctx) { if (rf & 1) {
    const _r114 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "div", 133);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](2, "div", 134);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](3, "div", 135);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](4, "h6");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](6, "h6");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](7, "i");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](9, "div", 134);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](10, "div", 136);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](11, "label", 137);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](12, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](13, "Sekolah Tujuan");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](14, "span", 138);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](15, "*");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](16, "br");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](17, "label", 137);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](18, "i");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](19, "School Destination");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](20, "span", 138);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](21, "*");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](22, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](23, "skr-select-school-level-relation-authless-v2", 139);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("schoolLevelRelationChanged", function LoginComponent_ng_template_42_ng_container_10_Template_skr_select_school_level_relation_authless_v2_schoolLevelRelationChanged_23_listener($event) { const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r114); const studentIdx_r96 = restoredCtx.index; const ctx_r113 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2); return ctx_r113.onChangeStudentSchoolLevelAndLocation(studentIdx_r96, $event); });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](24, "div", 134);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](25, "skr-select-batch-authless", 140);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("batchChanged", function LoginComponent_ng_template_42_ng_container_10_Template_skr_select_batch_authless_batchChanged_25_listener($event) { const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r114); const studentIdx_r96 = restoredCtx.index; const ctx_r115 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2); return ctx_r115.onChangeStudentBatch(studentIdx_r96, $event); })("batches", function LoginComponent_ng_template_42_ng_container_10_Template_skr_select_batch_authless_batches_25_listener($event) { const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r114); const studentIdx_r96 = restoredCtx.index; const ctx_r116 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2); return ctx_r116.onGetBatches(studentIdx_r96, $event); });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](26, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](27, LoginComponent_ng_template_42_ng_container_10_ng_container_27_Template, 2, 1, "ng-container", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](28, LoginComponent_ng_template_42_ng_container_10_div_28_Template, 4, 4, "div", 141);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](29, "div", 142);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](30, "div", 136);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](31, "label", 137);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](32, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](33, "Nama Lengkap Siswa");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](34, "span", 138);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](35, "*");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](36, "br");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](37, "label", 137);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](38, "i");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](39, "Student Full Name");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](40, "span", 138);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](41, "*");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](42, "input", 143);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("input", function LoginComponent_ng_template_42_ng_container_10_Template_input_input_42_listener() { const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r114); const studentIdx_r96 = restoredCtx.index; const ctx_r117 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2); return ctx_r117.onInputStudentCandidateName(studentIdx_r96, ctx_r117.onGetStudent().at(0).get("candidate_name").value); });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](43, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](44, LoginComponent_ng_template_42_ng_container_10_ng_container_44_Template, 2, 1, "ng-container", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const studentIdx_r96 = ctx.index;
    const ctx_r91 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("formGroupName", studentIdx_r96);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"]("Informasi Registrasi Kandidat ", studentIdx_r96 + 1, "");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"]("Candidate Registration Information ", studentIdx_r96 + 1, "");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](15);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("setTimer", 100)("schoolLevelId", ctx_r91.onGetStudent().at(studentIdx_r96).get("enroll_school_level_id").value)("schoolLocationId", ctx_r91.onGetStudent().at(studentIdx_r96).get("enroll_school_location_id").value)("tenantUuid", ctx_r91.hostname.tenant_uuid);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("setTimer", 100)("batchId", ctx_r91.onGetStudent().at(studentIdx_r96).get("batch_id").value)("schoolLevelId", ctx_r91.onGetStudent().at(studentIdx_r96).get("enroll_school_level_id").value)("schoolLocationId", ctx_r91.onGetStudent().at(studentIdx_r96).get("enroll_school_location_id").value)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](26, 20, "other.menu_admission.test_schedule.add.all_registration_batch"))("status", "External")("isDisabled", !ctx_r91.onGetStudent().at(studentIdx_r96).get("enroll_school_level_id").value)("tenantUuid", ctx_r91.hostname.tenant_uuid)("filterStartEndDatetime", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r91.onGetStudent().at(studentIdx_r96).get("batch_id").touched && ctx_r91.onGetStudent().at(studentIdx_r96).get("batch_id").invalid);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r91.onGetStudent().at(studentIdx_r96).get("batch_id").value);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](14);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](43, 22, "other.menu_admission.candidate.add.external.student_profile.input_student_full_name"));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r91.onGetStudent().at(studentIdx_r96).get("candidate_name").touched && ctx_r91.onGetStudent().at(studentIdx_r96).get("candidate_name").invalid);
} }
function LoginComponent_ng_template_42_ng_container_18_ng_container_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "span", 78);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](2, "Captcha error");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
} }
function LoginComponent_ng_template_42_ng_container_18_ng_container_2_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](1, "div", 79);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r119 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("innerHTML", ctx_r119.captcha.svg, _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵsanitizeHtml"]);
} }
function LoginComponent_ng_template_42_ng_container_18_Template(rf, ctx) { if (rf & 1) {
    const _r121 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](1, LoginComponent_ng_template_42_ng_container_18_ng_container_1_Template, 3, 0, "ng-container", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](2, LoginComponent_ng_template_42_ng_container_18_ng_container_2_Template, 2, 1, "ng-container", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](3, "span", 77);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function LoginComponent_ng_template_42_ng_container_18_Template_span_click_3_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r121); const ctx_r120 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2); return ctx_r120.captchaRefresh(); });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](4, " Refresh captcha ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r92 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", !ctx_r92.captcha.svg);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r92.captcha.svg);
} }
function LoginComponent_ng_template_42_ng_container_23_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "span", 80);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](2, "Please type the CAPTCHA that you see above.");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
} }
function LoginComponent_ng_template_42_ng_container_24_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "span", 69);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](2, " Captcha is required ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
} }
function LoginComponent_ng_template_42_Template(rf, ctx) { if (rf & 1) {
    const _r123 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div", 96);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "div", 97);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](2, "span", 119);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](3, "Candidates Detail");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](4, "button", 120);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function LoginComponent_ng_template_42_Template_button_click_4_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r123); const ctx_r122 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](); return ctx_r122.closePopUp("input_candidates"); });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](5, "span", 99);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](6, "\u00D7");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](7, "div", 100);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](8, "form", 121);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](9, "div", 122);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](10, LoginComponent_ng_template_42_ng_container_10_Template, 45, 24, "ng-container", 123);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](11, "div", 124);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](12, "div", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](13, "div", 125);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](14, "div", 126);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](15, "div", 127);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](16, "nb-card", 73);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](17, "nb-card-body");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](18, LoginComponent_ng_template_42_ng_container_18_Template, 5, 2, "ng-container", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](19, "div", 128);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](20, "label", 129);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](21, "Captcha");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](22, "input", 130);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](23, LoginComponent_ng_template_42_ng_container_23_Template, 3, 0, "ng-container", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](24, LoginComponent_ng_template_42_ng_container_24_Template, 3, 0, "ng-container", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](25, "div", 131);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](26, "button", 132);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function LoginComponent_ng_template_42_Template_button_click_26_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r123); const ctx_r124 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](); return ctx_r124.onSubmitRegister(); });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](27, " SUBMIT ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r16 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("disabled", ctx_r16.loading.register);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("formGroup", ctx_r16.studentForm);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngForOf", ctx_r16.onGetStudent().controls);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("formGroup", ctx_r16.formRegister);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("nbSpinner", ctx_r16.loading.captcha);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", !ctx_r16.loading.captcha);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("autocomplete", "off")("ngClass", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpureFunction1"](12, _c6, !ctx_r16.formRegister.get("captcha").value && ctx_r16.formRegister.get("captcha").touched));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r16.formRegister.get("captcha").untouched);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", !ctx_r16.formRegister.get("captcha").value && ctx_r16.formRegister.get("captcha").touched);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("disabled", ctx_r16.loading.register || ctx_r16.formRegister.invalid || ctx_r16.studentForm.invalid || !ctx_r16.formRegister.get("captcha").value)("nbSpinner", ctx_r16.loading.register);
} }
const _c7 = function () { return { length: 6, isPasswordInput: true, disableAutoFocus: false }; };
function LoginComponent_ng_template_44_Template(rf, ctx) { if (rf & 1) {
    const _r128 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "form", 146);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("ngSubmit", function LoginComponent_ng_template_44_Template_form_ngSubmit_0_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r128); const ctx_r127 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](); return ctx_r127.onVerifySecret(); });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "div", 97);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](2, "div", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](3, "div", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](4, "h5", 147);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](7, "div", 100);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](8, "div", 148);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](9, "div", 149);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](10, "ng-otp-input", 150);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("onInputChange", function LoginComponent_ng_template_44_Template_ng_otp_input_onInputChange_10_listener($event) { _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r128); const ctx_r129 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](); return ctx_r129.onOtpChange($event); });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](11, "div", 131);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](12, "button", 151);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](13, " Login ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r18 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"]("Enter Your ", ctx_r18.mfa, "");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("config", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpureFunction0"](4, _c7));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("disabled", !ctx_r18.token || ctx_r18.token.length !== 6 || ctx_r18.loading.mfa)("nbSpinner", ctx_r18.loading.mfa);
} }
function LoginComponent_ng_template_46_ng_container_8_ng_container_5_ng_container_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "span", 78);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](2, "Email is required!");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
} }
function LoginComponent_ng_template_46_ng_container_8_ng_container_5_ng_container_2_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "span", 78);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](2, "Email is invalid!");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
} }
function LoginComponent_ng_template_46_ng_container_8_ng_container_5_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](1, LoginComponent_ng_template_46_ng_container_8_ng_container_5_ng_container_1_Template, 3, 0, "ng-container", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](2, LoginComponent_ng_template_46_ng_container_8_ng_container_5_ng_container_2_Template, 3, 0, "ng-container", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r135 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r135.formResetPasswordRequest.get("email").errors["required"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r135.formResetPasswordRequest.get("email").errors["email"]);
} }
function LoginComponent_ng_template_46_ng_container_8_Template(rf, ctx) { if (rf & 1) {
    const _r139 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "div", 154);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](2, "div", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](3, "div", 134);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](4, "input", 155);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](5, LoginComponent_ng_template_46_ng_container_8_ng_container_5_Template, 3, 2, "ng-container", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](6, "div", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](7, "button", 156);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function LoginComponent_ng_template_46_ng_container_8_Template_button_click_7_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r139); const ctx_r138 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2); return ctx_r138.onClickResetPasswordRequest(); });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](8, " Reset Password ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r131 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("formGroup", ctx_r131.formResetPasswordRequest);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r131.formResetPasswordRequest.get("email").invalid && ctx_r131.formResetPasswordRequest.get("email").touched);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("disabled", ctx_r131.loading.reset_password_request || ctx_r131.formResetPasswordRequest.invalid)("nbSpinner", ctx_r131.loading.reset_password_request);
} }
function LoginComponent_ng_template_46_ng_container_9_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "div", 154);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](2, "div", 157);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](3, " If the email you've entered exists, we've sent a password reset link to your email. Please check your inbox or spam folder. ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r132 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("formGroup", ctx_r132.formResetPasswordRequest);
} }
function LoginComponent_ng_template_46_ng_container_13_Template(rf, ctx) { if (rf & 1) {
    const _r141 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](2, " Already have an account?\u00A0 ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](3, "span", 63);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function LoginComponent_ng_template_46_ng_container_13_Template_span_click_3_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r141); const ctx_r140 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2); return ctx_r140.closePopUp("reset_password_request"); });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](4, "Login instead");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
} }
function LoginComponent_ng_template_46_ng_container_14_Template(rf, ctx) { if (rf & 1) {
    const _r143 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "div", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](2, "button", 158);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function LoginComponent_ng_template_46_ng_container_14_Template_button_click_2_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r143); const ctx_r142 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2); return ctx_r142.closePopUp("reset_password_request"); });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](3, " Back to Login Page ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
} }
function LoginComponent_ng_template_46_Template(rf, ctx) { if (rf & 1) {
    const _r145 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div", 96);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "div", 152);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](2, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](4, "button", 120);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function LoginComponent_ng_template_46_Template_button_click_4_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r145); const ctx_r144 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](); return ctx_r144.closePopUp("reset_password_request"); });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](5, "span", 99);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](6, "\u00D7");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](7, "div", 100);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](8, LoginComponent_ng_template_46_ng_container_8_Template, 9, 4, "ng-container", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](9, LoginComponent_ng_template_46_ng_container_9_Template, 4, 1, "ng-container", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](10, "div", 153);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](11, "div", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](12, "div", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](13, LoginComponent_ng_template_46_ng_container_13_Template, 5, 0, "ng-container", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](14, LoginComponent_ng_template_46_ng_container_14_Template, 4, 0, "ng-container", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r20 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](ctx_r20.successResetPasswordRequest ? "Request Reset Password Success" : "Reset Password");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("disabled", ctx_r20.loading.register);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", !ctx_r20.successResetPasswordRequest);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r20.successResetPasswordRequest);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", !ctx_r20.successResetPasswordRequest);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r20.successResetPasswordRequest);
} }
class LoginComponent {
    // wsMessages: Subscription;
    // webSocketServiceOnOpen: Subscription;
    constructor(ref, sanitizer, router, route, tenantService, authService, configService, toastr, modal, translate, title, localStorageService, admissionService) {
        var _a, _b;
        this.ref = ref;
        this.sanitizer = sanitizer;
        this.router = router;
        this.route = route;
        this.tenantService = tenantService;
        this.authService = authService;
        this.configService = configService;
        this.toastr = toastr;
        this.modal = modal;
        this.translate = translate;
        this.title = title;
        this.localStorageService = localStorageService;
        this.admissionService = admissionService;
        this.accountNotVerifiedMessage = 'Account not verified yet, please check and verify your email!';
        this.publicLoginFailureMessages = new Set([
            'User Not Found',
            'User Not Authorized',
            'User Expired',
            this.accountNotVerifiedMessage,
            'Password Invalid',
            'Captcha Invalid',
            'Captcha Timeout',
            'Invalid Credential!',
            'Password doesn\'t match!',
        ]);
        /** Exposed for template — local dummy login mode */
        this.isLocalDummy = !!_environments_environment__WEBPACK_IMPORTED_MODULE_0__.environment.local;
        this.dummyUsername = ((_a = _environments_environment__WEBPACK_IMPORTED_MODULE_0__.environment.dummyAuth) === null || _a === void 0 ? void 0 : _a.username) || 'admin';
        this.dummyPassword = ((_b = _environments_environment__WEBPACK_IMPORTED_MODULE_0__.environment.dummyAuth) === null || _b === void 0 ? void 0 : _b.password) || 'admin';
        this.logoUrl = 'https://files.sokrates.co.id/sokrates.png';
        this.enableRegisterPpdb = false;
        this.hostname = {
            tenant_uuid: null,
            name: null,
            fqdn: null,
            custom_url_name: null,
            setting: {
                logo: null,
            },
            is_deleted: false,
        };
        this.loading = {
            full: false,
            init: true,
            hostname_check: false,
            captcha: false,
            login: false,
            register: false,
            school: false,
            batch: false,
            mfa: false,
            validate_captcha: false,
            reset_password_request: false,
            resend_verification: false,
        };
        this.page = {
            hostname: true,
            login: false,
        };
        this.pageHostname = {
            show_fqdn: false,
            fqdn: null,
            message: null,
        };
        this.pageLogin = {
            message: null,
            password_shown: false,
        };
        this.pageRegister = {
            message: null,
            password_shown: false,
        };
        this.captcha = {
            svg: null,
            key: null,
        };
        this.mfa = null;
        this.type = 'password';
        this.token = null;
        this.subscription = {
            loading_full: null,
            schools: null,
            batches: null,
            register: null,
            validate_captcha: null,
            reset_password_request: null,
            resend_verification: null,
        };
        this.isFlipped = false;
        this.itemsBatchesFiltered = null;
        this.isDisabled = true;
        this.isRegistrationPaymentFirstStep = false;
        this.modalRef = null;
        this.popUpMessage = null;
        this.delayTime = 0;
        this.resendVerificationCooldown = 0;
        this.resendVerificationMessage = null;
        this.resendVerificationError = null;
        this.resendVerificationPayload = null;
        this.yearLevels = [];
        this.yearLevelsFiltered = [];
        this.yearLevelsLoading = [];
        this.selectedYearLevel = null;
        this.batches = [];
        this.emailExists = false;
        this.successResetPasswordRequest = false;
    }
    ngOnInit() {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_12__.__awaiter)(this, void 0, void 0, function* () {
            this.title.setTitle('Sokrates | Admission');
            this.initFormLogin();
            this.initFormRegister();
            this.initStudentForm();
            this.initFormResetPasswordRequest();
            this.setupRegistrationNormalization();
            this.configService.initTheme();
            this.hostnameLookup();
            this.captchaRefresh();
            this.interval = setInterval(() => {
                this.captchaRefresh();
            }, 300000); // dalam milisecond: ke menit jadinya 300000/60000 = 5 menit
            // await this.startWebSocket();
            this.subscription.loading_full = this.authService.loadingFull.subscribe((res) => {
                this.loading.full = res;
                if (!this.loading.full) {
                    this.router.navigate(['/']);
                }
                this.ref.markForCheck();
            });
            this.authService.interceptAutoLogin();
            // Validasi kalau keluar dari login dan websocket masih aktif,
            // Segera di disconnect biar ga nyangkut
            // console.log('lewatin subscription loading full');
            // console.log('this.webSocketService', this.webSocketService);
            // console.log('this.webSocketService.readyState()', this.webSocketService.readyState());
            // if (this.webSocketService && this.webSocketService.readyState() === 1) {
            //   console.log('Disconnect and reconnect');
            //   this.webSocketService.close();
            // }
        });
    }
    // async startWebSocket() {
    //   console.log('this.webSocketService.readyState()', this.webSocketService.readyState());
    //   if (this.webSocketService.readyState() === WebSocket.OPEN) {
    //     this.webSocketService.close();
    //   }
    //   await this.webSocketService.connect();
    //   this.webSocketServiceOnOpen = this.webSocketService.onOpen
    //     .subscribe(async _ => {
    //       if (this.webSocketService.readyState() === WebSocket.OPEN) {
    //         console.log('CONNECTED OPEN');
    //         await this.sendWSMessage('CONNECTED OPEN');
    //         setTimeout(async () => {
    //           await this.sendWSMessage('CONNECTED TIMEOUT OPEN');
    //         }, 1500);
    //         // await this.lmsDestroyOtherConnection();
    //       }
    //     });
    //   this.webSocketService.onMessage
    //     .subscribe(data => {
    //       console.log('data', data);
    //     });
    // }
    // sendWSMessage(message: any) {
    //   return new Promise<void>(async (resolve, reject) => {
    //     try {
    //       const response = await this.webSocketService.send(message);
    //       // if (response && response === 3) {
    //       //   // Jika status disconnected, selalu atur untuk coba connect ulang ke websocket
    //       //   // in case kalo websocketnya udah nyala
    //       //   await this.startWebSocket();
    //       // }
    //       console.log('Data sent successfully:', message);
    //       resolve(); // Mengembalikan promise dengan status berhasil
    //     } catch (error) {
    //       console.error('Error sending data:', error);
    //       reject(error); // Mengembalikan promise dengan status error
    //     }
    //   });
    // }
    checkEmailExists() {
        const emailControl = this.formRegister.get('email');
        // Hanya jalankan pengecekan jika email valid
        if (emailControl.valid) {
            this.authService.checkEmailExists(emailControl.value).subscribe((res) => {
                if (res.status) {
                    this.emailExists = res.data;
                    this.ref.detectChanges();
                }
                else {
                    this.emailExists = false;
                    this.toastr.danger(res.message);
                    this.ref.detectChanges();
                }
            });
        }
        else {
            this.emailExists = false;
            this.ref.detectChanges();
        }
    }
    ngOnDestroy() {
        if (this.subscription.loading_full) {
            this.subscription.loading_full.unsubscribe();
        }
        if (this.subscription.resend_verification) {
            this.subscription.resend_verification.unsubscribe();
        }
        if (this.resendVerificationInterval) {
            clearInterval(this.resendVerificationInterval);
        }
        // if (this.wsMessages) {
        //   this.wsMessages.unsubscribe();
        // }
        // if (this.webSocketServiceOnOpen) {
        //   this.webSocketServiceOnOpen.unsubscribe();
        // }
        // this.webSocketService.close();
    }
    selectPage(page) {
        for (const page_ in this.page) {
            if (page !== page_) {
                this.page[page_] = false;
            }
        }
        this.page[page] = true;
        if (this.page.login) {
            this.captchaRefresh();
        }
    }
    fillDummyLoginForm() {
        if (!this.formLogin) {
            return;
        }
        this.formLogin.setValue({
            username: this.dummyUsername,
            password: this.dummyPassword,
            captcha: 'DUMY',
        });
        this.formLogin.markAsPristine();
        this.formLogin.markAsUntouched();
        this.captcha.key = 'local-dummy-captcha';
        this.captcha.svg = this.sanitizer.bypassSecurityTrustHtml('<svg xmlns="http://www.w3.org/2000/svg" width="120" height="40"><text x="10" y="28" font-size="20">DUMY</text></svg>');
    }
    applyDummyTenant() {
        const dummy = _environments_environment__WEBPACK_IMPORTED_MODULE_0__.environment.dummyAuth;
        this.hostname = {
            tenant_uuid: dummy.tenantUuid,
            name: dummy.tenantName,
            fqdn: 'localhost',
            custom_url_name: 'local-dummy',
            setting: { logo: null },
            is_deleted: false,
        };
        this.enableRegisterPpdb = true;
        this.configService.initTenant(this.hostname);
        this.configService.initTheme();
        this.configService.setClientHostname('localhost');
        this.selectPage('login');
        this.fillDummyLoginForm();
        this.title.setTitle(`${this.hostname.name} | Admission`);
        this.pageLogin.message = `Dummy login: ${dummy.username} / ${dummy.password}`;
    }
    hostnameLookup() {
        if (_environments_environment__WEBPACK_IMPORTED_MODULE_0__.environment.local) {
            this.applyDummyTenant();
            this.loading.init = false;
            this.ref.detectChanges();
            return;
        }
        const origin = location.origin;
        this.tenantService.lookup(origin).subscribe((res) => {
            var _a, _b;
            if (res.status) {
                this.hostname = res.data;
                if (this.hostname.is_deleted) {
                    this.router.navigate(['/inactive-tenant'], { relativeTo: this.route });
                }
                if (this.hostname.custom_url_name) {
                    this.registerPPDB = this.hostname.custom_url_name;
                }
                // cek di config apakah client.url itu null atau tidak
                const clientUrl = this.configService.getConfig('client.url');
                // tslint:disable-next-line:no-console
                // console.log('this.hostname', this.hostname);
                // tslint:disable-next-line:no-console
                // console.log('clientUrl', clientUrl);
                if (!clientUrl) {
                    let cleanHostname = this.hostname.fqdn.replace(/^https?:\/\//, '');
                    // validasi khusus tenant pnk yang prod
                    if (this.hostname.fqdn.includes('pelita') &&
                        this.hostname.fqdn.includes('nusantara') &&
                        this.hostname.fqdn.includes('kasih') &&
                        this.hostname.fqdn.includes('sokrates.co.id')) {
                        let splitFqdn = this.hostname.fqdn.split('.');
                        splitFqdn.splice(0, 1);
                        splitFqdn = splitFqdn.join('.');
                        cleanHostname = `pelita-nusantara-kasih.${splitFqdn}`;
                    }
                    this.configService.setClientHostname(cleanHostname);
                    if (cleanHostname.includes('admission')) {
                        cleanHostname = cleanHostname.replace('admission', 'api');
                    }
                    // sebelum set config client url, pastikan untuk tambahin port 4430
                    if (cleanHostname.includes('sokrates.xyz')) {
                        cleanHostname += ':4430';
                    }
                    if ((cleanHostname.includes('sokrates.xyz') || cleanHostname.includes('sokrates.co.id')) &&
                        !cleanHostname.includes('https')) {
                        cleanHostname = 'https:://'.concat(cleanHostname);
                    }
                    this.configService.setClientUrl(cleanHostname, true);
                }
                this.logoUrl = this.configService.initLogo(this.hostname.tenant_uuid, (_b = (_a = this.hostname) === null || _a === void 0 ? void 0 : _a.setting) === null || _b === void 0 ? void 0 : _b.logo);
                this.enableRegisterPpdb = true;
                this.configService.initTenant(res.data);
                this.configService.initTheme();
                this.selectPage('login');
                this.title.setTitle(`${this.hostname.name} | Admission`);
            }
            this.loading.init = false;
            this.ref.detectChanges();
        }, (err) => {
            this.loading.init = false;
            this.ref.detectChanges();
        });
    }
    hostnameCheck() {
        this.pageHostname.message = null;
        this.loading.hostname_check = true;
        if (_environments_environment__WEBPACK_IMPORTED_MODULE_0__.environment.local) {
            const fqdn = (this.pageHostname.fqdn || '').toLowerCase().trim();
            if (!fqdn || fqdn === 'local' || fqdn === 'dummy' || fqdn === 'localhost') {
                this.applyDummyTenant();
                this.loading.hostname_check = false;
                this.ref.detectChanges();
                return;
            }
        }
        this.tenantService.check(this.pageHostname.fqdn).subscribe((res) => {
            var _a, _b;
            if (res.status) {
                this.hostname = res.data;
                this.logoUrl = this.configService.initLogo(this.hostname.tenant_uuid, (_b = (_a = this.hostname) === null || _a === void 0 ? void 0 : _a.setting) === null || _b === void 0 ? void 0 : _b.logo);
                if (this.hostname.custom_url_name) {
                    this.registerPPDB = this.hostname.custom_url_name;
                }
                this.enableRegisterPpdb = true;
                this.configService.initTenant(res.data);
                this.configService.initTheme();
                this.selectPage('login');
                this.title.setTitle(`${this.hostname.name} | Admission`);
            }
            else {
                this.pageHostname.message = res.message;
            }
            this.loading.hostname_check = false;
            this.ref.detectChanges();
        }, (err) => {
            this.loading.hostname_check = false;
            this.ref.detectChanges();
        });
    }
    captchaRefresh() {
        if (_environments_environment__WEBPACK_IMPORTED_MODULE_0__.environment.local) {
            this.fillDummyLoginForm();
            this.loading.captcha = false;
            this.ref.detectChanges();
            return;
        }
        this.loading.captcha = true;
        this.captcha.key = null;
        this.captcha.svg = null;
        this.formLogin.get('captcha').reset(null);
        this.formLogin.get('captcha').markAsUntouched();
        this.formRegister.get('captcha').reset(null);
        this.formRegister.get('captcha').markAsUntouched();
        this.authService.captcha().subscribe((res) => {
            if (res.status && !!res.data) {
                this.captcha.key = res.data.key;
                this.captcha.svg = this.sanitizer.bypassSecurityTrustHtml(res.data.svg);
            }
            else {
                this.captcha.svg = null;
            }
            this.loading.captcha = false;
            this.ref.detectChanges();
        }, (err) => {
            this.loading.captcha = false;
            this.captcha.svg = null;
            this.ref.detectChanges();
        });
    }
    saveLoginInfoToLocalStorage(data) {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_12__.__awaiter)(this, void 0, void 0, function* () {
            this.localStorageService.setItem('auth.user.access', data.access).subscribe((response) => { }, (error) => {
                this.toastr.danger(error);
            });
            this.localStorageService.setItem('auth.user.permissions', data.permissions).subscribe((response) => { }, (error) => {
                this.toastr.danger(error);
            });
            this.localStorageService.setItem('auth.user.permission_roles', data.permissions_roles).subscribe((response) => { }, (error) => {
                this.toastr.danger(error);
            });
            this.localStorageService.setItem('auth.user.roles', data.roles).subscribe((response) => { }, (error) => {
                this.toastr.danger(error);
            });
            this.localStorageService.setItem('auth.user.token', data.token).subscribe((response) => { }, (error) => {
                this.toastr.danger(error);
            });
            this.localStorageService.setItem('auth.user.token_next', data.token_next).subscribe((response) => { }, (error) => {
                this.toastr.danger(error);
            });
            this.localStorageService.setItem('auth.user.info', data.user).subscribe((response) => { }, (error) => {
                this.toastr.danger(error);
            });
        });
    }
    buildDummyLoginData() {
        const dummy = _environments_environment__WEBPACK_IMPORTED_MODULE_0__.environment.dummyAuth;
        const expiresIn = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();
        return {
            access: [],
            permissions: ['*'],
            permissions_roles: [],
            roles: [_core_data_roles__WEBPACK_IMPORTED_MODULE_3__.ROLE.admin, _core_data_roles__WEBPACK_IMPORTED_MODULE_3__.ROLE.superadmin],
            token: {
                token: dummy.token,
                access_token: dummy.token,
                expires_in: expiresIn,
            },
            token_next: dummy.token,
            user: {
                user_id: 1,
                username: dummy.username,
                email: 'admin@local.dev',
                name: 'Local Admin',
                tenant_uuid: dummy.tenantUuid,
                blocked: false,
                canceled: false,
                student_ids: [],
            },
            setting: { lang: 'id' },
            products: [],
            sokrates_multitenant: {
                url: 'localhost',
                tenant_uuid: dummy.tenantUuid,
                name: dummy.tenantName,
            },
        };
    }
    loginWithDummy() {
        this.loading.login = true;
        const data = this.buildDummyLoginData();
        // Mirror token to browser localStorage so DummyApiInterceptor can detect session
        // without injecting AuthService (avoids circular HTTP_INTERCEPTORS DI).
        try {
            localStorage.setItem('auth.token', _environments_environment__WEBPACK_IMPORTED_MODULE_0__.environment.dummyAuth.token);
        }
        catch (e) { }
        this.saveLoginInfoToLocalStorage(data);
        this.authService.loginSelect(data, true).subscribe({
            next: () => {
                this.loading.login = false;
                this.ref.detectChanges();
                this.router.navigateByUrl('/pages').catch((err) => {
                    console.error('dummy login navigate failed', err);
                    this.pageLogin.message = 'Dummy login failed to open /pages';
                    this.ref.detectChanges();
                });
            },
            error: (err) => {
                console.error('dummy loginSelect failed', err);
                this.loading.login = false;
                this.pageLogin.message = 'Dummy login failed';
                this.ref.detectChanges();
            },
        });
    }
    login() {
        if (this.formLogin.invalid || this.loading.login) {
            return;
        }
        if (!_environments_environment__WEBPACK_IMPORTED_MODULE_0__.environment.local && !this.captcha.key) {
            this.captchaRefresh();
            return;
        }
        const username = (this.formLogin.get('username').value || '').trim();
        const password = this.formLogin.get('password').value;
        if (_environments_environment__WEBPACK_IMPORTED_MODULE_0__.environment.local &&
            username === _environments_environment__WEBPACK_IMPORTED_MODULE_0__.environment.dummyAuth.username &&
            password === _environments_environment__WEBPACK_IMPORTED_MODULE_0__.environment.dummyAuth.password) {
            this.loginWithDummy();
            return;
        }
        this.loading.login = true;
        const data = {
            username,
            password,
            captcha: (this.formLogin.get('captcha').value || '').toUpperCase(),
            tenantUuid: this.hostname.tenant_uuid,
            key: this.captcha.key,
        };
        this.resendVerificationPayload = {
            username: data.username,
            password: data.password,
            tenantUuid: data.tenantUuid,
        };
        this.authService.login(data).subscribe((res) => (0,tslib__WEBPACK_IMPORTED_MODULE_12__.__awaiter)(this, void 0, void 0, function* () {
            var _a, _b, _c, _d;
            if (res.status) {
                if (((_b = (_a = res.data) === null || _a === void 0 ? void 0 : _a.data) === null || _b === void 0 ? void 0 : _b.mfa) && ((_d = (_c = res.data) === null || _c === void 0 ? void 0 : _c.data) === null || _d === void 0 ? void 0 : _d.mfa) !== 'none') {
                    this.mfa = res.data.data.mfa.toUpperCase();
                    this.loading.mfa = false;
                    this.modalRef = this.modal
                        .open(this.modalTemplateVerifyMFA, {
                        ariaLabelledBy: 'modal-basic-title',
                        keyboard: false,
                        backdrop: 'static',
                        size: 'lg',
                    })
                        .result.then((result) => {
                        // this.closeResult = `Closed with: ${result}`;
                    }, (reason) => {
                        // this.closeResult = `Dismissed ${this.getDismissReason(reason)}`;
                    });
                }
                else {
                    const user = res.data.user;
                    if (this.hostname.tenant_uuid !== user.tenant_uuid) {
                        this.pageLogin.message = 'User Not Authorized !';
                        this.formLogin.markAsUntouched();
                    }
                    else if (user.blocked === true || user.canceled === true) {
                        this.popUpMessage = user.blocked ? 'Account is Blocked' : 'Candidate Registration is Canceled';
                        this.accountBlockedPopUp();
                    }
                    else {
                        this.getTenantProducts(res.data);
                    }
                }
            }
            else {
                const message = this.getLoginFailureMessage(res);
                this.pageLogin.message = message;
                this.formLogin.markAsUntouched();
                this.loading.login = false;
                if (this.isAccountNotVerifiedResponse(message)) {
                    this.accountNotVerifiedPopUp();
                }
                else {
                    this.captchaRefresh();
                }
            }
            if (res.status && res.data) {
                yield this.saveLoginInfoToLocalStorage(res.data);
            }
            this.loading.login = false;
            this.ref.detectChanges();
        }), (err) => {
            this.loading.login = false;
            this.pageLogin.message = this.getLoginFailureMessage(err);
            this.ref.detectChanges();
            this.formLogin.markAsUntouched();
            this.captchaRefresh();
        });
    }
    getLoginFailureMessage(response) {
        var _a, _b;
        const message = (response === null || response === void 0 ? void 0 : response.message) || ((_a = response === null || response === void 0 ? void 0 : response.error) === null || _a === void 0 ? void 0 : _a.message) || ((_b = response === null || response === void 0 ? void 0 : response.data) === null || _b === void 0 ? void 0 : _b.message);
        return this.publicLoginFailureMessages.has(message) ? message : 'Something went wrong';
    }
    isAccountNotVerifiedResponse(message) {
        return message === this.accountNotVerifiedMessage;
    }
    accountNotVerifiedPopUp() {
        this.resendVerificationMessage = null;
        this.resendVerificationError = null;
        this.modalRef = this.modal.open(this.modalAccountNotVerified, {
            size: 'md',
            // backdrop: 'static',
            keyboard: false,
            centered: true,
        });
    }
    resendVerificationEmail() {
        if (this.loading.resend_verification || this.resendVerificationCooldown > 0 || !this.resendVerificationPayload) {
            return;
        }
        if (this.subscription.resend_verification) {
            this.subscription.resend_verification.unsubscribe();
        }
        this.loading.resend_verification = true;
        this.resendVerificationMessage = null;
        this.resendVerificationError = null;
        this.subscription.resend_verification = this.authService
            .resendAdmissionVerificationEmail(this.resendVerificationPayload)
            .subscribe((res) => {
            this.loading.resend_verification = false;
            if (res.status) {
                this.resendVerificationMessage = 'Verification email sent. Please check your inbox.';
                this.startResendVerificationCooldown();
            }
            else {
                this.resendVerificationError = this.getResendVerificationErrorMessage(res.message);
            }
            this.ref.detectChanges();
        }, (err) => {
            var _a;
            this.loading.resend_verification = false;
            this.resendVerificationError = this.getResendVerificationErrorMessage(((_a = err === null || err === void 0 ? void 0 : err.error) === null || _a === void 0 ? void 0 : _a.message) || (err === null || err === void 0 ? void 0 : err.message));
            this.ref.detectChanges();
        });
    }
    startResendVerificationCooldown() {
        this.resendVerificationCooldown = 60;
        if (this.resendVerificationInterval) {
            clearInterval(this.resendVerificationInterval);
        }
        this.resendVerificationInterval = setInterval(() => {
            this.resendVerificationCooldown -= 1;
            if (this.resendVerificationCooldown <= 0) {
                this.resendVerificationCooldown = 0;
                clearInterval(this.resendVerificationInterval);
                this.resendVerificationInterval = null;
            }
            this.ref.detectChanges();
        }, 1000);
    }
    getResendVerificationErrorMessage(message) {
        if (!message || message.toLowerCase().includes('captcha')) {
            return 'Unable to resend verification email. Please try again.';
        }
        return message;
    }
    accountBlockedPopUp() {
        this.modalRef = this.modal.open(this.modalPreview, {
            size: 'lg',
            backdrop: 'static',
            keyboard: false,
            centered: true,
        });
    }
    closePopUp(modal) {
        this.modal.dismissAll();
        if (modal === 'reset_password_request') {
            // kasih setTimeout biar pas animasi fade out ke atas itu smooth, ngga langsung berubah
            setTimeout(() => {
                this.isFlipped = false;
                this.successResetPasswordRequest = false;
            }, 500);
        }
    }
    getTenantProducts(data) {
        this.loading.login = true;
        this.tenantService.getTenantProducts(this.hostname.tenant_uuid).subscribe((res) => {
            var _a;
            if (res.status) {
                data.products = res.data;
                this.translate.use(((_a = data.setting) === null || _a === void 0 ? void 0 : _a.lang) ? data.setting.lang : 'id');
                // this.translate.setDefaultLang(data.setting?.lang ? data.setting.lang : 'id');
                this.authService.loginSelect(data, true).subscribe(() => {
                    // this.router.navigate([data.roles.includes('CANDIDATE') ? '/pages/admission/information/' : '/pages'], {
                    //   relativeTo: this.route,
                    // });
                    this.router.navigate([data.roles.includes('CANDIDATE') ? '/pages/admission/information-v2/' : '/pages'], {
                        relativeTo: this.route,
                    });
                });
            }
            else {
                this.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error);
            }
            this.loading.login = false;
            this.ref.detectChanges();
            this.formLogin.markAsUntouched();
        }, (err) => {
            this.loading.login = false;
            this.ref.detectChanges();
            this.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error);
            this.formLogin.markAsUntouched();
        });
    }
    onClickPPDB() {
        if (this.isFlipped === false) {
            this.isFlipped = true;
        }
        else if (this.isFlipped === true) {
            this.isFlipped = false;
        }
    }
    // onChangeSchoolLevelAndLocation(item: any) {
    //   this.formRegister.get('enroll_school_level_id').setValue(item ? item.school_level_id : null);
    //   this.formRegister.get('enroll_school_location_id').setValue(item ? item.school_location_id : null);
    //   if (item) {
    //     this.formRegister.get('batch_id').enable();
    //   } else {
    //     this.formRegister.get('batch_id').disable();
    //   }
    // }
    onChangeStudentSchoolLevelAndLocation(index, item) {
        this.onGetStudent().at(index).get('enroll_school_level_id').markAsTouched();
        this.onGetStudent()
            .at(index)
            .get('enroll_school_level_id')
            .setValue(item ? item.school_level_id : null);
        this.onGetStudent().at(index).get('enroll_school_location_id').markAsTouched();
        this.onGetStudent()
            .at(index)
            .get('enroll_school_location_id')
            .setValue(item ? item.school_location_id : null);
        // jangan lupa yang di formRegister itu diubah batchnya kalau yang diganti itu anak pertama
        // if (+index === 0) {
        //   this.formRegister.get('enroll_school_level_id').setValue(item ? item.school_level_id : null);
        //   this.formRegister.get('enroll_school_location_id').setValue(item ? item.school_location_id : null);
        // }
        if (item) {
            this.onGetStudent().at(index).get('batch_id').enable();
            this.onGetStudent().at(index).get('batch_id').setValue(null);
        }
        else {
            this.onGetStudent().at(index).get('batch_id').disable();
        }
    }
    onChangeStudentBatch(index, item) {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_12__.__awaiter)(this, void 0, void 0, function* () {
            this.onGetStudent().at(index).get('batch_id').markAsTouched();
            this.onGetStudent()
                .at(index)
                .get('batch_id')
                .setValue(item ? +item.batch_id : null);
            if (item) {
                const data = {
                    school_level_id: this.onGetStudent().at(index).get('enroll_school_level_id').value,
                    school_location_id: this.onGetStudent().at(index).get('enroll_school_location_id').value,
                    tenant_uuid: this.hostname.tenant_uuid,
                    batch_id: this.onGetStudent().at(index).get('batch_id').value,
                };
                try {
                    yield this.getFilteredYearLevels(data, index);
                }
                catch (error) {
                    console.error(error);
                    this.toastr.danger(error);
                }
                if (this.batches[index] && this.batches[index].length > 0) {
                    this.batches[index].forEach((batch) => (0,tslib__WEBPACK_IMPORTED_MODULE_12__.__awaiter)(this, void 0, void 0, function* () {
                        if (+batch.batch_id === +item.batch_id) {
                            if (batch.year_levels.length > 0) {
                                // kalo ada year levelnya, maka filter this.yearLevels[index] dengan batch.year_levels
                                // dimana hanya year_level_id yang sama dan status is_closed false
                                const filteredYearLevels = this.yearLevels[index].filter((yearLevel) => {
                                    return batch.year_levels.some((batchYearLevel) => +batchYearLevel.year_level_id === +yearLevel.year_level_id && batchYearLevel.is_closed === false);
                                });
                                this.yearLevelsFiltered[index] = filteredYearLevels;
                            }
                            else {
                                this.yearLevelsFiltered[index] = this.yearLevels[index];
                            }
                            // await this.startWebSocket();
                        }
                    }));
                }
                if (item.year_levels.length > 0) {
                    this.onGetStudent().at(index).get('enable_year_level_batch_quota').setValue(true);
                    this.onGetStudent().at(index).get('enroll_year_level_id').enable();
                    // selalu buat year levelnya jadi null
                    this.onGetStudent().at(index).get('enroll_year_level_id').setValue(null);
                }
                else {
                    this.onGetStudent().at(index).get('enable_year_level_batch_quota').setValue(false);
                    // this.onGetStudent().at(index).get('enroll_year_level_id').disable();
                }
            }
            else {
                this.onGetStudent().at(index).get('enable_year_level_batch_quota').setValue(false);
                this.onGetStudent().at(index).get('enroll_year_level_id').setValue(null);
            }
            this.ref.detectChanges();
        });
    }
    onYearLevelChange(index, event) {
        const studentForm = this.onGetStudent().at(index);
        this.onGetStudent().at(index).get('enroll_year_level_id').markAsTouched();
        if (event && event.year_level_batch_full) {
            sweetalert2__WEBPACK_IMPORTED_MODULE_2___default().fire({
                title: 'Year Level is Full',
                text: 'Please Select Another Year Level',
                icon: 'warning',
                confirmButtonColor: '#3085d6',
                confirmButtonText: 'OK',
                allowOutsideClick: false,
            })
                .then(() => {
                this.onGetStudent().at(index).get('enroll_year_level_id').setValue(null);
                this.ref.detectChanges();
            });
            return;
        }
        if (typeof event === 'undefined') {
            if (!studentForm.contains('selected_year_level_id')) {
                studentForm.addControl('selected_year_level_id', new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null));
            }
            studentForm.get('selected_year_level_id').setValue(null);
            studentForm.get('selected_year_level_id').disable();
            this.onGetStudent().at(index).get('enroll_year_level_id').setValue(null);
            this.onGetStudent().at(index).get('enroll_year_level_id').disable();
            this.ref.detectChanges();
        }
        else {
            if (studentForm) {
                if (!studentForm.contains('selected_year_level_id')) {
                    studentForm.addControl('selected_year_level_id', new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null));
                }
                studentForm.get('selected_year_level_id').enable();
                studentForm.get('selected_year_level_id').setValue(event.year_level_id);
                this.onGetStudent().at(index).get('enroll_year_level_id').enable();
                this.onGetStudent().at(index).get('enroll_year_level_id').setValue(event.year_level_id);
                this.ref.detectChanges();
            }
            else {
                console.error('Form siswa tidak ditemukan pada indeks:', index);
            }
        }
    }
    getFilteredYearLevels(data, index) {
        this.yearLevelsLoading[index] = true;
        return new Promise((resolve, reject) => {
            this.admissionService.getFilteredYearLevelsAuthless(data).subscribe((res) => {
                if (res.status) {
                    this.yearLevels[index] = res.data;
                    this.yearLevelsFiltered[index] = res.data;
                }
                else {
                    this.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error);
                }
                this.yearLevelsLoading[index] = false;
                this.ref.detectChanges();
                resolve();
            }, (err) => {
                console.error(err);
                this.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error);
                this.yearLevelsLoading[index] = false;
                this.ref.detectChanges();
                reject(err);
            });
        });
    }
    // onChangeBatch(item: any) {
    //   if (item) {
    //     if (item.batch_full === true) {
    //       swal.fire({
    //         title: 'Batch is Full',
    //         text: 'Please Select Another Batch',
    //         icon: 'warning',
    //         confirmButtonColor: '#3085d6',
    //         confirmButtonText: 'OK',
    //       });
    //     } else {
    //       this.formRegister.get('batch_id').setValue(item ? item.batch_id : null);
    //       // coba cek apakah batchnya punya step registration payment
    //       const registrationPaymentStepFound = item.registration_steps.find((registrationStep: any) => registrationStep.step_name === 'Registration Payment');
    //       if (registrationPaymentStepFound !== undefined) {
    //         if (+registrationPaymentStepFound.step_order === 1) {
    //           this.isRegistrationPaymentFirstStep = true;
    //           this.formRegister.get('total_child').enable();
    //         } else {
    //           this.isRegistrationPaymentFirstStep = false;
    //           this.formRegister.get('total_child').disable();
    //           // dikosongin aja
    //           this.onRemoveAllStudent();
    //         }
    //       } else {
    //         this.isRegistrationPaymentFirstStep = false;
    //         this.formRegister.get('total_child').disable();
    //         // dikosongin aja
    //         this.onRemoveAllStudent();
    //       }
    //     }
    //   } else {
    //     this.formRegister.get('batch_id').setValue(item ? item.batch_id : null);
    //     this.isRegistrationPaymentFirstStep = false;
    //     this.formRegister.get('total_child').disable();
    //     // dikosongin aja
    //     this.onRemoveAllStudent();
    //   }
    // }
    onGetBatches(index, item) {
        if (this.batches.length === 0) {
            this.batches.push(item);
        }
        else {
            // cek apakah batches pada index tersebut sudah ada atau belum
            if (!this.batches[index]) {
                this.batches.push(item);
            }
            else {
                this.batches[index] = item;
            }
        }
        this.ref.detectChanges();
    }
    onInputCandidateName(candidateName) {
        if (this.studentForm !== undefined && this.onGetStudent().length !== 0) {
            this.onGetStudent().at(0).get('candidate_name').setValue(candidateName);
        }
    }
    onInputStudentCandidateName(index, candidateName) {
        if (index === 0) {
            if (this.onGetStudent().length !== 0) {
                this.formRegister.get('candidate_name').setValue(candidateName);
            }
        }
    }
    initFormLogin() {
        const captchaValidators = _environments_environment__WEBPACK_IMPORTED_MODULE_0__.environment.local ? [] : [_angular_forms__WEBPACK_IMPORTED_MODULE_13__.Validators.required];
        this.formLogin = new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormGroup({
            username: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(_environments_environment__WEBPACK_IMPORTED_MODULE_0__.environment.local ? this.dummyUsername : null, [_angular_forms__WEBPACK_IMPORTED_MODULE_13__.Validators.required]),
            password: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(_environments_environment__WEBPACK_IMPORTED_MODULE_0__.environment.local ? this.dummyPassword : null, [_angular_forms__WEBPACK_IMPORTED_MODULE_13__.Validators.required]),
            captcha: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(_environments_environment__WEBPACK_IMPORTED_MODULE_0__.environment.local ? 'DUMY' : null, captchaValidators),
        });
    }
    initFormResetPasswordRequest() {
        this.formResetPasswordRequest = new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormGroup({
            email: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null, {
                validators: [_angular_forms__WEBPACK_IMPORTED_MODULE_13__.Validators.required, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.Validators.email],
                updateOn: 'change',
            }),
        });
    }
    initFormRegister() {
        this.formRegister = new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormGroup({
            candidate_name: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null, [
                _angular_forms__WEBPACK_IMPORTED_MODULE_13__.Validators.required,
                _angular_forms__WEBPACK_IMPORTED_MODULE_13__.Validators.pattern(/^[A-Z][a-z]+(?: [A-Z][a-z]+)+$/),
            ]),
            phone_number: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null, [
                _angular_forms__WEBPACK_IMPORTED_MODULE_13__.Validators.required,
                _angular_forms__WEBPACK_IMPORTED_MODULE_13__.Validators.pattern(/^(?:\+62|62|08)(\d{3,4}-?){2}\d{2,4}$/),
            ]),
            email: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null, {
                validators: [_angular_forms__WEBPACK_IMPORTED_MODULE_13__.Validators.required, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.Validators.pattern(/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/)],
                updateOn: 'change',
            }),
            password: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null, [_angular_forms__WEBPACK_IMPORTED_MODULE_13__.Validators.required, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.Validators.minLength(7)]),
            confirm_password: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null, [_angular_forms__WEBPACK_IMPORTED_MODULE_13__.Validators.required, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.Validators.minLength(7)]),
            // enroll_school_level_id: new FormControl(null, Validators.required),
            // enroll_school_location_id: new FormControl(null, Validators.required),
            // batch_id: new FormControl({ value: null, disabled: true }, Validators.required),
            total_child: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null, [_angular_forms__WEBPACK_IMPORTED_MODULE_13__.Validators.required, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.Validators.max(5), _angular_forms__WEBPACK_IMPORTED_MODULE_13__.Validators.min(1)]),
            captcha: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null),
        });
    }
    clearFormRegister() {
        this.formRegister.controls['candidate_name'].markAsUntouched();
        this.formRegister.controls['candidate_name'].setValue(null);
        this.formRegister.controls['phone_number'].markAsUntouched();
        this.formRegister.controls['phone_number'].setValue(null);
        this.formRegister.controls['email'].markAsUntouched();
        this.formRegister.controls['email'].setValue(null);
        this.formRegister.controls['password'].markAsUntouched();
        this.formRegister.controls['password'].setValue(null);
        this.formRegister.controls['confirm_password'].markAsUntouched();
        this.formRegister.controls['confirm_password'].setValue(null);
        // this.formRegister.controls['enroll_school_level_id'].markAsUntouched();
        // this.formRegister.controls['enroll_school_level_id'].setValue(null);
        // this.formRegister.controls['enroll_school_location_id'].markAsUntouched();
        // this.formRegister.controls['enroll_school_location_id'].setValue(null);
        // this.formRegister.controls['batch_id'].markAsUntouched();
        // this.formRegister.controls['batch_id'].setValue(null);
        this.formRegister.controls['total_child'].markAsUntouched();
        this.formRegister.controls['total_child'].setValue(null);
        this.formRegister.controls['captcha'].markAsUntouched();
        this.formRegister.controls['captcha'].setValue(null);
        this.emailExists = false;
    }
    setupRegistrationNormalization() {
        var _a, _b;
        // Email: always lowercase
        const emailCtrl = (_a = this.formRegister) === null || _a === void 0 ? void 0 : _a.get('email');
        if (emailCtrl) {
            emailCtrl.valueChanges.subscribe((value) => {
                if (value && typeof value === 'string') {
                    const lowered = value.toLowerCase();
                    if (value !== lowered) {
                        emailCtrl.setValue(lowered, { emitEvent: false });
                        this.ref.detectChanges();
                    }
                }
            });
        }
        // Name: if user types all lowercase or all uppercase, convert to Proper (title case).
        const nameCtrl = (_b = this.formRegister) === null || _b === void 0 ? void 0 : _b.get('candidate_name');
        if (nameCtrl) {
            nameCtrl.valueChanges.subscribe((value) => {
                if (value && typeof value === 'string') {
                    const trimmed = value.trim();
                    const lettersOnly = trimmed.replace(/\s+/g, ' ');
                    const isAllLower = lettersOnly === lettersOnly.toLowerCase() && /[a-z]/.test(lettersOnly);
                    const isAllUpper = lettersOnly === lettersOnly.toUpperCase() && /[A-Z]/.test(lettersOnly);
                    if (isAllLower || isAllUpper) {
                        const proper = lettersOnly
                            .split(' ')
                            .filter(Boolean)
                            .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
                            .join(' ');
                        if (proper !== value) {
                            nameCtrl.setValue(proper, { emitEvent: false });
                            this.ref.detectChanges();
                        }
                    }
                }
            });
        }
    }
    clearFormLogin() {
        this.formLogin.controls['username'].markAsUntouched();
        this.formLogin.controls['username'].setValue(null);
        this.formLogin.controls['password'].markAsUntouched();
        this.formLogin.controls['password'].setValue(null);
        this.formLogin.controls['captcha'].markAsUntouched();
        this.formLogin.controls['captcha'].setValue(null);
    }
    onOpenResetPasswordRequestPopUp() {
        this.modalRef = this.modal.open(this.resetPasswordRequest, {
            size: 'md',
            backdrop: 'static',
            keyboard: false,
            centered: true,
        });
    }
    // kebutuhan input candidate
    onOpenCandidatesPopUp() {
        this.initTotalStudent();
        this.modalRef = this.modal.open(this.inputCandidates, {
            size: 'xl',
            backdrop: 'static',
            keyboard: false,
            centered: true,
        });
    }
    initStudentForm() {
        this.studentForm = new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormGroup({
            students: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormArray([]),
        });
    }
    initTotalStudent() {
        this.onRemoveAllStudent();
        const remainingIndex = +this.formRegister.get('total_child').value;
        if (+this.formRegister.get('total_child').value !== null) {
            if (remainingIndex > 0) {
                for (let idx = 0; idx < +remainingIndex; idx++) {
                    this.onPushStudent();
                    // set supaya nama anak untuk anak pertama itu sama dengan yang sudha diinput sebelumnya
                    if (+idx === 0) {
                        this.onGetStudent().at(0).get('candidate_name').setValue(this.formRegister.get('candidate_name').value);
                        // this.onGetStudent().at(0).get('enroll_school_level_id').setValue(this.formRegister.get('enroll_school_level_id').value);
                        // this.onGetStudent().at(0).get('enroll_school_location_id').setValue(this.formRegister.get('enroll_school_location_id').value);
                        // this.onGetStudent().at(0).get('batch_id').setValue(this.formRegister.get('batch_id').value);
                    }
                }
            }
            else if (remainingIndex < 0) {
                this.onGetStudent().removeAt(+this.onGetStudent().length - 1);
            }
        }
    }
    onGetStudent() {
        return this.studentForm.get('students');
    }
    onPushStudent(student = null) {
        this.onGetStudent().push(this.onNewStudent(student));
    }
    onRemoveAllStudent() {
        while (this.onGetStudent().length !== 0) {
            this.onGetStudent().removeAt(0);
        }
    }
    onNewStudent(student = null) {
        return new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormGroup({
            enroll_school_level_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.Validators.required),
            enroll_school_location_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(student ? student.enroll_school_location_id : null, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.Validators.required),
            batch_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.Validators.required),
            enroll_year_level_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.Validators.required),
            enable_year_level_batch_quota: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(false),
            candidate_name: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.Validators.required),
            timer: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(100),
        });
    }
    onSubmitRegister() {
        if (this.subscription.validate_captcha) {
            this.subscription.validate_captcha.unsubscribe();
        }
        const value = Object.assign(Object.assign({}, this.formRegister.value), this.studentForm.value);
        this.loading.validate_captcha = true;
        this.subscription.validate_captcha = this.authService
            // .registerPpdb({
            .validateCaptcha({
            key: this.captcha.key,
            tenant_uuid: this.hostname.tenant_uuid,
            captcha: this.formRegister.get('captcha').value.toUpperCase(),
        })
            .subscribe((res) => (0,tslib__WEBPACK_IMPORTED_MODULE_12__.__awaiter)(this, void 0, void 0, function* () {
            if (res.status === true) {
                this.loading.validate_captcha = false;
                this.ref.detectChanges();
                // jalanin proses registrasinya
                this.registrationProcess(value);
            }
            else {
                sweetalert2__WEBPACK_IMPORTED_MODULE_2___default().fire({
                    title: _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error,
                    html: `<div>${res.message}</div>`,
                    icon: 'error',
                    confirmButtonColor: '#3085d6',
                    allowOutsideClick: false,
                    allowEscapeKey: false,
                });
                this.loading.validate_captcha = false;
                this.ref.detectChanges();
                this.formRegister.markAsUntouched();
                this.captchaRefresh();
            }
        }), (err) => {
            // tslint:disable-next-line:no-console
            // console.log('err', err);
            sweetalert2__WEBPACK_IMPORTED_MODULE_2___default().fire({
                title: _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error,
                html: `<div>${_core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.internal_server_error}</div>`,
                icon: 'error',
                confirmButtonColor: '#3085d6',
                allowOutsideClick: false,
                allowEscapeKey: false,
            });
            this.loading.validate_captcha = false;
            this.ref.detectChanges();
            this.formRegister.markAsUntouched();
            this.captchaRefresh();
        });
    }
    registrationProcess(value) {
        if (this.subscription.register) {
            this.subscription.register.unsubscribe();
        }
        this.loading.register = true;
        this.subscription.register = this.authService
            // .registerPpdb({
            .registerPpdbMonolith(Object.assign({ tenant_uuid: this.hostname.tenant_uuid, batch_participant_category: 'external' }, value))
            .subscribe((res) => (0,tslib__WEBPACK_IMPORTED_MODULE_12__.__awaiter)(this, void 0, void 0, function* () {
            // monolit itu berdasarkan error === 0
            // tslint:disable-next-line:no-console
            // console.log('res', res);
            if (res.error === 0) {
                const result = res.result;
                if (result.status === true) {
                    const registeredUsers = result.data.registered_users;
                    let htmlContent = '';
                    if (registeredUsers.length > 1) {
                        const users = registeredUsers;
                        htmlContent += '<table style="width: 100%;text-align: left;">';
                        users.forEach((user) => {
                            htmlContent +=
                                '<tr><td>Name</td><td>:<b> ' +
                                    user.name +
                                    ' </b></td></tr>' +
                                    '<tr><td>Username</td><td>:<b> ' +
                                    user.username +
                                    ' </b></td></tr>' +
                                    '<tr><td>Email</td><td>:<b> ' +
                                    user.email +
                                    ' </b></td></tr>' +
                                    '<tr><td colspan="2">&nbsp;</td></tr>';
                        });
                        htmlContent += '</table>';
                        htmlContent +=
                            '<br>' +
                                '<br>' +
                                '<p>Please keep your Email or Form Number for login into registration temporary account</p>' +
                                '<p class="font-weight-bold"><i>Harap menyimpan Email atau Nomor Formulir untuk masuk ke akun pendaftaran sementara</i></p>';
                    }
                    else {
                        htmlContent =
                            '<table style="width: 100%;text-align: left;">' +
                                '<tr><td>Username</td><td>:<b> ' +
                                result.data.username +
                                ' </b></td></tr>' +
                                '<tr><td>Phone number</td><td>:<b> ' +
                                result.data.phone_number +
                                ' </b></td></tr>' +
                                '<tr><td>Email</td><td>:<b> ' +
                                result.data.email +
                                ' </b></td></tr>' +
                                '</table>' +
                                '<br>' +
                                '<br>' +
                                '<p>Please keep your Email or Form Number for login into registration temporary account</p>' +
                                '<p class="font-weight-bold"><i>Harap menyimpan Email atau Nomor Formulir untuk masuk ke akun pendaftaran sementara</i></p>';
                    }
                    sweetalert2__WEBPACK_IMPORTED_MODULE_2___default().fire({
                        title: 'Success',
                        html: htmlContent,
                        icon: 'success',
                        confirmButtonColor: '#3085d6',
                        allowOutsideClick: false,
                        allowEscapeKey: false,
                    })
                        .then((resp) => {
                        if (resp.value) {
                            window.location.reload();
                        }
                    });
                }
                else {
                    sweetalert2__WEBPACK_IMPORTED_MODULE_2___default().fire({
                        title: 'Registration Failed!',
                        text: this.getRegistrationFailureMessage(result),
                        icon: 'error',
                        confirmButtonColor: '#3085d6',
                        allowOutsideClick: false,
                        allowEscapeKey: false,
                    });
                    // this.toastr.danger(result.message, code.error.error);
                    this.formRegister.markAsUntouched();
                    this.captchaRefresh();
                }
            }
            else {
                this.pageRegister.message = this.getRegistrationFailureMessage(res);
                sweetalert2__WEBPACK_IMPORTED_MODULE_2___default().fire({
                    title: 'Error',
                    text: this.pageRegister.message,
                    icon: 'error',
                    confirmButtonColor: '#3085d6',
                    allowOutsideClick: false,
                    allowEscapeKey: false,
                });
                // this.toastr.danger(result.message, code.error.error);
                this.formRegister.markAsUntouched();
                this.captchaRefresh();
            }
            this.loading.register = false;
            this.ref.detectChanges();
        }), (err) => {
            sweetalert2__WEBPACK_IMPORTED_MODULE_2___default().fire({
                title: _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error,
                text: this.getRegistrationFailureMessage(err === null || err === void 0 ? void 0 : err.error),
                icon: 'error',
                confirmButtonColor: '#3085d6',
                allowOutsideClick: false,
                allowEscapeKey: false,
            });
            this.loading.register = false;
            this.ref.detectChanges();
            this.formRegister.markAsUntouched();
            this.captchaRefresh();
        });
    }
    getRegistrationFailureMessage(response) {
        var _a;
        const errorId = (response === null || response === void 0 ? void 0 : response.error_id) || ((_a = response === null || response === void 0 ? void 0 : response.result) === null || _a === void 0 ? void 0 : _a.error_id);
        if (typeof errorId === 'string' && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(errorId)) {
            return 'Something went wrong';
        }
        if (typeof (response === null || response === void 0 ? void 0 : response.message) === 'string' && /^Something went wrong\s*-\s*ID:/i.test(response.message)) {
            return 'Something went wrong';
        }
        return typeof (response === null || response === void 0 ? void 0 : response.message) === 'string' ? response.message : 'Something went wrong';
    }
    onHideOrShowPin() {
        this.type = this.type === 'password' ? 'text' : 'password';
    }
    onOtpChange(item) {
        this.token = item;
    }
    onVerifySecret() {
        this.loading.mfa = true;
        this.authService
            .verifyMFA(this.token, this.mfa, this.formLogin.value.username, this.formLogin.value.password)
            .subscribe((response) => {
            if (response.status) {
                const user = response.result.data.user;
                if (this.hostname.tenant_uuid !== user.tenant_uuid) {
                    this.pageLogin.message = 'User Not Authorized !';
                    this.formLogin.markAsUntouched();
                }
                else if (user.blocked === true || user.canceled === true) {
                    this.popUpMessage = user.blocked ? 'Account is Blocked' : 'Candidate Registration is Canceled';
                    this.accountBlockedPopUp();
                }
                else {
                    this.getTenantProducts(response.result.data);
                    this.loading.mfa = false;
                    this.modal.dismissAll();
                }
            }
            else {
                this.loading.mfa = false;
                this.modal.dismissAll();
                this.pageLogin.message = 'Invalid Credential';
                this.captchaRefresh();
            }
        }, (err) => {
            // this.toastr.error('[Social detail] Cannot access server endpoint!', 'Connection Error');
        });
    }
    onClickResetPasswordRequest() {
        this.formResetPasswordRequest.markAllAsTouched();
        const error = [];
        for (const key of Object.keys(this.formResetPasswordRequest.controls)) {
            this.formResetPasswordRequest.controls[key].markAsDirty();
            if (this.formResetPasswordRequest.controls[key].errors) {
                error.push(key);
            }
        }
        if (error.length > 0) {
            return;
        }
        if (this.subscription.reset_password_request) {
            this.subscription.reset_password_request.unsubscribe();
        }
        this.formResetPasswordRequest.disable();
        this.loading.reset_password_request = true;
        this.subscription.reset_password_request = this.admissionService
            .resetPasswordRequest({
            email: this.formResetPasswordRequest.value.email,
            tenant_uuid: this.hostname.tenant_uuid,
        })
            .subscribe({
            next: (res) => {
                this.loading.reset_password_request = false;
                this.formResetPasswordRequest.enable();
                if (res.status === false && res.message === 'Too many requests are sent, please try again later!') {
                    sweetalert2__WEBPACK_IMPORTED_MODULE_2___default().fire({
                        title: 'Too Many Requests!',
                        html: '<div>Too many requests are sent for this email, please try again later!</div>',
                        icon: 'error',
                        confirmButtonColor: '#3085d6',
                        allowOutsideClick: false,
                        allowEscapeKey: false,
                    });
                }
                else {
                    this.formResetPasswordRequest.reset();
                    this.successResetPasswordRequest = true;
                }
            },
            error: (err) => {
                this.successResetPasswordRequest = false;
                this.loading.reset_password_request = false;
                this.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error);
                this.formResetPasswordRequest.enable();
            },
        });
    }
}
LoginComponent.ɵfac = function LoginComponent_Factory(t) { return new (t || LoginComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_11__.ChangeDetectorRef), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_angular_platform_browser__WEBPACK_IMPORTED_MODULE_14__.DomSanitizer), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_15__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_15__.ActivatedRoute), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_core_api_tenant_service__WEBPACK_IMPORTED_MODULE_4__.TenantService), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_core_api_auth_service__WEBPACK_IMPORTED_MODULE_5__.AuthService), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_core_utils_config_service__WEBPACK_IMPORTED_MODULE_6__.ConfigService), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_16__.NbToastrService), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_17__.NgbModal), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_ngx_translate_core__WEBPACK_IMPORTED_MODULE_18__.TranslateService), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_angular_platform_browser__WEBPACK_IMPORTED_MODULE_14__.Title), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_app_core_utils_local_storage_service__WEBPACK_IMPORTED_MODULE_7__.LocalStorageService), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_core_api_admission_service__WEBPACK_IMPORTED_MODULE_8__.AdmissionService)); };
LoginComponent.ɵcmp = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdefineComponent"]({ type: LoginComponent, selectors: [["skr-login"]], viewQuery: function LoginComponent_Query(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵviewQuery"](_c0, 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵviewQuery"](_c1, 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵviewQuery"](_c2, 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵviewQuery"](_c3, 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵviewQuery"](_c4, 5);
    } if (rf & 2) {
        let _t;
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵloadQuery"]()) && (ctx.modalPreview = _t.first);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵloadQuery"]()) && (ctx.modalAccountNotVerified = _t.first);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵloadQuery"]()) && (ctx.inputCandidates = _t.first);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵloadQuery"]()) && (ctx.modalTemplateVerifyMFA = _t.first);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵloadQuery"]()) && (ctx.resetPasswordRequest = _t.first);
    } }, decls: 48, vars: 6, consts: [[1, "p-0"], [3, "flipped", "showToggleButton"], [1, "border-0"], [1, "p-0", "d-flex", "justify-content-center", "align-items-center"], [1, "rounded"], [1, "text-center"], [1, "row"], [1, "col-md"], ["alt", "Sokrates Logo", "width", "150", 3, "src"], [4, "ngIf"], [1, "text-center", "text-muted"], [1, "text-xs"], ["href", "https://sokrates.id", "target", "_blank"], ["href", "https://changelog.sokrates.co.id", "target", "_blank"], ["templateLoading", ""], ["templateDefault", ""], ["templateHostname", ""], ["templateLogin", ""], ["accountBlocked", ""], ["accountNotVerified", ""], ["inputCandidates", ""], ["templateVerifyMFA", ""], ["resetPasswordRequest", ""], ["id", "nb-global-spinner", 1, "spinner"], [1, "blob", "blob-0"], [1, "blob", "blob-1"], [1, "blob", "blob-2"], [1, "blob", "blob-3"], [1, "blob", "blob-4"], [1, "blob", "blob-5"], [4, "ngTemplateOutlet"], ["message", "", "status", "primary", 1, "bg-transparent", 3, "size"], [1, "my-3"], [1, "col-md-12", "text-center", "mb-5"], [1, "title"], ["icon", "settings-outline", 1, "cursor-pointer", 3, "click"], [1, "col-md-12"], ["href", "mailto:sokrates@binus.edu"], ["class", "bg-white", "message", "Checking backend API", "status", "primary", 4, "ngIf"], ["class", "col-12 form-control-group", 4, "ngIf"], ["message", "Checking backend API", "status", "primary", 1, "bg-white"], [1, "col-12", "form-control-group"], ["for", "fqdn"], [1, "input-group"], [1, "w-100"], ["aria-describedby", "fqdnHelp", "fullWidth", "", "id", "fqdn", "nbInput", "", "placeholder", "Enter FQDN", "shape", "rectangle", "type", "text", 1, "form-control", 3, "ngModel", "disabled", "ngModelOptions", "ngModelChange"], ["ghost", "", "nbButton", "", "nbSuffix", "", 3, "click"], ["class", "form-text text-danger text-xs", "id", "fqdnHelp", 4, "ngIf"], ["id", "fqdnHelp", 1, "form-text", "text-danger", "text-xs"], ["ngForm", "", 1, "flex-grow-1", "m-0", "mb-3", 3, "formGroup", "ngSubmit"], ["class", "col-12", 4, "ngIf"], [1, "col-12"], [1, "row", "mt-3"], [1, "col-12", "form-group"], ["for", "username", 1, "d-none"], ["aria-describedby", "usernameHelp", "formControlName", "username", "fullWidth", "", "id", "username", "nbInput", "", "placeholder", "Enter Username / Email", "shape", "rectangle", "tabindex", "1", "type", "text", "autofocus", "", "autocomplete", "username", 1, "form-control", 3, "ngClass"], ["aria-describedby", "passwordHelp", "formControlName", "password", "fullWidth", "", "id", "password", "nbInput", "", "placeholder", "Enter Password", "shape", "rectangle", "tabindex", "2", 3, "autocomplete", "type"], ["ghost", "", "nbButton", "", "nbSuffix", "", "type", "button", 3, "click"], ["pack", "eva", 3, "icon"], [1, "col-12", "align-self-end", 3, "ngClass"], [1, "row", "d-flex", "flex-column-reverse", "flex-md-column"], ["fullWidth", "", "nbButton", "", "nbSpinnerStatus", "info", "status", "primary", "type", "submit", 3, "disabled", "nbSpinner"], [1, "d-flex", "justify-content-center"], [1, "reset-password", 3, "click"], [1, "col-12", "align-self-end", "mt-3"], ["fullWidth", "", "nbButton", "", "nbSpinnerStatus", "info", "status", "success", "type", "button", 3, "click"], ["role", "alert", 1, "alert", "alert-info", "text-center", "mt-3", "mb-0"], ["id", "usernameHelp", 1, "form-text", "text-muted", "text-xs"], ["class", "form-text invalid-feedback text-xs", 4, "ngIf"], [1, "form-text", "invalid-feedback", "text-xs"], ["class", "form-text invalid-feedback d-block text-xs", 4, "ngIf"], [1, "form-text", "invalid-feedback", "d-block", "text-xs"], [1, "col-12", "mt-3"], ["nbSpinnerMessage", "", "nbSpinnerSize", "large", "nbSpinnerStatus", "primary", 1, "form-control-group", "text-center", "mb-0", 3, "nbSpinner"], [1, "col-12", "form-control-group", "mt-3"], ["for", "captcha-login", 1, "d-none"], ["aria-describedby", "captchaHelp", "formControlName", "captcha", "fullWidth", "", "id", "captcha-login", "nbInput", "", "placeholder", "Enter Captcha", "shape", "rectangle", "tabindex", "3", "pattern", "^[a-zA-Z0-9]{4}$", 1, "form-control", 3, "autocomplete", "ngClass"], [1, "form-text", "text-info", "cursor-pointer", "text-xs", 3, "click"], [1, "form-text", "text-danger", "text-xs"], [1, "captcha", 3, "innerHTML"], ["id", "captchaHelp", 1, "form-text", "text-muted", "text-xs"], [1, "col-12", "mt-3", "align-self-end"], ["role", "alert", 1, "alert", "alert-danger", "text-center"], ["ngForm", "", 1, "flex-grow-1", "m-0", "mb-3", 3, "formGroup"], ["formControlName", "candidate_name", "fullWidth", "", "nbInput", "", "placeholder", "Enter Full Name", "shape", "rectangle", "type", "text", 3, "input"], [1, "col-12", "form-control-group", "mt-2"], ["formControlName", "phone_number", "fullWidth", "", "nbInput", "", "placeholder", "Enter Phone Number", "shape", "rectangle", "type", "tel", "pattern", "^(?:\\+62|62|08)(\\d{3,4}-?){2}\\d{2,4}$"], ["autocomplete", "off", "formControlName", "email", "fullWidth", "", "nbInput", "", "placeholder", "Enter Email", "shape", "rectangle", "type", "text", 3, "input"], ["autocomplete", "off", "formControlName", "password", "fullWidth", "", "nbInput", "", "placeholder", "Enter Password", "shape", "rectangle", "type", "password"], ["formControlName", "confirm_password", "fullWidth", "", "nbInput", "", "placeholder", "Confirm Password", "shape", "rectangle", "type", "password"], ["formControlName", "total_child", "fullWidth", "", "nbInput", "", "placeholder", "Input total candidate to be registered (1-5)", "shape", "rectangle", "type", "number"], ["fullWidth", "", "nbButton", "", "nbSpinnerStatus", "info", "status", "primary", "type", "submit", 3, "disabled", "click"], ["fullWidth", "", "nbButton", "", "nbSpinnerStatus", "info", "status", "success", "type", "button", 3, "nbSpinner", "disabled", "click"], ["class", "form-text text-danger text-xs", 4, "ngIf"], ["class", "form-text text-danger d-block text-xs", 4, "ngIf"], [1, "form-text", "text-danger", "d-block", "text-xs"], [1, "modal-content"], [1, "modal-header"], ["aria-label", "Close", "type", "button", 1, "close", 3, "click"], ["aria-hidden", "true"], [1, "modal-body"], [1, "row", 2, "text-align", "center"], [1, "col"], ["icon", "minus-circle-outline", "pack", "eva", "status", "danger", 2, "font-size", "5em"], [2, "text-align", "center"], ["nbButton", "", "status", "success", "type", "button", "size", "large", 3, "click"], [1, "row", "text-center"], ["icon", "email-outline", "pack", "eva", "status", "warning", 2, "font-size", "5em"], [1, "row", "text-center", "mt-3"], [1, "row", "text-center", "mt-2"], [1, "mb-0"], ["class", "alert alert-success text-center mt-4 mb-0", "role", "alert", 4, "ngIf"], ["class", "alert alert-danger text-center mt-4 mb-0", "role", "alert", 4, "ngIf"], [1, "modal-body", "pt-0"], ["nbButton", "", "nbSpinnerStatus", "info", "status", "primary", "type", "button", "size", "medium", 3, "disabled", "nbSpinner", "click"], ["class", "form-text text-muted mt-2", 4, "ngIf"], ["role", "alert", 1, "alert", "alert-success", "text-center", "mt-4", "mb-0"], ["role", "alert", 1, "alert", "alert-danger", "text-center", "mt-4", "mb-0"], [1, "form-text", "text-muted", "mt-2"], [1, "font-weight-normal"], ["aria-label", "Close", "type", "button", 1, "close", 3, "disabled", "click"], [3, "formGroup"], ["formArrayName", "students", 1, "row"], [4, "ngFor", "ngForOf"], [1, "row", 3, "formGroup"], [1, "d-flex", "flex-column", "justify-content-center", "align-items-center"], [1, "col-md-4", "p-3", "mt-3", 2, "background-color", "whitesmoke", "border-radius", "1rem"], [1, "mt-2"], [1, "form-control-group", "mt-3"], ["for", "captcha-register", 1, "d-none"], ["aria-describedby", "captchaHelp", "formControlName", "captcha", "fullWidth", "", "id", "captcha-register", "nbInput", "", "placeholder", "Enter Captcha", "shape", "rectangle", "tabindex", "3", "pattern", "^[a-zA-Z0-9]{4}$", 1, "form-control", 3, "autocomplete", "ngClass"], [1, "modal-footer"], ["nbButton", "", "nbSpinnerStatus", "info", "status", "success", "type", "submit", 3, "disabled", "nbSpinner", "click"], [1, "col-md-6", 3, "formGroupName"], [1, "form-group"], [1, "text-uppercase"], [1, "text-uppercase", "text-sm"], [1, ""], [1, "text-danger"], [3, "setTimer", "schoolLevelId", "schoolLocationId", "tenantUuid", "schoolLevelRelationChanged"], [3, "setTimer", "batchId", "schoolLevelId", "schoolLocationId", "placeholder", "status", "isDisabled", "tenantUuid", "filterStartEndDatetime", "batchChanged", "batches"], ["class", "form-group", 4, "ngIf"], [1, "form-group", "mt-2"], ["formControlName", "candidate_name", "fullWidth", "", "nbInput", "", "type", "text", 3, "placeholder", "input"], ["bindLabel", "description", "bindValue", "year_level_id", "formControlName", "enroll_year_level_id", "placeholder", "Pilih Tingkat Kelas", 3, "items", "disabled", "loading", "change"], ["ng-option-tmp", ""], [3, "ngSubmit"], [1, "modal-title"], [1, "row", "my-5"], [1, "col-md-12", "form-group", "d-flex", "justify-content-center"], [3, "config", "onInputChange"], ["type", "submit", "nbButton", "", "status", "success", "nbSpinnerStatus", "info", 3, "disabled", "nbSpinner"], [1, "modal-header", "font-weight-bold"], [1, "modal-footer", "d-flex", "justify-content-center", "align-items-center"], [1, "row", "pl-5", "pr-5", 3, "formGroup"], ["type", "text", "formControlName", "email", "placeholder", "Please enter your email", "nbInput", "", "autofocus", "", "fullWidth", ""], ["nbButton", "", "nbSpinnerStatus", "info", "status", "success", "type", "submit", "fullWidth", "", 3, "disabled", "nbSpinner", "click"], [1, "col-md-12", "text-center"], ["nbButton", "", "nbSpinnerStatus", "info", "status", "success", "type", "submit", "fullWidth", "", 3, "click"]], template: function LoginComponent_Template(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "nb-layout");
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "nb-layout-column", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](2, "nb-flip-card", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](3, "nb-card-front");
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](4, "nb-card", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](5, "nb-layout");
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](6, "nb-layout-column", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](7, "nb-card", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](8, "nb-card-header", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](9, "div", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](10, "div", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](11, "img", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](12, "nb-card-body");
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](13, LoginComponent_ng_container_13_Template, 9, 0, "ng-container", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](14, LoginComponent_ng_container_14_Template, 3, 1, "ng-container", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](15, "nb-card-footer", 10);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](16, "span", 11);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](17, "Powered by\u00A0");
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](18, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](19, "a", 12);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](20, "Sokrates");
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](21, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](22, "span", 11);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](23, "a", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](24, "v-next");
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](25, LoginComponent_ng_template_25_Template, 1, 1, "ng-template", null, 14, _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplateRefExtractor"]);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](27, LoginComponent_ng_template_27_Template, 1, 1, "ng-template", null, 15, _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplateRefExtractor"]);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](29, LoginComponent_ng_template_29_Template, 13, 2, "ng-template", null, 16, _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplateRefExtractor"]);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](31, LoginComponent_ng_template_31_Template, 33, 18, "ng-template", null, 17, _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplateRefExtractor"]);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](33, "nb-card-back");
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](34, "nb-card", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](35, "nb-layout");
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](36, "nb-layout-column", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](37, LoginComponent_ng_container_37_Template, 54, 16, "ng-container", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](38, LoginComponent_ng_template_38_Template, 22, 1, "ng-template", null, 18, _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplateRefExtractor"]);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](40, LoginComponent_ng_template_40_Template, 24, 5, "ng-template", null, 19, _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplateRefExtractor"]);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](42, LoginComponent_ng_template_42_Template, 28, 14, "ng-template", null, 20, _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplateRefExtractor"]);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](44, LoginComponent_ng_template_44_Template, 14, 5, "ng-template", null, 21, _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplateRefExtractor"]);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](46, LoginComponent_ng_template_46_Template, 15, 6, "ng-template", null, 22, _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplateRefExtractor"]);
    } if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("flipped", ctx.isFlipped)("showToggleButton", false);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](9);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("src", ctx.logoUrl, _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵsanitizeUrl"]);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx.loading.full);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", !ctx.loading.full);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](23);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx.enableRegisterPpdb);
    } }, directives: [_nebular_theme__WEBPACK_IMPORTED_MODULE_16__.NbLayoutComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_16__.NbLayoutColumnComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_16__.NbFlipCardComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_16__.NbCardFrontComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_16__.NbCardComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_16__.NbCardHeaderComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_16__.NbCardBodyComponent, _angular_common__WEBPACK_IMPORTED_MODULE_19__.NgIf, _nebular_theme__WEBPACK_IMPORTED_MODULE_16__.NbCardFooterComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_16__.NbCardBackComponent, _angular_common__WEBPACK_IMPORTED_MODULE_19__.NgTemplateOutlet, _nebular_theme__WEBPACK_IMPORTED_MODULE_16__.NbSpinnerComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_13__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_13__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.NgForm, _nebular_theme__WEBPACK_IMPORTED_MODULE_16__.NbIconComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_16__.NbFormFieldComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_16__.NbInputDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.NgModel, _nebular_theme__WEBPACK_IMPORTED_MODULE_16__.NbButtonComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_16__.NbSuffixDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormGroupDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControlName, _angular_common__WEBPACK_IMPORTED_MODULE_19__.NgClass, _nebular_theme__WEBPACK_IMPORTED_MODULE_16__.NbSpinnerDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.PatternValidator, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.NumberValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormArrayName, _angular_common__WEBPACK_IMPORTED_MODULE_19__.NgForOf, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormGroupName, _core_components_select_school_level_relation_authless_v2_select_school_level_relation_authless_v2_component__WEBPACK_IMPORTED_MODULE_9__.SelectSchoolLevelRelationAuthlessV2Component, _core_components_select_batch_authless_select_batch_authless_component__WEBPACK_IMPORTED_MODULE_10__.SelectBatchAuthlessComponent, _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_20__.NgSelectComponent, _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_20__["ɵf"], ng_otp_input__WEBPACK_IMPORTED_MODULE_21__.NgOtpInputComponent], pipes: [_ngx_translate_core__WEBPACK_IMPORTED_MODULE_18__.TranslatePipe], styles: ["@charset \"UTF-8\";\n\n[_nghost-%COMP%] {\n  font-family: var(--font-family-primary);\n  color: var(--gray-900);\n}\n  nb-layout .layout {\n  background: radial-gradient(1200px 600px at 10% -10%, rgba(26, 152, 208, 0.18), transparent 55%), radial-gradient(900px 500px at 100% 0%, rgba(14, 51, 71, 0.12), transparent 50%), var(--brand-50) !important;\n}\nnb-layout-column[_ngcontent-%COMP%]    > nb-card[_ngcontent-%COMP%] {\n  margin: 0;\n  width: min(420px, 100%);\n  height: auto !important;\n  border: 1px solid rgba(255, 255, 255, 0.8) !important;\n  border-radius: var(--border-radius-lg) !important;\n  box-shadow: var(--shadow-lg) !important;\n  background: var(--white) !important;\n  overflow: hidden;\n}\nnb-card-header[_ngcontent-%COMP%] {\n  border-bottom: none !important;\n  padding: var(--spacing-lg) var(--spacing-lg) var(--spacing-sm) !important;\n  background: transparent !important;\n}\nnb-card-body[_ngcontent-%COMP%] {\n  display: flex;\n  width: 100%;\n  padding: 0 var(--spacing-lg) var(--spacing-md) !important;\n}\nnb-card-body[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] {\n  display: block;\n  width: 100%;\n  max-width: 35rem;\n  margin: auto;\n}\nnb-card-footer[_ngcontent-%COMP%] {\n  border-top: 1px solid var(--gray-200) !important;\n  background: var(--gray-50) !important;\n  padding: var(--spacing-base) var(--spacing-lg) !important;\n  color: var(--gray-700) !important;\n}\nnb-card-footer[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  color: var(--brand-500);\n  font-weight: var(--font-weight-semibold);\n}\n.alert-info[_ngcontent-%COMP%] {\n  background: var(--brand-50) !important;\n  border: 1px solid rgba(26, 152, 208, 0.25) !important;\n  color: var(--brand-800) !important;\n  border-radius: var(--border-radius-sm);\n  font-size: var(--text-sm);\n  line-height: var(--line-height-sm);\n}\n.form-group[_ngcontent-%COMP%], .form-control-group[_ngcontent-%COMP%] {\n  margin-bottom: var(--spacing-base);\n}\nlabel[_ngcontent-%COMP%] {\n  display: block;\n  margin-bottom: 6px;\n  font-size: var(--text-sm);\n  font-weight: var(--font-weight-medium);\n  color: var(--gray-900);\n}\n  input.form-control,   input[nbInput],   .ng-select .ng-select-container {\n  min-height: var(--btn-height-md) !important;\n  height: var(--btn-height-md) !important;\n  border-radius: var(--border-radius-sm) !important;\n  border: 1px solid var(--gray-300) !important;\n  font-family: var(--font-family-primary) !important;\n  font-size: var(--text-sm) !important;\n  color: var(--gray-900) !important;\n  padding-left: 16px !important;\n  padding-right: 16px !important;\n  box-shadow: none !important;\n}\n  input.form-control:focus,   input[nbInput]:focus,   .ng-select.ng-select-focused .ng-select-container {\n  border-color: #84d0ee !important;\n  box-shadow: 0 0 0 3px rgba(26, 152, 208, 0.1) !important;\n}\n  [nbButton].appearance-filled.size-medium.status-primary {\n  background-color: var(--brand-500) !important;\n  border-color: var(--brand-500) !important;\n  color: var(--white) !important;\n  font-weight: var(--font-weight-medium) !important;\n  letter-spacing: 0.02em;\n}\n  [nbButton].appearance-filled.size-medium.status-primary:hover:not([disabled]) {\n  background-color: var(--brand-600) !important;\n  border-color: var(--brand-600) !important;\n}\n  [nbButton].appearance-filled.size-medium.status-success {\n  background-color: var(--success-500) !important;\n  border-color: var(--success-500) !important;\n}\ninput[_ngcontent-%COMP%]::-webkit-outer-spin-button, input[_ngcontent-%COMP%]::-webkit-inner-spin-button {\n  -webkit-appearance: none;\n  margin: 0;\n}\ninput[type=number][_ngcontent-%COMP%] {\n  -moz-appearance: textfield;\n}\n.nb-flip-card[_ngcontent-%COMP%] {\n  width: 50%;\n}\n  .ng-dropdown-panel .ng-option {\n  white-space: normal !important;\n  word-wrap: break-word;\n  line-height: 1.4;\n  padding: 8px 12px;\n  height: auto;\n  min-height: auto;\n  font-family: var(--font-family-primary);\n  font-size: var(--text-sm);\n  color: var(--gray-900);\n}\n  .ng-dropdown-panel .ng-option.ng-option-highlighted {\n  white-space: normal !important;\n  background: var(--brand-50) !important;\n  color: var(--brand-800) !important;\n}\n.reset-password[_ngcontent-%COMP%] {\n  text-decoration: none;\n  color: var(--brand-500);\n  font-weight: var(--font-weight-semibold);\n  cursor: pointer;\n}\n.reset-password[_ngcontent-%COMP%]:hover {\n  color: var(--brand-700);\n}\n.text-xs[_ngcontent-%COMP%] {\n  font-size: var(--text-xs);\n  line-height: var(--line-height-xs);\n  color: var(--gray-700);\n}\n@media (max-width: 767.98px) {\n  .nb-flip-card[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n\n  nb-layout-column[_ngcontent-%COMP%]    > nb-card[_ngcontent-%COMP%] {\n    width: calc(100% - 24px);\n    margin: 12px;\n  }\n}"], changeDetection: 0 });


/***/ }),

/***/ 69888:
/*!*****************************************************************!*\
  !*** ./src/app/auth/reset-password/reset-password.component.ts ***!
  \*****************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ResetPasswordComponent": function() { return /* binding */ ResetPasswordComponent; }
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! tslib */ 65353);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/forms */ 93324);
/* harmony import */ var _core_data_code__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../@core/data/code */ 93605);
/* harmony import */ var sweetalert2__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! sweetalert2 */ 3420);
/* harmony import */ var sweetalert2__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(sweetalert2__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 42741);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/router */ 29535);
/* harmony import */ var _core_api_tenant_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../@core/api/tenant.service */ 45737);
/* harmony import */ var _core_api_auth_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../@core/api/auth.service */ 20586);
/* harmony import */ var _core_utils_config_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../@core/utils/config.service */ 95698);
/* harmony import */ var _nebular_theme__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @nebular/theme */ 53881);
/* harmony import */ var _angular_platform_browser__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/platform-browser */ 93220);
/* harmony import */ var _core_api_admission_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../@core/api/admission.service */ 78891);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @angular/common */ 16274);














function ResetPasswordComponent_ng_container_13_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](1, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](2, "div", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](3, "div", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](4, "div", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](5, "div", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](6, "div", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](7, "div", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](8, "div", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementContainerEnd"]();
} }
function ResetPasswordComponent_ng_container_14_ng_container_2_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementContainer"](0);
} }
function ResetPasswordComponent_ng_container_14_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](1, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](2, ResetPasswordComponent_ng_container_14_ng_container_2_Template, 1, 0, "ng-container", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"]();
    const _r2 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵreference"](26);
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵreference"](28);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngTemplateOutlet", ctx_r1.loading.init ? _r2 : _r4);
} }
function ResetPasswordComponent_ng_template_25_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](0, "nb-spinner", 34);
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("size", "large");
} }
function ResetPasswordComponent_ng_template_27_ng_container_0_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementContainer"](0);
} }
function ResetPasswordComponent_ng_template_27_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](0, ResetPasswordComponent_ng_template_27_ng_container_0_Template, 1, 0, "ng-container", 33);
} if (rf & 2) {
    const ctx_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"]();
    const _r8 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵreference"](32);
    const _r6 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵreference"](30);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngTemplateOutlet", ctx_r5.page.reset_password ? _r8 : _r6);
} }
function ResetPasswordComponent_ng_template_29_nb_spinner_11_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](0, "nb-spinner", 43);
} }
function ResetPasswordComponent_ng_template_29_div_12_span_8_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "span", 51);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](1, "FQDN not found!");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
} }
const _c0 = function () { return { standalone: true }; };
function ResetPasswordComponent_ng_template_29_div_12_Template(rf, ctx) { if (rf & 1) {
    const _r16 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "div", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](1, "label", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](2, "FQDN");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](3, "div", 46);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](4, "nb-form-field", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](5, "input", 48);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵlistener"]("ngModelChange", function ResetPasswordComponent_ng_template_29_div_12_Template_input_ngModelChange_5_listener($event) { _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵrestoreView"](_r16); const ctx_r15 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](2); return ctx_r15.pageHostname.fqdn = $event; });
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](6, "button", 49);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵlistener"]("click", function ResetPasswordComponent_ng_template_29_div_12_Template_button_click_6_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵrestoreView"](_r16); const ctx_r17 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](2); return ctx_r17.hostnameCheck(); });
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](7, "GO");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](8, ResetPasswordComponent_ng_template_29_div_12_span_8_Template, 2, 0, "span", 50);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngModel", ctx_r13.pageHostname.fqdn)("disabled", ctx_r13.loading.hostname_check)("ngModelOptions", _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵpureFunction0"](4, _c0));
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", ctx_r13.pageHostname.message !== null);
} }
function ResetPasswordComponent_ng_template_29_Template(rf, ctx) { if (rf & 1) {
    const _r19 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "form", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](1, "div", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](2, "h3", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](3, "nb-icon", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵlistener"]("click", function ResetPasswordComponent_ng_template_29_Template_nb_icon_click_3_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵrestoreView"](_r19); const ctx_r18 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](); return ctx_r18.pageHostname.show_fqdn = !ctx_r18.pageHostname.show_fqdn; });
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](4, " \u00A0We\u2019ll be back soon! ");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](5, "div", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](6, "p", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](7, " Sorry for the inconvenience but we\u2019re performing some maintenance at the moment. If you need to you can always ");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](8, "a", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](9, "contact us");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](10, ", otherwise we\u2019ll be back online shortly! ");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](11, ResetPasswordComponent_ng_template_29_nb_spinner_11_Template, 1, 0, "nb-spinner", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](12, ResetPasswordComponent_ng_template_29_div_12_Template, 9, 5, "div", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](11);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", ctx_r7.loading.hostname_check);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", ctx_r7.pageHostname.show_fqdn && !ctx_r7.loading.hostname_check);
} }
function ResetPasswordComponent_ng_template_31_ng_container_8_span_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "span", 60);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](1, " Password is required ");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
} }
function ResetPasswordComponent_ng_template_31_ng_container_8_span_2_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "span", 61);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](1, " Password Minimum Length is 7 Characters ");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
} }
function ResetPasswordComponent_ng_template_31_ng_container_8_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](1, ResetPasswordComponent_ng_template_31_ng_container_8_span_1_Template, 2, 0, "span", 58);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](2, ResetPasswordComponent_ng_template_31_ng_container_8_span_2_Template, 2, 0, "span", 59);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r20 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", ctx_r20.formResetPassword.get("password").errors["required"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", ctx_r20.formResetPassword.get("password").errors["minlength"]);
} }
function ResetPasswordComponent_ng_template_31_ng_container_14_span_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "span", 61);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](1, " Please confirm your password! ");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
} }
function ResetPasswordComponent_ng_template_31_ng_container_14_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](1, ResetPasswordComponent_ng_template_31_ng_container_14_span_1_Template, 2, 0, "span", 59);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r21 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", ctx_r21.formResetPassword.get("confirm_password").errors["required"]);
} }
function ResetPasswordComponent_ng_template_31_ng_container_15_span_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "span", 61);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](1, " Password doesn't match! ");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
} }
function ResetPasswordComponent_ng_template_31_ng_container_15_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](1, ResetPasswordComponent_ng_template_31_ng_container_15_span_1_Template, 2, 0, "span", 59);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r22 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", ctx_r22.formResetPassword.get("confirm_password").value !== ctx_r22.formResetPassword.get("password").value);
} }
function ResetPasswordComponent_ng_template_31_ng_container_16_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](1, "div", 62);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](2, "div", 63);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r23 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate"](ctx_r23.pageResetPassword.message);
} }
function ResetPasswordComponent_ng_template_31_Template(rf, ctx) { if (rf & 1) {
    const _r29 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "form", 52);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](1, "div", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](2, "div", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](3, "div", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](4, "nb-form-field", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](5, "input", 53);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](6, "button", 54);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵlistener"]("click", function ResetPasswordComponent_ng_template_31_Template_button_click_6_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵrestoreView"](_r29); const ctx_r28 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](); return ctx_r28.pageResetPassword.password_shown = !ctx_r28.pageResetPassword.password_shown; });
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](7, "nb-icon", 55);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](8, ResetPasswordComponent_ng_template_31_ng_container_8_Template, 3, 2, "ng-container", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](9, "div", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](10, "nb-form-field", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](11, "input", 56);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](12, "button", 54);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵlistener"]("click", function ResetPasswordComponent_ng_template_31_Template_button_click_12_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵrestoreView"](_r29); const ctx_r30 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](); return ctx_r30.pageResetPassword.confirm_password_shown = !ctx_r30.pageResetPassword.confirm_password_shown; });
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](13, "nb-icon", 55);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](14, ResetPasswordComponent_ng_template_31_ng_container_14_Template, 2, 1, "ng-container", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](15, ResetPasswordComponent_ng_template_31_ng_container_15_Template, 2, 1, "ng-container", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](16, ResetPasswordComponent_ng_template_31_ng_container_16_Template, 4, 1, "ng-container", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](17, "div", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](18, "div", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](19, "div", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](20, "button", 57);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵlistener"]("click", function ResetPasswordComponent_ng_template_31_Template_button_click_20_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵrestoreView"](_r29); const ctx_r31 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](); return ctx_r31.onClickResetPassword(); });
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](21, " RESET ");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"]();
    let tmp_11_0;
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("formGroup", ctx_r9.formResetPassword);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("autocomplete", ctx_r9.pageResetPassword.password_shown ? "off" : "password")("type", ctx_r9.pageResetPassword.password_shown ? "text" : "password");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("icon", ctx_r9.pageResetPassword.password_shown ? "eye-outline" : "eye-off-2-outline");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵattribute"]("aria-label", ctx_r9.pageResetPassword.password_shown ? "hide password" : "show password");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", ctx_r9.formResetPassword.get("password").invalid && ctx_r9.formResetPassword.get("password").touched);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("autocomplete", ctx_r9.pageResetPassword.confirm_password_shown ? "off" : "password")("type", ctx_r9.pageResetPassword.confirm_password_shown ? "text" : "password");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("icon", ctx_r9.pageResetPassword.confirm_password_shown ? "eye-outline" : "eye-off-2-outline");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵattribute"]("aria-label", ctx_r9.pageResetPassword.confirm_password_shown ? "hide password" : "show password");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", ctx_r9.formResetPassword.get("confirm_password").invalid && ctx_r9.formResetPassword.get("confirm_password").touched);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", !((tmp_11_0 = ctx_r9.formResetPassword.get("confirm_password")) == null ? null : tmp_11_0.errors == null ? null : tmp_11_0.errors.required) && ctx_r9.formResetPassword.get("confirm_password").value !== ctx_r9.formResetPassword.get("password").value && ctx_r9.formResetPassword.get("confirm_password").touched);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", !!ctx_r9.pageResetPassword.message && ctx_r9.formResetPassword.untouched);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("disabled", ctx_r9.loading.reset_password || ctx_r9.formResetPassword.invalid)("nbSpinner", ctx_r9.loading.reset_password);
} }
class ResetPasswordComponent {
    constructor(ref, router, route, tenantService, authService, configService, toastr, title, admissionService) {
        this.ref = ref;
        this.router = router;
        this.route = route;
        this.tenantService = tenantService;
        this.authService = authService;
        this.configService = configService;
        this.toastr = toastr;
        this.title = title;
        this.admissionService = admissionService;
        this.logoUrl = 'https://files.sokrates.co.id/sokrates.png';
        this.hostname = {
            tenant_uuid: null,
            name: null,
            fqdn: null,
            custom_url_name: null,
            setting: {
                logo: null,
            },
            is_deleted: false,
        };
        this.loading = {
            full: false,
            init: true,
            reset_password: false,
        };
        this.page = {
            hostname: true,
            reset_password: false,
        };
        this.pageHostname = {
            show_fqdn: false,
            fqdn: null,
            message: null,
        };
        this.pageResetPassword = {
            message: null,
            password_shown: false,
            confirm_password_shown: false,
        };
        this.token = null;
        this.subscription = {
            loading_full: null,
            reset_password: null,
        };
        this.isFlipped = false;
    }
    ngOnInit() {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_7__.__awaiter)(this, void 0, void 0, function* () {
            // Get query reset token
            const query = new URLSearchParams(window.location.search);
            const token = query.get('token');
            // console.log('token', token);
            // const lang = query.get('lang');
            this.title.setTitle('Sokrates | Admission');
            this.initFormResetPassword(token);
            this.configService.initTheme();
            this.hostnameLookup();
            this.subscription.loading_full = this.authService.loadingFull.subscribe((res) => {
                this.loading.full = res;
                if (!this.loading.full) {
                    this.router.navigate(['/']);
                }
                this.ref.markForCheck();
            });
        });
    }
    ngOnDestroy() { }
    selectPage(page) {
        for (const page_ in this.page) {
            if (page !== page_) {
                this.page[page_] = false;
            }
        }
        this.page[page] = true;
    }
    hostnameLookup() {
        this.loading.init = true;
        const origin = location.origin;
        this.tenantService.lookup(origin).subscribe((res) => {
            var _a, _b;
            if (res.status) {
                this.hostname = res.data;
                if (this.hostname.is_deleted) {
                    this.router.navigate(['/inactive-tenant'], { relativeTo: this.route });
                }
                // cek di config apakah client.url itu null atau tidak
                const clientUrl = this.configService.getConfig('client.url');
                if (!clientUrl) {
                    let cleanHostname = this.hostname.fqdn.replace(/^https?:\/\//, '');
                    // validasi khusus tenant pnk yang prod
                    if (this.hostname.fqdn.includes('pelita') &&
                        this.hostname.fqdn.includes('nusantara') &&
                        this.hostname.fqdn.includes('kasih') &&
                        this.hostname.fqdn.includes('sokrates.co.id')) {
                        let splitFqdn = this.hostname.fqdn.split('.');
                        splitFqdn.splice(0, 1);
                        splitFqdn = splitFqdn.join('.');
                        cleanHostname = `pelita-nusantara-kasih.${splitFqdn}`;
                    }
                    this.configService.setClientHostname(cleanHostname);
                    if (cleanHostname.includes('admission')) {
                        cleanHostname = cleanHostname.replace('admission', 'api');
                    }
                    // sebelum set config client url, pastikan untuk tambahin port 4430
                    if (cleanHostname.includes('sokrates.xyz')) {
                        cleanHostname += ':4430';
                    }
                    if ((cleanHostname.includes('sokrates.xyz') || cleanHostname.includes('sokrates.co.id')) &&
                        !cleanHostname.includes('https')) {
                        cleanHostname = 'https:://'.concat(cleanHostname);
                    }
                    this.configService.setClientUrl(cleanHostname, true);
                }
                this.logoUrl = this.configService.initLogo(this.hostname.tenant_uuid, (_b = (_a = this.hostname) === null || _a === void 0 ? void 0 : _a.setting) === null || _b === void 0 ? void 0 : _b.logo);
                this.configService.initTenant(res.data);
                this.configService.initTheme();
                this.selectPage('reset_password');
                this.title.setTitle(`${this.hostname.name} | Admission`);
            }
            this.loading.init = false;
            this.ref.detectChanges();
        }, (err) => {
            this.loading.init = false;
            this.ref.detectChanges();
        });
    }
    hostnameCheck() {
        this.tenantService.check(this.pageHostname.fqdn).subscribe((res) => {
            var _a, _b;
            if (res.status) {
                this.hostname = res.data;
                this.logoUrl = this.configService.initLogo(this.hostname.tenant_uuid, (_b = (_a = this.hostname) === null || _a === void 0 ? void 0 : _a.setting) === null || _b === void 0 ? void 0 : _b.logo);
                this.configService.initTenant(res.data);
                this.configService.initTheme();
                this.selectPage('reset_password');
                this.title.setTitle(`${this.hostname.name} | Admission`);
            }
            this.ref.detectChanges();
        }, (err) => {
            this.ref.detectChanges();
        });
    }
    initFormResetPassword(token) {
        this.formResetPassword = new _angular_forms__WEBPACK_IMPORTED_MODULE_8__.FormGroup({
            reset_token: new _angular_forms__WEBPACK_IMPORTED_MODULE_8__.FormControl(token, [_angular_forms__WEBPACK_IMPORTED_MODULE_8__.Validators.required]),
            password: new _angular_forms__WEBPACK_IMPORTED_MODULE_8__.FormControl(null, {
                validators: [_angular_forms__WEBPACK_IMPORTED_MODULE_8__.Validators.required, _angular_forms__WEBPACK_IMPORTED_MODULE_8__.Validators.minLength(7)],
                updateOn: 'change',
            }),
            confirm_password: new _angular_forms__WEBPACK_IMPORTED_MODULE_8__.FormControl(null, {
                validators: [_angular_forms__WEBPACK_IMPORTED_MODULE_8__.Validators.required, _angular_forms__WEBPACK_IMPORTED_MODULE_8__.Validators.minLength(7)],
                updateOn: 'change',
            }),
        });
    }
    onClickResetPassword() {
        this.formResetPassword.markAllAsTouched();
        const error = [];
        for (const key of Object.keys(this.formResetPassword.controls)) {
            this.formResetPassword.controls[key].markAsDirty();
            if (this.formResetPassword.controls[key].errors) {
                error.push(key);
            }
        }
        if (error.length > 0) {
            return;
        }
        if (this.subscription.reset_password) {
            this.subscription.reset_password.unsubscribe();
        }
        this.formResetPassword.disable();
        this.loading.reset_password = true;
        this.subscription.reset_password = this.admissionService
            .resetPassword(Object.assign(Object.assign({}, this.formResetPassword.value), { tenant_uuid: this.hostname.tenant_uuid }))
            .subscribe({
            next: (res) => {
                this.loading.reset_password = false;
                if (res.status) {
                    this.isFlipped = true;
                }
                else if (res.status === false && res.message === 'Error: Token has expired! Please request a new one.') {
                    sweetalert2__WEBPACK_IMPORTED_MODULE_1___default().fire({
                        title: 'Link Expired!',
                        html: '<div>Link has expired! Please request a new one.</div>',
                        icon: 'error',
                        confirmButtonColor: '#3085d6',
                        confirmButtonText: 'Back to Login Page',
                        allowOutsideClick: false,
                        allowEscapeKey: false,
                    })
                        .then((result) => {
                        if (result.isConfirmed) {
                            this.onClickBackToLogin();
                        }
                    });
                }
                this.ref.detectChanges();
            },
            error: (err) => {
                this.loading.reset_password = false;
                this.formResetPassword.enable();
                this.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
            },
        });
    }
    onClickBackToLogin() {
        this.router.navigate(['/auth/login']);
    }
}
ResetPasswordComponent.ɵfac = function ResetPasswordComponent_Factory(t) { return new (t || ResetPasswordComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_6__.ChangeDetectorRef), _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_9__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_9__.ActivatedRoute), _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdirectiveInject"](_core_api_tenant_service__WEBPACK_IMPORTED_MODULE_2__.TenantService), _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdirectiveInject"](_core_api_auth_service__WEBPACK_IMPORTED_MODULE_3__.AuthService), _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdirectiveInject"](_core_utils_config_service__WEBPACK_IMPORTED_MODULE_4__.ConfigService), _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_10__.NbToastrService), _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdirectiveInject"](_angular_platform_browser__WEBPACK_IMPORTED_MODULE_11__.Title), _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdirectiveInject"](_core_api_admission_service__WEBPACK_IMPORTED_MODULE_5__.AdmissionService)); };
ResetPasswordComponent.ɵcmp = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdefineComponent"]({ type: ResetPasswordComponent, selectors: [["skr-reset-password"]], decls: 63, vars: 6, consts: [[1, "p-0"], [3, "flipped", "showToggleButton"], [1, "border-0"], [1, "p-0", "d-flex", "justify-content-center", "align-items-center"], [1, "rounded"], [1, "text-center"], [1, "row"], [1, "col-md"], ["alt", "Sokrates Logo", "width", "150", 3, "src"], [4, "ngIf"], [1, "text-center", "text-muted"], [1, "text-xs"], ["href", "https://sokrates.id", "target", "_blank"], ["href", "https://changelog.sokrates.co.id", "target", "_blank"], ["templateLoading", ""], ["templateDefault", ""], ["templateHostname", ""], ["templateResetPassword", ""], [1, "flex-grow-1", "m-0", "mb-3"], [1, "col-12"], [1, "row", "mt-3"], [1, "col-12", "form-group", "text-center"], [1, "col-12", "align-self-end", "mt-2"], [1, "row", "d-flex", "flex-column-reverse", "flex-md-column"], [1, "col-12", "form-group"], ["fullWidth", "", "nbButton", "", "nbSpinnerStatus", "info", "status", "success", "type", "button", 3, "click"], ["id", "nb-global-spinner", 1, "spinner"], [1, "blob", "blob-0"], [1, "blob", "blob-1"], [1, "blob", "blob-2"], [1, "blob", "blob-3"], [1, "blob", "blob-4"], [1, "blob", "blob-5"], [4, "ngTemplateOutlet"], ["message", "", "status", "primary", 1, "bg-transparent", 3, "size"], [1, "my-3"], [1, "col-md-12", "text-center", "mb-5"], [1, "title"], ["icon", "settings-outline", 1, "cursor-pointer", 3, "click"], [1, "col-md-12"], ["href", "mailto:sokrates@binus.edu"], ["class", "bg-white", "message", "Checking backend API", "status", "primary", 4, "ngIf"], ["class", "col-12 form-control-group", 4, "ngIf"], ["message", "Checking backend API", "status", "primary", 1, "bg-white"], [1, "col-12", "form-control-group"], ["for", "fqdn"], [1, "input-group"], [1, "w-100"], ["aria-describedby", "fqdnHelp", "fullWidth", "", "id", "fqdn", "nbInput", "", "placeholder", "Enter FQDN", "shape", "rectangle", "type", "text", 1, "form-control", 3, "ngModel", "disabled", "ngModelOptions", "ngModelChange"], ["ghost", "", "nbButton", "", "nbSuffix", "", 3, "click"], ["class", "form-text text-danger text-xs", "id", "fqdnHelp", 4, "ngIf"], ["id", "fqdnHelp", 1, "form-text", "text-danger", "text-xs"], ["ngForm", "", 1, "flex-grow-1", "m-0", "mb-3", 3, "formGroup"], ["aria-describedby", "passwordHelp", "formControlName", "password", "fullWidth", "", "id", "password", "nbInput", "", "placeholder", "New Password", "shape", "rectangle", "tabindex", "2", 3, "autocomplete", "type"], ["ghost", "", "nbButton", "", "nbSuffix", "", "type", "button", 3, "click"], ["pack", "eva", 3, "icon"], ["aria-describedby", "passwordHelp", "formControlName", "confirm_password", "fullWidth", "", "id", "confirm_password", "nbInput", "", "placeholder", "Confirm Password", "shape", "rectangle", "tabindex", "2", 3, "autocomplete", "type"], ["fullWidth", "", "nbButton", "", "nbSpinnerStatus", "info", "status", "success", "type", "submit", 3, "disabled", "nbSpinner", "click"], ["class", "form-text invalid-feedback d-block text-xs", 4, "ngIf"], ["class", "form-text text-danger text-xs", 4, "ngIf"], [1, "form-text", "invalid-feedback", "d-block", "text-xs"], [1, "form-text", "text-danger", "text-xs"], [1, "col-12", "mt-3", "align-self-end"], ["role", "alert", 1, "alert", "alert-danger", "text-center"]], template: function ResetPasswordComponent_Template(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "nb-layout");
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](1, "nb-layout-column", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](2, "nb-flip-card", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](3, "nb-card-front");
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](4, "nb-card", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](5, "nb-layout");
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](6, "nb-layout-column", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](7, "nb-card", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](8, "nb-card-header", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](9, "div", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](10, "div", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](11, "img", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](12, "nb-card-body");
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](13, ResetPasswordComponent_ng_container_13_Template, 9, 0, "ng-container", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](14, ResetPasswordComponent_ng_container_14_Template, 3, 1, "ng-container", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](15, "nb-card-footer", 10);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](16, "span", 11);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](17, "Powered by\u00A0");
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](18, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](19, "a", 12);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](20, "Sokrates");
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](21, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](22, "span", 11);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](23, "a", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](24, "v-next");
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](25, ResetPasswordComponent_ng_template_25_Template, 1, 1, "ng-template", null, 14, _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplateRefExtractor"]);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](27, ResetPasswordComponent_ng_template_27_Template, 1, 1, "ng-template", null, 15, _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplateRefExtractor"]);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](29, ResetPasswordComponent_ng_template_29_Template, 13, 2, "ng-template", null, 16, _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplateRefExtractor"]);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](31, ResetPasswordComponent_ng_template_31_Template, 22, 15, "ng-template", null, 17, _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplateRefExtractor"]);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](33, "nb-card-back");
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](34, "nb-card", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](35, "nb-layout");
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](36, "nb-layout-column", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](37, "nb-card", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](38, "nb-card-header", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](39, "div", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](40, "div", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](41, "img", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](42, "nb-card-body");
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](43, "div", 18);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](44, "div", 19);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](45, "div", 20);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](46, "div", 21);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](47, " Your password has been reset successfully. Please login to continue. ");
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](48, "div", 22);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](49, "div", 23);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](50, "div", 24);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](51, "button", 25);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵlistener"]("click", function ResetPasswordComponent_Template_button_click_51_listener() { return ctx.onClickBackToLogin(); });
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](52, " Back to Login Page ");
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](53, "nb-card-footer", 10);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](54, "span", 11);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](55, "Powered by\u00A0");
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](56, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](57, "a", 12);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](58, "Sokrates");
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](59, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](60, "span", 11);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](61, "a", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](62, "v-next");
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    } if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("flipped", ctx.isFlipped)("showToggleButton", false);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](9);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("src", ctx.logoUrl, _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵsanitizeUrl"]);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", ctx.loading.full);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", !ctx.loading.full);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](27);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("src", ctx.logoUrl, _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵsanitizeUrl"]);
    } }, directives: [_nebular_theme__WEBPACK_IMPORTED_MODULE_10__.NbLayoutComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_10__.NbLayoutColumnComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_10__.NbFlipCardComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_10__.NbCardFrontComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_10__.NbCardComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_10__.NbCardHeaderComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_10__.NbCardBodyComponent, _angular_common__WEBPACK_IMPORTED_MODULE_12__.NgIf, _nebular_theme__WEBPACK_IMPORTED_MODULE_10__.NbCardFooterComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_10__.NbCardBackComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_10__.NbButtonComponent, _angular_common__WEBPACK_IMPORTED_MODULE_12__.NgTemplateOutlet, _nebular_theme__WEBPACK_IMPORTED_MODULE_10__.NbSpinnerComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_8__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_8__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_8__.NgForm, _nebular_theme__WEBPACK_IMPORTED_MODULE_10__.NbIconComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_10__.NbFormFieldComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_10__.NbInputDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_8__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_8__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_8__.NgModel, _nebular_theme__WEBPACK_IMPORTED_MODULE_10__.NbSuffixDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_8__.FormGroupDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_8__.FormControlName, _nebular_theme__WEBPACK_IMPORTED_MODULE_10__.NbSpinnerDirective], styles: ["nb-layout-column[_ngcontent-%COMP%]    > nb-card[_ngcontent-%COMP%] {\n  margin: 0;\n  width: 390px;\n  height: auto !important;\n}\n\nnb-card-body[_ngcontent-%COMP%] {\n  display: flex;\n  width: 100%;\n  padding: 0;\n}\n\nnb-card-body[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] {\n  display: block;\n  width: 100%;\n  max-width: 35rem;\n  margin: auto;\n}\n\ninput[_ngcontent-%COMP%]::-webkit-outer-spin-button, input[_ngcontent-%COMP%]::-webkit-inner-spin-button {\n  \n  -webkit-appearance: none;\n  margin: 0;\n  \n}\n\ninput[type=number][_ngcontent-%COMP%] {\n  -moz-appearance: textfield;\n  \n}\n\n.nb-flip-card[_ngcontent-%COMP%] {\n  width: 50%;\n}\n\n  .ng-dropdown-panel .ng-option {\n  white-space: normal !important;\n  word-wrap: break-word;\n  line-height: 1.4;\n  padding: 8px 12px;\n  height: auto;\n  min-height: auto;\n}\n\n  .ng-dropdown-panel .ng-option.ng-option-highlighted {\n  white-space: normal !important;\n}\n\n.reset-password[_ngcontent-%COMP%] {\n  text-decoration: none;\n  color: #007bff;\n}\n\n.reset-password[_ngcontent-%COMP%]:hover {\n  color: black;\n  cursor: pointer;\n}"], changeDetection: 0 });


/***/ })

}]);