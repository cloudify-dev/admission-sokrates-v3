(function () {
  function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t["return"] || t["return"](); } finally { if (u) throw o; } } }; }

  function _regeneratorRuntime() { "use strict"; /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */ _regeneratorRuntime = function _regeneratorRuntime() { return e; }; var t, e = {}, r = Object.prototype, n = r.hasOwnProperty, o = Object.defineProperty || function (t, e, r) { t[e] = r.value; }, i = "function" == typeof Symbol ? Symbol : {}, a = i.iterator || "@@iterator", c = i.asyncIterator || "@@asyncIterator", u = i.toStringTag || "@@toStringTag"; function define(t, e, r) { return Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }), t[e]; } try { define({}, ""); } catch (t) { define = function define(t, e, r) { return t[e] = r; }; } function wrap(t, e, r, n) { var i = e && e.prototype instanceof Generator ? e : Generator, a = Object.create(i.prototype), c = new Context(n || []); return o(a, "_invoke", { value: makeInvokeMethod(t, r, c) }), a; } function tryCatch(t, e, r) { try { return { type: "normal", arg: t.call(e, r) }; } catch (t) { return { type: "throw", arg: t }; } } e.wrap = wrap; var h = "suspendedStart", l = "suspendedYield", f = "executing", s = "completed", y = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} var p = {}; define(p, a, function () { return this; }); var d = Object.getPrototypeOf, v = d && d(d(values([]))); v && v !== r && n.call(v, a) && (p = v); var g = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(p); function defineIteratorMethods(t) { ["next", "throw", "return"].forEach(function (e) { define(t, e, function (t) { return this._invoke(e, t); }); }); } function AsyncIterator(t, e) { function invoke(r, o, i, a) { var c = tryCatch(t[r], t, o); if ("throw" !== c.type) { var u = c.arg, h = u.value; return h && "object" == typeof h && n.call(h, "__await") ? e.resolve(h.__await).then(function (t) { invoke("next", t, i, a); }, function (t) { invoke("throw", t, i, a); }) : e.resolve(h).then(function (t) { u.value = t, i(u); }, function (t) { return invoke("throw", t, i, a); }); } a(c.arg); } var r; o(this, "_invoke", { value: function value(t, n) { function callInvokeWithMethodAndArg() { return new e(function (e, r) { invoke(t, n, e, r); }); } return r = r ? r.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg(); } }); } function makeInvokeMethod(e, r, n) { var o = h; return function (i, a) { if (o === f) throw Error("Generator is already running"); if (o === s) { if ("throw" === i) throw a; return { value: t, done: !0 }; } for (n.method = i, n.arg = a;;) { var c = n.delegate; if (c) { var u = maybeInvokeDelegate(c, n); if (u) { if (u === y) continue; return u; } } if ("next" === n.method) n.sent = n._sent = n.arg;else if ("throw" === n.method) { if (o === h) throw o = s, n.arg; n.dispatchException(n.arg); } else "return" === n.method && n.abrupt("return", n.arg); o = f; var p = tryCatch(e, r, n); if ("normal" === p.type) { if (o = n.done ? s : l, p.arg === y) continue; return { value: p.arg, done: n.done }; } "throw" === p.type && (o = s, n.method = "throw", n.arg = p.arg); } }; } function maybeInvokeDelegate(e, r) { var n = r.method, o = e.iterator[n]; if (o === t) return r.delegate = null, "throw" === n && e.iterator["return"] && (r.method = "return", r.arg = t, maybeInvokeDelegate(e, r), "throw" === r.method) || "return" !== n && (r.method = "throw", r.arg = new TypeError("The iterator does not provide a '" + n + "' method")), y; var i = tryCatch(o, e.iterator, r.arg); if ("throw" === i.type) return r.method = "throw", r.arg = i.arg, r.delegate = null, y; var a = i.arg; return a ? a.done ? (r[e.resultName] = a.value, r.next = e.nextLoc, "return" !== r.method && (r.method = "next", r.arg = t), r.delegate = null, y) : a : (r.method = "throw", r.arg = new TypeError("iterator result is not an object"), r.delegate = null, y); } function pushTryEntry(t) { var e = { tryLoc: t[0] }; 1 in t && (e.catchLoc = t[1]), 2 in t && (e.finallyLoc = t[2], e.afterLoc = t[3]), this.tryEntries.push(e); } function resetTryEntry(t) { var e = t.completion || {}; e.type = "normal", delete e.arg, t.completion = e; } function Context(t) { this.tryEntries = [{ tryLoc: "root" }], t.forEach(pushTryEntry, this), this.reset(!0); } function values(e) { if (e || "" === e) { var r = e[a]; if (r) return r.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) { var o = -1, i = function next() { for (; ++o < e.length;) if (n.call(e, o)) return next.value = e[o], next.done = !1, next; return next.value = t, next.done = !0, next; }; return i.next = i; } } throw new TypeError(typeof e + " is not iterable"); } return GeneratorFunction.prototype = GeneratorFunctionPrototype, o(g, "constructor", { value: GeneratorFunctionPrototype, configurable: !0 }), o(GeneratorFunctionPrototype, "constructor", { value: GeneratorFunction, configurable: !0 }), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, u, "GeneratorFunction"), e.isGeneratorFunction = function (t) { var e = "function" == typeof t && t.constructor; return !!e && (e === GeneratorFunction || "GeneratorFunction" === (e.displayName || e.name)); }, e.mark = function (t) { return Object.setPrototypeOf ? Object.setPrototypeOf(t, GeneratorFunctionPrototype) : (t.__proto__ = GeneratorFunctionPrototype, define(t, u, "GeneratorFunction")), t.prototype = Object.create(g), t; }, e.awrap = function (t) { return { __await: t }; }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, c, function () { return this; }), e.AsyncIterator = AsyncIterator, e.async = function (t, r, n, o, i) { void 0 === i && (i = Promise); var a = new AsyncIterator(wrap(t, r, n, o), i); return e.isGeneratorFunction(r) ? a : a.next().then(function (t) { return t.done ? t.value : a.next(); }); }, defineIteratorMethods(g), define(g, u, "Generator"), define(g, a, function () { return this; }), define(g, "toString", function () { return "[object Generator]"; }), e.keys = function (t) { var e = Object(t), r = []; for (var n in e) r.push(n); return r.reverse(), function next() { for (; r.length;) { var t = r.pop(); if (t in e) return next.value = t, next.done = !1, next; } return next.done = !0, next; }; }, e.values = values, Context.prototype = { constructor: Context, reset: function reset(e) { if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(resetTryEntry), !e) for (var r in this) "t" === r.charAt(0) && n.call(this, r) && !isNaN(+r.slice(1)) && (this[r] = t); }, stop: function stop() { this.done = !0; var t = this.tryEntries[0].completion; if ("throw" === t.type) throw t.arg; return this.rval; }, dispatchException: function dispatchException(e) { if (this.done) throw e; var r = this; function handle(n, o) { return a.type = "throw", a.arg = e, r.next = n, o && (r.method = "next", r.arg = t), !!o; } for (var o = this.tryEntries.length - 1; o >= 0; --o) { var i = this.tryEntries[o], a = i.completion; if ("root" === i.tryLoc) return handle("end"); if (i.tryLoc <= this.prev) { var c = n.call(i, "catchLoc"), u = n.call(i, "finallyLoc"); if (c && u) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } else if (c) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); } else { if (!u) throw Error("try statement without catch or finally"); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } } } }, abrupt: function abrupt(t, e) { for (var r = this.tryEntries.length - 1; r >= 0; --r) { var o = this.tryEntries[r]; if (o.tryLoc <= this.prev && n.call(o, "finallyLoc") && this.prev < o.finallyLoc) { var i = o; break; } } i && ("break" === t || "continue" === t) && i.tryLoc <= e && e <= i.finallyLoc && (i = null); var a = i ? i.completion : {}; return a.type = t, a.arg = e, i ? (this.method = "next", this.next = i.finallyLoc, y) : this.complete(a); }, complete: function complete(t, e) { if ("throw" === t.type) throw t.arg; return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && e && (this.next = e), y; }, finish: function finish(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.finallyLoc === t) return this.complete(r.completion, r.afterLoc), resetTryEntry(r), y; } }, "catch": function _catch(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.tryLoc === t) { var n = r.completion; if ("throw" === n.type) { var o = n.arg; resetTryEntry(r); } return o; } } throw Error("illegal catch attempt"); }, delegateYield: function delegateYield(e, r, n) { return this.delegate = { iterator: values(e), resultName: r, nextLoc: n }, "next" === this.method && (this.arg = t), y; } }, e; }

  function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }

  function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }

  function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }

  function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }

  function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }

  function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }

  function _classCallCheck(a, n) { if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function"); }

  function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }

  function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }

  function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }

  function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }

  (self["webpackChunksokrates_admission_frontend"] = self["webpackChunksokrates_admission_frontend"] || []).push([["src_app_pages_admission_test-schedule-menu_test-schedule-menu_module_ts"], {
    /***/
    45737:
    /*!*********************************************!*\
      !*** ./src/app/@core/api/tenant.service.ts ***!
      \*********************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "TenantService": function TenantService() {
          return (
            /* binding */
            _TenantService
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! @angular/core */
      42741);
      /* harmony import */


      var _angular_common_http__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! @angular/common/http */
      31887);
      /* harmony import */


      var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! @angular/router */
      29535);
      /* harmony import */


      var _utils_config_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ../utils/config.service */
      95698);

      var _TenantService = /*#__PURE__*/function () {
        function _TenantService(http, router, configService) {
          _classCallCheck(this, _TenantService);

          this.http = http;
          this.router = router;
          this.configService = configService;
          this.service = 'tenant-http';
          this.urlTenantHostnameV1 = '/v1/hostnames';
        }

        return _createClass(_TenantService, [{
          key: "lookup",
          value: function lookup(origin) {
            // setup monolith
            if (origin !== '') {
              this.configService.setClientHostname(origin.replace(/^https?:\/\//, ''));
              this.configService.setClientUrl(this.configService.deriveClientHost(origin), true);
            }

            origin = encodeURIComponent(origin);
            var url = this.configService.getApiUrl(this.service, "".concat(this.urlTenantHostnameV1, "/lookup/").concat(origin));
            return this.http.get(url);
          }
        }, {
          key: "check",
          value: function check(fqdn) {
            origin = encodeURIComponent(origin);
            var url = this.configService.getApiUrl(this.service, "".concat(this.urlTenantHostnameV1, "/").concat(fqdn)); // setup monolith

            if (fqdn !== '') {
              // di microservice, fqdn gk bisa pakai local, jadinya harus set sendiri.
              // yang ada kata-kata client itu buat ke monolith.
              // contoh di local:
              // const splitFqdn = fqdn.split('.');
              // this.configService.setClientUrl(`${splitFqdn[0]}.sokrates.local`, false);
              // this.configService.setClientHostname(`${splitFqdn[0]}.sokrates.local`);
              // aslinya gini (kalau ngepush, ini yang diuncomment):
              this.configService.setClientHostname(fqdn); // sebelum set config client url, pastikan untuk tambahin port 4430

              if (fqdn.includes('sokrates.xyz')) {
                fqdn += ':4430';
              }

              this.configService.setClientUrl(fqdn, true);
            }

            return this.http.get(url);
          }
        }, {
          key: "getTenantSettings",
          value: function getTenantSettings(data) {
            var url = this.configService.getApiUrl(this.service, '/v1/tenant-settings');
            return this.http.post(url, data);
          }
        }, {
          key: "getTenantProducts",
          value: function getTenantProducts(tenantUuid) {
            var url = this.configService.getApiUrl(this.service, '/v1/tenant-products');
            return this.http.get(url, {
              params: {
                tenant_uuid: tenantUuid
              }
            });
          }
        }, {
          key: "getSokratesTenantProducts",
          value: function getSokratesTenantProducts(tenantUuid) {
            var url = this.configService.getApiUrl(this.service, '/v1/sokrates-tenant-products');
            return this.http.get(url, {
              params: {
                tenant_uuid: tenantUuid
              }
            });
          }
        }]);
      }();

      _TenantService.ɵfac = function TenantService_Factory(t) {
        return new (t || _TenantService)(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵinject"](_angular_common_http__WEBPACK_IMPORTED_MODULE_2__.HttpClient), _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵinject"](_angular_router__WEBPACK_IMPORTED_MODULE_3__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵinject"](_utils_config_service__WEBPACK_IMPORTED_MODULE_0__.ConfigService));
      };

      _TenantService.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineInjectable"]({
        token: _TenantService,
        factory: _TenantService.ɵfac
      });
      /***/
    },

    /***/
    52327:
    /*!**********************************************************************************************************************!*\
      !*** ./src/app/pages/admission/test-schedule-menu/test-schedule-menu-add -v2/test-schedule-menu-add-v2.component.ts ***!
      \**********************************************************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "TestScheduleMenuAddV2Component": function TestScheduleMenuAddV2Component() {
          return (
            /* binding */
            _TestScheduleMenuAddV2Component
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var tslib__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(
      /*! tslib */
      65353);
      /* harmony import */


      var _angular_forms__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(
      /*! @angular/forms */
      93324);
      /* harmony import */


      var _core_data_code__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ../../../../@core/data/code */
      93605);
      /* harmony import */


      var _core_data_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! ../../../../@core/data/page */
      63784);
      /* harmony import */


      var rxjs_operators__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(
      /*! rxjs/operators */
      37299);
      /* harmony import */


      var rxjs_operators__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(
      /*! rxjs/operators */
      57689);
      /* harmony import */


      var rxjs_operators__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(
      /*! rxjs/operators */
      88561);
      /* harmony import */


      var _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(
      /*! @swimlane/ngx-datatable */
      85297);
      /* harmony import */


      var sweetalert2__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! sweetalert2 */
      3420);
      /* harmony import */


      var sweetalert2__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(sweetalert2__WEBPACK_IMPORTED_MODULE_2__);
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(
      /*! @angular/core */
      42741);
      /* harmony import */


      var _angular_router__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(
      /*! @angular/router */
      29535);
      /* harmony import */


      var _nebular_theme__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(
      /*! @nebular/theme */
      53881);
      /* harmony import */


      var _core_api_admission_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! ../../../../@core/api/admission.service */
      78891);
      /* harmony import */


      var _core_utils_ckeditor_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! ../../../../@core/utils/ckeditor.service */
      9019);
      /* harmony import */


      var _core_api_auth_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! ../../../../@core/api/auth.service */
      20586);
      /* harmony import */


      var _core_api_tenant_service__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! ../../../../@core/api/tenant.service */
      45737);
      /* harmony import */


      var _theme_components_select_options_academic_year_academic_year_component__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
      /*! ../../../../@theme/components/select-options/academic-year/academic-year.component */
      51266);
      /* harmony import */


      var _angular_common__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(
      /*! @angular/common */
      16274);
      /* harmony import */


      var _theme_components_select_options_school_level_and_location_filtered_school_level_and_location_filtered_component__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(
      /*! ../../../../@theme/components/select-options/school-level-and-location-filtered/school-level-and-location-filtered.component */
      23414);
      /* harmony import */


      var _core_components_select_batch_select_batch_component__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(
      /*! ../../../../@core/components/select-batch/select-batch.component */
      35860);
      /* harmony import */


      var _ckeditor_ckeditor5_angular__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(
      /*! @ckeditor/ckeditor5-angular */
      1544);
      /* harmony import */


      var _sweetalert2_ngx_sweetalert2__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(
      /*! @sweetalert2/ngx-sweetalert2 */
      38402);
      /* harmony import */


      var _theme_components_status_loading_status_loading_component__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(
      /*! ../../../../@theme/components/status-loading/status-loading.component */
      43107);
      /* harmony import */


      var _core_components_select_criteria_select_criteria_component__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(
      /*! ../../../../@core/components/select-criteria/select-criteria.component */
      66398);
      /* harmony import */


      var _core_components_select_assessment_select_assessment_component__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(
      /*! ../../../../@core/components/select-assessment/select-assessment.component */
      88956);
      /* harmony import */


      var _theme_components_select_options_room_room_component__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(
      /*! ../../../../@theme/components/select-options/room/room.component */
      61427);
      /* harmony import */


      var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(
      /*! @ngx-translate/core */
      81633);

      var _c0 = ["tableCandidateList"];
      var _c1 = ["quizListModal"];

      function TestScheduleMenuAddV2Component_ng_container_12_span_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "span", 17);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](2, 1, "main.required_academic_year"), " ");
        }
      }

      function TestScheduleMenuAddV2Component_ng_container_12_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](1, TestScheduleMenuAddV2Component_ng_container_12_span_1_Template, 3, 3, "span", 16);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r0.scheduleForm.controls["academic_year"].errors["required"]);
        }
      }

      function TestScheduleMenuAddV2Component_ng_container_20_span_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "span", 17);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](2, 1, "other.menu_admission.test_schedule.add.required_school_level"), " ");
        }
      }

      function TestScheduleMenuAddV2Component_ng_container_20_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](1, TestScheduleMenuAddV2Component_ng_container_20_span_1_Template, 3, 3, "span", 16);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r1.scheduleForm.controls["school_level_id"].errors["required"]);
        }
      }

      function TestScheduleMenuAddV2Component_ng_container_29_span_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "span", 17);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](2, 1, "other.menu_admission.test_schedule.add.required_registration_batch"), " ");
        }
      }

      function TestScheduleMenuAddV2Component_ng_container_29_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](1, TestScheduleMenuAddV2Component_ng_container_29_span_1_Template, 3, 3, "span", 16);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r2.scheduleForm.controls["batch_id"].errors["required"]);
        }
      }

      function TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_button_6_Template(rf, ctx) {
        if (rf & 1) {
          var _r26 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "button", 57);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("click", function TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_button_6_Template_button_click_0_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r26);

            var groupIdx_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().index;

            var ctx_r24 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](3);

            return ctx_r24.onRemoveScheduleGroup(groupIdx_r12);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](1, "nb-icon", 58);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](3, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](3, 1, "main.delete"), " ");
        }
      }

      function TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_45_tr_1_Template(rf, ctx) {
        if (rf & 1) {
          var _r31 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "tr");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](1, "td", 59);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](2, "nb-checkbox", 60);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("checkedChange", function TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_45_tr_1_Template_nb_checkbox_checkedChange_2_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r31);

            var candidate_r27 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().$implicit;

            var groupIdx_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().index;

            var ctx_r29 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](3);

            return ctx_r29.onToggleCandidateInGroup(candidate_r27, groupIdx_r12);
          });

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
        }

        if (rf & 2) {
          var candidate_r27 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().$implicit;

          var groupIdx_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().index;

          var ctx_r28 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](3);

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
        }
      }

      function TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_45_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](1, TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_45_tr_1_Template, 12, 8, "tr", 6);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var candidate_r27 = ctx.$implicit;

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", candidate_r27);
        }
      }

      function TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_tr_46_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "tr");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](1, "td", 61);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](2, "skr-status-loading", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("show", true);
        }
      }

      function TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_div_47_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "div", 62);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](2, 1, "other.menu_admission.test_schedule.add.no_candidates"), " ");
        }
      }

      function TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_48_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](1, "span", 17);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](3, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](3, 1, "other.menu_admission.test_schedule.add.required_candidate"), " ");
        }
      }

      function TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_89_ng_container_6_span_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "span", 17);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](2, 1, "other.menu_admission.test_schedule.add.required_test_criteria"), " ");
        }
      }

      function TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_89_ng_container_6_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](1, TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_89_ng_container_6_span_1_Template, 3, 3, "span", 16);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var criteriaIdx_r36 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().index;

          var groupIdx_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().index;

          var ctx_r37 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r37.onGetCriteriaFormsForGroup(groupIdx_r12).at(criteriaIdx_r36).get("criteria_id").errors["required"]);
        }
      }

      function TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_89_ng_container_10_span_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "span", 17);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](2, 1, "other.menu_admission.test_schedule.add.required_test_assessment"), " ");
        }
      }

      function TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_89_ng_container_10_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](1, TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_89_ng_container_10_span_1_Template, 3, 3, "span", 16);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var criteriaIdx_r36 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().index;

          var groupIdx_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().index;

          var ctx_r38 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r38.onGetCriteriaFormsForGroup(groupIdx_r12).at(criteriaIdx_r36).get("assessment_id").errors["required"]);
        }
      }

      function TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_89_ng_container_16_span_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "span", 17);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](2, 1, "other.menu_admission.test_schedule.add.required_date"), " ");
        }
      }

      function TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_89_ng_container_16_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](1, TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_89_ng_container_16_span_1_Template, 3, 3, "span", 16);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var criteriaIdx_r36 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().index;

          var groupIdx_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().index;

          var ctx_r40 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r40.onGetCriteriaFormsForGroup(groupIdx_r12).at(criteriaIdx_r36).get("date").errors["required"]);
        }
      }

      function TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_89_ng_container_21_span_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "span", 17);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](2, 1, "other.menu_admission.test_schedule.add.required_start_time"), " ");
        }
      }

      function TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_89_ng_container_21_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](1, TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_89_ng_container_21_span_1_Template, 3, 3, "span", 16);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var criteriaIdx_r36 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().index;

          var groupIdx_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().index;

          var ctx_r42 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r42.onGetCriteriaFormsForGroup(groupIdx_r12).at(criteriaIdx_r36).get("start_time").errors["required"]);
        }
      }

      function TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_89_ng_container_26_span_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "span", 17);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](2, 1, "other.menu_admission.test_schedule.add.required_end_time"), " ");
        }
      }

      function TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_89_ng_container_26_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](1, TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_89_ng_container_26_span_1_Template, 3, 3, "span", 16);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var criteriaIdx_r36 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().index;

          var groupIdx_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().index;

          var ctx_r44 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r44.onGetCriteriaFormsForGroup(groupIdx_r12).at(criteriaIdx_r36).get("end_time").errors["required"]);
        }
      }

      function TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_89_ng_container_30_span_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "span", 17);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](2, 1, "other.menu_admission.test_schedule.add.required_room"), " ");
        }
      }

      function TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_89_ng_container_30_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](1, TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_89_ng_container_30_span_1_Template, 3, 3, "span", 16);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var criteriaIdx_r36 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().index;

          var groupIdx_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().index;

          var ctx_r45 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r45.onGetCriteriaFormsForGroup(groupIdx_r12).at(criteriaIdx_r36).get("room_id").errors["required"]);
        }
      }

      function TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_89_Template(rf, ctx) {
        if (rf & 1) {
          var _r66 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](1, 29);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](2, "tr");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](3, "td", 63);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](4, "skr-select-criteria", 64);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("criteriaChanged", function TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_89_Template_skr_select_criteria_criteriaChanged_4_listener($event) {
            var restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r66);

            var criteriaIdx_r36 = restoredCtx.index;

            var groupIdx_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().index;

            var ctx_r64 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](3);

            return ctx_r64.onChangeCriteriaForGroup($event, groupIdx_r12, criteriaIdx_r36);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](5, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](6, TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_89_ng_container_6_Template, 2, 1, "ng-container", 6);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](7, "td", 63);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](8, "skr-select-assessment", 65);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("assessmentChanged", function TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_89_Template_skr_select_assessment_assessmentChanged_8_listener($event) {
            var restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r66);

            var criteriaIdx_r36 = restoredCtx.index;

            var groupIdx_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().index;

            var ctx_r67 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](3);

            return ctx_r67.onChangeAssessmentForGroup($event, groupIdx_r12, criteriaIdx_r36);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](10, TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_89_ng_container_10_Template, 2, 1, "ng-container", 6);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](11, "td");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](12, "input", 66);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("keydown", function TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_89_Template_input_keydown_12_listener() {
            return false;
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](13, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](14, "nb-datepicker", 53, 67);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](16, TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_89_ng_container_16_Template, 2, 1, "ng-container", 6);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](17, "td");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](18, "input", 68);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("keydown", function TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_89_Template_input_keydown_18_listener() {
            return false;
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](19, "nb-timepicker", null, 69);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](21, TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_89_ng_container_21_Template, 2, 1, "ng-container", 6);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](22, "td");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](23, "input", 70);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("keydown", function TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_89_Template_input_keydown_23_listener() {
            return false;
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](24, "nb-timepicker", null, 71);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](26, TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_89_ng_container_26_Template, 2, 1, "ng-container", 6);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](27, "td", 63);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](28, "skr-select-room", 72);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("roomChanged", function TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_89_Template_skr_select_room_roomChanged_28_listener($event) {
            var restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r66);

            var criteriaIdx_r36 = restoredCtx.index;

            var groupIdx_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().index;

            var ctx_r72 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](3);

            return ctx_r72.onChangeRoomForGroup($event, groupIdx_r12, criteriaIdx_r36);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](29, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](30, TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_89_ng_container_30_Template, 2, 1, "ng-container", 6);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var criteriaIdx_r36 = ctx.index;

          var _r39 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵreference"](15);

          var _r41 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵreference"](20);

          var _r43 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵreference"](25);

          var groupIdx_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().index;

          var ctx_r18 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](3);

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
        }
      }

      function TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_button_91_Template(rf, ctx) {
        if (rf & 1) {
          var _r77 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "button", 73);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("click", function TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_button_91_Template_button_click_0_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r77);

            var groupIdx_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().index;

            var ctx_r75 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](3);

            return ctx_r75.onPopCriteriaForm(groupIdx_r12);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1, " - ");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        }
      }

      function TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_106_span_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "span", 17);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](2, 1, "other.menu_admission.test_schedule.add.required_announcement_date"), " ");
        }
      }

      function TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_106_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](1, TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_106_span_1_Template, 3, 3, "span", 16);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var groupIdx_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().index;

          var ctx_r21 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r21.onGetScheduleGroups().at(groupIdx_r12).get("announcement_datetime").errors["required"]);
        }
      }

      function TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_117_span_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "span", 17);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](2, 1, "other.menu_admission.test_schedule.add.required_announcement_time"), " ");
        }
      }

      function TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_117_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](1, TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_117_span_1_Template, 3, 3, "span", 16);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var groupIdx_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().index;

          var ctx_r23 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r23.onGetScheduleGroups().at(groupIdx_r12).get("announcement_time").errors["required"]);
        }
      }

      function TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_Template(rf, ctx) {
        if (rf & 1) {
          var _r83 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();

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

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("scroll", function TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_Template_div_scroll_26_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r83);

            var ctx_r82 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](3);

            return ctx_r82.onCandidateScroll($event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](27, "table", 38);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](28, "thead", 39);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](29, "tr");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](30, "th", 40);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](31, "nb-checkbox", 41);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("checkedChange", function TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_Template_nb_checkbox_checkedChange_31_listener($event) {
            var restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r83);

            var groupIdx_r12 = restoredCtx.index;

            var ctx_r84 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](3);

            return ctx_r84.onToggleAllCandidatesInGroup($event, groupIdx_r12);
          });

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

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("click", function TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_Template_button_click_92_listener() {
            var restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r83);

            var groupIdx_r12 = restoredCtx.index;

            var ctx_r85 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](3);

            return ctx_r85.onPushCriteriaForm(groupIdx_r12);
          });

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

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("keydown", function TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_Template_input_keydown_102_listener() {
            return false;
          });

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

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("keydown", function TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_Template_input_keydown_114_listener() {
            return false;
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](115, "nb-timepicker", null, 56);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](117, TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_ng_container_117_Template, 2, 1, "ng-container", 6);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var groupIdx_r12 = ctx.index;

          var _r20 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵreference"](105);

          var _r22 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵreference"](116);

          var ctx_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](3);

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
        }
      }

      function TestScheduleMenuAddV2Component_ng_container_42_div_5_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "div");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](1, TestScheduleMenuAddV2Component_ng_container_42_div_5_nb_card_1_Template, 118, 73, "nb-card", 25);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngForOf", ctx_r9.onGetScheduleGroups().controls);
        }
      }

      function TestScheduleMenuAddV2Component_ng_container_42_Template(rf, ctx) {
        if (rf & 1) {
          var _r89 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();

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

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("click", function TestScheduleMenuAddV2Component_ng_container_42_Template_button_click_7_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r89);

            var ctx_r88 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();

            return ctx_r88.onAddScheduleGroup();
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](8, "nb-icon", 24);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](9);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](10, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("show", ctx_r3.datatableHide && ctx_r3.loading.candidate > 0);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", !ctx_r3.datatableHide);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](10, 3, "other.menu_admission.test_schedule.add.add_schedule_group"), " ");
        }
      }

      function TestScheduleMenuAddV2Component_ng_template_60_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "nb-card", 74);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](1, "nb-card-header");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](3, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](4, "nb-card-body");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](5, " WOW ");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](3, 1, "menu.question_bank.question"));
        }
      }

      var _c2 = function _c2(a0, a1, a7, a8) {
        return {
          title: a0,
          text: a1,
          showCloseButton: true,
          showCancelButton: true,
          icon: "warning",
          cancelButtonColor: "#cc8800",
          confirmButtonColor: "#3085d6",
          confirmButtonText: a7,
          cancelButtonText: a8,
          reverseButtons: true
        };
      };

      var _c3 = function _c3(a0, a1, a7, a8) {
        return {
          title: a0,
          text: a1,
          showCloseButton: true,
          showCancelButton: true,
          cancelButtonColor: "#cc8800",
          confirmButtonColor: "#3085d6",
          icon: "warning",
          confirmButtonText: a7,
          cancelButtonText: a8,
          reverseButtons: true
        };
      };

      var _TestScheduleMenuAddV2Component = /*#__PURE__*/function () {
        function _TestScheduleMenuAddV2Component(router, route, toastr, dialogService, admissionService, ref, ckeditorService, authService, tenantService) {
          _classCallCheck(this, _TestScheduleMenuAddV2Component);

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
            sorts: [{
              prop: 'form_number',
              dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_15__.SortDirection.asc
            }, {
              prop: 'candidate_name',
              dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_15__.SortDirection.asc
            }, {
              prop: 'gender',
              dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_15__.SortDirection.asc
            }, {
              prop: 'date_of_birth',
              dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_15__.SortDirection.asc
            }]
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
            quizIds: []
          };
          this.subscriber = {
            save: null,
            candidate: null,
            search: null
          };
          this.subscription = {
            me: null,
            tenant_products: null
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

        return _createClass(_TestScheduleMenuAddV2Component, [{
          key: "ngOnInit",
          value: function ngOnInit() {
            this.initScheduleForm();
            this.initCandidateSearch();
            this.loading.quiz.push({
              save: false
            });
            this.loading.quizIds.push({
              isExist: false,
              quizId: null
            });
            this.me();
          }
        }, {
          key: "initCandidateSearch",
          value: function initCandidateSearch() {
            var _this = this;

            this.subscriber.search = this.search.valueChanges.pipe((0, rxjs_operators__WEBPACK_IMPORTED_MODULE_17__.debounceTime)(500), (0, rxjs_operators__WEBPACK_IMPORTED_MODULE_18__.distinctUntilChanged)()).subscribe(function () {
              if (_this.scheduleForm.controls['batch_id'].value) {
                _this.setPage(null, true);
              }
            });
          }
        }, {
          key: "initScheduleForm",
          value: function initScheduleForm() {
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
              schedule_groups: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormArray([])
            });
          }
        }, {
          key: "onGetScheduleGroups",
          value: function onGetScheduleGroups() {
            return this.scheduleForm.controls['schedule_groups'];
          }
        }, {
          key: "onGetCriteriaFormsForGroup",
          value: function onGetCriteriaFormsForGroup(groupIndex) {
            return this.onGetScheduleGroups().at(groupIndex).get('criteria_forms');
          }
        }, {
          key: "onNewScheduleGroup",
          value: function onNewScheduleGroup() {
            return new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormGroup({
              announcement_datetime: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.Validators.required),
              announcement_time: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.Validators.required),
              criteria_forms: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormArray([this.onNewCriteriaForm()]),
              candidate_ids: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl([], _angular_forms__WEBPACK_IMPORTED_MODULE_16__.Validators.required)
            });
          }
        }, {
          key: "onNewCriteriaForm",
          value: function onNewCriteriaForm() {
            var form = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : null;
            return new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormGroup({
              criteria_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(form ? form.criteria_id : null, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.Validators.required),
              assessment_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(form ? form.assessment_id : null, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.Validators.required),
              date: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(form ? form.date : null, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.Validators.required),
              start_time: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(form ? form.start_time : null, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.Validators.required),
              end_time: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(form ? form.end_time : null, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.Validators.required),
              room_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(form ? form.room_id : null, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.Validators.required)
            });
          }
        }, {
          key: "onAddScheduleGroup",
          value: function onAddScheduleGroup() {
            var newGroupIndex = this.onGetScheduleGroups().length;
            this.onGetScheduleGroups().push(this.onNewScheduleGroup());
            this.scheduleGroupCandidates[newGroupIndex] = [];
            this.loading.candidateAll.push(false);
            this.loading.quiz.push({
              save: false
            });
            this.loading.quizIds.push({
              isExist: false,
              quizId: null
            });
          }
        }, {
          key: "onRemoveScheduleGroup",
          value: function onRemoveScheduleGroup(groupIndex) {
            var _this2 = this;

            if (this.onGetScheduleGroups().length > 1) {
              this.onGetScheduleGroups().removeAt(groupIndex); // Reindex the candidates tracking

              var newCandidates = {};
              Object.keys(this.scheduleGroupCandidates).forEach(function (key, idx) {
                var numKey = parseInt(key, 10);

                if (numKey < groupIndex) {
                  newCandidates[numKey] = _this2.scheduleGroupCandidates[numKey];
                } else if (numKey > groupIndex) {
                  newCandidates[numKey - 1] = _this2.scheduleGroupCandidates[numKey];
                }
              });
              this.scheduleGroupCandidates = newCandidates;
              this.loading.candidateAll.splice(groupIndex, 1);
              this.loading.quiz.splice(groupIndex, 1);
              this.loading.quizIds.splice(groupIndex, 1);
            }
          }
        }, {
          key: "onPushCriteriaForm",
          value: function onPushCriteriaForm(groupIndex) {
            var form = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : null;
            this.onGetCriteriaFormsForGroup(groupIndex).push(this.onNewCriteriaForm(form));
          }
        }, {
          key: "onPopCriteriaForm",
          value: function onPopCriteriaForm(groupIndex) {
            var criterias = this.onGetCriteriaFormsForGroup(groupIndex);

            if (criterias.length > 1) {
              criterias.removeAt(criterias.length - 1);
            }
          }
        }, {
          key: "isCandidateSelectedInGroup",
          value: function isCandidateSelectedInGroup(candidate, groupIndex) {
            var candidateIds = this.onGetScheduleGroups().at(groupIndex).get('candidate_ids').value || [];
            return candidateIds.includes(candidate.candidate_id);
          }
        }, {
          key: "onToggleCandidateInGroup",
          value: function onToggleCandidateInGroup(candidate, groupIndex) {
            var group = this.onGetScheduleGroups().at(groupIndex);

            var candidateIds = _toConsumableArray(group.get('candidate_ids').value || []);

            var index = candidateIds.indexOf(candidate.candidate_id);

            if (index === -1) {
              candidateIds.push(candidate.candidate_id);

              if (!this.scheduleGroupCandidates[groupIndex]) {
                this.scheduleGroupCandidates[groupIndex] = [];
              }

              this.scheduleGroupCandidates[groupIndex].push(candidate);
            } else {
              candidateIds.splice(index, 1);

              if (this.scheduleGroupCandidates[groupIndex]) {
                this.scheduleGroupCandidates[groupIndex] = this.scheduleGroupCandidates[groupIndex].filter(function (c) {
                  return c.candidate_id !== candidate.candidate_id;
                });
              }
            }

            group.get('candidate_ids').setValue(candidateIds);
            group.get('candidate_ids').markAsTouched();
            this.ref.detectChanges();
          }
        }, {
          key: "isLoadingAllCandidates",
          value: function isLoadingAllCandidates(groupIndex) {
            return !!this.loading.candidateAll[groupIndex];
          }
        }, {
          key: "isAllCandidatesSelectedInGroup",
          value: function isAllCandidatesSelectedInGroup(groupIndex) {
            var group = this.onGetScheduleGroups().at(groupIndex);

            if (!group) {
              return false;
            }

            var availableCandidates = this.getAvailableCandidatesForGroup(groupIndex);

            if (!availableCandidates.length) {
              return false;
            }

            var candidateIds = group.get('candidate_ids').value || [];
            return availableCandidates.every(function (candidate) {
              return candidateIds.includes(candidate.candidate_id);
            });
          }
        }, {
          key: "hasPartialCandidateSelection",
          value: function hasPartialCandidateSelection(groupIndex) {
            var group = this.onGetScheduleGroups().at(groupIndex);

            if (!group) {
              return false;
            }

            var candidateIds = group.get('candidate_ids').value || [];
            var availableCandidates = this.getAvailableCandidatesForGroup(groupIndex);
            var selectedVisibleCandidates = availableCandidates.filter(function (candidate) {
              return candidateIds.includes(candidate.candidate_id);
            });
            return selectedVisibleCandidates.length > 0 && selectedVisibleCandidates.length < availableCandidates.length;
          }
        }, {
          key: "onToggleAllCandidatesInGroup",
          value: function onToggleAllCandidatesInGroup(checked, groupIndex) {
            var _this3 = this;

            var group = this.onGetScheduleGroups().at(groupIndex);

            if (!group || this.isLoadingAllCandidates(groupIndex)) {
              return;
            }

            var totalElements = this.pageParam.total_elements || 0;

            if (totalElements === 0) {
              group.get('candidate_ids').setValue([]);
              this.scheduleGroupCandidates[groupIndex] = [];
              group.get('candidate_ids').markAsTouched();
              this.ref.detectChanges();
              return;
            }

            this.loading.candidateAll[groupIndex] = true;
            var requestVersion = this.candidateListVersion;
            this.ref.detectChanges();
            this.getParticipants({
              size: totalElements,
              offset: 0
            }).subscribe(function (pagedData) {
              if (requestVersion !== _this3.candidateListVersion || !pagedData) {
                _this3.loading.candidateAll[groupIndex] = false;

                _this3.ref.detectChanges();

                return;
              }

              var allCandidates = pagedData && pagedData.data || [];
              var allCandidateIds = allCandidates.map(function (candidate) {
                return candidate.candidate_id;
              });
              var currentCandidateIds = group.get('candidate_ids').value || [];
              var currentCandidates = _this3.scheduleGroupCandidates[groupIndex] || [];

              if (checked) {
                var availableCandidates = _this3.filterCandidatesForGroup(allCandidates, groupIndex);

                var candidateMap = new Map();
                [].concat(_toConsumableArray(currentCandidates), _toConsumableArray(availableCandidates)).forEach(function (candidate) {
                  candidateMap.set(candidate.candidate_id, candidate);
                });
                var candidateIds = Array.from(new Set([].concat(_toConsumableArray(currentCandidateIds), _toConsumableArray(availableCandidates.map(function (candidate) {
                  return candidate.candidate_id;
                })))));
                group.get('candidate_ids').setValue(candidateIds);
                _this3.scheduleGroupCandidates[groupIndex] = candidateIds.map(function (candidateId) {
                  return candidateMap.get(candidateId);
                }).filter(Boolean);
              } else {
                var _candidateIds = currentCandidateIds.filter(function (candidateId) {
                  return !allCandidateIds.includes(candidateId);
                });

                group.get('candidate_ids').setValue(_candidateIds);
                _this3.scheduleGroupCandidates[groupIndex] = currentCandidates.filter(function (candidate) {
                  return !allCandidateIds.includes(candidate.candidate_id);
                });
              }

              group.get('candidate_ids').markAsTouched();
              _this3.loading.candidateAll[groupIndex] = false;

              _this3.ref.detectChanges();
            }, function () {
              _this3.loading.candidateAll[groupIndex] = false;

              _this3.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);

              _this3.ref.detectChanges();
            });
          }
        }, {
          key: "getSelectedCandidateCount",
          value: function getSelectedCandidateCount(groupIndex) {
            var group = this.onGetScheduleGroups().at(groupIndex);
            return (group.get('candidate_ids').value || []).length;
          }
        }, {
          key: "getSelectedCandidatesForGroup",
          value: function getSelectedCandidatesForGroup(groupIndex) {
            return this.scheduleGroupCandidates[groupIndex] || [];
          }
        }, {
          key: "getAvailableCandidatesForGroup",
          value: function getAvailableCandidatesForGroup(groupIndex) {
            return this.filterCandidatesForGroup(this.candidates, groupIndex);
          }
        }, {
          key: "filterCandidatesForGroup",
          value: function filterCandidatesForGroup(candidates, groupIndex) {
            // Get all candidate IDs selected in other groups
            var otherGroupCandidateIds = [];

            for (var i = 0; i < this.onGetScheduleGroups().length; i++) {
              if (i !== groupIndex) {
                var ids = this.onGetScheduleGroups().at(i).get('candidate_ids').value || [];
                otherGroupCandidateIds.push.apply(otherGroupCandidateIds, _toConsumableArray(ids));
              }
            } // Filter candidates: include those not in other groups OR already selected in current group


            var currentGroupIds = this.onGetScheduleGroups().at(groupIndex).get('candidate_ids').value || [];
            return candidates.filter(function (c) {
              if (!c) return false; // Include if: not selected in other groups OR already selected in current group

              return !otherGroupCandidateIds.includes(c.candidate_id) || currentGroupIds.includes(c.candidate_id);
            });
          }
        }, {
          key: "getAvailableCandidateCount",
          value: function getAvailableCandidateCount(groupIndex) {
            return this.getAvailableCandidatesForGroup(groupIndex).length;
          }
        }, {
          key: "trackByCandidateId",
          value: function trackByCandidateId(index, candidate) {
            return candidate ? candidate.candidate_id : index;
          }
        }, {
          key: "onChangeAcademicYear",
          value: function onChangeAcademicYear(item) {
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
        }, {
          key: "onChangeSchoolLevelAndLocation",
          value: function onChangeSchoolLevelAndLocation(item) {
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
        }, {
          key: "onChangeBatch",
          value: function onChangeBatch(item) {
            this.scheduleForm.controls['batch_id'].markAsTouched();

            if (item) {
              this.scheduleForm.patchValue({
                batch_id: item.batch_id,
                has_candidate: true,
                batch_start_date: new Date(item.start_datetime),
                batch_end_date: new Date(item.end_datetime)
              });

              if (this.onGetScheduleGroups().length === 0) {
                this.onAddScheduleGroup();
              }
            } else {
              this.scheduleForm.patchValue({
                batch_id: null,
                has_candidate: false,
                batch_start_date: null,
                batch_end_date: null
              });
              this.candidates = [];
              this.selectedCandidates = [];
              this.selectedCandidatesReal = [];
              this.scheduleForm.controls['schedule_groups'].clear();
              this.scheduleGroupCandidates = {};
            }

            this.setPage(null, true);
          }
        }, {
          key: "onChangeCriteriaForGroup",
          value: function onChangeCriteriaForGroup(item, groupIndex, criteriaIndex) {
            this.onGetCriteriaFormsForGroup(groupIndex).at(criteriaIndex).get('criteria_id').setValue(item ? +item.criteria_id : null);
            this.onGetCriteriaFormsForGroup(groupIndex).at(criteriaIndex).get('assessment_id').setValue(null);
          }
        }, {
          key: "onChangeAssessmentForGroup",
          value: function onChangeAssessmentForGroup(item, groupIndex, criteriaIndex) {
            this.onGetCriteriaFormsForGroup(groupIndex).at(criteriaIndex).get('assessment_id').setValue(item ? +item.assessment_id : null);
          }
        }, {
          key: "onChangeRoomForGroup",
          value: function onChangeRoomForGroup(item, groupIndex, criteriaIndex) {
            this.onGetCriteriaFormsForGroup(groupIndex).at(criteriaIndex).get('room_id').setValue(item ? +item.room_id : null);
          }
        }, {
          key: "getParticipants",
          value: function getParticipants() {
            var _this4 = this;

            var pageOverrides = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
            return this.admissionService.candidateFiltered(Object.assign(Object.assign(Object.assign({}, _core_data_page__WEBPACK_IMPORTED_MODULE_1__.PageParam.encode(this.pageParam)), pageOverrides), {
              academic_year: this.scheduleForm.controls['academic_year'].value,
              school_level_id: this.scheduleForm.controls['school_level_id'].value,
              school_location_id: this.scheduleForm.controls['school_location_id'].value,
              batch_id: this.scheduleForm.controls['batch_id'].value,
              search: (this.search.value || '').trim()
            })).pipe((0, rxjs_operators__WEBPACK_IMPORTED_MODULE_19__.map)(function (i) {
              if (i.status) {
                return {
                  data: i.data,
                  page: {
                    offset: i.meta.page.offset,
                    size: i.meta.page.size,
                    page_number: i.meta.page.page_number,
                    total_elements: i.meta.page.total_elements
                  }
                };
              } else {
                _this4.toastr.danger(i.message, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
              }
            }));
          }
        }, {
          key: "setPageSort",
          value: function setPageSort($event) {
            if (!$event) {
              return;
            }

            this.pageParam.sorts = $event.sorts;
            this.setPage(null, true);
          }
        }, {
          key: "hasMoreCandidates",
          value: function hasMoreCandidates() {
            var hasLoadedAnyPage = this.cache.some(Boolean);
            return !hasLoadedAnyPage || this.candidates.length < this.pageParam.total_elements;
          }
        }, {
          key: "onCandidateScroll",
          value: function onCandidateScroll(event) {
            var target = event.target;
            var isNearBottom = target.scrollTop + target.clientHeight >= target.scrollHeight - this.candidateScrollThreshold;

            if (isNearBottom) {
              this.loadNextCandidatePage();
            }
          }
        }, {
          key: "loadNextCandidatePage",
          value: function loadNextCandidatePage() {
            if (this.loading.candidate > 0 || !this.hasMoreCandidates()) {
              return;
            }

            this.setPage({
              pageSize: this.candidatePageSize,
              offset: (this.pageParam.page_number || 0) + 1,
              count: this.pageParam.total_elements || 0,
              limit: this.candidatePageSize
            }, false);
          }
        }, {
          key: "setPage",
          value: function setPage() {
            var _this5 = this;

            var pageInfo = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : null;
            var reset = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;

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
            var tempRows = this.candidates.slice(this.pageParam.offset, this.pageParam.size * (this.pageParam.page_number + 1));

            if (tempRows.some(function (value) {
              return !value;
            }) && this.loading.candidate === 0) {
              this.cache[this.pageParam.page_number] = false;
            } // don't load same data twice


            if (this.cache[this.pageParam.page_number]) {
              return;
            }

            this.cache[this.pageParam.page_number] = true;
            this.loading.candidate++;
            this.ref.detectChanges();
            this.subscriber.candidate = this.getParticipants().subscribe(function (pagedData) {
              if (!pagedData) {
                _this5.loading.candidate--;

                _this5.ref.detectChanges();

                return;
              }

              _this5.pageParam.total_elements = pagedData.page.total_elements;
              var loadedCandidateIds = new Set(_this5.candidates.map(function (candidate) {
                return candidate && candidate.candidate_id;
              }));
              var newCandidates = (pagedData.data || []).filter(function (candidate) {
                return candidate && !loadedCandidateIds.has(candidate.candidate_id);
              });
              _this5.candidates = [].concat(_toConsumableArray(_this5.candidates), _toConsumableArray(newCandidates));
              _this5.loading.candidate--;
              _this5.datatableHide = false;

              _this5.ref.detectChanges();
            }, function (error) {
              _this5.loading.candidate--;
              _this5.datatableHide = false;
              _this5.cache[_this5.pageParam.page_number] = false;

              _this5.ref.detectChanges();
            });
          }
        }, {
          key: "onEditQuiz",
          value: function onEditQuiz(index) {
            return (0, tslib__WEBPACK_IMPORTED_MODULE_20__.__awaiter)(this, void 0, void 0, /*#__PURE__*/_regeneratorRuntime().mark(function _callee() {
              return _regeneratorRuntime().wrap(function _callee$(_context) {
                while (1) switch (_context.prev = _context.next) {
                  case 0:
                    _context.next = 2;
                    return this.redirectToLMSTeacher(this.loading.quizIds[index].quizId);

                  case 2:
                  case "end":
                    return _context.stop();
                }
              }, _callee, this);
            }));
          }
        }, {
          key: "onCancel",
          value: function onCancel() {
            var _this6 = this;

            this.admissionService.deleteQuizDraft({
              quiz_ids: this.newQuizId
            }).subscribe(function (res) {
              _this6.router.navigate(["../"], {
                relativeTo: _this6.route
              });
            }, function (err) {
              _this6.router.navigate(["../"], {
                relativeTo: _this6.route
              });

              _this6.ref.detectChanges();
            });
          }
        }, {
          key: "checkDate",
          value: function checkDate() {
            var scheduleGroups = this.onGetScheduleGroups().value;
            var startDate = new Date(this.scheduleForm.controls['batch_start_date'].value);

            for (var g = 0; g < scheduleGroups.length; g++) {
              var group = scheduleGroups[g];
              var announcementDate = new Date(group.announcement_datetime);
              var announcementTime = new Date(group.announcement_time);
              announcementDate.setHours(announcementTime.getHours());
              announcementDate.setMinutes(announcementTime.getMinutes());

              if (!(announcementDate.getTime() > startDate.getTime())) {
                sweetalert2__WEBPACK_IMPORTED_MODULE_2___default().fire({
                  title: 'Warning!',
                  text: "Announcement Date for Schedule Group ".concat(g + 1, " must be after the batch start date"),
                  icon: 'warning',
                  confirmButtonColor: '#3085d6',
                  confirmButtonText: 'OK'
                });
                return false;
              }

              var criterias = group.criteria_forms;

              for (var i = 0; i < criterias.length; i++) {
                var testDate = new Date(criterias[i].date);
                testDate.setHours(new Date(criterias[i].start_time).getHours());
                testDate.setMinutes(new Date(criterias[i].end_time).getMinutes());

                if (!(testDate.getTime() >= startDate.getTime())) {
                  sweetalert2__WEBPACK_IMPORTED_MODULE_2___default().fire({
                    title: 'Warning!',
                    text: "Test Date at row (".concat(i + 1, ") for Schedule Group ").concat(g + 1, " must be after the batch start date!"),
                    icon: 'warning',
                    confirmButtonColor: '#3085d6',
                    confirmButtonText: 'OK'
                  });
                  return false;
                }
              }

              if (!group.candidate_ids || group.candidate_ids.length === 0) {
                sweetalert2__WEBPACK_IMPORTED_MODULE_2___default().fire({
                  title: 'Warning!',
                  text: "Please select at least one candidate for Schedule Group ".concat(g + 1),
                  icon: 'warning',
                  confirmButtonColor: '#3085d6',
                  confirmButtonText: 'OK'
                });
                return false;
              }
            }

            return true;
          }
        }, {
          key: "prepareSubmitData",
          value: function prepareSubmitData() {
            var _this7 = this;

            var scheduleGroups = this.onGetScheduleGroups().value;
            var formattedScheduleGroups = scheduleGroups.map(function (group, index) {
              var selectedCandidates = _this7.scheduleGroupCandidates[index] || [];
              return {
                announcement_datetime: group.announcement_datetime,
                announcement_time: group.announcement_time,
                criterias: group.criteria_forms,
                candidates: selectedCandidates.map(function (c) {
                  return {
                    candidate_id: c.candidate_id,
                    candidate_name: c.candidate_name,
                    form_number: c.form_number
                  };
                })
              };
            }); // filter no candidate groups

            var filteredScheduleGroups = formattedScheduleGroups.filter(function (group) {
              return group.candidates && group.candidates.length > 0;
            });
            return Object.assign(Object.assign({}, this.scheduleForm.value), {
              schedule_groups: filteredScheduleGroups
            });
          }
        }, {
          key: "onSubmit",
          value: function onSubmit() {
            var _this8 = this;

            if (!this.checkDate()) {
              return;
            }

            if (this.subscriber.save) {
              this.subscriber.save.unsubscribe();
            }

            this.loading.save = true;
            var submitData = this.prepareSubmitData();
            this.subscriber.save = this.admissionService.scheduleAddV2(submitData).subscribe(function (res) {
              if (res.status) {
                _this8.toastr.success(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.success.data_saved, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.success.success);

                _this8.onCancel();
              } else {
                _this8.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
              }

              _this8.loading.save = false;

              _this8.ref.detectChanges();
            }, function (err) {
              _this8.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);

              _this8.loading.save = false;

              _this8.ref.detectChanges();
            });
          }
        }, {
          key: "onCreateQuiz",
          value: function onCreateQuiz(elm, idx) {
            return (0, tslib__WEBPACK_IMPORTED_MODULE_20__.__awaiter)(this, void 0, void 0, /*#__PURE__*/_regeneratorRuntime().mark(function _callee2() {
              var _this9 = this;

              var res;
              return _regeneratorRuntime().wrap(function _callee2$(_context2) {
                while (1) switch (_context2.prev = _context2.next) {
                  case 0:
                    this.loading.quiz[idx].save = true;
                    _context2.next = 3;
                    return sweetalert2__WEBPACK_IMPORTED_MODULE_2___default().fire({
                      icon: 'question',
                      title: 'Create Quiz',
                      confirmButtonText: 'New Quiz',
                      confirmButtonColor: '#3366ff',
                      cancelButtonText: 'Copy From Existing',
                      cancelButtonColor: '#3366ff',
                      showCancelButton: true,
                      showCloseButton: true,
                      allowOutsideClick: false,
                      reverseButtons: true
                    });

                  case 3:
                    res = _context2.sent;

                    if (res.isConfirmed) {
                      this.onCreateNewQuiz(elm, idx);
                    } else {
                      if (res.dismiss && res.dismiss === sweetalert2__WEBPACK_IMPORTED_MODULE_2___default().DismissReason.close) {
                        this.loading.quiz[idx].save = false;
                      } else if (res.dismiss && res.dismiss === sweetalert2__WEBPACK_IMPORTED_MODULE_2___default().DismissReason.cancel) {
                        this.admissionService.getFilteredCopyQuiz(idx, Object.assign(Object.assign({}, this.scheduleForm.value), {
                          candidates: this.selectedCandidates
                        })).subscribe(function (response) {
                          _this9.loading.quiz[idx].save = false;

                          if (response.status) {
                            _this9.dialogService.open(_this9.quizListModal, {
                              hasScroll: true
                            });
                          } else {
                            _this9.toastr.danger(response.message, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
                          }

                          _this9.ref.detectChanges();
                        }, function (err) {
                          _this9.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);

                          _this9.loading.quiz[idx].save = false;

                          _this9.ref.detectChanges();
                        });
                      }
                    }

                  case 5:
                  case "end":
                    return _context2.stop();
                }
              }, _callee2, this);
            }));
          }
        }, {
          key: "onCreateNewQuiz",
          value: function onCreateNewQuiz(elm, idx) {
            var _this10 = this;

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
            this.subscriber.save = this.admissionService.createQuiz(idx, Object.assign(Object.assign({}, this.scheduleForm.value), {
              candidates: this.selectedCandidates
            })).subscribe(function (res) {
              return (0, tslib__WEBPACK_IMPORTED_MODULE_20__.__awaiter)(_this10, void 0, void 0, /*#__PURE__*/_regeneratorRuntime().mark(function _callee3() {
                var data;
                return _regeneratorRuntime().wrap(function _callee3$(_context3) {
                  while (1) switch (_context3.prev = _context3.next) {
                    case 0:
                      if (!res.status) {
                        _context3.next = 12;
                        break;
                      }

                      this.toastr.success(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.success.data_saved, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.success.success);
                      data = res.data;
                      this.loading.quizIds[idx].isExist = true;
                      this.loading.quizIds[idx].quizId = data.quiz_id;
                      this.newQuizId.push(+this.loading.quizIds[idx].quizId);
                      this.loading.quiz[idx].save = false;
                      this.ref.detectChanges();
                      _context3.next = 10;
                      return this.redirectToLMSTeacher(data.quiz_id);

                    case 10:
                      _context3.next = 13;
                      break;

                    case 12:
                      this.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);

                    case 13:
                      this.loading.quiz[idx].save = false;
                      this.ref.detectChanges();

                    case 15:
                    case "end":
                      return _context3.stop();
                  }
                }, _callee3, this);
              }));
            }, function (err) {
              _this10.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);

              _this10.loading.quiz[idx].save = false;

              _this10.ref.detectChanges();
            });
          }
        }, {
          key: "redirectToLMSTeacher",
          value: function redirectToLMSTeacher(quizId) {
            return (0, tslib__WEBPACK_IMPORTED_MODULE_20__.__awaiter)(this, void 0, void 0, /*#__PURE__*/_regeneratorRuntime().mark(function _callee4() {
              var lmsTeacherProduct, token, url;
              return _regeneratorRuntime().wrap(function _callee4$(_context4) {
                while (1) switch (_context4.prev = _context4.next) {
                  case 0:
                    lmsTeacherProduct = this.tenantProducts.find(function (product) {
                      return product.code === 'lms_admission';
                    });
                    _context4.next = 3;
                    return this.authService.getToken().toPromise();

                  case 3:
                    token = _context4.sent;
                    url = "".concat(lmsTeacherProduct.url, "/auth/login?token=").concat(token, "&source=auth&redirect_to=pages/quiz/").concat(quizId, "/edit");
                    window.open(url, '_blank');

                  case 6:
                  case "end":
                    return _context4.stop();
                }
              }, _callee4, this);
            }));
          }
        }, {
          key: "me",
          value: function me() {
            var _this11 = this;

            if (this.subscription.me) {
              this.subscription.me.unsubscribe();
            }

            this.subscription.me = this.authService.check('test-schedule-menu-add-v2').subscribe(function (res) {
              if (res.status) {
                _this11.profile = res.data;

                _this11.getTenantProductList();
              } else {
                _this11.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
              }

              _this11.ref.detectChanges();
            });
          }
        }, {
          key: "getTenantProductList",
          value: function getTenantProductList() {
            var _this12 = this;

            if (this.subscription.tenant_products) {
              this.subscription.tenant_products.unsubscribe();
            }

            this.subscription.tenant_products = this.tenantService.getSokratesTenantProducts(this.profile.tenant_uuid).subscribe(function (res) {
              if (res.status) {
                _this12.tenantProducts = res.result.data;
              } else {
                _this12.error = res.message;

                _this12.toastr.danger(_this12.error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
              }

              _this12.ref.detectChanges();
            }, function (err) {
              _this12.error = _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error;

              _this12.toastr.danger(_this12.error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);

              _this12.ref.detectChanges();
            });
          }
        }]);
      }();

      _TestScheduleMenuAddV2Component.ɵfac = function TestScheduleMenuAddV2Component_Factory(t) {
        return new (t || _TestScheduleMenuAddV2Component)(_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_21__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_21__.ActivatedRoute), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_22__.NbToastrService), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_22__.NbDialogService), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdirectiveInject"](_core_api_admission_service__WEBPACK_IMPORTED_MODULE_3__.AdmissionService), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_14__.ChangeDetectorRef), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdirectiveInject"](_core_utils_ckeditor_service__WEBPACK_IMPORTED_MODULE_4__.CkeditorService), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdirectiveInject"](_core_api_auth_service__WEBPACK_IMPORTED_MODULE_5__.AuthService), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdirectiveInject"](_core_api_tenant_service__WEBPACK_IMPORTED_MODULE_6__.TenantService));
      };

      _TestScheduleMenuAddV2Component.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdefineComponent"]({
        type: _TestScheduleMenuAddV2Component,
        selectors: [["skr-test-schedule-menu-add-v2"]],
        viewQuery: function TestScheduleMenuAddV2Component_Query(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵviewQuery"](_c0, 5);

            _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵviewQuery"](_c1, 7);
          }

          if (rf & 2) {
            var _t;

            _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵloadQuery"]()) && (ctx.table = _t.first);
            _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵloadQuery"]()) && (ctx.quizListModal = _t.first);
          }
        },
        decls: 62,
        vars: 74,
        consts: [[3, "formGroup"], [1, "col-6"], [1, "form-group"], [1, "label"], [1, "text-danger"], [3, "academicYearChanged"], [4, "ngIf"], [3, "academicYear", "isDisabled", "usingLocalStorage", "schoolLevelAndLocationChanged"], [3, "academicYear", "schoolLevelId", "isDisabled", "placeholder", "stepName", "isUsedForRead", "schoolLocationId", "batchChanged"], ["nbInput", "", "fullWidth", "", "type", "text", "formControlName", "test_equipment", 3, "placeholder"], ["formControlName", "schedule_notes", 3, "editor", "config", "ready"], [1, "row"], [1, "col-12"], ["nbButton", "", "status", "warning", "type", "button", 1, "mr-3", 3, "disabled", "swal", "confirm"], ["nbButton", "", "status", "success", 3, "disabled", "swal", "nbSpinner", "confirm"], ["quizListModal", ""], ["class", "form-text text-danger text-xs", 4, "ngIf"], [1, "form-text", "text-danger", "text-xs"], [1, "my-4"], [1, "mt-3"], [3, "show"], ["formArrayName", "schedule_groups"], [1, "d-flex", "justify-content-end", "align-items-center", "mb-3"], ["nbButton", "", "status", "primary", "size", "small", "type", "button", 3, "click"], ["icon", "plus-outline"], ["class", "mb-4", "accent", "primary", 4, "ngFor", "ngForOf"], ["accent", "primary", 1, "mb-4"], [1, "d-flex", "justify-content-between", "align-items-center"], ["nbButton", "", "status", "danger", "size", "small", "type", "button", 3, "click", 4, "ngIf"], [3, "formGroupName"], [1, "mb-1"], [1, "ml-2", "text-muted"], [1, "row", "mb-3"], [1, "col-md-6"], ["nbInput", "", "fullWidth", "", "type", "text", 3, "formControl", "placeholder"], ["nbSuffix", "", "nbButton", "", "ghost", "", "type", "button"], ["icon", "search-outline", "pack", "eva", "aria-label", "Search candidates"], [1, "table-responsive", 2, "max-height", "300px", "overflow-y", "auto", 3, "scroll"], [1, "table", "table-bordered", "table-sm"], [1, "text-center", "thead-dark", "text-nowrap"], ["scope", "col", 1, "text-center", 2, "width", "50px", "padding", "0.5em"], ["aria-label", "Toggle all candidates in group", 3, "indeterminate", "checked", "disabled", "checkedChange"], ["scope", "col"], [4, "ngFor", "ngForOf", "ngForTrackBy"], ["class", "text-center text-muted py-3", 4, "ngIf"], [1, "table-responsive"], ["formArrayName", "criteria_forms"], [4, "ngFor", "ngForOf"], [1, "text-right"], ["class", "mr-3", "nbButton", "", "size", "small", "status", "danger", "type", "button", 3, "click", 4, "ngIf"], ["nbButton", "", "size", "small", "type", "button", "status", "success", 3, "click"], [1, "row", "mb-1"], ["nbInput", "", "fullWidth", "", "size", "small", "type", "text", "autocomplete", "off", "formControlName", "announcement_datetime", 3, "placeholder", "nbDatepicker", "keydown"], ["format", "MMM, dd yyyy"], ["datepickerAnnouncement", ""], ["nbInput", "", "fullWidth", "", "type", "text", "autocomplete", "off", "formControlName", "announcement_time", 3, "nbTimepicker", "keydown"], ["announcementTimepicker", ""], ["nbButton", "", "status", "danger", "size", "small", "type", "button", 3, "click"], ["icon", "trash-2-outline"], [1, "text-center", 2, "padding", "0.5em"], [3, "checked", "checkedChange"], ["colspan", "5", 1, "text-center", "text-muted", "py-2"], [1, "text-center", "text-muted", "py-3"], [1, "text-center"], [3, "academicYear", "isDisabled", "placeholder", "schoolLevelId", "schoolLocationId", "criteriaChanged"], [3, "criteriaId", "isDisabled", "placeholder", "assessmentChanged"], ["nbInput", "", "fullWidth", "", "autocomplete", "off", "size", "small", "type", "text", "formControlName", "date", 3, "placeholder", "nbDatepicker", "keydown"], ["datepickerCriteria", ""], ["nbInput", "", "fullWidth", "", "type", "text", "autocomplete", "off", "formControlName", "start_time", 3, "nbTimepicker", "keydown"], ["startTimepickerCriteria", ""], ["nbInput", "", "fullWidth", "", "type", "text", "autocomplete", "off", "formControlName", "end_time", 3, "nbTimepicker", "keydown"], ["endTimepickerCriteria", ""], [3, "placeholder", "schoolLevelId", "roomChanged"], ["nbButton", "", "size", "small", "status", "danger", "type", "button", 1, "mr-3", 3, "click"], [1, "w-95"]],
        template: function TestScheduleMenuAddV2Component_Template(rf, ctx) {
          if (rf & 1) {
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

            _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("academicYearChanged", function TestScheduleMenuAddV2Component_Template_skr_select_academic_year_academicYearChanged_11_listener($event) {
              return ctx.onChangeAcademicYear($event);
            });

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

            _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("schoolLevelAndLocationChanged", function TestScheduleMenuAddV2Component_Template_skr_select_school_level_and_location_filtered_schoolLevelAndLocationChanged_19_listener($event) {
              return ctx.onChangeSchoolLevelAndLocation($event);
            });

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

            _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("batchChanged", function TestScheduleMenuAddV2Component_Template_skr_select_batch_batchChanged_27_listener($event) {
              return ctx.onChangeBatch($event);
            });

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

            _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("ready", function TestScheduleMenuAddV2Component_Template_ckeditor_ready_41_listener($event) {
              return ctx.ckeditorService.onReady($event);
            });

            _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](42, TestScheduleMenuAddV2Component_ng_container_42_Template, 11, 5, "ng-container", 6);

            _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](43, "div", 1);

            _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](44, "div", 11);

            _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](45, "div", 12);

            _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](46, "button", 13);

            _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("confirm", function TestScheduleMenuAddV2Component_Template_button_confirm_46_listener() {
              return ctx.onCancel();
            });

            _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](47, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](48, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](49, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](50, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](51);

            _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](52, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](53, "button", 14);

            _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("confirm", function TestScheduleMenuAddV2Component_Template_button_confirm_53_listener() {
              return ctx.onSubmit();
            });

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
          }

          if (rf & 2) {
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
          }
        },
        directives: [_nebular_theme__WEBPACK_IMPORTED_MODULE_22__.NbCardComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_22__.NbCardBodyComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_16__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_16__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormGroupDirective, _theme_components_select_options_academic_year_academic_year_component__WEBPACK_IMPORTED_MODULE_7__.AcademicYearComponent, _angular_common__WEBPACK_IMPORTED_MODULE_23__.NgIf, _theme_components_select_options_school_level_and_location_filtered_school_level_and_location_filtered_component__WEBPACK_IMPORTED_MODULE_8__.SchoolLevelAndLocationFilteredComponent, _core_components_select_batch_select_batch_component__WEBPACK_IMPORTED_MODULE_9__.SelectBatchComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_22__.NbInputDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControlName, _ckeditor_ckeditor5_angular__WEBPACK_IMPORTED_MODULE_24__.CKEditorComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_22__.NbButtonComponent, _sweetalert2_ngx_sweetalert2__WEBPACK_IMPORTED_MODULE_25__.SwalDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_22__.NbSpinnerDirective, _theme_components_status_loading_status_loading_component__WEBPACK_IMPORTED_MODULE_10__.StatusLoadingComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormArrayName, _nebular_theme__WEBPACK_IMPORTED_MODULE_22__.NbIconComponent, _angular_common__WEBPACK_IMPORTED_MODULE_23__.NgForOf, _nebular_theme__WEBPACK_IMPORTED_MODULE_22__.NbCardHeaderComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormGroupName, _nebular_theme__WEBPACK_IMPORTED_MODULE_22__.NbFormFieldComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControlDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_22__.NbSuffixDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_22__.NbCheckboxComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_22__.NbDatepickerDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_22__.NbDatepickerComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_22__.NbTimePickerDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_22__.NbTimePickerComponent, _core_components_select_criteria_select_criteria_component__WEBPACK_IMPORTED_MODULE_11__.SelectCriteriaComponent, _core_components_select_assessment_select_assessment_component__WEBPACK_IMPORTED_MODULE_12__.SelectAssessmentComponent, _theme_components_select_options_room_room_component__WEBPACK_IMPORTED_MODULE_13__.RoomComponent],
        pipes: [_ngx_translate_core__WEBPACK_IMPORTED_MODULE_26__.TranslatePipe, _angular_common__WEBPACK_IMPORTED_MODULE_23__.DatePipe],
        styles: ["ngx-datatable[_ngcontent-%COMP%] {\n  min-height: 10rem;\n}\n\n.ngx-datatable.scroll-vertical[_ngcontent-%COMP%]   .datatable-body[_ngcontent-%COMP%] {\n  overflow-x: hidden;\n}\n\n.ngx-datatable.fixed-header[_ngcontent-%COMP%]   .datatable-header[_ngcontent-%COMP%]   .datatable-header-inner[_ngcontent-%COMP%]   .datatable-header-cell[_ngcontent-%COMP%] {\n  overflow: hidden !important;\n  text-overflow: ellipsis !important;\n  white-space: normal !important;\n  text-align: center !important;\n  vertical-align: middle !important;\n}\n\n  .datatable-body {\n  overflow-y: visible !important;\n  overflow-x: auto !important;\n}\n\n  .datatable-body-row {\n  overflow: visible !important;\n}\n\n  .datatable-row-detail {\n  overflow: visible !important;\n}\n\n  .datatable-row-wrapper {\n  overflow: visible !important;\n}\n\n  .datatable-scroll {\n  overflow: visible !important;\n}\n\n#table-test-schedule[_ngcontent-%COMP%] {\n  overflow: visible;\n}\n\nnb-card-body[_ngcontent-%COMP%] {\n  overflow: visible !important;\n}"],
        changeDetection: 0
      });
      /***/
    },

    /***/
    46218:
    /*!***************************************************************************************************************!*\
      !*** ./src/app/pages/admission/test-schedule-menu/test-schedule-menu-add/test-schedule-menu-add.component.ts ***!
      \***************************************************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "TestScheduleMenuAddComponent": function TestScheduleMenuAddComponent() {
          return (
            /* binding */
            _TestScheduleMenuAddComponent
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var tslib__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(
      /*! tslib */
      65353);
      /* harmony import */


      var _angular_forms__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(
      /*! @angular/forms */
      93324);
      /* harmony import */


      var _core_data_code__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ../../../../@core/data/code */
      93605);
      /* harmony import */


      var _core_data_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! ../../../../@core/data/page */
      63784);
      /* harmony import */


      var rxjs_operators__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(
      /*! rxjs/operators */
      88561);
      /* harmony import */


      var _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(
      /*! @swimlane/ngx-datatable */
      85297);
      /* harmony import */


      var sweetalert2__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! sweetalert2 */
      3420);
      /* harmony import */


      var sweetalert2__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(sweetalert2__WEBPACK_IMPORTED_MODULE_2__);
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(
      /*! @angular/core */
      42741);
      /* harmony import */


      var _angular_router__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(
      /*! @angular/router */
      29535);
      /* harmony import */


      var _nebular_theme__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(
      /*! @nebular/theme */
      53881);
      /* harmony import */


      var _core_api_admission_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! ../../../../@core/api/admission.service */
      78891);
      /* harmony import */


      var _core_utils_ckeditor_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! ../../../../@core/utils/ckeditor.service */
      9019);
      /* harmony import */


      var _core_api_auth_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! ../../../../@core/api/auth.service */
      20586);
      /* harmony import */


      var _core_api_tenant_service__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! ../../../../@core/api/tenant.service */
      45737);
      /* harmony import */


      var _theme_components_select_options_academic_year_academic_year_component__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
      /*! ../../../../@theme/components/select-options/academic-year/academic-year.component */
      51266);
      /* harmony import */


      var _angular_common__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(
      /*! @angular/common */
      16274);
      /* harmony import */


      var _theme_components_select_options_school_level_and_location_filtered_school_level_and_location_filtered_component__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(
      /*! ../../../../@theme/components/select-options/school-level-and-location-filtered/school-level-and-location-filtered.component */
      23414);
      /* harmony import */


      var _core_components_select_batch_select_batch_component__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(
      /*! ../../../../@core/components/select-batch/select-batch.component */
      35860);
      /* harmony import */


      var _ckeditor_ckeditor5_angular__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(
      /*! @ckeditor/ckeditor5-angular */
      1544);
      /* harmony import */


      var _theme_components_status_loading_status_loading_component__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(
      /*! ../../../../@theme/components/status-loading/status-loading.component */
      43107);
      /* harmony import */


      var _sweetalert2_ngx_sweetalert2__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(
      /*! @sweetalert2/ngx-sweetalert2 */
      38402);
      /* harmony import */


      var _core_components_select_criteria_select_criteria_component__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(
      /*! ../../../../@core/components/select-criteria/select-criteria.component */
      66398);
      /* harmony import */


      var _core_components_select_assessment_select_assessment_component__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(
      /*! ../../../../@core/components/select-assessment/select-assessment.component */
      88956);
      /* harmony import */


      var _theme_components_select_options_room_room_component__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(
      /*! ../../../../@theme/components/select-options/room/room.component */
      61427);
      /* harmony import */


      var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(
      /*! @ngx-translate/core */
      81633);

      var _c0 = ["tableCandidateList"];
      var _c1 = ["quizListModal"];

      function TestScheduleMenuAddComponent_ng_container_12_span_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "span", 39);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](2, 1, "main.required_academic_year"), " ");
        }
      }

      function TestScheduleMenuAddComponent_ng_container_12_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](1, TestScheduleMenuAddComponent_ng_container_12_span_1_Template, 3, 3, "span", 38);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r0.scheduleForm.controls["academic_year"].errors["required"]);
        }
      }

      function TestScheduleMenuAddComponent_ng_container_20_span_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "span", 39);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](2, 1, "other.menu_admission.test_schedule.add.required_school_level"), " ");
        }
      }

      function TestScheduleMenuAddComponent_ng_container_20_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](1, TestScheduleMenuAddComponent_ng_container_20_span_1_Template, 3, 3, "span", 38);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r1.scheduleForm.controls["school_level_id"].errors["required"]);
        }
      }

      function TestScheduleMenuAddComponent_ng_container_29_span_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "span", 39);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](2, 1, "other.menu_admission.test_schedule.add.required_registration_batch"), " ");
        }
      }

      function TestScheduleMenuAddComponent_ng_container_29_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](1, TestScheduleMenuAddComponent_ng_container_29_span_1_Template, 3, 3, "span", 38);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r2.scheduleForm.controls["batch_id"].errors["required"]);
        }
      }

      function TestScheduleMenuAddComponent_ng_container_71_ng_container_6_span_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "span", 39);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](2, 1, "other.menu_admission.test_schedule.add.required_test_criteria"), " ");
        }
      }

      function TestScheduleMenuAddComponent_ng_container_71_ng_container_6_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](1, TestScheduleMenuAddComponent_ng_container_71_ng_container_6_span_1_Template, 3, 3, "span", 38);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var formIdx_r16 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().index;

          var ctx_r17 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r17.onGetScheduleForms().at(formIdx_r16).get("criteria_id").errors["required"]);
        }
      }

      function TestScheduleMenuAddComponent_ng_container_71_ng_container_10_span_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "span", 39);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](2, 1, "other.menu_admission.test_schedule.add.required_test_assessment"), " ");
        }
      }

      function TestScheduleMenuAddComponent_ng_container_71_ng_container_10_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](1, TestScheduleMenuAddComponent_ng_container_71_ng_container_10_span_1_Template, 3, 3, "span", 38);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var formIdx_r16 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().index;

          var ctx_r18 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r18.onGetScheduleForms().at(formIdx_r16).get("assessment_id").errors["required"]);
        }
      }

      function TestScheduleMenuAddComponent_ng_container_71_ng_container_16_span_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "span", 39);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](2, 1, "other.menu_admission.test_schedule.add.required_date"), " ");
        }
      }

      function TestScheduleMenuAddComponent_ng_container_71_ng_container_16_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](1, TestScheduleMenuAddComponent_ng_container_71_ng_container_16_span_1_Template, 3, 3, "span", 38);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var formIdx_r16 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().index;

          var ctx_r20 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r20.onGetScheduleForms().at(formIdx_r16).get("date").errors["required"]);
        }
      }

      function TestScheduleMenuAddComponent_ng_container_71_ng_container_21_span_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "span", 39);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](2, 1, "other.menu_admission.test_schedule.add.required_start_time"), " ");
        }
      }

      function TestScheduleMenuAddComponent_ng_container_71_ng_container_21_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](1, TestScheduleMenuAddComponent_ng_container_71_ng_container_21_span_1_Template, 3, 3, "span", 38);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var formIdx_r16 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().index;

          var ctx_r22 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r22.onGetScheduleForms().at(formIdx_r16).get("start_time").errors["required"]);
        }
      }

      function TestScheduleMenuAddComponent_ng_container_71_ng_container_26_span_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "span", 39);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](2, 1, "other.menu_admission.test_schedule.add.required_end_time"), " ");
        }
      }

      function TestScheduleMenuAddComponent_ng_container_71_ng_container_26_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](1, TestScheduleMenuAddComponent_ng_container_71_ng_container_26_span_1_Template, 3, 3, "span", 38);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var formIdx_r16 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().index;

          var ctx_r24 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r24.onGetScheduleForms().at(formIdx_r16).get("end_time").errors["required"]);
        }
      }

      function TestScheduleMenuAddComponent_ng_container_71_ng_container_30_span_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "span", 39);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](2, 1, "other.menu_admission.test_schedule.add.required_room"), " ");
        }
      }

      function TestScheduleMenuAddComponent_ng_container_71_ng_container_30_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](1, TestScheduleMenuAddComponent_ng_container_71_ng_container_30_span_1_Template, 3, 3, "span", 38);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var formIdx_r16 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().index;

          var ctx_r25 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r25.onGetScheduleForms().at(formIdx_r16).get("room_id").errors["required"]);
        }
      }

      var _c2 = function _c2(a0, a1, a7, a8) {
        return {
          title: a0,
          text: a1,
          showCloseButton: true,
          showCancelButton: true,
          cancelButtonColor: "#cc8800",
          confirmButtonColor: "#3085d6",
          icon: "warning",
          confirmButtonText: a7,
          cancelButtonText: a8,
          reverseButtons: true
        };
      };

      function TestScheduleMenuAddComponent_ng_container_71_ng_container_32_Template(rf, ctx) {
        if (rf & 1) {
          var _r42 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](1, "button", 36);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("confirm", function TestScheduleMenuAddComponent_ng_container_71_ng_container_32_Template_button_confirm_1_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r42);

            var formIdx_r16 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().index;

            var ctx_r40 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();

            return ctx_r40.onCreateQuiz($event, formIdx_r16);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](3, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](4, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](5, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](6);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](7, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var formIdx_r16 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().index;

          var ctx_r26 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("disabled", ctx_r26.scheduleForm.invalid || ctx_r26.loading.save || ctx_r26.loading.quiz[formIdx_r16].save)("swal", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpureFunction4"](14, _c2, _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](2, 4, "main.confirmation"), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](3, 6, "other.menu_admission.test_schedule.add.create_quiz_confirmation"), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](4, 8, "OK"), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](5, 10, "main.cancel")))("nbSpinner", ctx_r26.loading.quiz[formIdx_r16].save);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](7, 12, "other.menu_admission.test_schedule.add.create_quiz"), " ");
        }
      }

      function TestScheduleMenuAddComponent_ng_container_71_ng_container_33_Template(rf, ctx) {
        if (rf & 1) {
          var _r46 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](1, "button", 52);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("confirm", function TestScheduleMenuAddComponent_ng_container_71_ng_container_33_Template_button_confirm_1_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r46);

            var formIdx_r16 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().index;

            var ctx_r44 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();

            return ctx_r44.onEditQuiz(formIdx_r16);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](3, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](4, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](5, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](6);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](7, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("swal", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpureFunction4"](12, _c2, _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](2, 2, "main.confirmation"), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](3, 4, "other.menu_admission.test_schedule.add.edit_quiz_confirmation"), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](4, 6, "OK"), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](5, 8, "main.cancel")));

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](7, 10, "other.menu_admission.test_schedule.add.edit_quiz"), " ");
        }
      }

      function TestScheduleMenuAddComponent_ng_container_71_Template(rf, ctx) {
        if (rf & 1) {
          var _r48 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](1, 40);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](2, "tr");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](3, "td", 41);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](4, "skr-select-criteria", 42);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("criteriaChanged", function TestScheduleMenuAddComponent_ng_container_71_Template_skr_select_criteria_criteriaChanged_4_listener($event) {
            var restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r48);

            var formIdx_r16 = restoredCtx.index;

            var ctx_r47 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();

            return ctx_r47.onChangeCriteria($event, formIdx_r16);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](5, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](6, TestScheduleMenuAddComponent_ng_container_71_ng_container_6_Template, 2, 1, "ng-container", 6);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](7, "td", 41);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](8, "skr-select-assessment", 43);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("assessmentChanged", function TestScheduleMenuAddComponent_ng_container_71_Template_skr_select_assessment_assessmentChanged_8_listener($event) {
            var restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r48);

            var formIdx_r16 = restoredCtx.index;

            var ctx_r49 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();

            return ctx_r49.onChangeAssessment($event, formIdx_r16);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](10, TestScheduleMenuAddComponent_ng_container_71_ng_container_10_Template, 2, 1, "ng-container", 6);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](11, "td");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](12, "input", 44);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("keydown", function TestScheduleMenuAddComponent_ng_container_71_Template_input_keydown_12_listener() {
            return false;
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](13, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](14, "nb-datepicker", 24, 45);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](16, TestScheduleMenuAddComponent_ng_container_71_ng_container_16_Template, 2, 1, "ng-container", 6);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](17, "td");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](18, "input", 46);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("keydown", function TestScheduleMenuAddComponent_ng_container_71_Template_input_keydown_18_listener() {
            return false;
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](19, "nb-timepicker", null, 47);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](21, TestScheduleMenuAddComponent_ng_container_71_ng_container_21_Template, 2, 1, "ng-container", 6);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](22, "td");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](23, "input", 48);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("keydown", function TestScheduleMenuAddComponent_ng_container_71_Template_input_keydown_23_listener() {
            return false;
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](24, "nb-timepicker", null, 49);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](26, TestScheduleMenuAddComponent_ng_container_71_ng_container_26_Template, 2, 1, "ng-container", 6);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](27, "td", 41);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](28, "skr-select-room", 50);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("roomChanged", function TestScheduleMenuAddComponent_ng_container_71_Template_skr_select_room_roomChanged_28_listener($event) {
            var restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r48);

            var formIdx_r16 = restoredCtx.index;

            var ctx_r53 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();

            return ctx_r53.onChangeRoom($event, formIdx_r16);
          });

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
        }

        if (rf & 2) {
          var formIdx_r16 = ctx.index;

          var _r19 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵreference"](15);

          var _r21 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵreference"](20);

          var _r23 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵreference"](25);

          var ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();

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
        }
      }

      function TestScheduleMenuAddComponent_button_73_Template(rf, ctx) {
        if (rf & 1) {
          var _r55 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "button", 53);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("click", function TestScheduleMenuAddComponent_button_73_Template_button_click_0_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r55);

            var ctx_r54 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();

            return ctx_r54.onPopScheduleForm();
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](1, "nb-icon", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("icon", "minus-outline");
        }
      }

      function TestScheduleMenuAddComponent_ng_container_98_span_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "span", 39);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](2, 1, "other.menu_admission.test_schedule.add.required_announcement_date"), " ");
        }
      }

      function TestScheduleMenuAddComponent_ng_container_98_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](1, TestScheduleMenuAddComponent_ng_container_98_span_1_Template, 3, 3, "span", 38);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var ctx_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r6.scheduleForm.controls["announcement_datetime"].errors["required"]);
        }
      }

      function TestScheduleMenuAddComponent_ng_container_108_span_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "span", 39);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](2, 1, "other.menu_admission.test_schedule.add.required_announcement_time"), " ");
        }
      }

      function TestScheduleMenuAddComponent_ng_container_108_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](1, TestScheduleMenuAddComponent_ng_container_108_span_1_Template, 3, 3, "span", 38);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var ctx_r8 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r8.scheduleForm.controls["announcement_time"].errors["required"]);
        }
      }

      function TestScheduleMenuAddComponent_div_122_ng_template_4_Template(rf, ctx) {}

      function TestScheduleMenuAddComponent_div_122_ng_template_7_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](0);
        }

        if (rf & 2) {
          var value_r65 = ctx.value;

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", value_r65, " ");
        }
      }

      function TestScheduleMenuAddComponent_div_122_ng_template_10_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](0);
        }

        if (rf & 2) {
          var value_r66 = ctx.value;

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", value_r66, " ");
        }
      }

      function TestScheduleMenuAddComponent_div_122_ng_template_13_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](0);
        }

        if (rf & 2) {
          var value_r67 = ctx.value;

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", value_r67, " ");
        }
      }

      function TestScheduleMenuAddComponent_div_122_ng_template_16_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](1, "date");
        }

        if (rf & 2) {
          var value_r68 = ctx.value;

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind2"](1, 1, value_r68, "dd LLLL YYYY"), " ");
        }
      }

      function TestScheduleMenuAddComponent_div_122_Template(rf, ctx) {
        if (rf & 1) {
          var _r70 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](1, "ngx-datatable", 54, 55);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("page", function TestScheduleMenuAddComponent_div_122_Template_ngx_datatable_page_1_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r70);

            var ctx_r69 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();

            return ctx_r69.setPage($event);
          })("sort", function TestScheduleMenuAddComponent_div_122_Template_ngx_datatable_sort_1_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r70);

            var ctx_r71 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();

            return ctx_r71.setPageSort($event);
          })("select", function TestScheduleMenuAddComponent_div_122_Template_ngx_datatable_select_1_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r70);

            var ctx_r72 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();

            return ctx_r72.onSelectCandidate($event);
          });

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
        }

        if (rf & 2) {
          var ctx_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();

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
        }
      }

      function TestScheduleMenuAddComponent_ng_template_140_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "nb-card", 62);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](1, "nb-card-header");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](3, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](4, "nb-card-body");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](5, " WOW ");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](3, 1, "menu.question_bank.question"));
        }
      }

      var _c3 = function _c3(a0, a1, a7, a8) {
        return {
          title: a0,
          text: a1,
          showCloseButton: true,
          showCancelButton: true,
          icon: "warning",
          cancelButtonColor: "#cc8800",
          confirmButtonColor: "#3085d6",
          confirmButtonText: a7,
          cancelButtonText: a8,
          reverseButtons: true
        };
      };

      var _TestScheduleMenuAddComponent = /*#__PURE__*/function () {
        function _TestScheduleMenuAddComponent(router, route, toastr, dialogService, admissionService, ref, ckeditorService, authService, tenantService) {
          _classCallCheck(this, _TestScheduleMenuAddComponent);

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
            sorts: [{
              prop: 'form_number',
              dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_15__.SortDirection.asc
            }, {
              prop: 'candidate_name',
              dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_15__.SortDirection.asc
            }, {
              prop: 'gender',
              dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_15__.SortDirection.asc
            }, {
              prop: 'date_of_birth',
              dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_15__.SortDirection.asc
            }]
          });
          this.cache = [];
          this.sortType = _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_15__.SortType;
          this.loading = {
            save: false,
            candidate: 0,
            quiz: [],
            quizIds: []
          };
          this.subscriber = {
            save: null,
            candidate: null
          };
          this.subscription = {
            me: null,
            tenant_products: null
          };
          this.error = null;
          this.candidates = [];
          this.selectedCandidates = [];
          this.newQuizId = [];
          this.profile = null;
          this.tenantProducts = null;
          this.datatableHide = false;
        }

        return _createClass(_TestScheduleMenuAddComponent, [{
          key: "ngOnInit",
          value: function ngOnInit() {
            this.initScheduleForm();
            this.loading.quiz.push({
              save: false
            });
            this.loading.quizIds.push({
              isExist: false,
              quizId: null
            });
            this.me();
          }
        }, {
          key: "initScheduleForm",
          value: function initScheduleForm() {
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
              schedule_forms: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormArray([this.onNewScheduleForm()])
            });
          }
        }, {
          key: "onChangeAcademicYear",
          value: function onChangeAcademicYear(item) {
            this.scheduleForm.controls['academic_year'].markAsTouched();
            this.scheduleForm.controls['academic_year'].setValue(item ? item.academic_year_val : null);
            this.scheduleForm.controls['period_id'].markAsTouched(); // this.scheduleForm.controls['period_id'].setValue(item ? item.period_id : null);

            this.scheduleForm.controls['period_id'].setValue(item ? item.academic_year_id : null);
            this.scheduleForm.controls['angkatan'].markAsTouched(); // this.scheduleForm.controls['angkatan'].setValue(item ? item.angkatan : null);

            this.scheduleForm.controls['angkatan'].setValue(item ? item.academic_year_val : null);
            this.scheduleForm.controls['school_level_id'].setValue(null);
            this.scheduleForm.controls['school_location_id'].setValue(null);
            this.scheduleForm.controls['batch_id'].setValue(null);
            this.scheduleForm.controls['has_candidate'].setValue(false);
          }
        }, {
          key: "onChangeSchoolLevelAndLocation",
          value: function onChangeSchoolLevelAndLocation(item) {
            this.scheduleForm.controls['school_location_id'].markAsTouched();
            this.scheduleForm.controls['school_location_id'].setValue(item ? item.school_location_id : null);
            this.scheduleForm.controls['school_level_id'].markAsTouched();
            this.scheduleForm.controls['school_level_id'].setValue(item ? item.school_level_id : null);
            this.scheduleForm.controls['batch_id'].setValue(null);
            this.scheduleForm.controls['has_candidate'].setValue(false);
            this.candidates = [];
            this.selectedCandidates = [];
          }
        }, {
          key: "onChangeBatch",
          value: function onChangeBatch(item) {
            this.scheduleForm.controls['batch_id'].markAsTouched();

            if (item) {
              this.scheduleForm.patchValue({
                batch_id: item.batch_id,
                has_candidate: true,
                batch_start_date: new Date(item.start_datetime),
                batch_end_date: new Date(item.end_datetime)
              });
            } else {
              this.scheduleForm.patchValue({
                batch_id: null,
                has_candidate: false,
                batch_start_date: null,
                batch_end_date: null
              });
              this.candidates = [];
              this.selectedCandidates = [];
            }

            this.setPage(null, true);
          }
        }, {
          key: "onGetScheduleForms",
          value: function onGetScheduleForms() {
            return this.scheduleForm.controls['schedule_forms'];
          }
        }, {
          key: "onNewScheduleForm",
          value: function onNewScheduleForm() {
            var form = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : null;
            return new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormGroup({
              criteria_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(form ? form.criteria_id : null, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.Validators.required),
              assessment_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(form ? form.assessment_id : null, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.Validators.required),
              date: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(form ? form.date : null, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.Validators.required),
              start_time: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(form ? form.start_time : null, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.Validators.required),
              end_time: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(form ? form.end_time : null, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.Validators.required),
              room_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(form ? form.room_id : null, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.Validators.required)
            });
          }
        }, {
          key: "onPopScheduleForm",
          value: function onPopScheduleForm() {
            this.loading.quiz.pop();
            this.onGetScheduleForms().removeAt(this.onGetScheduleForms().length - 1);
          }
        }, {
          key: "onPushScheduleForm",
          value: function onPushScheduleForm() {
            var form = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : null;
            this.loading.quiz.push({
              save: false
            });
            this.loading.quizIds.push({
              isExist: false,
              quizId: null
            });
            this.onGetScheduleForms().push(this.onNewScheduleForm(form));
          }
        }, {
          key: "getParticipants",
          value: function getParticipants() {
            var _this13 = this;

            return this.admissionService.candidateFiltered(Object.assign(Object.assign({}, _core_data_page__WEBPACK_IMPORTED_MODULE_1__.PageParam.encode(this.pageParam)), {
              academic_year: this.scheduleForm.controls['academic_year'].value,
              school_level_id: this.scheduleForm.controls['school_level_id'].value,
              school_location_id: this.scheduleForm.controls['school_location_id'].value,
              batch_id: this.scheduleForm.controls['batch_id'].value
            })).pipe((0, rxjs_operators__WEBPACK_IMPORTED_MODULE_17__.map)(function (i) {
              if (i.status) {
                return {
                  data: i.data,
                  page: {
                    offset: i.meta.page.offset,
                    size: i.meta.page.size,
                    page_number: i.meta.page.page_number,
                    total_elements: i.meta.page.total_elements
                  }
                };
              } else {
                _this13.toastr.danger(i.message, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
              }
            }));
          }
        }, {
          key: "setPageSort",
          value: function setPageSort($event) {
            if (!$event) {
              return;
            } // set sorting


            this.pageParam.sorts = $event.sorts; // get data & reset page

            this.setPage(null, true);
          }
        }, {
          key: "setPage",
          value: function setPage() {
            var _this14 = this;

            var pageInfo = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : null;
            var reset = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;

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
            } // current page number is determined by last call to setPage


            this.pageParam.fromPageInfo(pageInfo);
            var tempRows = this.candidates.slice(this.pageParam.offset, this.pageParam.size * (this.pageParam.page_number + 1));

            if (tempRows.some(function (value) {
              return !value;
            }) && this.loading.candidate === 0) {
              this.cache[this.pageParam.page_number] = false;
            } // don't load same data twice


            if (this.cache[this.pageParam.page_number]) {
              return;
            }

            this.cache[this.pageParam.page_number] = true; // counter of pages loading

            this.loading.candidate++;
            this.ref.detectChanges();
            this.getParticipants().subscribe(function (pagedData) {
              if (!pagedData) {
                _this14.loading.candidate--;

                _this14.ref.detectChanges();

                return;
              } // update total count


              _this14.pageParam.total_elements = pagedData.page.total_elements; // create array to store data if missing

              if (!_this14.candidates || _this14.candidates.length === 0) {
                // length should be total count
                _this14.candidates = new Array(pagedData.page.total_elements || 0);
              } // calc starting index


              var start = pagedData.page.offset - pagedData.page.size; // add new items in correct position

              var rows = _toConsumableArray(_this14.candidates); // Insert new rows into correct position


              rows.splice.apply(rows, [start, pagedData.page.size].concat(_toConsumableArray(pagedData.data))); // Set rows to our new rows for display

              _this14.candidates = rows;
              _this14.loading.candidate--;
              _this14.datatableHide = false; // detect changes

              _this14.ref.detectChanges();
            }, function (error) {
              _this14.loading.candidate--;
              _this14.datatableHide = false;
              _this14.cache[_this14.pageParam.page_number] = false; // detect changes

              _this14.ref.detectChanges();
            });
          }
        }, {
          key: "onSelectCandidate",
          value: function onSelectCandidate(items) {
            var _this$selectedCandida;

            this.selectedCandidates.splice(0, this.selectedCandidates.length);

            (_this$selectedCandida = this.selectedCandidates).push.apply(_this$selectedCandida, _toConsumableArray(items.selected)); // tslint:disable-next-line:no-console
            // console.log('this.selectedCandidates', this.selectedCandidates);

          }
        }, {
          key: "onChangeCriteria",
          value: function onChangeCriteria(item, index) {
            this.onGetScheduleForms().at(index).get('criteria_id').setValue(item ? +item.criteria_id : null);
            this.onGetScheduleForms().at(index).get('assessment_id').setValue(null);
          }
        }, {
          key: "onChangeDate",
          value: function onChangeDate(item, index) {
            var startDate = new Date(this.scheduleForm.controls['batch_start_date'].value);
            var endDate = new Date(this.scheduleForm.controls['batch_end_date'].value);
            var testDate = new Date(item);
            this.onGetScheduleForms().at(index).get('valid').setValue(testDate.getTime() <= endDate.getTime() && testDate.getTime() >= startDate.getTime());
          }
        }, {
          key: "onChangeAssessment",
          value: function onChangeAssessment(item, index) {
            this.onGetScheduleForms().at(index).get('assessment_id').setValue(item ? +item.assessment_id : null);
          }
        }, {
          key: "onChangeRoom",
          value: function onChangeRoom(item, index) {
            this.onGetScheduleForms().at(index).get('room_id').setValue(item ? +item.room_id : null); // COMMENT DULU YANG BERKAITAN DENGAN LMS TEACHER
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
        }, {
          key: "onEditQuiz",
          value: function onEditQuiz(index) {
            return (0, tslib__WEBPACK_IMPORTED_MODULE_18__.__awaiter)(this, void 0, void 0, /*#__PURE__*/_regeneratorRuntime().mark(function _callee5() {
              return _regeneratorRuntime().wrap(function _callee5$(_context5) {
                while (1) switch (_context5.prev = _context5.next) {
                  case 0:
                    _context5.next = 2;
                    return this.redirectToLMSTeacher(this.loading.quizIds[index].quizId);

                  case 2:
                  case "end":
                    return _context5.stop();
                }
              }, _callee5, this);
            }));
          }
        }, {
          key: "onCancel",
          value: function onCancel() {
            var _this15 = this;

            this.admissionService.deleteQuizDraft({
              quiz_ids: this.newQuizId
            }).subscribe(function (res) {
              _this15.router.navigate(["../"], {
                relativeTo: _this15.route
              });
            }, function (err) {
              _this15.router.navigate(["../"], {
                relativeTo: _this15.route
              });

              _this15.ref.detectChanges();
            });
          }
        }, {
          key: "checkDate",
          value: function checkDate() {
            var schedules = this.onGetScheduleForms().value;
            var startDate = new Date(this.scheduleForm.controls['batch_start_date'].value);
            var endDate = new Date(this.scheduleForm.controls['batch_end_date'].value);
            var announcementDate = new Date(this.scheduleForm.controls['announcement_datetime'].value);
            var announcementTime = new Date(this.scheduleForm.controls['announcement_time'].value);
            announcementDate.setHours(announcementTime.getHours());
            announcementDate.setMinutes(announcementTime.getMinutes());

            if (!(announcementDate.getTime() > startDate.getTime())) {
              sweetalert2__WEBPACK_IMPORTED_MODULE_2___default().fire({
                title: 'Warning!',
                text: 'Announcement Date must be after the batch start date',
                icon: 'warning',
                confirmButtonColor: '#3085d6',
                confirmButtonText: 'OK'
              });
              return false;
            }

            for (var i = 0; i < schedules.length; i++) {
              var testDate = new Date(schedules[i].date);
              testDate.setHours(new Date(schedules[i].start_time).getHours());
              testDate.setMinutes(new Date(schedules[i].end_time).getMinutes());

              if (!(testDate.getTime() >= startDate.getTime())) {
                sweetalert2__WEBPACK_IMPORTED_MODULE_2___default().fire({
                  title: 'Warning!',
                  text: "Test Date at row (".concat(i + 1, ") must be after the batch start date!"),
                  icon: 'warning',
                  confirmButtonColor: '#3085d6',
                  confirmButtonText: 'OK'
                });
                return false;
              }
            }

            return true;
          }
        }, {
          key: "onSubmit",
          value: function onSubmit() {
            var _this16 = this;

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
            this.subscriber.save = this.admissionService.scheduleAdd(Object.assign(Object.assign({}, this.scheduleForm.value), {
              candidates: this.selectedCandidates
            })).subscribe(function (res) {
              if (res.status) {
                _this16.toastr.success(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.success.data_saved, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.success.success);

                _this16.onCancel();
              } else {
                _this16.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
              }

              _this16.loading.save = false;

              _this16.ref.detectChanges();
            }, function (err) {
              _this16.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);

              _this16.loading.save = false;

              _this16.ref.detectChanges();
            });
          }
        }, {
          key: "onCreateQuiz",
          value: function onCreateQuiz(elm, idx) {
            return (0, tslib__WEBPACK_IMPORTED_MODULE_18__.__awaiter)(this, void 0, void 0, /*#__PURE__*/_regeneratorRuntime().mark(function _callee6() {
              var _this17 = this;

              var res;
              return _regeneratorRuntime().wrap(function _callee6$(_context6) {
                while (1) switch (_context6.prev = _context6.next) {
                  case 0:
                    _context6.next = 2;
                    return sweetalert2__WEBPACK_IMPORTED_MODULE_2___default().fire({
                      icon: 'question',
                      title: 'Create Quiz',
                      confirmButtonText: 'New Quiz',
                      confirmButtonColor: '#3366ff',
                      cancelButtonText: 'Copy From Existing',
                      cancelButtonColor: '#3366ff',
                      showCancelButton: true,
                      showCloseButton: true,
                      allowOutsideClick: false,
                      reverseButtons: true
                    });

                  case 2:
                    res = _context6.sent;

                    if (res.isConfirmed) {
                      this.onCreateNewQuiz(elm, idx);
                    } else {
                      if (res.dismiss && res.dismiss === sweetalert2__WEBPACK_IMPORTED_MODULE_2___default().DismissReason.cancel) {
                        // button cancel diakalin jadi new quiz from existing
                        this.loading.quiz[idx].save = true;
                        this.admissionService.getFilteredCopyQuiz(idx, Object.assign(Object.assign({}, this.scheduleForm.value), {
                          candidates: this.selectedCandidates
                        })).subscribe(function (response) {
                          _this17.loading.quiz[idx].save = false;

                          if (response.status) {
                            _this17.dialogService.open(_this17.quizListModal, {
                              hasScroll: true
                            });
                          } else {
                            _this17.toastr.danger(response.message, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
                          }

                          _this17.ref.detectChanges();
                        }, function (err) {
                          _this17.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);

                          _this17.loading.quiz[idx].save = false;

                          _this17.ref.detectChanges();
                        });
                      }
                    }

                  case 4:
                  case "end":
                    return _context6.stop();
                }
              }, _callee6, this);
            }));
          }
        }, {
          key: "onCreateNewQuiz",
          value: function onCreateNewQuiz(elm, idx) {
            var _this18 = this;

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
            this.subscriber.save = this.admissionService.createQuiz(idx, Object.assign(Object.assign({}, this.scheduleForm.value), {
              candidates: this.selectedCandidates
            })).subscribe(function (res) {
              return (0, tslib__WEBPACK_IMPORTED_MODULE_18__.__awaiter)(_this18, void 0, void 0, /*#__PURE__*/_regeneratorRuntime().mark(function _callee7() {
                var data;
                return _regeneratorRuntime().wrap(function _callee7$(_context7) {
                  while (1) switch (_context7.prev = _context7.next) {
                    case 0:
                      if (!res.status) {
                        _context7.next = 12;
                        break;
                      }

                      this.toastr.success(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.success.data_saved, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.success.success);
                      data = res.data;
                      this.loading.quizIds[idx].isExist = true;
                      this.loading.quizIds[idx].quizId = data.quiz_id;
                      this.newQuizId.push(+this.loading.quizIds[idx].quizId);
                      this.loading.quiz[idx].save = false;
                      this.ref.detectChanges();
                      _context7.next = 10;
                      return this.redirectToLMSTeacher(data.quiz_id);

                    case 10:
                      _context7.next = 13;
                      break;

                    case 12:
                      this.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);

                    case 13:
                      this.loading.quiz[idx].save = false;
                      this.ref.detectChanges();

                    case 15:
                    case "end":
                      return _context7.stop();
                  }
                }, _callee7, this);
              }));
            }, function (err) {
              _this18.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);

              _this18.loading.quiz[idx].save = false;

              _this18.ref.detectChanges();
            });
          }
        }, {
          key: "redirectToLMSTeacher",
          value: function redirectToLMSTeacher(quizId) {
            return (0, tslib__WEBPACK_IMPORTED_MODULE_18__.__awaiter)(this, void 0, void 0, /*#__PURE__*/_regeneratorRuntime().mark(function _callee8() {
              var lmsTeacherProduct, token, url;
              return _regeneratorRuntime().wrap(function _callee8$(_context8) {
                while (1) switch (_context8.prev = _context8.next) {
                  case 0:
                    lmsTeacherProduct = this.tenantProducts.find(function (product) {
                      return product.code === 'lms_admission';
                    });
                    _context8.next = 3;
                    return this.authService.getToken().toPromise();

                  case 3:
                    token = _context8.sent;
                    url = "".concat(lmsTeacherProduct.url, "/auth/login?token=").concat(token, "&source=auth&redirect_to=pages/quiz/").concat(quizId, "/edit"); // const url = `http://localhost:4300/auth/login?token=${token}&source=auth&redirect_to=pages/quiz/${quizId}/edit`;

                    window.open(url, '_blank');

                  case 6:
                  case "end":
                    return _context8.stop();
                }
              }, _callee8, this);
            }));
          }
        }, {
          key: "me",
          value: function me() {
            var _this19 = this;

            if (this.subscription.me) {
              this.subscription.me.unsubscribe();
            }

            this.subscription.me = this.authService.check('test-schedule-menu-add').subscribe(function (res) {
              if (res.status) {
                _this19.profile = res.data;

                _this19.getTenantProductList();
              } else {
                _this19.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
              }

              _this19.ref.detectChanges();
            });
          }
        }, {
          key: "getTenantProductList",
          value: function getTenantProductList() {
            var _this20 = this;

            if (this.subscription.tenant_products) {
              this.subscription.tenant_products.unsubscribe();
            }

            this.subscription.tenant_products = this.tenantService.getSokratesTenantProducts(this.profile.tenant_uuid).subscribe(function (res) {
              if (res.status) {
                _this20.tenantProducts = res.result.data;
              } else {
                _this20.error = res.message;

                _this20.toastr.danger(_this20.error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
              }

              _this20.ref.detectChanges();
            }, function (err) {
              _this20.error = _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error;

              _this20.toastr.danger(_this20.error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);

              _this20.ref.detectChanges();
            });
          }
        }]);
      }();

      _TestScheduleMenuAddComponent.ɵfac = function TestScheduleMenuAddComponent_Factory(t) {
        return new (t || _TestScheduleMenuAddComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_19__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_19__.ActivatedRoute), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_20__.NbToastrService), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_20__.NbDialogService), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdirectiveInject"](_core_api_admission_service__WEBPACK_IMPORTED_MODULE_3__.AdmissionService), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_14__.ChangeDetectorRef), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdirectiveInject"](_core_utils_ckeditor_service__WEBPACK_IMPORTED_MODULE_4__.CkeditorService), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdirectiveInject"](_core_api_auth_service__WEBPACK_IMPORTED_MODULE_5__.AuthService), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdirectiveInject"](_core_api_tenant_service__WEBPACK_IMPORTED_MODULE_6__.TenantService));
      };

      _TestScheduleMenuAddComponent.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdefineComponent"]({
        type: _TestScheduleMenuAddComponent,
        selectors: [["skr-test-schedule-menu-add"]],
        viewQuery: function TestScheduleMenuAddComponent_Query(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵviewQuery"](_c0, 5);

            _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵviewQuery"](_c1, 7);
          }

          if (rf & 2) {
            var _t;

            _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵloadQuery"]()) && (ctx.table = _t.first);
            _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵloadQuery"]()) && (ctx.quizListModal = _t.first);
          }
        },
        decls: 142,
        vars: 119,
        consts: [[3, "formGroup"], [1, "col-6"], [1, "form-group"], [1, "label"], [1, "text-danger"], [3, "academicYearChanged"], [4, "ngIf"], [3, "academicYear", "isDisabled", "usingLocalStorage", "schoolLevelAndLocationChanged"], [3, "academicYear", "schoolLevelId", "isDisabled", "placeholder", "stepName", "isUsedForRead", "schoolLocationId", "batchChanged"], [1, "col-md-12"], [1, "mt-3", "table-responsive"], [1, "table", "table-bordered", "table-bordered"], [1, "text-center", "thead-dark", "text-nowrap"], ["scope", "col"], ["formArrayName", "schedule_forms"], [4, "ngFor", "ngForOf"], [1, "text-right"], ["class", "mr-3", "nbButton", "", "size", "small", "status", "danger", "type", "button", 3, "click", 4, "ngIf"], ["nbButton", "", "size", "small", "type", "button", "status", "success", 3, "click"], ["pack", "eva", 3, "icon"], ["nbInput", "", "fullWidth", "", "type", "text", "formControlName", "test_equipment", 3, "placeholder"], ["formControlName", "schedule_notes", 3, "editor", "config", "ready"], ["for", "input-announcement-date", 1, "label"], ["nbInput", "", "fullWidth", "", "id", "input-announcement-date", "size", "small", "type", "text", "autocomplete", "off", "formControlName", "announcement_datetime", 3, "placeholder", "nbDatepicker", "keydown"], ["format", "MMM, dd yyyy"], ["datepickerAnnouncement", ""], ["for", "input-announcement-time", 1, "label"], ["nbInput", "", "fullWidth", "", "id", "input-announcement-time", "type", "text", "autocomplete", "off", "formControlName", "announcement_time", 3, "nbTimepicker", "keydown"], ["announcementTimepicker", ""], [1, "col-md-6"], [1, "mt-3"], [1, "", 3, "show"], ["class", "col-md-12", 4, "ngIf"], [1, "row"], [1, "col-12"], ["nbButton", "", "status", "warning", "type", "button", 1, "mr-3", 3, "disabled", "swal", "confirm"], ["nbButton", "", "status", "success", 3, "disabled", "swal", "nbSpinner", "confirm"], ["quizListModal", ""], ["class", "form-text text-danger text-xs", 4, "ngIf"], [1, "form-text", "text-danger", "text-xs"], [3, "formGroupName"], [1, "text-center"], [3, "academicYear", "isDisabled", "placeholder", "schoolLevelId", "schoolLocationId", "criteriaChanged"], [3, "criteriaId", "isDisabled", "placeholder", "assessmentChanged"], ["nbInput", "", "fullWidth", "", "id", "input-date", "autocomplete", "off", "size", "small", "type", "text", "formControlName", "date", 3, "placeholder", "nbDatepicker", "keydown"], ["datepicker", ""], ["nbInput", "", "fullWidth", "", "id", "input-start-time", "type", "text", "autocomplete", "off", "formControlName", "start_time", 3, "nbTimepicker", "keydown"], ["startTimepicker", ""], ["nbInput", "", "fullWidth", "", "id", "input-end-time", "type", "text", "autocomplete", "off", "formControlName", "end_time", 3, "nbTimepicker", "keydown"], ["endTimepicker", ""], [3, "placeholder", "schoolLevelId", "roomChanged"], [2, "text-align", "center"], ["nbButton", "", "status", "warning", 3, "swal", "confirm"], ["nbButton", "", "size", "small", "status", "danger", "type", "button", 1, "mr-3", 3, "click"], ["columnMode", "force", 1, "material", "expandable", 3, "count", "displayCheck", "scrollbarH", "loadingIndicator", "headerHeight", "scrollbarV", "selected", "footerHeight", "rowHeight", "rows", "externalPaging", "externalSorting", "sortType", "selectionType", "sorts", "selectAllRowsOnPage", "page", "sort", "select"], ["tableCandidateList", ""], ["name", "", "prop", "candidate_id", 1, "align-middle", 3, "flexGrow", "canAutoResize", "sortable", "headerCheckboxable", "checkboxable"], ["ngx-datatable-cell-template", ""], ["prop", "form_number", 3, "name", "flexGrow", "sortable", "canAutoResize"], ["prop", "candidate_name", 3, "name", "flexGrow", "sortable", "canAutoResize"], ["prop", "gender", 3, "name", "flexGrow", "sortable", "canAutoResize"], ["prop", "date_of_birth", 3, "name", "flexGrow", "sortable", "canAutoResize"], [1, "w-95"]],
        template: function TestScheduleMenuAddComponent_Template(rf, ctx) {
          if (rf & 1) {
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

            _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("academicYearChanged", function TestScheduleMenuAddComponent_Template_skr_select_academic_year_academicYearChanged_11_listener($event) {
              return ctx.onChangeAcademicYear($event);
            });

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

            _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("schoolLevelAndLocationChanged", function TestScheduleMenuAddComponent_Template_skr_select_school_level_and_location_filtered_schoolLevelAndLocationChanged_19_listener($event) {
              return ctx.onChangeSchoolLevelAndLocation($event);
            });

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

            _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("batchChanged", function TestScheduleMenuAddComponent_Template_skr_select_batch_batchChanged_27_listener($event) {
              return ctx.onChangeBatch($event);
            });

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

            _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("click", function TestScheduleMenuAddComponent_Template_button_click_74_listener() {
              return ctx.onPushScheduleForm();
            });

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

            _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("ready", function TestScheduleMenuAddComponent_Template_ckeditor_ready_87_listener($event) {
              return ctx.ckeditorService.onReady($event);
            });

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

            _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("keydown", function TestScheduleMenuAddComponent_Template_input_keydown_94_listener() {
              return false;
            });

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

            _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("keydown", function TestScheduleMenuAddComponent_Template_input_keydown_105_listener() {
              return false;
            });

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

            _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("confirm", function TestScheduleMenuAddComponent_Template_button_confirm_126_listener() {
              return ctx.onCancel();
            });

            _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](127, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](128, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](129, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](130, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](131);

            _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](132, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](133, "button", 36);

            _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("confirm", function TestScheduleMenuAddComponent_Template_button_confirm_133_listener() {
              return ctx.onSubmit();
            });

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
          }

          if (rf & 2) {
            var _r5 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵreference"](97);

            var _r7 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵreference"](107);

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
          }
        },
        directives: [_nebular_theme__WEBPACK_IMPORTED_MODULE_20__.NbCardComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_20__.NbCardBodyComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_16__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_16__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormGroupDirective, _theme_components_select_options_academic_year_academic_year_component__WEBPACK_IMPORTED_MODULE_7__.AcademicYearComponent, _angular_common__WEBPACK_IMPORTED_MODULE_21__.NgIf, _theme_components_select_options_school_level_and_location_filtered_school_level_and_location_filtered_component__WEBPACK_IMPORTED_MODULE_8__.SchoolLevelAndLocationFilteredComponent, _core_components_select_batch_select_batch_component__WEBPACK_IMPORTED_MODULE_9__.SelectBatchComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormArrayName, _angular_common__WEBPACK_IMPORTED_MODULE_21__.NgForOf, _nebular_theme__WEBPACK_IMPORTED_MODULE_20__.NbButtonComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_20__.NbIconComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_20__.NbInputDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControlName, _ckeditor_ckeditor5_angular__WEBPACK_IMPORTED_MODULE_22__.CKEditorComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_20__.NbDatepickerDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_20__.NbDatepickerComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_20__.NbTimePickerDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_20__.NbTimePickerComponent, _theme_components_status_loading_status_loading_component__WEBPACK_IMPORTED_MODULE_10__.StatusLoadingComponent, _sweetalert2_ngx_sweetalert2__WEBPACK_IMPORTED_MODULE_23__.SwalDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_20__.NbSpinnerDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormGroupName, _core_components_select_criteria_select_criteria_component__WEBPACK_IMPORTED_MODULE_11__.SelectCriteriaComponent, _core_components_select_assessment_select_assessment_component__WEBPACK_IMPORTED_MODULE_12__.SelectAssessmentComponent, _theme_components_select_options_room_room_component__WEBPACK_IMPORTED_MODULE_13__.RoomComponent, _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_15__.DatatableComponent, _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_15__.DataTableColumnDirective, _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_15__.DataTableColumnCellDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_20__.NbCardHeaderComponent],
        pipes: [_ngx_translate_core__WEBPACK_IMPORTED_MODULE_24__.TranslatePipe, _angular_common__WEBPACK_IMPORTED_MODULE_21__.DatePipe],
        styles: ["ngx-datatable[_ngcontent-%COMP%] {\n  min-height: 10rem;\n  height: calc(100vh - 4 * 4.5rem);\n}\n\n.ngx-datatable.scroll-vertical[_ngcontent-%COMP%]   .datatable-body[_ngcontent-%COMP%] {\n  overflow-x: hidden;\n}\n\n.ngx-datatable.fixed-header[_ngcontent-%COMP%]   .datatable-header[_ngcontent-%COMP%]   .datatable-header-inner[_ngcontent-%COMP%]   .datatable-header-cell[_ngcontent-%COMP%] {\n  overflow: hidden !important;\n  text-overflow: ellipsis !important;\n  white-space: normal !important;\n  text-align: center !important;\n  vertical-align: middle !important;\n}"],
        changeDetection: 0
      });
      /***/
    },

    /***/
    75674:
    /*!*****************************************************************************************************************!*\
      !*** ./src/app/pages/admission/test-schedule-menu/test-schedule-menu-edit/test-schedule-menu-edit.component.ts ***!
      \*****************************************************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "TestScheduleMenuEditComponent": function TestScheduleMenuEditComponent() {
          return (
            /* binding */
            _TestScheduleMenuEditComponent
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var tslib__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(
      /*! tslib */
      65353);
      /* harmony import */


      var _angular_forms__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(
      /*! @angular/forms */
      93324);
      /* harmony import */


      var _core_data_code__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ../../../../@core/data/code */
      93605);
      /* harmony import */


      var _core_data_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! ../../../../@core/data/page */
      63784);
      /* harmony import */


      var _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(
      /*! @swimlane/ngx-datatable */
      85297);
      /* harmony import */


      var moment__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! moment */
      58361);
      /* harmony import */


      var moment__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(moment__WEBPACK_IMPORTED_MODULE_2__);
      /* harmony import */


      var sweetalert2__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! sweetalert2 */
      3420);
      /* harmony import */


      var sweetalert2__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(sweetalert2__WEBPACK_IMPORTED_MODULE_3__);
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(
      /*! @angular/core */
      42741);
      /* harmony import */


      var _angular_router__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(
      /*! @angular/router */
      29535);
      /* harmony import */


      var _nebular_theme__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(
      /*! @nebular/theme */
      53881);
      /* harmony import */


      var _core_api_admission_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! ../../../../@core/api/admission.service */
      78891);
      /* harmony import */


      var _core_utils_ckeditor_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! ../../../../@core/utils/ckeditor.service */
      9019);
      /* harmony import */


      var _core_api_auth_service__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! ../../../../@core/api/auth.service */
      20586);
      /* harmony import */


      var _core_api_tenant_service__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
      /*! ../../../../@core/api/tenant.service */
      45737);
      /* harmony import */


      var _angular_common__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(
      /*! @angular/common */
      16274);
      /* harmony import */


      var _ckeditor_ckeditor5_angular__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(
      /*! @ckeditor/ckeditor5-angular */
      1544);
      /* harmony import */


      var _sweetalert2_ngx_sweetalert2__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(
      /*! @sweetalert2/ngx-sweetalert2 */
      38402);
      /* harmony import */


      var _core_components_select_criteria_select_criteria_component__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(
      /*! ../../../../@core/components/select-criteria/select-criteria.component */
      66398);
      /* harmony import */


      var _core_components_select_assessment_select_assessment_component__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(
      /*! ../../../../@core/components/select-assessment/select-assessment.component */
      88956);
      /* harmony import */


      var _theme_components_select_options_room_room_component__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(
      /*! ../../../../@theme/components/select-options/room/room.component */
      61427);
      /* harmony import */


      var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(
      /*! @ngx-translate/core */
      81633);

      var _c0 = ["tableCandidateList"];

      function TestScheduleMenuEditComponent_nb_alert_0_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](0, "nb-alert", 2);
        }

        if (rf & 2) {
          var ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("textContent", ctx_r0.error);
        }
      }

      function TestScheduleMenuEditComponent_nb_card_1_ng_container_66_ng_container_6_span_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "span", 48);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](2, 1, "other.menu_admission.test_schedule.add.required_test_criteria"), " ");
        }
      }

      function TestScheduleMenuEditComponent_nb_card_1_ng_container_66_ng_container_6_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](1, TestScheduleMenuEditComponent_nb_card_1_ng_container_66_ng_container_6_span_1_Template, 3, 3, "span", 47);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var formIdx_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]().index;

          var ctx_r11 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r11.onGetScheduleForms().at(formIdx_r10).get("criteria_id").errors["required"]);
        }
      }

      function TestScheduleMenuEditComponent_nb_card_1_ng_container_66_ng_container_10_span_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "span", 48);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](2, 1, "other.menu_admission.test_schedule.add.required_test_assessment"), " ");
        }
      }

      function TestScheduleMenuEditComponent_nb_card_1_ng_container_66_ng_container_10_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](1, TestScheduleMenuEditComponent_nb_card_1_ng_container_66_ng_container_10_span_1_Template, 3, 3, "span", 47);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var formIdx_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]().index;

          var ctx_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r12.onGetScheduleForms().at(formIdx_r10).get("assessment_id").errors["required"]);
        }
      }

      function TestScheduleMenuEditComponent_nb_card_1_ng_container_66_ng_container_16_span_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "span", 48);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](2, 1, "other.menu_admission.test_schedule.add.required_date"), " ");
        }
      }

      function TestScheduleMenuEditComponent_nb_card_1_ng_container_66_ng_container_16_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](1, TestScheduleMenuEditComponent_nb_card_1_ng_container_66_ng_container_16_span_1_Template, 3, 3, "span", 47);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var formIdx_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]().index;

          var ctx_r14 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r14.onGetScheduleForms().at(formIdx_r10).get("test_date").errors["required"]);
        }
      }

      function TestScheduleMenuEditComponent_nb_card_1_ng_container_66_ng_container_21_span_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "span", 48);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](2, 1, "other.menu_admission.test_schedule.add.required_start_time"), " ");
        }
      }

      function TestScheduleMenuEditComponent_nb_card_1_ng_container_66_ng_container_21_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](1, TestScheduleMenuEditComponent_nb_card_1_ng_container_66_ng_container_21_span_1_Template, 3, 3, "span", 47);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var formIdx_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]().index;

          var ctx_r16 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r16.onGetScheduleForms().at(formIdx_r10).get("start_time").errors["required"]);
        }
      }

      function TestScheduleMenuEditComponent_nb_card_1_ng_container_66_ng_container_26_span_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "span", 48);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](2, 1, "other.menu_admission.test_schedule.add.required_end_time"), " ");
        }
      }

      function TestScheduleMenuEditComponent_nb_card_1_ng_container_66_ng_container_26_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](1, TestScheduleMenuEditComponent_nb_card_1_ng_container_66_ng_container_26_span_1_Template, 3, 3, "span", 47);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var formIdx_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]().index;

          var ctx_r18 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r18.onGetScheduleForms().at(formIdx_r10).get("end_time").errors["required"]);
        }
      }

      function TestScheduleMenuEditComponent_nb_card_1_ng_container_66_ng_container_30_span_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "span", 48);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](2, 1, "other.menu_admission.test_schedule.add.required_room"), " ");
        }
      }

      function TestScheduleMenuEditComponent_nb_card_1_ng_container_66_ng_container_30_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](1, TestScheduleMenuEditComponent_nb_card_1_ng_container_66_ng_container_30_span_1_Template, 3, 3, "span", 47);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var formIdx_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]().index;

          var ctx_r19 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r19.onGetScheduleForms().at(formIdx_r10).get("room").errors["required"]);
        }
      }

      var _c1 = function _c1(a0, a1, a7, a8) {
        return {
          title: a0,
          text: a1,
          showCloseButton: true,
          showCancelButton: true,
          cancelButtonColor: "#cc8800",
          confirmButtonColor: "#3085d6",
          icon: "warning",
          confirmButtonText: a7,
          cancelButtonText: a8,
          reverseButtons: true
        };
      };

      function TestScheduleMenuEditComponent_nb_card_1_ng_container_66_ng_container_32_Template(rf, ctx) {
        if (rf & 1) {
          var _r36 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "button", 49);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("confirm", function TestScheduleMenuEditComponent_nb_card_1_ng_container_66_ng_container_32_Template_button_confirm_1_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r36);

            var formIdx_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]().index;

            var ctx_r34 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);

            return ctx_r34.onCreateQuiz($event, formIdx_r10);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](3, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](4, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](5, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](6);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](7, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var formIdx_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]().index;

          var ctx_r20 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("disabled", ctx_r20.scheduleForm.invalid || ctx_r20.loading.save || ctx_r20.loading.quiz[formIdx_r10].save)("swal", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpureFunction4"](14, _c1, _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](2, 4, "main.confirmation"), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](3, 6, "other.menu_admission.test_schedule.add.create_quiz_confirmation"), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](4, 8, "OK"), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](5, 10, "main.cancel")))("nbSpinner", ctx_r20.loading.quiz[formIdx_r10].save);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](7, 12, "other.menu_admission.test_schedule.add.create_quiz"), " ");
        }
      }

      function TestScheduleMenuEditComponent_nb_card_1_ng_container_66_ng_container_33_Template(rf, ctx) {
        if (rf & 1) {
          var _r40 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "button", 50);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("confirm", function TestScheduleMenuEditComponent_nb_card_1_ng_container_66_ng_container_33_Template_button_confirm_1_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r40);

            var formIdx_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]().index;

            var ctx_r38 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);

            return ctx_r38.onEditQuiz(formIdx_r10);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](3, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](4, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](5, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](6);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](7, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("swal", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpureFunction4"](12, _c1, _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](2, 2, "main.confirmation"), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](3, 4, "other.menu_admission.test_schedule.add.edit_quiz_confirmation"), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](4, 6, "OK"), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](5, 8, "main.cancel")));

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](7, 10, "other.menu_admission.test_schedule.add.edit_quiz"), " ");
        }
      }

      function TestScheduleMenuEditComponent_nb_card_1_ng_container_66_Template(rf, ctx) {
        if (rf & 1) {
          var _r42 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](1, 36);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](2, "tr");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](3, "td", 37);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](4, "skr-select-criteria", 38);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("criteriaChanged", function TestScheduleMenuEditComponent_nb_card_1_ng_container_66_Template_skr_select_criteria_criteriaChanged_4_listener($event) {
            var restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r42);

            var formIdx_r10 = restoredCtx.index;

            var ctx_r41 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);

            return ctx_r41.onChangeCriteria($event, formIdx_r10);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](5, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](6, TestScheduleMenuEditComponent_nb_card_1_ng_container_66_ng_container_6_Template, 2, 1, "ng-container", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](7, "td", 37);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](8, "skr-select-assessment", 39);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("assessmentChanged", function TestScheduleMenuEditComponent_nb_card_1_ng_container_66_Template_skr_select_assessment_assessmentChanged_8_listener($event) {
            var restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r42);

            var formIdx_r10 = restoredCtx.index;

            var ctx_r43 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);

            return ctx_r43.onChangeAssessment($event, formIdx_r10);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](10, TestScheduleMenuEditComponent_nb_card_1_ng_container_66_ng_container_10_Template, 2, 1, "ng-container", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](11, "td");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](12, "input", 40);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("keydown", function TestScheduleMenuEditComponent_nb_card_1_ng_container_66_Template_input_keydown_12_listener() {
            return false;
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](13, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](14, "nb-datepicker", 25, 41);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("dateChange", function TestScheduleMenuEditComponent_nb_card_1_ng_container_66_Template_nb_datepicker_dateChange_14_listener($event) {
            var restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r42);

            var formIdx_r10 = restoredCtx.index;

            var ctx_r45 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);

            return ctx_r45.onChangeDate("test_date", $event, formIdx_r10);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](16, TestScheduleMenuEditComponent_nb_card_1_ng_container_66_ng_container_16_Template, 2, 1, "ng-container", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](17, "td");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](18, "input", 42);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("keydown", function TestScheduleMenuEditComponent_nb_card_1_ng_container_66_Template_input_keydown_18_listener() {
            return false;
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](19, "nb-timepicker", 30, 43);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("onSelectTime", function TestScheduleMenuEditComponent_nb_card_1_ng_container_66_Template_nb_timepicker_onSelectTime_19_listener($event) {
            var restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r42);

            var formIdx_r10 = restoredCtx.index;

            var ctx_r47 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);

            return ctx_r47.onChangeTime("start_time", $event, formIdx_r10);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](21, TestScheduleMenuEditComponent_nb_card_1_ng_container_66_ng_container_21_Template, 2, 1, "ng-container", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](22, "td");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](23, "input", 44);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("keydown", function TestScheduleMenuEditComponent_nb_card_1_ng_container_66_Template_input_keydown_23_listener() {
            return false;
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](24, "nb-timepicker", 30, 45);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("onSelectTime", function TestScheduleMenuEditComponent_nb_card_1_ng_container_66_Template_nb_timepicker_onSelectTime_24_listener($event) {
            var restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r42);

            var formIdx_r10 = restoredCtx.index;

            var ctx_r49 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);

            return ctx_r49.onChangeTime("end_time", $event, formIdx_r10);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](26, TestScheduleMenuEditComponent_nb_card_1_ng_container_66_ng_container_26_Template, 2, 1, "ng-container", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](27, "td", 37);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](28, "skr-select-room", 46);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("roomChanged", function TestScheduleMenuEditComponent_nb_card_1_ng_container_66_Template_skr_select_room_roomChanged_28_listener($event) {
            var restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r42);

            var formIdx_r10 = restoredCtx.index;

            var ctx_r50 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);

            return ctx_r50.onChangeRoom($event, formIdx_r10);
          });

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
        }

        if (rf & 2) {
          var formIdx_r10 = ctx.index;

          var _r13 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵreference"](15);

          var _r15 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵreference"](20);

          var _r17 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵreference"](25);

          var ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);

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
        }
      }

      function TestScheduleMenuEditComponent_nb_card_1_button_68_Template(rf, ctx) {
        if (rf & 1) {
          var _r52 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "button", 51);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function TestScheduleMenuEditComponent_nb_card_1_button_68_Template_button_click_0_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r52);

            var ctx_r51 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);

            return ctx_r51.onPopScheduleForm();
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1, " - ");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        }
      }

      function TestScheduleMenuEditComponent_nb_card_1_ng_container_93_span_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "span", 48);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](2, 1, "other.menu_admission.test_schedule.add.required_announcement_date"), " ");
        }
      }

      function TestScheduleMenuEditComponent_nb_card_1_ng_container_93_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](1, TestScheduleMenuEditComponent_nb_card_1_ng_container_93_span_1_Template, 3, 3, "span", 47);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var ctx_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r5.scheduleForm.controls["announcement_datetime"].errors["required"]);
        }
      }

      function TestScheduleMenuEditComponent_nb_card_1_ng_container_103_span_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "span", 48);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](2, 1, "other.menu_admission.test_schedule.add.required_announcement_time"), " ");
        }
      }

      function TestScheduleMenuEditComponent_nb_card_1_ng_container_103_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](1, TestScheduleMenuEditComponent_nb_card_1_ng_container_103_span_1_Template, 3, 3, "span", 47);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var ctx_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r7.scheduleForm.controls["announcement_time"].errors["required"]);
        }
      }

      function TestScheduleMenuEditComponent_nb_card_1_div_114_ng_template_4_Template(rf, ctx) {}

      function TestScheduleMenuEditComponent_nb_card_1_div_114_ng_template_7_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](0);
        }

        if (rf & 2) {
          var value_r62 = ctx.value;

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", value_r62, " ");
        }
      }

      function TestScheduleMenuEditComponent_nb_card_1_div_114_ng_template_10_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](0);
        }

        if (rf & 2) {
          var value_r63 = ctx.value;

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", value_r63, " ");
        }
      }

      function TestScheduleMenuEditComponent_nb_card_1_div_114_ng_template_13_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](0);
        }

        if (rf & 2) {
          var value_r64 = ctx.value;

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", value_r64, " ");
        }
      }

      function TestScheduleMenuEditComponent_nb_card_1_div_114_ng_template_16_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](1, "date");
        }

        if (rf & 2) {
          var value_r65 = ctx.value;

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind2"](1, 1, value_r65, "dd LLLL YYYY"), " ");
        }
      }

      function TestScheduleMenuEditComponent_nb_card_1_div_114_Template(rf, ctx) {
        if (rf & 1) {
          var _r67 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "ngx-datatable", 52, 53);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("select", function TestScheduleMenuEditComponent_nb_card_1_div_114_Template_ngx_datatable_select_1_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r67);

            var ctx_r66 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);

            return ctx_r66.onSelectCandidate($event);
          });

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
        }

        if (rf & 2) {
          var ctx_r8 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);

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
        }
      }

      function TestScheduleMenuEditComponent_nb_card_1_Template(rf, ctx) {
        if (rf & 1) {
          var _r69 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();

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

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function TestScheduleMenuEditComponent_nb_card_1_Template_button_click_69_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r69);

            var ctx_r68 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();

            return ctx_r68.onPushScheduleForm();
          });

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

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("ready", function TestScheduleMenuEditComponent_nb_card_1_Template_ckeditor_ready_82_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r69);

            var ctx_r70 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();

            return ctx_r70.ckeditorService.onReady($event);
          });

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

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("keydown", function TestScheduleMenuEditComponent_nb_card_1_Template_input_keydown_89_listener() {
            return false;
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](90, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](91, "nb-datepicker", 25, 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("dateChange", function TestScheduleMenuEditComponent_nb_card_1_Template_nb_datepicker_dateChange_91_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r69);

            var ctx_r72 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();

            return ctx_r72.onChangeDate("announcement_datetime", $event);
          });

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

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("keydown", function TestScheduleMenuEditComponent_nb_card_1_Template_input_keydown_100_listener() {
            return false;
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](101, "nb-timepicker", 30, 31);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("onSelectTime", function TestScheduleMenuEditComponent_nb_card_1_Template_nb_timepicker_onSelectTime_101_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r69);

            var ctx_r74 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();

            return ctx_r74.onChangeTime("announcement_time", $event);
          });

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

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("confirm", function TestScheduleMenuEditComponent_nb_card_1_Template_button_confirm_118_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r69);

            var ctx_r75 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();

            return ctx_r75.onCancel();
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](119, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](120, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](121, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](122, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](123);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](124, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](125, "button", 35);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("confirm", function TestScheduleMenuEditComponent_nb_card_1_Template_button_confirm_125_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r69);

            var ctx_r76 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();

            return ctx_r76.onSubmit();
          });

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
        }

        if (rf & 2) {
          var _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵreference"](92);

          var _r6 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵreference"](102);

          var ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();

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
        }
      }

      var _TestScheduleMenuEditComponent = /*#__PURE__*/function () {
        function _TestScheduleMenuEditComponent(router, route, toastr, admissionService, ref, ckeditorService, authService, tenantService) {
          _classCallCheck(this, _TestScheduleMenuEditComponent);

          this.router = router;
          this.route = route;
          this.toastr = toastr;
          this.admissionService = admissionService;
          this.ref = ref;
          this.ckeditorService = ckeditorService;
          this.authService = authService;
          this.tenantService = tenantService;
          this.pageParam = new _core_data_page__WEBPACK_IMPORTED_MODULE_1__.PageParam({
            sorts: [{
              prop: 'form_number',
              dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_12__.SortDirection.asc
            }, {
              prop: 'candidate_name',
              dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_12__.SortDirection.asc
            }, {
              prop: 'gender',
              dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_12__.SortDirection.asc
            }, {
              prop: 'date_of_birth',
              dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_12__.SortDirection.asc
            }]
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
            quizIds: []
          };
          this.subscriber = {
            announcement: null,
            init: null,
            save: null,
            candidate: null
          };
          this.subscription = {
            me: null,
            tenant_products: null
          };
          this.criterias = {
            create: [],
            update: [],
            "delete": [],
            init: []
          };
          this.participants = {
            create: [],
            init: [],
            "delete": []
          };
          this.id = null;
          this.error = null;
          this.candidates = [];
          this.selectedCandidates = [];
          this.tenantProducts = null;
          this.profile = null;
        }

        return _createClass(_TestScheduleMenuEditComponent, [{
          key: "ngOnInit",
          value: function ngOnInit() {
            var _this21 = this;

            this.initScheduleForm();
            this.route.params.subscribe(function (params) {
              _this21.id = +params.schedule_id;

              _this21.validateSchedule(_this21.id);
            });
            this.loading.quiz.push({
              save: false
            }); // this.loading.quizIds.push({
            //   isExist: false,
            //   quizId: null,
            // });

            this.me();
          }
        }, {
          key: "initScheduleForm",
          value: function initScheduleForm() {
            this.scheduleForm = new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormGroup({
              academic_year: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.Validators.required),
              academic_year_label: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl({
                value: null,
                disabled: true
              }, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.Validators.required),
              school_location_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.Validators.required),
              school_location_name: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null),
              school_level_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.Validators.required),
              school_level_name: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null),
              school_level_name_label: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl({
                value: null,
                disabled: true
              }),
              batch_start_date: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null),
              batch_end_date: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null),
              batch_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.Validators.required),
              batch_name: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null),
              batch_name_label: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl({
                value: null,
                disabled: true
              }),
              announcement_datetime_label: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.Validators.required),
              announcement_time_label: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.Validators.required),
              announcement_datetime: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.Validators.required),
              announcement_time: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.Validators.required),
              equipments: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null),
              notes: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null),
              has_candidate: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(false),
              criterias: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormArray([]),
              participants: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null)
            });
          }
        }, {
          key: "validateSchedule",
          value: function validateSchedule(scheduleId) {
            var _this22 = this;

            if (this.subscriber.announcement) {
              this.subscriber.announcement.unsubscribe();
            }

            this.loading.announcement = true;
            this.subscriber.announcement = this.admissionService.scheduleValidateAnnouncement(scheduleId).subscribe(function (res) {
              if (res.status) {
                if (!res.data) {
                  _this22.error = 'Sorry, this data is being used in another transaction!';
                } else {
                  _this22.getSchedules(_this22.id);
                }
              } else {
                _this22.error = res.message;

                _this22.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
              }

              _this22.loading.announcement = false;

              _this22.ref.detectChanges();
            }, function (err) {
              _this22.loading.announcement = false;
              _this22.error = _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error;

              _this22.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);

              _this22.ref.detectChanges();
            });
          }
        }, {
          key: "getSchedules",
          value: function getSchedules(id) {
            var _this23 = this;

            if (this.subscriber.init) {
              this.subscriber.init.unsubscribe();
            }

            this.loading.init = true;
            this.subscriber.init = this.admissionService.scheduleDetail(id).subscribe(function (res) {
              if (res.status) {
                _this23.patchValue(res.data);
              } else {
                _this23.error = res.message;

                _this23.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
              }

              _this23.loading.init = false;

              _this23.ref.detectChanges();
            }, function (err) {
              _this23.error = _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error;

              _this23.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);

              _this23.loading.init = false;

              _this23.ref.detectChanges();
            });
          }
        }, {
          key: "patchValue",
          value: function patchValue(data) {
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
              has_candidate: data.has_candidate
            });
            this.isValid = data.is_valid;

            if (data.participants.length > 0) {
              var _this$selectedCandida2, _this$candidates;

              this.participants.init = data.participants;

              (_this$selectedCandida2 = this.selectedCandidates).push.apply(_this$selectedCandida2, _toConsumableArray(data.participants));

              (_this$candidates = this.candidates).push.apply(_this$candidates, _toConsumableArray(data.participants));
            }

            var _iterator = _createForOfIteratorHelper(data.criterias),
                _step;

            try {
              for (_iterator.s(); !(_step = _iterator.n()).done;) {
                var schedule = _step.value;
                var startTime = schedule.start_time.split(':');
                var endTime = schedule.end_time.split(':');
                schedule.start_time_label = "".concat(startTime[0], ":").concat(startTime[1]);
                schedule.end_time_label = "".concat(endTime[0], ":").concat(endTime[1]);
                this.onPushScheduleForm(schedule);
              }
            } catch (err) {
              _iterator.e(err);
            } finally {
              _iterator.f();
            }

            this.criterias.update = this.scheduleForm.controls['criterias'].value;
            this.getParticipants();
          }
        }, {
          key: "onGetScheduleForms",
          value: function onGetScheduleForms() {
            return this.scheduleForm.controls['criterias'];
          }
        }, {
          key: "onNewScheduleForm",
          value: function onNewScheduleForm() {
            var form = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : null;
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
              quiz_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(form ? +form.quiz_id : null)
            });
          }
        }, {
          key: "onChangeTime",
          value: function onChangeTime(tag, item) {
            var index = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : -1;

            if (index === -1) {
              this.scheduleForm.controls[tag].setValue(moment__WEBPACK_IMPORTED_MODULE_2__(new Date(item.time)).format('HH:mm:ss'));
              this.scheduleForm.controls["".concat(tag, "_label")].setValue(moment__WEBPACK_IMPORTED_MODULE_2__(new Date(item.time)).format('HH:mm'));
              return;
            }

            if (tag === 'start_time') {
              this.onGetScheduleForms().at(index).get(tag).setValue(moment__WEBPACK_IMPORTED_MODULE_2__(new Date(item.time)).format('HH:mm:ss'));
              this.onGetScheduleForms().at(index).get("".concat(tag, "_label")).setValue(moment__WEBPACK_IMPORTED_MODULE_2__(new Date(item.time)).format('HH:mm'));
              return;
            }

            this.onGetScheduleForms().at(index).get(tag).setValue(moment__WEBPACK_IMPORTED_MODULE_2__(new Date(item.time)).format('HH:mm:ss'));
            this.onGetScheduleForms().at(index).get("".concat(tag, "_label")).setValue(moment__WEBPACK_IMPORTED_MODULE_2__(new Date(item.time)).format('HH:mm'));
          }
        }, {
          key: "onChangeDate",
          value: function onChangeDate(tag, item) {
            var index = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : -1;

            if (index === -1) {
              this.scheduleForm.controls[tag].setValue(item);
              this.scheduleForm.controls["".concat(tag, "_label")].setValue(moment__WEBPACK_IMPORTED_MODULE_2__(new Date(item)).format('MMM, DD YYYY'));
              return;
            }

            this.onGetScheduleForms().at(index).get(tag).setValue(item);
            this.onGetScheduleForms().at(index).get("".concat(tag, "_label")).setValue(moment__WEBPACK_IMPORTED_MODULE_2__(new Date(item)).format('YYYY-MM-DD'));
          }
        }, {
          key: "onPopScheduleForm",
          value: function onPopScheduleForm() {
            this.onGetScheduleForms().removeAt(this.onGetScheduleForms().length - 1);
          }
        }, {
          key: "onPushScheduleForm",
          value: function onPushScheduleForm() {
            var form = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : null;
            this.onGetScheduleForms().push(this.onNewScheduleForm(form));
          }
        }, {
          key: "getParticipants",
          value: function getParticipants() {
            var _this24 = this;

            if (this.subscriber.candidate) {
              this.subscriber.candidate.unsubscribe();
            }

            this.loading.candidate = true;
            this.subscriber.candidate = this.admissionService.candidateFiltered({
              academic_year: this.scheduleForm.controls['academic_year'].value,
              school_level_id: this.scheduleForm.controls['school_level_id'].value,
              school_location_id: this.scheduleForm.controls['school_location_id'].value,
              batch_id: this.scheduleForm.controls['batch_id'].value
            }).subscribe(function (res) {
              if (res.status) {
                var candidates = res.data;

                if (candidates.length > 0) {
                  var _this24$candidates;

                  (_this24$candidates = _this24.candidates).push.apply(_this24$candidates, _toConsumableArray(candidates));
                }
              } else {
                _this24.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
              }

              _this24.loading.candidate = false;

              _this24.ref.detectChanges();
            }, function (err) {
              _this24.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);

              _this24.loading.candidate = false;

              _this24.ref.detectChanges();
            });
          }
        }, {
          key: "onNewCandidate",
          value: function onNewCandidate() {
            var candidate = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : null;
            return new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormGroup({
              candidate_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(candidate ? candidate.candidate_id : null, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.Validators.required),
              form_number: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(candidate ? candidate.form_number : null),
              student_name: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(candidate ? candidate.student_name : null),
              gender: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(candidate ? candidate.gender : null),
              date_of_birth: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(candidate ? candidate.date_of_birth : null)
            });
          }
        }, {
          key: "onSelectCandidate",
          value: function onSelectCandidate(items) {
            var _this$selectedCandida3;

            this.selectedCandidates = [];

            (_this$selectedCandida3 = this.selectedCandidates).push.apply(_this$selectedCandida3, _toConsumableArray(items.selected));
          }
        }, {
          key: "onChangeRoom",
          value: function onChangeRoom(item, index) {
            this.onGetScheduleForms().at(index).get('room').setValue(item ? +item.room_id : null);
          }
        }, {
          key: "onChangeCriteria",
          value: function onChangeCriteria(item, index) {
            this.onGetScheduleForms().at(index).get('criteria_id').setValue(item ? +item.criteria_id : null);
            this.onGetScheduleForms().at(index).get('assessment_id').setValue(null);
          }
        }, {
          key: "onChangeAssessment",
          value: function onChangeAssessment(item, index) {
            this.onGetScheduleForms().at(index).get('assessment_id').setValue(item ? +item.assessment_id : null);
          }
        }, {
          key: "onCancel",
          value: function onCancel() {
            this.router.navigate(["../../"], {
              relativeTo: this.route
            });
          }
        }, {
          key: "processParticipants",
          value: function processParticipants() {
            var _this25 = this;

            this.selectedCandidates.forEach(function (item) {
              var index = _this25.participants.init.findIndex(function (i) {
                return +i.candidate_id === +item.candidate_id;
              });

              if (index === -1) {
                _this25.participants.create.push(Object.assign(Object.assign({}, item), {
                  schedule_id: _this25.id
                }));
              }
            });
            var arr = [];

            var _iterator2 = _createForOfIteratorHelper(this.participants.init),
                _step2;

            try {
              var _loop = function _loop() {
                var candidate = _step2.value;

                var index = _this25.selectedCandidates.findIndex(function (i) {
                  return +i.candidate_id === +candidate.candidate_id;
                });

                if (index === -1) {
                  arr.push(candidate);
                }
              };

              for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
                _loop();
              }
            } catch (err) {
              _iterator2.e(err);
            } finally {
              _iterator2.f();
            }

            this.participants["delete"] = arr; // delete this.participants.init;
          }
        }, {
          key: "processCriterias",
          value: function processCriterias() {
            var _this26 = this;

            this.criterias.create = this.onGetScheduleForms().value.filter(function (i) {
              return i.schedule_criteria_id === null;
            });
            var arr = [];

            var _iterator3 = _createForOfIteratorHelper(this.criterias.update),
                _step3;

            try {
              var _loop2 = function _loop2() {
                var criteria = _step3.value;

                var index = _this26.onGetScheduleForms().value.filter(function (i) {
                  return i.schedule_criteria_id !== null;
                }).findIndex(function (i) {
                  return i.schedule_criteria_id === criteria.schedule_criteria_id;
                });

                if (index === -1) {
                  _this26.criterias["delete"].push(criteria);
                } else {
                  arr.push(_this26.onGetScheduleForms().at(index).value);
                }
              };

              for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
                _loop2();
              }
            } catch (err) {
              _iterator3.e(err);
            } finally {
              _iterator3.f();
            }

            this.criterias.update = arr;
            delete this.criterias.init;
          }
        }, {
          key: "checkDate",
          value: function checkDate() {
            var schedules = this.onGetScheduleForms().value;
            var startDate = new Date(this.scheduleForm.controls['batch_start_date'].value);
            var endDate = new Date(this.scheduleForm.controls['batch_end_date'].value);
            var announcementDate = new Date(this.scheduleForm.controls['announcement_datetime'].value);
            var announcementTime = new Date(this.scheduleForm.controls['announcement_time'].value);
            announcementDate.setHours(announcementTime.getHours());
            announcementDate.setMinutes(announcementTime.getMinutes());

            if (!(announcementDate.getTime() > startDate.getTime())) {
              sweetalert2__WEBPACK_IMPORTED_MODULE_3___default().fire({
                title: 'Warning!',
                text: 'Announcement Date must be after the batch start date',
                icon: 'warning',
                confirmButtonColor: '#3085d6',
                confirmButtonText: 'OK'
              });
              return false;
            }

            for (var i = 0; i < schedules.length; i++) {
              var testDate = new Date(schedules[i].test_date);
              var startTime = schedules[i].start_time.split(':');
              var date = new Date(testDate.getFullYear(), testDate.getMonth(), testDate.getDate(), +startTime[0], +startTime[1]);

              if (!(testDate.getTime() >= startDate.getTime())) {
                sweetalert2__WEBPACK_IMPORTED_MODULE_3___default().fire({
                  title: 'Warning!',
                  text: "Test Date at row (".concat(i + 1, ") must be after the batch start date!"),
                  icon: 'warning',
                  confirmButtonColor: '#3085d6',
                  confirmButtonText: 'OK'
                });
                return false;
              }
            }

            return true;
          }
        }, {
          key: "onSubmit",
          value: function onSubmit() {
            var _this27 = this;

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
            this.subscriber.save = this.admissionService.scheduleUpdate(this.id, Object.assign(Object.assign({}, this.scheduleForm.value), {
              participants: {
                create: this.participants.create,
                "delete": this.participants["delete"]
              },
              criterias: this.criterias
            })).subscribe(function (res) {
              if (res.status) {
                _this27.toastr.success(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.success.data_saved, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.success.success);

                _this27.onCancel();
              } else {
                _this27.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
              }

              _this27.loading.save = false;

              _this27.ref.detectChanges();
            }, function (err) {
              _this27.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);

              _this27.loading.save = false;

              _this27.ref.detectChanges();
            });
          }
        }, {
          key: "onEditQuiz",
          value: function onEditQuiz(index) {
            return (0, tslib__WEBPACK_IMPORTED_MODULE_14__.__awaiter)(this, void 0, void 0, /*#__PURE__*/_regeneratorRuntime().mark(function _callee9() {
              return _regeneratorRuntime().wrap(function _callee9$(_context9) {
                while (1) switch (_context9.prev = _context9.next) {
                  case 0:
                    _context9.next = 2;
                    return this.redirectToLMSTeacher(this.onGetScheduleForms().at(index).get('quiz_id').value);

                  case 2:
                  case "end":
                    return _context9.stop();
                }
              }, _callee9, this);
            }));
          }
        }, {
          key: "redirectToLMSTeacher",
          value: function redirectToLMSTeacher(quizId) {
            return (0, tslib__WEBPACK_IMPORTED_MODULE_14__.__awaiter)(this, void 0, void 0, /*#__PURE__*/_regeneratorRuntime().mark(function _callee10() {
              var lmsTeacherProduct, token, url;
              return _regeneratorRuntime().wrap(function _callee10$(_context10) {
                while (1) switch (_context10.prev = _context10.next) {
                  case 0:
                    lmsTeacherProduct = this.tenantProducts.find(function (product) {
                      return product.code === 'lms_admission';
                    });
                    _context10.next = 3;
                    return this.authService.getToken().toPromise();

                  case 3:
                    token = _context10.sent;
                    // console.log('lmsTeacherProduct', lmsTeacherProduct);
                    // console.log('token', token);
                    url = "".concat(lmsTeacherProduct.url, "/auth/login?token=").concat(token, "&source=auth&redirect_to=pages/quiz/").concat(quizId, "/edit");
                    window.open(url, '_blank');

                  case 6:
                  case "end":
                    return _context10.stop();
                }
              }, _callee10, this);
            }));
          }
        }, {
          key: "getTenantProductList",
          value: function getTenantProductList() {
            var _this28 = this;

            if (this.subscription.tenant_products) {
              this.subscription.tenant_products.unsubscribe();
            }

            this.subscription.tenant_products = this.tenantService.getSokratesTenantProducts(this.profile.tenant_uuid).subscribe(function (res) {
              if (res.status) {
                _this28.tenantProducts = res.result.data;
              } else {
                _this28.error = res.message;

                _this28.toastr.danger(_this28.error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
              }

              _this28.ref.detectChanges();
            }, function (err) {
              _this28.error = _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error;

              _this28.toastr.danger(_this28.error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);

              _this28.ref.detectChanges();
            });
          }
        }, {
          key: "me",
          value: function me() {
            var _this29 = this;

            if (this.subscription.me) {
              this.subscription.me.unsubscribe();
            }

            this.subscription.me = this.authService.check('test-schedule-menu-edit').subscribe(function (res) {
              if (res.status) {
                _this29.profile = res.data;

                _this29.getTenantProductList();
              } else {
                _this29.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
              }

              _this29.ref.detectChanges();
            });
          }
        }]);
      }();

      _TestScheduleMenuEditComponent.ɵfac = function TestScheduleMenuEditComponent_Factory(t) {
        return new (t || _TestScheduleMenuEditComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_15__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_15__.ActivatedRoute), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_16__.NbToastrService), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_core_api_admission_service__WEBPACK_IMPORTED_MODULE_4__.AdmissionService), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_11__.ChangeDetectorRef), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_core_utils_ckeditor_service__WEBPACK_IMPORTED_MODULE_5__.CkeditorService), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_core_api_auth_service__WEBPACK_IMPORTED_MODULE_6__.AuthService), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_core_api_tenant_service__WEBPACK_IMPORTED_MODULE_7__.TenantService));
      };

      _TestScheduleMenuEditComponent.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdefineComponent"]({
        type: _TestScheduleMenuEditComponent,
        selectors: [["skr-test-schedule-menu-edit"]],
        viewQuery: function TestScheduleMenuEditComponent_Query(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵviewQuery"](_c0, 5);
          }

          if (rf & 2) {
            var _t;

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵloadQuery"]()) && (ctx.table = _t.first);
          }
        },
        decls: 2,
        vars: 2,
        consts: [["status", "danger", 3, "textContent", 4, "ngIf"], ["nbSpinnerSize", "giant", 3, "nbSpinner", 4, "ngIf"], ["status", "danger", 3, "textContent"], ["nbSpinnerSize", "giant", 3, "nbSpinner"], [1, "row", 3, "formGroup"], [1, "col-6"], [1, "form-group"], [1, "label"], [1, "text-danger"], ["formControlName", "academic_year_label", "fullWidth", "", "nbInput", "", "type", "text"], ["formControlName", "school_level_name_label", "fullWidth", "", "nbInput", "", "type", "text"], ["formControlName", "batch_name_label", "fullWidth", "", "nbInput", "", "type", "text"], [1, "col-md-12"], [1, "mt-3", "w-100"], [1, "table", "table-bordered", "table-bordered"], [1, "text-center", "thead-dark", "text-nowrap"], ["formArrayName", "criterias"], [4, "ngFor", "ngForOf"], [1, "text-right"], ["class", "mr-3", "nbButton", "", "size", "small", "status", "danger", "type", "button", 3, "click", 4, "ngIf"], ["nbButton", "", "size", "small", "status", "success", "type", "button", 3, "click"], ["formControlName", "equipments", "fullWidth", "", "nbInput", "", "type", "text", 3, "placeholder"], ["formControlName", "notes", 3, "config", "editor", "ready"], ["for", "input-announcement-date", 1, "label"], ["autocomplete", "off", "formControlName", "announcement_datetime", "fullWidth", "", "id", "input-announcement-date", "nbInput", "", "size", "small", "type", "text", 3, "nbDatepicker", "value", "placeholder", "keydown"], ["format", "MMM, dd yyyy", 3, "dateChange"], ["datepickerAnnouncement", ""], [4, "ngIf"], ["for", "input-announcement-time", 1, "label"], ["autocomplete", "off", "formControlName", "announcement_time", "fullWidth", "", "id", "input-announcement-time", "nbInput", "", "type", "text", 3, "nbTimepicker", "value", "keydown"], [3, "onSelectTime"], ["announcementTimepicker", ""], [1, "row"], [1, "col-12"], ["nbButton", "", "status", "warning", "type", "button", 1, "mr-3", 3, "disabled", "swal", "confirm"], ["nbButton", "", "status", "success", 3, "disabled", "nbSpinner", "swal", "confirm"], [3, "formGroupName"], [1, "text-center"], [3, "academicYear", "schoolLevelId", "criteriaId", "isDisabled", "placeholder", "schoolLocationId", "criteriaChanged"], [3, "assessmentId", "criteriaId", "isDisabled", "placeholder", "assessmentChanged"], ["autocomplete", "off", "formControlName", "test_date", "fullWidth", "", "id", "input-date", "nbInput", "", "size", "small", "type", "text", 3, "nbDatepicker", "placeholder", "keydown"], ["datepicker", ""], ["autocomplete", "off", "formControlName", "start_time", "fullWidth", "", "id", "input-start-time", "nbInput", "", "type", "text", 3, "nbTimepicker", "value", "keydown"], ["startTimepicker", ""], ["autocomplete", "off", "formControlName", "end_time", "fullWidth", "", "id", "input-end-time", "nbInput", "", "type", "text", 3, "nbTimepicker", "value", "keydown"], ["endTimepicker", ""], [3, "schoolLevelId", "placeholder", "roomId", "roomChanged"], ["class", "form-text text-danger text-xs", 4, "ngIf"], [1, "form-text", "text-danger", "text-xs"], ["nbButton", "", "status", "success", 3, "disabled", "swal", "nbSpinner", "confirm"], ["nbButton", "", "status", "warning", 3, "swal", "confirm"], ["nbButton", "", "size", "small", "status", "danger", "type", "button", 1, "mr-3", 3, "click"], ["virtualization", "", 1, "material", "expandable", 3, "count", "displayCheck", "columnMode", "externalPaging", "externalSorting", "headerHeight", "footerHeight", "loadingIndicator", "scrollbarH", "rowHeight", "rows", "scrollbarV", "selectAllRowsOnPage", "selected", "selectionType", "sortType", "sorts", "select"], ["tableCandidateList", ""], ["name", "", "canAutoResize", "false", "prop", "candidate_id", "sortable", "false", 1, "align-middle", 3, "checkboxable", "headerCheckboxable", "flexGrow"], ["ngx-datatable-cell-template", ""], ["prop", "form_number", "canAutoResize", "true", "sortable", "false", 3, "flexGrow", "name"], ["prop", "candidate_name", "canAutoResize", "true", "sortable", "false", 3, "flexGrow", "name"], ["prop", "gender", "canAutoResize", "true", "sortable", "true", 3, "flexGrow", "name"], ["prop", "date_of_birth", "canAutoResize", "true", "sortable", "true", 3, "flexGrow", "name"]],
        template: function TestScheduleMenuEditComponent_Template(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](0, TestScheduleMenuEditComponent_nb_alert_0_Template, 1, 1, "nb-alert", 0);

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](1, TestScheduleMenuEditComponent_nb_card_1_Template, 132, 105, "nb-card", 1);
          }

          if (rf & 2) {
            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx.error);

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", !ctx.error);
          }
        },
        directives: [_angular_common__WEBPACK_IMPORTED_MODULE_17__.NgIf, _nebular_theme__WEBPACK_IMPORTED_MODULE_16__.NbAlertComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_16__.NbCardComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_16__.NbSpinnerDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_16__.NbCardBodyComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_13__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_13__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormGroupDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.DefaultValueAccessor, _nebular_theme__WEBPACK_IMPORTED_MODULE_16__.NbInputDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControlName, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormArrayName, _angular_common__WEBPACK_IMPORTED_MODULE_17__.NgForOf, _nebular_theme__WEBPACK_IMPORTED_MODULE_16__.NbButtonComponent, _ckeditor_ckeditor5_angular__WEBPACK_IMPORTED_MODULE_18__.CKEditorComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_16__.NbDatepickerDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_16__.NbDatepickerComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_16__.NbTimePickerDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_16__.NbTimePickerComponent, _sweetalert2_ngx_sweetalert2__WEBPACK_IMPORTED_MODULE_19__.SwalDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormGroupName, _core_components_select_criteria_select_criteria_component__WEBPACK_IMPORTED_MODULE_8__.SelectCriteriaComponent, _core_components_select_assessment_select_assessment_component__WEBPACK_IMPORTED_MODULE_9__.SelectAssessmentComponent, _theme_components_select_options_room_room_component__WEBPACK_IMPORTED_MODULE_10__.RoomComponent, _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_12__.DatatableComponent, _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_12__.DataTableColumnDirective, _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_12__.DataTableColumnCellDirective],
        pipes: [_ngx_translate_core__WEBPACK_IMPORTED_MODULE_20__.TranslatePipe, _angular_common__WEBPACK_IMPORTED_MODULE_17__.DatePipe],
        styles: ["ngx-datatable[_ngcontent-%COMP%] {\n  min-height: 10rem;\n  height: calc(100vh - 4 * 4.5rem);\n}\n\n.ngx-datatable.scroll-vertical[_ngcontent-%COMP%]   .datatable-body[_ngcontent-%COMP%] {\n  overflow-x: hidden;\n}\n\n.ngx-datatable.fixed-header[_ngcontent-%COMP%]   .datatable-header[_ngcontent-%COMP%]   .datatable-header-inner[_ngcontent-%COMP%]   .datatable-header-cell[_ngcontent-%COMP%] {\n  overflow: hidden !important;\n  text-overflow: ellipsis !important;\n  white-space: normal !important;\n  text-align: center !important;\n  vertical-align: middle !important;\n}"],
        changeDetection: 0
      });
      /***/
    },

    /***/
    4548:
    /*!*****************************************************************************************************************!*\
      !*** ./src/app/pages/admission/test-schedule-menu/test-schedule-menu-list/test-schedule-menu-list.component.ts ***!
      \*****************************************************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "TestScheduleMenuListComponent": function TestScheduleMenuListComponent() {
          return (
            /* binding */
            _TestScheduleMenuListComponent
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var tslib__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(
      /*! tslib */
      65353);
      /* harmony import */


      var _angular_forms__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(
      /*! @angular/forms */
      93324);
      /* harmony import */


      var rxjs_operators__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(
      /*! rxjs/operators */
      37299);
      /* harmony import */


      var rxjs_operators__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(
      /*! rxjs/operators */
      88561);
      /* harmony import */


      var _core_data_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ../../../../@core/data/page */
      63784);
      /* harmony import */


      var _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(
      /*! @swimlane/ngx-datatable */
      85297);
      /* harmony import */


      var _core_data_code__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! ../../../../@core/data/code */
      93605);
      /* harmony import */


      var _core_data_permissions__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ../../../../@core/data/permissions */
      19414);
      /* harmony import */


      var sweetalert2__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! sweetalert2 */
      3420);
      /* harmony import */


      var sweetalert2__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(sweetalert2__WEBPACK_IMPORTED_MODULE_3__);
      /* harmony import */


      var _core_utils_scroll_layout__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! ../../../../@core/utils/scroll-layout */
      68049);
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(
      /*! @angular/core */
      42741);
      /* harmony import */


      var _core_api_admission_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! ../../../../@core/api/admission.service */
      78891);
      /* harmony import */


      var _nebular_theme__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(
      /*! @nebular/theme */
      53881);
      /* harmony import */


      var _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(
      /*! @ng-bootstrap/ng-bootstrap */
      72075);
      /* harmony import */


      var _angular_router__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(
      /*! @angular/router */
      29535);
      /* harmony import */


      var _core_api_auth_service__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! ../../../../@core/api/auth.service */
      20586);
      /* harmony import */


      var _core_api_tenant_service__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
      /*! ../../../../@core/api/tenant.service */
      45737);
      /* harmony import */


      var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(
      /*! @ngx-translate/core */
      81633);
      /* harmony import */


      var _angular_common__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(
      /*! @angular/common */
      16274);
      /* harmony import */


      var _theme_components_select_options_academic_year_academic_year_component__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(
      /*! ../../../../@theme/components/select-options/academic-year/academic-year.component */
      51266);
      /* harmony import */


      var _theme_components_select_options_school_level_and_location_filtered_school_level_and_location_filtered_component__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(
      /*! ../../../../@theme/components/select-options/school-level-and-location-filtered/school-level-and-location-filtered.component */
      23414);
      /* harmony import */


      var _core_components_select_batch_select_batch_component__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(
      /*! ../../../../@core/components/select-batch/select-batch.component */
      35860);
      /* harmony import */


      var _theme_components_status_loading_status_loading_component__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(
      /*! ../../../../@theme/components/status-loading/status-loading.component */
      43107);
      /* harmony import */


      var _theme_components_pagination_pagination_component__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(
      /*! ../../../../@theme/components/pagination/pagination.component */
      91301);
      /* harmony import */


      var _theme_directives_sortable_column_directive__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(
      /*! ../../../../@theme/directives/sortable-column.directive */
      16410);

      var _c0 = ["dataTable"];
      var _c1 = ["testScheduleList"];
      var _c2 = ["modalViewTestScheduleDetail"];

      function TestScheduleMenuListComponent_nb_card_0_div_15_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "div", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](1, "div", 3);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](2, "nb-alert", 14);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](3, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("textContent", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](3, 1, "other.menu_admission.admission_report.academic_year_validation"));
        }
      }

      function TestScheduleMenuListComponent_nb_card_0_div_16_ng_container_2_button_6_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "button", 31);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](1, "i", 32);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](3, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](3, 1, "other.menu_admission.batch.list.add_data"), " ");
        }
      }

      function TestScheduleMenuListComponent_nb_card_0_div_16_ng_container_2_button_7_Template(rf, ctx) {
        if (rf & 1) {
          var _r13 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "button", 33);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("click", function TestScheduleMenuListComponent_nb_card_0_div_16_ng_container_2_button_7_Template_button_click_0_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r13);

            var ctx_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](4);

            return ctx_r12.onExportExcel();
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](1, "i", 34);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](3, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r8 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("nbSpinner", ctx_r8.loading.export_excel);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](3, 2, "other.menu_admission.test_schedule.list.export_to_excel"), " ");
        }
      }

      function TestScheduleMenuListComponent_nb_card_0_div_16_ng_container_2_div_14_th_4_Template(rf, ctx) {
        if (rf & 1) {
          var _r18 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "th", 39);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("sort", function TestScheduleMenuListComponent_nb_card_0_div_16_ng_container_2_div_14_th_4_Template_th_sort_0_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r18);

            var ctx_r17 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](5);

            return ctx_r17.onSort($event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var col_r16 = ctx.$implicit;

          var ctx_r14 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵclassProp"]("is-sortable", col_r16.sortable)("skr-list-table__action-col", col_r16.prop === "actions");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("skrSortableColumn", col_r16)("pageParam", ctx_r14.pageParam);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](2, 7, col_r16.header), " ");
        }
      }

      function TestScheduleMenuListComponent_nb_card_0_div_16_ng_container_2_div_14_tr_6_button_16_Template(rf, ctx) {
        if (rf & 1) {
          var _r24 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "button", 47);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("click", function TestScheduleMenuListComponent_nb_card_0_div_16_ng_container_2_div_14_tr_6_button_16_Template_button_click_0_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r24);

            var row_r19 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().$implicit;

            var ctx_r22 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](5);

            return ctx_r22.onClickEdit(row_r19.schedule_id);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](1, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](2, "i", 48);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("title", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](1, 1, "other.menu_admission.batch.list.edit"));
        }
      }

      function TestScheduleMenuListComponent_nb_card_0_div_16_ng_container_2_div_14_tr_6_button_17_Template(rf, ctx) {
        if (rf & 1) {
          var _r27 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "button", 49);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("click", function TestScheduleMenuListComponent_nb_card_0_div_16_ng_container_2_div_14_tr_6_button_17_Template_button_click_0_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r27);

            var row_r19 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().$implicit;

            var ctx_r25 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](5);

            return ctx_r25.confirmDelete(row_r19.schedule_id);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](1, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](2, "i", 50);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("title", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](1, 1, "other.menu_admission.batch.list.delete"));
        }
      }

      function TestScheduleMenuListComponent_nb_card_0_div_16_ng_container_2_div_14_tr_6_Template(rf, ctx) {
        if (rf & 1) {
          var _r29 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();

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

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("click", function TestScheduleMenuListComponent_nb_card_0_div_16_ng_container_2_div_14_tr_6_Template_button_click_13_listener() {
            var restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r29);

            var row_r19 = restoredCtx.$implicit;

            var ctx_r28 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](5);

            return ctx_r28.onClickDetail(row_r19.schedule_id);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](14, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](15, "i", 44);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](16, TestScheduleMenuListComponent_nb_card_0_div_16_ng_container_2_div_14_tr_6_button_16_Template, 3, 3, "button", 45);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](17, TestScheduleMenuListComponent_nb_card_0_div_16_ng_container_2_div_14_tr_6_button_17_Template, 3, 3, "button", 46);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var row_r19 = ctx.$implicit;

          var ctx_r15 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](5);

          var tmp_2_0;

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

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r15.authService.userPermission[ctx_r15.permissions["delete"]]);
        }
      }

      function TestScheduleMenuListComponent_nb_card_0_div_16_ng_container_2_div_14_Template(rf, ctx) {
        if (rf & 1) {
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
        }

        if (rf & 2) {
          var ctx_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngForOf", ctx_r9.columns);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngForOf", ctx_r9.rows);
        }
      }

      function TestScheduleMenuListComponent_nb_card_0_div_16_ng_container_2_ng_template_15_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "div", 51);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](2, 1, "main.data_not_found"));
        }
      }

      function TestScheduleMenuListComponent_nb_card_0_div_16_ng_container_2_Template(rf, ctx) {
        if (rf & 1) {
          var _r31 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();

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

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("pageChange", function TestScheduleMenuListComponent_nb_card_0_div_16_ng_container_2_Template_skr_pagination_pageChange_18_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r31);

            var ctx_r30 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](3);

            return ctx_r30.setPage($event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var _r10 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵreference"](16);

          var ctx_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](3);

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
        }
      }

      function TestScheduleMenuListComponent_nb_card_0_div_16_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "div", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](1, "div", 3);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](2, TestScheduleMenuListComponent_nb_card_0_div_16_ng_container_2_Template, 19, 15, "ng-container", 0);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", !ctx_r4.datatableHide);
        }
      }

      function TestScheduleMenuListComponent_nb_card_0_Template(rf, ctx) {
        if (rf & 1) {
          var _r33 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "nb-card");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](1, "nb-card-body", 2);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](2, "div", 3);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](3, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](4, "div", 5);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](5, "skr-select-academic-year", 6);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("academicYearChanged", function TestScheduleMenuListComponent_nb_card_0_Template_skr_select_academic_year_academicYearChanged_5_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r33);

            var ctx_r32 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();

            return ctx_r32.onChangeAcademicYear($event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](6, "div", 5);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](7, "skr-select-school-level-and-location-filtered", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("schoolLevelAndLocationChanged", function TestScheduleMenuListComponent_nb_card_0_Template_skr_select_school_level_and_location_filtered_schoolLevelAndLocationChanged_7_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r33);

            var ctx_r34 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();

            return ctx_r34.onChangeSchoolLevelAndLocation($event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](8, "div", 8);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](9, "skr-select-batch", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("batchChanged", function TestScheduleMenuListComponent_nb_card_0_Template_skr_select_batch_batchChanged_9_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r33);

            var ctx_r35 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();

            return ctx_r35.onChangeBatch($event);
          });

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
        }

        if (rf & 2) {
          var ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();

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
        }
      }

      function TestScheduleMenuListComponent_ng_template_1_th_68_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "th");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](2, 1, "other.menu_admission.test_schedule.add.action"), " ");
        }
      }

      function TestScheduleMenuListComponent_ng_template_1_tbody_69_tr_1_td_12_Template(rf, ctx) {
        if (rf & 1) {
          var _r46 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "td");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](1, "button", 67);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("click", function TestScheduleMenuListComponent_ng_template_1_tbody_69_tr_1_td_12_Template_button_click_1_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r46);

            var schedule_r42 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().$implicit;

            var ctx_r44 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](3);

            return ctx_r44.onClickMonitorQuiz(schedule_r42.quiz_id);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](2, "nb-icon", 68);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](4, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](4, 1, "other.menu_admission.test_schedule.add.monitor_quiz"), " ");
        }
      }

      function TestScheduleMenuListComponent_ng_template_1_tbody_69_tr_1_Template(rf, ctx) {
        if (rf & 1) {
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
        }

        if (rf & 2) {
          var schedule_r42 = ctx.$implicit;

          var ctx_r41 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](3);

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
        }
      }

      function TestScheduleMenuListComponent_ng_template_1_tbody_69_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "tbody");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](1, TestScheduleMenuListComponent_ng_template_1_tbody_69_tr_1_Template, 13, 9, "tr", 38);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r39 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngForOf", ctx_r39.row.criterias);
        }
      }

      function TestScheduleMenuListComponent_ng_template_1_tbody_92_tr_1_Template(rf, ctx) {
        if (rf & 1) {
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
        }

        if (rf & 2) {
          var candidate_r48 = ctx.$implicit;
          var index_r49 = ctx.index;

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
        }
      }

      function TestScheduleMenuListComponent_ng_template_1_tbody_92_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "tbody");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](1, TestScheduleMenuListComponent_ng_template_1_tbody_92_tr_1_Template, 11, 5, "tr", 38);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r40 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngForOf", ctx_r40.row.participants);
        }
      }

      function TestScheduleMenuListComponent_ng_template_1_Template(rf, ctx) {
        if (rf & 1) {
          var _r51 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "div", 52);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](1, "div", 53);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](2, "h5", 54);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](4, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](5, "button", 55);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("click", function TestScheduleMenuListComponent_ng_template_1_Template_button_click_5_listener() {
            var restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r51);

            var d_r37 = restoredCtx.dismiss;
            return d_r37("dismiss");
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](6, "span", 56);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](7, "\xD7");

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

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("click", function TestScheduleMenuListComponent_ng_template_1_Template_button_click_95_listener() {
            var restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r51);

            var c_r36 = restoredCtx.close;

            var ctx_r52 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();

            ctx_r52.onCloseViewDetail();
            return c_r36("close");
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](96, "nb-icon", 66);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](97);

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](98, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();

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
        }
      }

      var _TestScheduleMenuListComponent = /*#__PURE__*/function () {
        function _TestScheduleMenuListComponent(ref, admissionService, toastr, modal, router, route, authService, tenantService, translate) {
          _classCallCheck(this, _TestScheduleMenuListComponent);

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
            sorts: [{
              prop: 'school_name',
              dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_15__.SortDirection.asc
            }, {
              prop: 'test_batch',
              dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_15__.SortDirection.asc
            }, {
              prop: 'total_participant',
              dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_15__.SortDirection.asc
            }, {
              prop: 'announcement',
              dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_15__.SortDirection.asc
            }]
          });
          this.error = {
            academic_year: 'Please Select Academic Year',
            page: 'No Test Schedule and Period Found',
            tenantProduct: 'Error'
          };
          this.loading = {
            announcement: {},
            table: 0,
            export_excel: false,
            detail: false,
            "delete": {}
          };
          this.subscriber = {
            announcement: null,
            table: null,
            export_excel: null,
            detail: null,
            "delete": null
          };
          this.permissions = {
            add: _core_data_permissions__WEBPACK_IMPORTED_MODULE_2__.PERMISSION_ADMISSION_TEST_SCHEDULE_PERIOD_ADD,
            edit: _core_data_permissions__WEBPACK_IMPORTED_MODULE_2__.PERMISSION_ADMISSION_TEST_SCHEDULE_PERIOD_EDIT,
            "delete": _core_data_permissions__WEBPACK_IMPORTED_MODULE_2__.PERMISSION_ADMISSION_TEST_SCHEDULE_PERIOD_REMOVE,
            view: _core_data_permissions__WEBPACK_IMPORTED_MODULE_2__.PERMISSION_ADMISSION_TEST_SCHEDULE_PERIOD_VIEW,
            export_excel: _core_data_permissions__WEBPACK_IMPORTED_MODULE_2__.PERMISSION_ADMISSION_TEST_SCHEDULE_PERIOD_EXPORT_EXCEL,
            send_email: _core_data_permissions__WEBPACK_IMPORTED_MODULE_2__.PERMISSION_ADMISSION_TEST_SCHEDULE_PERIOD_SEND_EMAIL,
            quiz: _core_data_permissions__WEBPACK_IMPORTED_MODULE_2__.PERMISSION_QUIZ_LMS_TEACHER
          };
          this.row = null;
          this.rows = [];
          this.currentPage = 1;
          this.columns = [{
            prop: 'school_name',
            header: 'other.menu_admission.test_schedule.list.school_location',
            sortable: true
          }, {
            prop: 'test_batch',
            header: 'other.menu_admission.test_schedule.list.test_batch',
            sortable: true
          }, {
            prop: 'total_participant',
            header: 'other.menu_admission.test_schedule.list.total_participant',
            sortable: true
          }, {
            prop: 'announcement',
            header: 'other.menu_admission.test_schedule.list.announcement_date',
            sortable: true
          }, {
            prop: 'actions',
            header: 'main.action',
            sortable: false
          }];
          this.search = new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(null);
          this.modalRef = null;
          this.totalItems = 0;
          this.subscription = {
            tenant_products: null,
            me: null,
            search: null
          };
          this.tenantProducts = null;
          this.profile = null;
          this.datatableHide = false;
        }

        return _createClass(_TestScheduleMenuListComponent, [{
          key: "ngOnInit",
          value: function ngOnInit() {
            this.initParamForm();
            this.filter();
            this.me(); // Trigger the initial load so the list shows data immediately on first render.
            // Previously only filter/search changes called setPage(), leaving the table empty.

            this.setPage(null, true);
          }
        }, {
          key: "me",
          value: function me() {
            var _this30 = this;

            if (this.subscription.me) {
              this.subscription.me.unsubscribe();
            }

            this.subscription.me = this.authService.check('test-schedule-menu-list').subscribe(function (res) {
              if (res.status) {
                _this30.profile = res.data;

                _this30.getTenantProductList();
              } else {
                _this30.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error);
              }

              _this30.ref.detectChanges();
            });
          }
        }, {
          key: "filter",
          value: function filter() {
            var _this31 = this;

            if (this.subscription.search) {
              this.subscription.search.unsubscribe();
            }

            this.subscription.search = this.search.valueChanges.pipe((0, rxjs_operators__WEBPACK_IMPORTED_MODULE_17__.debounceTime)(1000)).subscribe(function (res) {
              _this31.setPage(null, true);
            });
          }
        }, {
          key: "getTenantProductList",
          value: function getTenantProductList() {
            var _this32 = this;

            if (this.subscription.tenant_products) {
              this.subscription.tenant_products.unsubscribe();
            }

            this.subscription.tenant_products = this.tenantService.getSokratesTenantProducts(this.profile.tenant_uuid).subscribe(function (res) {
              if (res.status) {
                _this32.tenantProducts = res.result.data;
              } else {
                _this32.error = res.message;

                _this32.toastr.danger(_this32.error, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error);
              }

              _this32.ref.detectChanges();
            }, function (err) {
              _this32.error.tenantProduct = _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.internal_server_error;

              _this32.toastr.danger(_this32.error, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error);

              _this32.ref.detectChanges();
            });
          }
        }, {
          key: "initParamForm",
          value: function initParamForm() {
            this.paramForm = new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormGroup({
              academic_year: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(null),
              period_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(null),
              angkatan: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(null),
              school_location_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(null),
              school_level_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(null),
              year_level_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(null),
              pathway_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(null),
              batch_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(null)
            });
          }
        }, {
          key: "initForm",
          value: function initForm() {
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
              schedule_forms: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl([])
            });
          }
        }, {
          key: "getSchedules",
          value: function getSchedules() {
            var _this33 = this;

            return this.admissionService.scheduleList(Object.assign(Object.assign({}, _core_data_page__WEBPACK_IMPORTED_MODULE_0__.PageParam.encode(this.pageParam)), {
              search: this.search.value,
              academic_year: this.paramForm.controls['academic_year'].value,
              school_level_id: this.paramForm.controls['school_level_id'].value,
              school_location_id: this.paramForm.controls['school_location_id'].value,
              batch_id: this.paramForm.controls['batch_id'].value
            })).pipe((0, rxjs_operators__WEBPACK_IMPORTED_MODULE_18__.map)(function (i) {
              if (i.status) {
                _this33.totalItems = i.meta.page.total_elements;
                return {
                  data: i.data,
                  page: {
                    offset: i.meta.page.offset,
                    size: i.meta.page.size,
                    page_number: i.meta.page.page_number,
                    total_elements: i.meta.page.total_elements
                  }
                };
              } else {
                _this33.toastr.danger(i.message, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error);
              }
            }));
          }
        }, {
          key: "onSort",
          value: function onSort(event) {
            if (!event) {
              return;
            } // set sorting


            this.pageParam.sorts = [{
              prop: event.prop,
              dir: event.dir === _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_15__.SortDirection.desc ? _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_15__.SortDirection.desc : _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_15__.SortDirection.asc
            }]; // get data & reset page

            this.setPage(1, true);
          }
        }, {
          key: "confirmDelete",
          value: function confirmDelete(scheduleId) {
            var _this34 = this;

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
              reverseButtons: true
            }).then(function (result) {
              if (result.isConfirmed) {
                _this34.onClickDelete(scheduleId);
              }
            });
          }
        }, {
          key: "setPage",
          value: function setPage() {
            var _this35 = this;

            var pageNumber = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 1;
            var reset = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
            pageNumber = reset ? 1 : pageNumber || this.currentPage || 1;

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
            this.getSchedules().subscribe(function (pagedData) {
              if (!pagedData) {
                _this35.loading.table--;

                _this35.ref.detectChanges();

                return;
              } // update total count


              _this35.pageParam.total_elements = pagedData.page.total_elements;
              _this35.rows = pagedData.data || [];
              _this35.loading.table--;
              _this35.datatableHide = false; // detect changes

              _this35.ref.detectChanges();

              _this35.scrollTableToTop();
            }, function (error) {
              _this35.datatableHide = false;
              _this35.loading.table--; // detect changes

              _this35.ref.detectChanges();
            });
          }
        }, {
          key: "scrollTableToTop",
          value: function scrollTableToTop() {
            (0, _core_utils_scroll_layout__WEBPACK_IMPORTED_MODULE_4__.scrollLayoutToTop)();
          }
        }, {
          key: "onChangeAcademicYear",
          value: function onChangeAcademicYear(item) {
            this.paramForm.controls['academic_year'].setValue(item ? item.academic_year_val : null);
            this.paramForm.controls['period_id'].setValue(item ? item.period_id : null);
            this.paramForm.controls['angkatan'].setValue(item ? item.angkatan : null);
            this.paramForm.controls['school_location_id'].setValue(null);
            this.paramForm.controls['school_level_id'].setValue(null);
            this.paramForm.controls['batch_id'].setValue(null);
          }
        }, {
          key: "onChangeSchoolLevelAndLocation",
          value: function onChangeSchoolLevelAndLocation(item) {
            this.paramForm.controls['school_location_id'].setValue(item ? item.school_location_id : null);
            this.paramForm.controls['school_level_id'].setValue(item ? item.school_level_id : null);
            this.paramForm.controls['batch_id'].setValue(null);

            if (this.paramForm.controls['academic_year'].value) {
              this.setPage(null, true);
            }
          }
        }, {
          key: "onChangeBatch",
          value: function onChangeBatch(item) {
            this.paramForm.controls['batch_id'].setValue(item ? item.batch_id : null);

            if (this.paramForm.controls['academic_year'].value && this.paramForm.controls['school_location_id'].value) {
              this.setPage(null, true);
            }
          }
        }, {
          key: "onClickDetail",
          value: function onClickDetail(value) {
            this.row = null;
            this.getDetail(value);
            this.modalRef = this.modal.open(this.modalDetail, {
              size: 'xl'
            });
          }
        }, {
          key: "getDetail",
          value: function getDetail(value) {
            var _this36 = this;

            if (this.subscriber.detail) {
              this.subscriber.detail.unsubscribe();
            }

            this.loading.detail = true;
            this.subscriber.detail = this.admissionService.scheduleDetail(value).subscribe(function (res) {
              if (res.status) {
                _this36.row = res.data;
              } else {
                _this36.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error);
              }

              _this36.loading.detail = false;

              _this36.ref.detectChanges();
            }, function (err) {
              _this36.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error);

              _this36.loading.detail = false;

              _this36.ref.detectChanges();
            });
          }
        }, {
          key: "patchValue",
          value: function patchValue(data) {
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
              candidates: data.candidates
            });
          }
        }, {
          key: "onClickEdit",
          value: function onClickEdit(value) {
            var _this37 = this;

            if (this.subscriber.announcement) {
              this.subscriber.announcement.unsubscribe();
            }

            this.loading.announcement[value] = true;
            this.subscriber.announcement = this.admissionService.scheduleValidateAnnouncement(value).subscribe(function (res) {
              if (res.status) {
                if (res.data) {
                  _this37.router.navigate(["./".concat(value, "/edit")], {
                    relativeTo: _this37.route
                  });
                } else {
                  sweetalert2__WEBPACK_IMPORTED_MODULE_3___default().fire({
                    text: 'This data is being used in another transaction!',
                    title: 'Sorry',
                    icon: 'error',
                    confirmButtonColor: '#3085d6',
                    confirmButtonText: 'OK'
                  });
                }
              } else {
                _this37.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error);
              }

              _this37.loading.announcement[value] = false;

              _this37.ref.detectChanges();
            }, function (err) {
              _this37.loading.announcement[value] = false;

              _this37.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error);

              _this37.ref.detectChanges();
            });
          }
        }, {
          key: "onClickDelete",
          value: function onClickDelete(value) {
            var _this38 = this;

            if (this.subscriber["delete"]) {
              this.subscriber["delete"].unsubscribe();
            }

            this.loading["delete"][value] = true;
            this.subscriber["delete"] = this.admissionService.scheduleDelete(value).subscribe(function (res) {
              if (res.status) {
                var index = _this38.rows.findIndex(function (i) {
                  return i.schedule_id === value;
                });

                if (index !== -1) {
                  _this38.rows.splice(index, 1);

                  _this38.toastr.success(_core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.success.data_deleted, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.success.success);
                }
              } else {
                _this38.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error);
              }

              _this38.loading["delete"][value] = false;

              _this38.ref.detectChanges();
            }, function (err) {
              _this38.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error);

              _this38.loading["delete"][value] = false;

              _this38.ref.detectChanges();
            });
          }
        }, {
          key: "onCloseViewDetail",
          value: function onCloseViewDetail() {
            this.modalRef.close();
          }
        }, {
          key: "onExportExcel",
          value: function onExportExcel() {}
        }, {
          key: "onClickMonitorQuiz",
          value: function onClickMonitorQuiz(quizId) {
            return (0, tslib__WEBPACK_IMPORTED_MODULE_19__.__awaiter)(this, void 0, void 0, /*#__PURE__*/_regeneratorRuntime().mark(function _callee11() {
              var lmsTeacherProduct, token, url;
              return _regeneratorRuntime().wrap(function _callee11$(_context11) {
                while (1) switch (_context11.prev = _context11.next) {
                  case 0:
                    lmsTeacherProduct = this.tenantProducts.find(function (product) {
                      return product.code === 'lms_admission';
                    });
                    _context11.next = 3;
                    return this.authService.getToken().toPromise();

                  case 3:
                    token = _context11.sent;
                    url = "".concat(lmsTeacherProduct.url, "/auth/login?token=").concat(token, "&source=auth&redirect_to=pages/quiz/").concat(quizId, "/monitoring"); // const url = `http://localhost:50514/auth/login?token=${token}&source=auth`;

                    window.open(url, '_blank');

                  case 6:
                  case "end":
                    return _context11.stop();
                }
              }, _callee11, this);
            }));
          }
        }]);
      }();

      _TestScheduleMenuListComponent.ɵfac = function TestScheduleMenuListComponent_Factory(t) {
        return new (t || _TestScheduleMenuListComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_14__.ChangeDetectorRef), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdirectiveInject"](_core_api_admission_service__WEBPACK_IMPORTED_MODULE_5__.AdmissionService), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_20__.NbToastrService), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdirectiveInject"](_ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_21__.NgbModal), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_22__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_22__.ActivatedRoute), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdirectiveInject"](_core_api_auth_service__WEBPACK_IMPORTED_MODULE_6__.AuthService), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdirectiveInject"](_core_api_tenant_service__WEBPACK_IMPORTED_MODULE_7__.TenantService), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdirectiveInject"](_ngx_translate_core__WEBPACK_IMPORTED_MODULE_23__.TranslateService));
      };

      _TestScheduleMenuListComponent.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdefineComponent"]({
        type: _TestScheduleMenuListComponent,
        selectors: [["skr-test-schedule-menu-list"]],
        viewQuery: function TestScheduleMenuListComponent_Query(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵviewQuery"](_c0, 5);

            _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵviewQuery"](_c1, 5);

            _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵviewQuery"](_c2, 5);
          }

          if (rf & 2) {
            var _t;

            _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵloadQuery"]()) && (ctx.dataTable = _t.first);
            _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵloadQuery"]()) && (ctx.table = _t.first);
            _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵloadQuery"]()) && (ctx.modalDetail = _t.first);
          }
        },
        decls: 3,
        vars: 1,
        consts: [[4, "ngIf"], ["modalViewTestScheduleDetail", ""], [3, "formGroup"], [1, "col-md-12"], [1, "row"], [1, "col-md-3", "mb-3", "pl-0"], [3, "tag", "usingLocalStorage", "academicYearChanged"], [3, "isDisabled", "academicYear", "usingLocalStorage", "schoolLevelAndLocationChanged"], [1, "col-md-3", "mb-1", "pl-0"], [3, "academicYear", "isDisabled", "schoolLevelId", "placeholder", "schoolLocationId", "isUsedForRead", "batchChanged"], [1, "col-md-3", "mb-3", "pl-0", "ml-1"], ["class", "row mt-3", 4, "ngIf"], ["class", "row mt-1", 4, "ngIf"], [1, "row", "mt-3"], ["status", "warning", 3, "textContent"], [1, "row", "mt-1"], [1, "skr-list-card"], ["dataTable", ""], [1, "skr-list-card__header"], [1, "skr-list-card__toolbar"], [1, "skr-list-card__actions"], ["type", "button", "class", "skr-list-btn skr-list-btn--primary", "routerLink", "./add-v2", 4, "ngIf"], ["type", "button", "class", "skr-list-btn skr-list-btn--success", 3, "nbSpinner", "click", 4, "ngIf"], [1, "skr-list-search"], ["aria-hidden", "true", 1, "fas", "fa-search", "skr-list-search__icon"], ["type", "text", 1, "skr-list-search__input", 3, "formControl", "placeholder"], [3, "show"], ["class", "skr-list-table-scroll", 4, "ngIf", "ngIfElse"], ["emptyTestScheduleList", ""], [1, "d-flex", "justify-content-center", "mt-3"], [3, "currentPage", "totalElements", "pageSize", "pageChange"], ["type", "button", "routerLink", "./add-v2", 1, "skr-list-btn", "skr-list-btn--primary"], ["aria-hidden", "true", 1, "fas", "fa-plus", "skr-list-btn__icon"], ["type", "button", 1, "skr-list-btn", "skr-list-btn--success", 3, "nbSpinner", "click"], ["aria-hidden", "true", 1, "fas", "fa-download", "skr-list-btn__icon"], [1, "skr-list-table-scroll"], [1, "skr-list-table"], [3, "skrSortableColumn", "pageParam", "is-sortable", "skr-list-table__action-col", "sort", 4, "ngFor", "ngForOf"], [4, "ngFor", "ngForOf"], [3, "skrSortableColumn", "pageParam", "sort"], [1, "skr-list-cell-title"], [1, "skr-list-table__action-col"], [1, "skr-list-action-group"], ["type", "button", 1, "skr-list-icon-btn", "skr-list-icon-btn--info", 3, "title", "click"], ["aria-hidden", "true", 1, "fas", "fa-eye"], ["type", "button", "class", "skr-list-icon-btn skr-list-icon-btn--edit", 3, "title", "click", 4, "ngIf"], ["type", "button", "class", "skr-list-icon-btn skr-list-icon-btn--danger", 3, "title", "click", 4, "ngIf"], ["type", "button", 1, "skr-list-icon-btn", "skr-list-icon-btn--edit", 3, "title", "click"], ["aria-hidden", "true", 1, "fas", "fa-pen"], ["type", "button", 1, "skr-list-icon-btn", "skr-list-icon-btn--danger", 3, "title", "click"], ["aria-hidden", "true", 1, "fas", "fa-trash"], [1, "skr-list-empty-row"], ["nbSpinnerSize", "giant", 1, "modal-content", 3, "nbSpinner"], [1, "modal-header"], [1, "font-weight-bold"], ["aria-label", "Close", "type", "button", 1, "close", 3, "click"], ["aria-hidden", "true"], [1, "modal-body"], [1, "col-md-6"], [1, "label"], [1, "table", "table-bordered"], [1, "text-center", "thead-dark", "text-nowrap"], [1, "row", "mt-5"], [1, "modal-footer"], [1, "d-flex", "justify-content-end", "align-items-end"], ["nbButton", "", "status", "danger", 3, "click"], ["icon", "close-outline", 1, "mr-1"], ["nbButton", "", "size", "small", "status", "success", 1, "mr-2", 3, "click"], ["icon", "monitor-outline", 1, "mr-1"]],
        template: function TestScheduleMenuListComponent_Template(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](0, TestScheduleMenuListComponent_nb_card_0_Template, 17, 17, "nb-card", 0);

            _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](1, TestScheduleMenuListComponent_ng_template_1_Template, 99, 62, "ng-template", null, 1, _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplateRefExtractor"]);
          }

          if (rf & 2) {
            _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx.authService.userPermission[ctx.permissions.view]);
          }
        },
        directives: [_angular_common__WEBPACK_IMPORTED_MODULE_24__.NgIf, _nebular_theme__WEBPACK_IMPORTED_MODULE_20__.NbCardComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_20__.NbCardBodyComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormGroupDirective, _theme_components_select_options_academic_year_academic_year_component__WEBPACK_IMPORTED_MODULE_8__.AcademicYearComponent, _theme_components_select_options_school_level_and_location_filtered_school_level_and_location_filtered_component__WEBPACK_IMPORTED_MODULE_9__.SchoolLevelAndLocationFilteredComponent, _core_components_select_batch_select_batch_component__WEBPACK_IMPORTED_MODULE_10__.SelectBatchComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_20__.NbAlertComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControlDirective, _theme_components_status_loading_status_loading_component__WEBPACK_IMPORTED_MODULE_11__.StatusLoadingComponent, _theme_components_pagination_pagination_component__WEBPACK_IMPORTED_MODULE_12__.PaginationComponent, _angular_router__WEBPACK_IMPORTED_MODULE_22__.RouterLink, _nebular_theme__WEBPACK_IMPORTED_MODULE_20__.NbSpinnerDirective, _angular_common__WEBPACK_IMPORTED_MODULE_24__.NgForOf, _theme_directives_sortable_column_directive__WEBPACK_IMPORTED_MODULE_13__.SortableColumnDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_20__.NbButtonComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_20__.NbIconComponent],
        pipes: [_ngx_translate_core__WEBPACK_IMPORTED_MODULE_23__.TranslatePipe, _angular_common__WEBPACK_IMPORTED_MODULE_24__.DatePipe],
        styles: [".card-test-schedule-menu[_ngcontent-%COMP%] {\n  width: 70rem;\n  height: 40rem;\n}"],
        changeDetection: 0
      });
      /***/
    },

    /***/
    71782:
    /*!*****************************************************************************************!*\
      !*** ./src/app/pages/admission/test-schedule-menu/test-schedule-menu-routing.module.ts ***!
      \*****************************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "TestScheduleMenuRoutingModule": function TestScheduleMenuRoutingModule() {
          return (
            /* binding */
            _TestScheduleMenuRoutingModule
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _angular_router__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! @angular/router */
      29535);
      /* harmony import */


      var _test_schedule_menu_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ./test-schedule-menu.component */
      39865);
      /* harmony import */


      var _test_schedule_menu_list_test_schedule_menu_list_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! ./test-schedule-menu-list/test-schedule-menu-list.component */
      4548);
      /* harmony import */


      var _test_schedule_menu_add_test_schedule_menu_add_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ./test-schedule-menu-add/test-schedule-menu-add.component */
      46218);
      /* harmony import */


      var _test_schedule_menu_add_v2_test_schedule_menu_add_v2_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! ./test-schedule-menu-add -v2/test-schedule-menu-add-v2.component */
      52327);
      /* harmony import */


      var _test_schedule_menu_edit_test_schedule_menu_edit_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! ./test-schedule-menu-edit/test-schedule-menu-edit.component */
      75674);
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! @angular/core */
      42741);

      var routes = [{
        path: '',
        component: _test_schedule_menu_component__WEBPACK_IMPORTED_MODULE_0__.TestScheduleMenuComponent,
        children: [{
          path: '',
          component: _test_schedule_menu_list_test_schedule_menu_list_component__WEBPACK_IMPORTED_MODULE_1__.TestScheduleMenuListComponent,
          data: {
            breadcrumb: {
              label: 'menu.admission.test_schedule',
              info: 'clipboard-outline'
            }
          }
        }, {
          path: 'add',
          component: _test_schedule_menu_add_test_schedule_menu_add_component__WEBPACK_IMPORTED_MODULE_2__.TestScheduleMenuAddComponent,
          data: {
            breadcrumb: {
              label: 'other.menu_admission.test_schedule.add.title',
              info: 'plus-outline'
            }
          }
        }, {
          path: 'add-v2',
          component: _test_schedule_menu_add_v2_test_schedule_menu_add_v2_component__WEBPACK_IMPORTED_MODULE_3__.TestScheduleMenuAddV2Component,
          data: {
            breadcrumb: {
              label: 'other.menu_admission.test_schedule.add.title-v2',
              info: 'plus-outline'
            }
          }
        }, {
          path: ':schedule_id/edit',
          component: _test_schedule_menu_edit_test_schedule_menu_edit_component__WEBPACK_IMPORTED_MODULE_4__.TestScheduleMenuEditComponent,
          data: {
            breadcrumb: {
              label: 'other.menu_admission.test_schedule.list.edit_test_schedule',
              info: 'edit-outline'
            }
          }
        }]
      }];

      var _TestScheduleMenuRoutingModule = /*#__PURE__*/_createClass(function _TestScheduleMenuRoutingModule() {
        _classCallCheck(this, _TestScheduleMenuRoutingModule);
      });

      _TestScheduleMenuRoutingModule.ɵfac = function TestScheduleMenuRoutingModule_Factory(t) {
        return new (t || _TestScheduleMenuRoutingModule)();
      };

      _TestScheduleMenuRoutingModule.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdefineNgModule"]({
        type: _TestScheduleMenuRoutingModule
      });
      _TestScheduleMenuRoutingModule.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdefineInjector"]({
        imports: [[_angular_router__WEBPACK_IMPORTED_MODULE_6__.RouterModule.forChild(routes)], _angular_router__WEBPACK_IMPORTED_MODULE_6__.RouterModule]
      });

      (function () {
        (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵsetNgModuleScope"](_TestScheduleMenuRoutingModule, {
          imports: [_angular_router__WEBPACK_IMPORTED_MODULE_6__.RouterModule],
          exports: [_angular_router__WEBPACK_IMPORTED_MODULE_6__.RouterModule]
        });
      })();
      /***/

    },

    /***/
    39865:
    /*!************************************************************************************!*\
      !*** ./src/app/pages/admission/test-schedule-menu/test-schedule-menu.component.ts ***!
      \************************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "TestScheduleMenuComponent": function TestScheduleMenuComponent() {
          return (
            /* binding */
            _TestScheduleMenuComponent
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! @angular/core */
      42741);
      /* harmony import */


      var _angular_router__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! @angular/router */
      29535);

      var _TestScheduleMenuComponent = /*#__PURE__*/function () {
        function _TestScheduleMenuComponent() {
          _classCallCheck(this, _TestScheduleMenuComponent);
        }

        return _createClass(_TestScheduleMenuComponent, [{
          key: "ngOnInit",
          value: function ngOnInit() {}
        }]);
      }();

      _TestScheduleMenuComponent.ɵfac = function TestScheduleMenuComponent_Factory(t) {
        return new (t || _TestScheduleMenuComponent)();
      };

      _TestScheduleMenuComponent.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
        type: _TestScheduleMenuComponent,
        selectors: [["skr-test-schedule-menu"]],
        decls: 1,
        vars: 0,
        template: function TestScheduleMenuComponent_Template(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](0, "router-outlet");
          }
        },
        directives: [_angular_router__WEBPACK_IMPORTED_MODULE_1__.RouterOutlet],
        styles: [""],
        changeDetection: 0
      });
      /***/
    },

    /***/
    39846:
    /*!*********************************************************************************!*\
      !*** ./src/app/pages/admission/test-schedule-menu/test-schedule-menu.module.ts ***!
      \*********************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "TestScheduleMenuModule": function TestScheduleMenuModule() {
          return (
            /* binding */
            _TestScheduleMenuModule
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _test_schedule_menu_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ./test-schedule-menu-routing.module */
      71782);
      /* harmony import */


      var _admission_shared_module__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! ../admission-shared.module */
      28483);
      /* harmony import */


      var _ckeditor_ckeditor5_angular__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(
      /*! @ckeditor/ckeditor5-angular */
      1544);
      /* harmony import */


      var _nebular_date_fns__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(
      /*! @nebular/date-fns */
      57118);
      /* harmony import */


      var _core_components_select_batch_select_batch_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ../../../@core/components/select-batch/select-batch.module */
      28490);
      /* harmony import */


      var _core_components_select_criteria_select_criteria_module__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! ../../../@core/components/select-criteria/select-criteria.module */
      20936);
      /* harmony import */


      var _theme_components_select_options_room_room_module__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! ../../../@theme/components/select-options/room/room.module */
      33696);
      /* harmony import */


      var _theme_components_select_options_school_level_relation_school_level_relation_module__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! ../../../@theme/components/select-options/school-level-relation/school-level-relation.module */
      79531);
      /* harmony import */


      var _theme_components_select_options_year_level_filtered_year_level_filtered_module__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! ../../../@theme/components/select-options/year-level-filtered/year-level-filtered.module */
      80794);
      /* harmony import */


      var _theme_theme_module__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
      /*! ../../../@theme/theme.module */
      1230);
      /* harmony import */


      var _test_schedule_menu_component__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(
      /*! ./test-schedule-menu.component */
      39865);
      /* harmony import */


      var _test_schedule_menu_list_test_schedule_menu_list_component__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(
      /*! ./test-schedule-menu-list/test-schedule-menu-list.component */
      4548);
      /* harmony import */


      var _test_schedule_menu_add_test_schedule_menu_add_component__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(
      /*! ./test-schedule-menu-add/test-schedule-menu-add.component */
      46218);
      /* harmony import */


      var _test_schedule_menu_add_v2_test_schedule_menu_add_v2_component__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(
      /*! ./test-schedule-menu-add -v2/test-schedule-menu-add-v2.component */
      52327);
      /* harmony import */


      var _test_schedule_menu_edit_test_schedule_menu_edit_component__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(
      /*! ./test-schedule-menu-edit/test-schedule-menu-edit.component */
      75674);
      /* harmony import */


      var _core_api_tenant_service__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(
      /*! ../../../@core/api/tenant.service */
      45737);
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(
      /*! @angular/core */
      42741); // CKEditor
      // Date
      // Additional modules
      // Components


      var _TestScheduleMenuModule = /*#__PURE__*/_createClass(function _TestScheduleMenuModule() {
        _classCallCheck(this, _TestScheduleMenuModule);
      });

      _TestScheduleMenuModule.ɵfac = function TestScheduleMenuModule_Factory(t) {
        return new (t || _TestScheduleMenuModule)();
      };

      _TestScheduleMenuModule.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdefineNgModule"]({
        type: _TestScheduleMenuModule
      });
      _TestScheduleMenuModule.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdefineInjector"]({
        providers: [_core_api_tenant_service__WEBPACK_IMPORTED_MODULE_13__.TenantService],
        imports: [[_test_schedule_menu_routing_module__WEBPACK_IMPORTED_MODULE_0__.TestScheduleMenuRoutingModule, _admission_shared_module__WEBPACK_IMPORTED_MODULE_1__.AdmissionSharedModule, _ckeditor_ckeditor5_angular__WEBPACK_IMPORTED_MODULE_15__.CKEditorModule, _theme_theme_module__WEBPACK_IMPORTED_MODULE_7__.ThemeModule, _nebular_date_fns__WEBPACK_IMPORTED_MODULE_16__.NbDateFnsDateModule.forChild({
          parseOptions: {
            useAdditionalWeekYearTokens: true,
            useAdditionalDayOfYearTokens: true
          },
          formatOptions: {
            useAdditionalWeekYearTokens: true,
            useAdditionalDayOfYearTokens: true
          }
        }), _core_components_select_batch_select_batch_module__WEBPACK_IMPORTED_MODULE_2__.SelectBatchModule, _core_components_select_criteria_select_criteria_module__WEBPACK_IMPORTED_MODULE_3__.SelectCriteriaModule, _theme_components_select_options_room_room_module__WEBPACK_IMPORTED_MODULE_4__.RoomModule, _theme_components_select_options_school_level_relation_school_level_relation_module__WEBPACK_IMPORTED_MODULE_5__.SchoolLevelRelationModule, _theme_components_select_options_year_level_filtered_year_level_filtered_module__WEBPACK_IMPORTED_MODULE_6__.YearLevelFilteredModule]]
      });

      (function () {
        (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵsetNgModuleScope"](_TestScheduleMenuModule, {
          declarations: [_test_schedule_menu_component__WEBPACK_IMPORTED_MODULE_8__.TestScheduleMenuComponent, _test_schedule_menu_list_test_schedule_menu_list_component__WEBPACK_IMPORTED_MODULE_9__.TestScheduleMenuListComponent, _test_schedule_menu_add_test_schedule_menu_add_component__WEBPACK_IMPORTED_MODULE_10__.TestScheduleMenuAddComponent, _test_schedule_menu_add_v2_test_schedule_menu_add_v2_component__WEBPACK_IMPORTED_MODULE_11__.TestScheduleMenuAddV2Component, _test_schedule_menu_edit_test_schedule_menu_edit_component__WEBPACK_IMPORTED_MODULE_12__.TestScheduleMenuEditComponent],
          imports: [_test_schedule_menu_routing_module__WEBPACK_IMPORTED_MODULE_0__.TestScheduleMenuRoutingModule, _admission_shared_module__WEBPACK_IMPORTED_MODULE_1__.AdmissionSharedModule, _ckeditor_ckeditor5_angular__WEBPACK_IMPORTED_MODULE_15__.CKEditorModule, _theme_theme_module__WEBPACK_IMPORTED_MODULE_7__.ThemeModule, _nebular_date_fns__WEBPACK_IMPORTED_MODULE_16__.NbDateFnsDateModule, _core_components_select_batch_select_batch_module__WEBPACK_IMPORTED_MODULE_2__.SelectBatchModule, _core_components_select_criteria_select_criteria_module__WEBPACK_IMPORTED_MODULE_3__.SelectCriteriaModule, _theme_components_select_options_room_room_module__WEBPACK_IMPORTED_MODULE_4__.RoomModule, _theme_components_select_options_school_level_relation_school_level_relation_module__WEBPACK_IMPORTED_MODULE_5__.SchoolLevelRelationModule, _theme_components_select_options_year_level_filtered_year_level_filtered_module__WEBPACK_IMPORTED_MODULE_6__.YearLevelFilteredModule]
        });
      })();
      /***/

    }
  }]);
})();