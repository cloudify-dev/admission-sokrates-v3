(function () {
  function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }

  function _regeneratorRuntime() { "use strict"; /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */ _regeneratorRuntime = function _regeneratorRuntime() { return e; }; var t, e = {}, r = Object.prototype, n = r.hasOwnProperty, o = Object.defineProperty || function (t, e, r) { t[e] = r.value; }, i = "function" == typeof Symbol ? Symbol : {}, a = i.iterator || "@@iterator", c = i.asyncIterator || "@@asyncIterator", u = i.toStringTag || "@@toStringTag"; function define(t, e, r) { return Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }), t[e]; } try { define({}, ""); } catch (t) { define = function define(t, e, r) { return t[e] = r; }; } function wrap(t, e, r, n) { var i = e && e.prototype instanceof Generator ? e : Generator, a = Object.create(i.prototype), c = new Context(n || []); return o(a, "_invoke", { value: makeInvokeMethod(t, r, c) }), a; } function tryCatch(t, e, r) { try { return { type: "normal", arg: t.call(e, r) }; } catch (t) { return { type: "throw", arg: t }; } } e.wrap = wrap; var h = "suspendedStart", l = "suspendedYield", f = "executing", s = "completed", y = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} var p = {}; define(p, a, function () { return this; }); var d = Object.getPrototypeOf, v = d && d(d(values([]))); v && v !== r && n.call(v, a) && (p = v); var g = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(p); function defineIteratorMethods(t) { ["next", "throw", "return"].forEach(function (e) { define(t, e, function (t) { return this._invoke(e, t); }); }); } function AsyncIterator(t, e) { function invoke(r, o, i, a) { var c = tryCatch(t[r], t, o); if ("throw" !== c.type) { var u = c.arg, h = u.value; return h && "object" == typeof h && n.call(h, "__await") ? e.resolve(h.__await).then(function (t) { invoke("next", t, i, a); }, function (t) { invoke("throw", t, i, a); }) : e.resolve(h).then(function (t) { u.value = t, i(u); }, function (t) { return invoke("throw", t, i, a); }); } a(c.arg); } var r; o(this, "_invoke", { value: function value(t, n) { function callInvokeWithMethodAndArg() { return new e(function (e, r) { invoke(t, n, e, r); }); } return r = r ? r.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg(); } }); } function makeInvokeMethod(e, r, n) { var o = h; return function (i, a) { if (o === f) throw Error("Generator is already running"); if (o === s) { if ("throw" === i) throw a; return { value: t, done: !0 }; } for (n.method = i, n.arg = a;;) { var c = n.delegate; if (c) { var u = maybeInvokeDelegate(c, n); if (u) { if (u === y) continue; return u; } } if ("next" === n.method) n.sent = n._sent = n.arg;else if ("throw" === n.method) { if (o === h) throw o = s, n.arg; n.dispatchException(n.arg); } else "return" === n.method && n.abrupt("return", n.arg); o = f; var p = tryCatch(e, r, n); if ("normal" === p.type) { if (o = n.done ? s : l, p.arg === y) continue; return { value: p.arg, done: n.done }; } "throw" === p.type && (o = s, n.method = "throw", n.arg = p.arg); } }; } function maybeInvokeDelegate(e, r) { var n = r.method, o = e.iterator[n]; if (o === t) return r.delegate = null, "throw" === n && e.iterator["return"] && (r.method = "return", r.arg = t, maybeInvokeDelegate(e, r), "throw" === r.method) || "return" !== n && (r.method = "throw", r.arg = new TypeError("The iterator does not provide a '" + n + "' method")), y; var i = tryCatch(o, e.iterator, r.arg); if ("throw" === i.type) return r.method = "throw", r.arg = i.arg, r.delegate = null, y; var a = i.arg; return a ? a.done ? (r[e.resultName] = a.value, r.next = e.nextLoc, "return" !== r.method && (r.method = "next", r.arg = t), r.delegate = null, y) : a : (r.method = "throw", r.arg = new TypeError("iterator result is not an object"), r.delegate = null, y); } function pushTryEntry(t) { var e = { tryLoc: t[0] }; 1 in t && (e.catchLoc = t[1]), 2 in t && (e.finallyLoc = t[2], e.afterLoc = t[3]), this.tryEntries.push(e); } function resetTryEntry(t) { var e = t.completion || {}; e.type = "normal", delete e.arg, t.completion = e; } function Context(t) { this.tryEntries = [{ tryLoc: "root" }], t.forEach(pushTryEntry, this), this.reset(!0); } function values(e) { if (e || "" === e) { var r = e[a]; if (r) return r.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) { var o = -1, i = function next() { for (; ++o < e.length;) if (n.call(e, o)) return next.value = e[o], next.done = !1, next; return next.value = t, next.done = !0, next; }; return i.next = i; } } throw new TypeError(typeof e + " is not iterable"); } return GeneratorFunction.prototype = GeneratorFunctionPrototype, o(g, "constructor", { value: GeneratorFunctionPrototype, configurable: !0 }), o(GeneratorFunctionPrototype, "constructor", { value: GeneratorFunction, configurable: !0 }), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, u, "GeneratorFunction"), e.isGeneratorFunction = function (t) { var e = "function" == typeof t && t.constructor; return !!e && (e === GeneratorFunction || "GeneratorFunction" === (e.displayName || e.name)); }, e.mark = function (t) { return Object.setPrototypeOf ? Object.setPrototypeOf(t, GeneratorFunctionPrototype) : (t.__proto__ = GeneratorFunctionPrototype, define(t, u, "GeneratorFunction")), t.prototype = Object.create(g), t; }, e.awrap = function (t) { return { __await: t }; }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, c, function () { return this; }), e.AsyncIterator = AsyncIterator, e.async = function (t, r, n, o, i) { void 0 === i && (i = Promise); var a = new AsyncIterator(wrap(t, r, n, o), i); return e.isGeneratorFunction(r) ? a : a.next().then(function (t) { return t.done ? t.value : a.next(); }); }, defineIteratorMethods(g), define(g, u, "Generator"), define(g, a, function () { return this; }), define(g, "toString", function () { return "[object Generator]"; }), e.keys = function (t) { var e = Object(t), r = []; for (var n in e) r.push(n); return r.reverse(), function next() { for (; r.length;) { var t = r.pop(); if (t in e) return next.value = t, next.done = !1, next; } return next.done = !0, next; }; }, e.values = values, Context.prototype = { constructor: Context, reset: function reset(e) { if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(resetTryEntry), !e) for (var r in this) "t" === r.charAt(0) && n.call(this, r) && !isNaN(+r.slice(1)) && (this[r] = t); }, stop: function stop() { this.done = !0; var t = this.tryEntries[0].completion; if ("throw" === t.type) throw t.arg; return this.rval; }, dispatchException: function dispatchException(e) { if (this.done) throw e; var r = this; function handle(n, o) { return a.type = "throw", a.arg = e, r.next = n, o && (r.method = "next", r.arg = t), !!o; } for (var o = this.tryEntries.length - 1; o >= 0; --o) { var i = this.tryEntries[o], a = i.completion; if ("root" === i.tryLoc) return handle("end"); if (i.tryLoc <= this.prev) { var c = n.call(i, "catchLoc"), u = n.call(i, "finallyLoc"); if (c && u) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } else if (c) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); } else { if (!u) throw Error("try statement without catch or finally"); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } } } }, abrupt: function abrupt(t, e) { for (var r = this.tryEntries.length - 1; r >= 0; --r) { var o = this.tryEntries[r]; if (o.tryLoc <= this.prev && n.call(o, "finallyLoc") && this.prev < o.finallyLoc) { var i = o; break; } } i && ("break" === t || "continue" === t) && i.tryLoc <= e && e <= i.finallyLoc && (i = null); var a = i ? i.completion : {}; return a.type = t, a.arg = e, i ? (this.method = "next", this.next = i.finallyLoc, y) : this.complete(a); }, complete: function complete(t, e) { if ("throw" === t.type) throw t.arg; return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && e && (this.next = e), y; }, finish: function finish(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.finallyLoc === t) return this.complete(r.completion, r.afterLoc), resetTryEntry(r), y; } }, "catch": function _catch(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.tryLoc === t) { var n = r.completion; if ("throw" === n.type) { var o = n.arg; resetTryEntry(r); } return o; } } throw Error("illegal catch attempt"); }, delegateYield: function delegateYield(e, r, n) { return this.delegate = { iterator: values(e), resultName: r, nextLoc: n }, "next" === this.method && (this.arg = t), y; } }, e; }

  function _classCallCheck(a, n) { if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function"); }

  function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }

  function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }

  function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }

  function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }

  (self["webpackChunksokrates_admission_frontend"] = self["webpackChunksokrates_admission_frontend"] || []).push([["src_app_pages_admission_admission-fee-transaction-v2_admission-fee-transaction-v2_module_ts"], {
    /***/
    48376:
    /*!***********************************************************************************************************************************************!*\
      !*** ./src/app/pages/admission/admission-fee-transaction-v2/admission-fee-transaction-v2-list/admission-fee-transaction-v2-list.component.ts ***!
      \***********************************************************************************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "AdmissionFeeTransactionV2ListComponent": function AdmissionFeeTransactionV2ListComponent() {
          return (
            /* binding */
            _AdmissionFeeTransactionV2ListComponent
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var tslib__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(
      /*! tslib */
      65353);
      /* harmony import */


      var _angular_forms__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(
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


      var rxjs_operators__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(
      /*! rxjs/operators */
      37299);
      /* harmony import */


      var rxjs_operators__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(
      /*! rxjs/operators */
      88561);
      /* harmony import */


      var _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(
      /*! @swimlane/ngx-datatable */
      85297);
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


      var _angular_core__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(
      /*! @angular/core */
      42741);
      /* harmony import */


      var _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(
      /*! @ng-bootstrap/ng-bootstrap */
      72075);
      /* harmony import */


      var _nebular_theme__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(
      /*! @nebular/theme */
      53881);
      /* harmony import */


      var _core_api_admission_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! ../../../../@core/api/admission.service */
      78891);
      /* harmony import */


      var _core_api_auth_service__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! ../../../../@core/api/auth.service */
      20586);
      /* harmony import */


      var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(
      /*! @ngx-translate/core */
      81633);
      /* harmony import */


      var _angular_common__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(
      /*! @angular/common */
      16274);
      /* harmony import */


      var _theme_components_select_options_academic_year_academic_year_component__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
      /*! ../../../../@theme/components/select-options/academic-year/academic-year.component */
      51266);
      /* harmony import */


      var _theme_components_select_options_school_level_and_location_filtered_school_level_and_location_filtered_component__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(
      /*! ../../../../@theme/components/select-options/school-level-and-location-filtered/school-level-and-location-filtered.component */
      23414);
      /* harmony import */


      var _core_components_select_batch_select_batch_component__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(
      /*! ../../../../@core/components/select-batch/select-batch.component */
      35860);
      /* harmony import */


      var _theme_components_status_loading_status_loading_component__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(
      /*! ../../../../@theme/components/status-loading/status-loading.component */
      43107);
      /* harmony import */


      var _theme_components_pagination_pagination_component__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(
      /*! ../../../../@theme/components/pagination/pagination.component */
      91301);
      /* harmony import */


      var _theme_directives_sortable_column_directive__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(
      /*! ../../../../@theme/directives/sortable-column.directive */
      16410);

      var _c0 = ["dataTable"];
      var _c1 = ["modalEditAdmissionFeePayment"];
      var _c2 = ["modalCreateInstallment"];

      function AdmissionFeeTransactionV2ListComponent_nb_card_0_ng_container_18_th_8_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](0, "span", 25);
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();

          var _r11 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵreference"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵclassProp"]("asc", _r11.dir === "asc")("desc", _r11.dir === "desc");
        }
      }

      function AdmissionFeeTransactionV2ListComponent_nb_card_0_ng_container_18_th_8_Template(rf, ctx) {
        if (rf & 1) {
          var _r14 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "th", 22, 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("sort", function AdmissionFeeTransactionV2ListComponent_nb_card_0_ng_container_18_th_8_Template_th_sort_0_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r14);

            var ctx_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);

            return ctx_r13.onSort($event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](3, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](4, AdmissionFeeTransactionV2ListComponent_nb_card_0_ng_container_18_th_8_span_4_Template, 1, 4, "span", 24);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var col_r10 = ctx.$implicit;

          var ctx_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵclassProp"]("sortable", col_r10.sortable);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("skrSortableColumn", col_r10)("pageParam", ctx_r7.pageParam);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](3, 6, col_r10.header), " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", col_r10.sortable);
        }
      }

      function AdmissionFeeTransactionV2ListComponent_nb_card_0_ng_container_18_tr_13_td_1_span_2_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "span");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var row_r15 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2).$implicit;

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](row_r15.school_location_name);
        }
      }

      function AdmissionFeeTransactionV2ListComponent_nb_card_0_ng_container_18_tr_13_td_1_span_3_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "span");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](1, "div", 32);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var row_r15 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2).$implicit;

          var ctx_r22 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngStyle", ctx_r22.getRowStyle(row_r15));

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](row_r15.candidate_name);
        }
      }

      function AdmissionFeeTransactionV2ListComponent_nb_card_0_ng_container_18_tr_13_td_1_span_4_span_2_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "span");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1, "Registration Unfilled");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
        }
      }

      function AdmissionFeeTransactionV2ListComponent_nb_card_0_ng_container_18_tr_13_td_1_span_4_span_3_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "span");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1, "Waiting Registration Payment");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
        }
      }

      function AdmissionFeeTransactionV2ListComponent_nb_card_0_ng_container_18_tr_13_td_1_span_4_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "span");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1, "Waiting Registration Payment Confirmation");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
        }
      }

      function AdmissionFeeTransactionV2ListComponent_nb_card_0_ng_container_18_tr_13_td_1_span_4_span_5_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "span");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1, "Test Schedule None");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
        }
      }

      function AdmissionFeeTransactionV2ListComponent_nb_card_0_ng_container_18_tr_13_td_1_span_4_span_6_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "span");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1, "Waiting Test Schedule");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
        }
      }

      function AdmissionFeeTransactionV2ListComponent_nb_card_0_ng_container_18_tr_13_td_1_span_4_span_7_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "span");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1, "Test Result Failed");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
        }
      }

      function AdmissionFeeTransactionV2ListComponent_nb_card_0_ng_container_18_tr_13_td_1_span_4_span_8_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "span");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1, "Waiting Test Result");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
        }
      }

      function AdmissionFeeTransactionV2ListComponent_nb_card_0_ng_container_18_tr_13_td_1_span_4_span_9_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "span");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1, "Waiting Final Payment");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
        }
      }

      function AdmissionFeeTransactionV2ListComponent_nb_card_0_ng_container_18_tr_13_td_1_span_4_span_10_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "span");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1, "Waiting Final Payment Confirmation");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
        }
      }

      function AdmissionFeeTransactionV2ListComponent_nb_card_0_ng_container_18_tr_13_td_1_span_4_span_11_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "span");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1, "Waiting NIS");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
        }
      }

      function AdmissionFeeTransactionV2ListComponent_nb_card_0_ng_container_18_tr_13_td_1_span_4_span_12_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "span");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1, "Completed");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
        }
      }

      function AdmissionFeeTransactionV2ListComponent_nb_card_0_ng_container_18_tr_13_td_1_span_4_span_13_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "span");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1, "Deleted");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
        }
      }

      function AdmissionFeeTransactionV2ListComponent_nb_card_0_ng_container_18_tr_13_td_1_span_4_span_14_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "span");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1, "Canceled");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
        }
      }

      function AdmissionFeeTransactionV2ListComponent_nb_card_0_ng_container_18_tr_13_td_1_span_4_span_15_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "span");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1, "Waiting List");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
        }
      }

      function AdmissionFeeTransactionV2ListComponent_nb_card_0_ng_container_18_tr_13_td_1_span_4_span_16_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "span");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var row_r15 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3).$implicit;

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"]("Unknown Status : ", row_r15.current_status, "");
        }
      }

      function AdmissionFeeTransactionV2ListComponent_nb_card_0_ng_container_18_tr_13_td_1_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "span");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementContainerStart"](1, 29);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](2, AdmissionFeeTransactionV2ListComponent_nb_card_0_ng_container_18_tr_13_td_1_span_4_span_2_Template, 2, 0, "span", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](3, AdmissionFeeTransactionV2ListComponent_nb_card_0_ng_container_18_tr_13_td_1_span_4_span_3_Template, 2, 0, "span", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](4, AdmissionFeeTransactionV2ListComponent_nb_card_0_ng_container_18_tr_13_td_1_span_4_span_4_Template, 2, 0, "span", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](5, AdmissionFeeTransactionV2ListComponent_nb_card_0_ng_container_18_tr_13_td_1_span_4_span_5_Template, 2, 0, "span", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](6, AdmissionFeeTransactionV2ListComponent_nb_card_0_ng_container_18_tr_13_td_1_span_4_span_6_Template, 2, 0, "span", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](7, AdmissionFeeTransactionV2ListComponent_nb_card_0_ng_container_18_tr_13_td_1_span_4_span_7_Template, 2, 0, "span", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](8, AdmissionFeeTransactionV2ListComponent_nb_card_0_ng_container_18_tr_13_td_1_span_4_span_8_Template, 2, 0, "span", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](9, AdmissionFeeTransactionV2ListComponent_nb_card_0_ng_container_18_tr_13_td_1_span_4_span_9_Template, 2, 0, "span", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](10, AdmissionFeeTransactionV2ListComponent_nb_card_0_ng_container_18_tr_13_td_1_span_4_span_10_Template, 2, 0, "span", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](11, AdmissionFeeTransactionV2ListComponent_nb_card_0_ng_container_18_tr_13_td_1_span_4_span_11_Template, 2, 0, "span", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](12, AdmissionFeeTransactionV2ListComponent_nb_card_0_ng_container_18_tr_13_td_1_span_4_span_12_Template, 2, 0, "span", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](13, AdmissionFeeTransactionV2ListComponent_nb_card_0_ng_container_18_tr_13_td_1_span_4_span_13_Template, 2, 0, "span", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](14, AdmissionFeeTransactionV2ListComponent_nb_card_0_ng_container_18_tr_13_td_1_span_4_span_14_Template, 2, 0, "span", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](15, AdmissionFeeTransactionV2ListComponent_nb_card_0_ng_container_18_tr_13_td_1_span_4_span_15_Template, 2, 0, "span", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](16, AdmissionFeeTransactionV2ListComponent_nb_card_0_ng_container_18_tr_13_td_1_span_4_span_16_Template, 2, 1, "span", 31);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementContainerEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var row_r15 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2).$implicit;

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngSwitch", row_r15.current_status);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngSwitchCase", "registration_unfilled");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngSwitchCase", "payment_registration_waiting");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngSwitchCase", "payment_registration_confirmation_waiting");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngSwitchCase", "test_schedule_none");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngSwitchCase", "test_schedule_waiting");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngSwitchCase", "test_result_failed");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngSwitchCase", "test_result_waiting");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngSwitchCase", "payment_final_waiting");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngSwitchCase", "payment_final_confirmation_waiting");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngSwitchCase", "nis_waiting");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngSwitchCase", "completed");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngSwitchCase", "deleted");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngSwitchCase", "canceled");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngSwitchCase", "waiting_list");
        }
      }

      function AdmissionFeeTransactionV2ListComponent_nb_card_0_ng_container_18_tr_13_td_1_span_5_span_2_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "span");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var row_r15 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3).$implicit;

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" (", row_r15.installment_description, ")");
        }
      }

      function AdmissionFeeTransactionV2ListComponent_nb_card_0_ng_container_18_tr_13_td_1_span_5_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "span");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](2, AdmissionFeeTransactionV2ListComponent_nb_card_0_ng_container_18_tr_13_td_1_span_5_span_2_Template, 2, 1, "span", 0);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var row_r15 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2).$implicit;

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", row_r15.fee_name, "");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", row_r15.installment_description);
        }
      }

      function AdmissionFeeTransactionV2ListComponent_nb_card_0_ng_container_18_tr_13_td_1_span_6_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "span");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var row_r15 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2).$implicit;

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](row_r15.va_number ? row_r15.va_number : "-");
        }
      }

      function AdmissionFeeTransactionV2ListComponent_nb_card_0_ng_container_18_tr_13_td_1_span_7_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "span");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var row_r15 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2).$implicit;

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](row_r15.bank_code ? row_r15.bank_code : "-");
        }
      }

      function AdmissionFeeTransactionV2ListComponent_nb_card_0_ng_container_18_tr_13_td_1_span_8_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "span");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var row_r15 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2).$implicit;

          var ctx_r27 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](ctx_r27.formatAmount(row_r15.fee_amount_original));
        }
      }

      function AdmissionFeeTransactionV2ListComponent_nb_card_0_ng_container_18_tr_13_td_1_span_9_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "span");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var row_r15 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2).$implicit;

          var ctx_r28 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](ctx_r28.formatAmount(row_r15.total_discount));
        }
      }

      function AdmissionFeeTransactionV2ListComponent_nb_card_0_ng_container_18_tr_13_td_1_span_10_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "span");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var row_r15 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2).$implicit;

          var ctx_r29 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](ctx_r29.formatAmount(row_r15.fee_amount));
        }
      }

      function AdmissionFeeTransactionV2ListComponent_nb_card_0_ng_container_18_tr_13_td_1_span_11_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "span");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var row_r15 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2).$implicit;

          var ctx_r30 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](ctx_r30.formatAmount(row_r15.final_payment_amount));
        }
      }

      function AdmissionFeeTransactionV2ListComponent_nb_card_0_ng_container_18_tr_13_td_1_span_12_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "span");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var row_r15 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2).$implicit;

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](row_r15.status);
        }
      }

      function AdmissionFeeTransactionV2ListComponent_nb_card_0_ng_container_18_tr_13_td_1_span_13_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "span");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var col_r20 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]().$implicit;

          var row_r15 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]().$implicit;

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](row_r15[col_r20.prop]);
        }
      }

      function AdmissionFeeTransactionV2ListComponent_nb_card_0_ng_container_18_tr_13_td_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "td");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementContainerStart"](1, 29);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](2, AdmissionFeeTransactionV2ListComponent_nb_card_0_ng_container_18_tr_13_td_1_span_2_Template, 2, 1, "span", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](3, AdmissionFeeTransactionV2ListComponent_nb_card_0_ng_container_18_tr_13_td_1_span_3_Template, 3, 2, "span", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](4, AdmissionFeeTransactionV2ListComponent_nb_card_0_ng_container_18_tr_13_td_1_span_4_Template, 17, 15, "span", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](5, AdmissionFeeTransactionV2ListComponent_nb_card_0_ng_container_18_tr_13_td_1_span_5_Template, 3, 2, "span", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](6, AdmissionFeeTransactionV2ListComponent_nb_card_0_ng_container_18_tr_13_td_1_span_6_Template, 2, 1, "span", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](7, AdmissionFeeTransactionV2ListComponent_nb_card_0_ng_container_18_tr_13_td_1_span_7_Template, 2, 1, "span", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](8, AdmissionFeeTransactionV2ListComponent_nb_card_0_ng_container_18_tr_13_td_1_span_8_Template, 2, 1, "span", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](9, AdmissionFeeTransactionV2ListComponent_nb_card_0_ng_container_18_tr_13_td_1_span_9_Template, 2, 1, "span", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](10, AdmissionFeeTransactionV2ListComponent_nb_card_0_ng_container_18_tr_13_td_1_span_10_Template, 2, 1, "span", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](11, AdmissionFeeTransactionV2ListComponent_nb_card_0_ng_container_18_tr_13_td_1_span_11_Template, 2, 1, "span", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](12, AdmissionFeeTransactionV2ListComponent_nb_card_0_ng_container_18_tr_13_td_1_span_12_Template, 2, 1, "span", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](13, AdmissionFeeTransactionV2ListComponent_nb_card_0_ng_container_18_tr_13_td_1_span_13_Template, 2, 1, "span", 31);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementContainerEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var col_r20 = ctx.$implicit;

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngSwitch", col_r20.prop);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngSwitchCase", "school_location_name");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngSwitchCase", "candidate_name");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngSwitchCase", "current_status");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngSwitchCase", "fee_name");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngSwitchCase", "va_number");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngSwitchCase", "bank_code");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngSwitchCase", "fee_amount_original");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngSwitchCase", "total_discount");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngSwitchCase", "fee_amount");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngSwitchCase", "final_payment_amount");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngSwitchCase", "status");
        }
      }

      function AdmissionFeeTransactionV2ListComponent_nb_card_0_ng_container_18_tr_13_button_4_Template(rf, ctx) {
        if (rf & 1) {
          var _r66 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "button", 33);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function AdmissionFeeTransactionV2ListComponent_nb_card_0_ng_container_18_tr_13_button_4_Template_button_click_0_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r66);

            var i_r16 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]().index;

            var ctx_r64 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);

            return ctx_r64.onClickEdit(i_r16);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](1, "nb-icon", 34);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](3, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var row_r15 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]().$implicit;

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("disabled", row_r15.current_status !== "payment_final_confirmation_waiting" && row_r15.current_status !== "payment_final_waiting")("nbTooltipDisabled", row_r15.current_status === "payment_final_confirmation_waiting" || row_r15.current_status === "payment_final_waiting");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](3, 3, "main.edit"), " ");
        }
      }

      function AdmissionFeeTransactionV2ListComponent_nb_card_0_ng_container_18_tr_13_button_5_Template(rf, ctx) {
        if (rf & 1) {
          var _r70 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "button", 35);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function AdmissionFeeTransactionV2ListComponent_nb_card_0_ng_container_18_tr_13_button_5_Template_button_click_0_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r70);

            var i_r16 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]().index;

            var ctx_r68 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);

            return ctx_r68.onClickCreateInstallment(i_r16);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](1, "nb-icon", 36);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](3, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var row_r15 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]().$implicit;

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("disabled", row_r15.current_status !== "payment_final_confirmation_waiting" && row_r15.current_status !== "payment_final_waiting" && row_r15.current_status !== "test_result_waiting");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](3, 2, "main.create_installment"), " ");
        }
      }

      function AdmissionFeeTransactionV2ListComponent_nb_card_0_ng_container_18_tr_13_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "tr");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](1, AdmissionFeeTransactionV2ListComponent_nb_card_0_ng_container_18_tr_13_td_1_Template, 14, 12, "td", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](2, "td");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](3, "div", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](4, AdmissionFeeTransactionV2ListComponent_nb_card_0_ng_container_18_tr_13_button_4_Template, 4, 5, "button", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](5, AdmissionFeeTransactionV2ListComponent_nb_card_0_ng_container_18_tr_13_button_5_Template, 4, 4, "button", 28);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var i_r16 = ctx.index;

          var ctx_r8 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngForOf", ctx_r8.columns);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r8.auth.userPermission[ctx_r8.permissions.edit] && ctx_r8.rows[i_r16].status !== "Paid");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r8.auth.userPermission[ctx_r8.permissions.createInstallment]);
        }
      }

      function AdmissionFeeTransactionV2ListComponent_nb_card_0_ng_container_18_tr_14_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "tr");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](1, "td", 37);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](3, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵattribute"]("colspan", ctx_r9.columns.length + 1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](3, 2, "main.data_not_found"), " ");
        }
      }

      function AdmissionFeeTransactionV2ListComponent_nb_card_0_ng_container_18_Template(rf, ctx) {
        if (rf & 1) {
          var _r73 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](1, "div", 13, 14);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](3, "skr-status-loading", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](4, "div", 16);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](5, "table", 17);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](6, "thead", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](7, "tr");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](8, AdmissionFeeTransactionV2ListComponent_nb_card_0_ng_container_18_th_8_Template, 5, 8, "th", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](9, "th");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](10);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](11, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](12, "tbody");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](13, AdmissionFeeTransactionV2ListComponent_nb_card_0_ng_container_18_tr_13_Template, 6, 3, "tr", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](14, AdmissionFeeTransactionV2ListComponent_nb_card_0_ng_container_18_tr_14_Template, 4, 4, "tr", 0);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](15, "skr-pagination", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("pageChange", function AdmissionFeeTransactionV2ListComponent_nb_card_0_ng_container_18_Template_skr_pagination_pageChange_15_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r73);

            var ctx_r72 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);

            return ctx_r72.setPage($event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var ctx_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("show", ctx_r5.loading.table > 0);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngForOf", ctx_r5.columns);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](11, 8, "main.action"));

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngForOf", ctx_r5.rows);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", (ctx_r5.rows == null ? null : ctx_r5.rows.length) === 0);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("currentPage", ctx_r5.currentPage)("totalElements", ctx_r5.pageParam.total_elements)("pageSize", 50);
        }
      }

      function AdmissionFeeTransactionV2ListComponent_nb_card_0_Template(rf, ctx) {
        if (rf & 1) {
          var _r75 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "nb-card");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](1, "nb-card-body");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](2, "div", 3);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](3, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](4, "div", 5);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](5, "skr-select-academic-year", 6);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("academicYearChanged", function AdmissionFeeTransactionV2ListComponent_nb_card_0_Template_skr_select_academic_year_academicYearChanged_5_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r75);

            var ctx_r74 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();

            return ctx_r74.onChangeAcademicYear($event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](6, "div", 5);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](7, "skr-select-school-level-and-location-filtered", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("schoolLevelAndLocationChanged", function AdmissionFeeTransactionV2ListComponent_nb_card_0_Template_skr_select_school_level_and_location_filtered_schoolLevelAndLocationChanged_7_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r75);

            var ctx_r76 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();

            return ctx_r76.onChangeSchoolLevelRelation($event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](8, "div", 5);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](9, "skr-select-batch", 8);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("batchChanged", function AdmissionFeeTransactionV2ListComponent_nb_card_0_Template_skr_select_batch_batchChanged_9_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r75);

            var ctx_r77 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();

            return ctx_r77.onChangeBatch($event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](10, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](11, "div", 5);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](12, "nb-form-field", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](13, "input", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](14, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](15, "button", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](16, "nb-icon", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](17, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](18, AdmissionFeeTransactionV2ListComponent_nb_card_0_ng_container_18_Template, 16, 10, "ng-container", 0);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("tag", "admission_fee_transaction_v2_list");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("academicYear", ctx_r0.form.controls["academic_year"].value)("isDisabled", !ctx_r0.form.controls["academic_year"].value);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("academicYear", ctx_r0.form.controls["academic_year"].value)("isDisabled", !ctx_r0.form.controls["school_level_id"].value)("schoolLevelId", ctx_r0.form.controls["school_level_id"].value)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](10, 14, "other.menu_admission.test_schedule.add.all_registration_batch"))("schoolLocationId", ctx_r0.form.controls["school_location_id"].value)("isUsedForRead", true);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](14, 16, "other.menu_admission.batch.list.search"));

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("formControl", ctx_r0.search);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("icon", "search-outline");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵattribute"]("aria-label", "search data  ");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", !ctx_r0.datatableHide);
        }
      }

      function AdmissionFeeTransactionV2ListComponent_ng_template_1_ng_container_53_ng_container_2_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "span", 66);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var discount_r83 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]().$implicit;

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"]("", +discount_r83.discount_value, "%");
        }
      }

      function AdmissionFeeTransactionV2ListComponent_ng_template_1_ng_container_53_ng_container_2_span_5_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "span", 66);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](2, "currency");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var discount_r83 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]().$implicit;

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind2"](2, 1, +discount_r83.discount_value, "Rp"));
        }
      }

      function AdmissionFeeTransactionV2ListComponent_ng_template_1_ng_container_53_ng_container_2_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](1, "li", 64);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](3, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](4, AdmissionFeeTransactionV2ListComponent_ng_template_1_ng_container_53_ng_container_2_span_4_Template, 2, 1, "span", 65);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](5, AdmissionFeeTransactionV2ListComponent_ng_template_1_ng_container_53_ng_container_2_span_5_Template, 3, 4, "span", 65);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var discount_r83 = ctx.$implicit;

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](3, 3, "other.menu_admission.admission_fee_transaction.discount"), " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", discount_r83.discount_type === true);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", !discount_r83.discount_type);
        }
      }

      function AdmissionFeeTransactionV2ListComponent_ng_template_1_ng_container_53_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](1, "ol", 63);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](2, AdmissionFeeTransactionV2ListComponent_ng_template_1_ng_container_53_ng_container_2_Template, 6, 5, "ng-container", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var ctx_r80 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngForOf", ctx_r80.formEdit.get("discounts").value);
        }
      }

      function AdmissionFeeTransactionV2ListComponent_ng_template_1_ng_container_54_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](1, "div");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](3, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](3, 1, "other.menu_admission.admission_fee_transaction.no_discounts"), " ");
        }
      }

      function AdmissionFeeTransactionV2ListComponent_ng_template_1_Template(rf, ctx) {
        if (rf & 1) {
          var _r90 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 38);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](1, "div", 39);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](2, "h5", 40);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](4, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](5, "button", 41);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function AdmissionFeeTransactionV2ListComponent_ng_template_1_Template_button_click_5_listener() {
            var restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r90);

            var d_r79 = restoredCtx.dismiss;
            return d_r79("dismiss");
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](6, "span", 42);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](7, "\xD7");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](8, "div", 43);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](9, "div", 44);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](10, "div", 45);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](11, "div", 46);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](12, "label", 47);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](13);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](14, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](15, "input", 48);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](16, "div", 46);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](17, "label", 47);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](18);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](19, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](20, "input", 49);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](21, "div", 46);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](22, "label", 47);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](23);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](24, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](25, "input", 50);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](26, "div", 46);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](27, "label", 47);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](28);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](29, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](30, "span", 51);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](31, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](32, "input", 52);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("input", function AdmissionFeeTransactionV2ListComponent_ng_template_1_Template_input_input_32_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r90);

            var ctx_r91 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();

            return ctx_r91.onTypeAdjustedTotalFee(ctx_r91.formEdit.get("total_fee_adjusted").value);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](33, "div", 46);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](34, "label", 47);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](35);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](36, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](37, "input", 53);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](38, "div", 45);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](39, "div", 46);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](40, "label", 47);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](41);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](42, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](43, "input", 54);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](44, "div", 46);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](45, "label", 47);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](46);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](47, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](48, "input", 55);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](49, "div", 46);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](50, "label", 47);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](51);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](52, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](53, AdmissionFeeTransactionV2ListComponent_ng_template_1_ng_container_53_Template, 3, 1, "ng-container", 0);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](54, AdmissionFeeTransactionV2ListComponent_ng_template_1_ng_container_54_Template, 4, 3, "ng-container", 0);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](55, "div", 46);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](56, "label", 47);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](57);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](58, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](59, "input", 56);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](60, "div", 46);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](61, "label", 47);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](62);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](63, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](64, "input", 57);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](65, "div", 58);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](66, "div", 44);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](67, "div", 3);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](68, "button", 59);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function AdmissionFeeTransactionV2ListComponent_ng_template_1_Template_button_click_68_listener() {
            var restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r90);

            var d_r79 = restoredCtx.dismiss;
            return d_r79("dismiss");
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](69, "nb-icon", 60);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](70);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](71, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](72, "button", 61);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function AdmissionFeeTransactionV2ListComponent_ng_template_1_Template_button_click_72_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r90);

            var ctx_r93 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();

            return ctx_r93.onSave();
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](73, "nb-icon", 62);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](74);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](75, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("formGroup", ctx_r2.formEdit);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](4, 28, "other.menu_admission.admission_fee_transaction.edit_admission_fee_payment"), " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("disabled", ctx_r2.loading.save);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](8);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](14, 30, "other.menu_admission.test_schedule.add.student_name"));

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("readOnly", true);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](19, 32, "other.menu_admission.admission_fee_transaction.fee_name"));

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("readOnly", true);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](24, 34, "other.menu_admission.admission_fee_transaction.total_fee_initial"));

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("readOnly", true);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](29, 36, "other.menu_admission.admission_fee_transaction.total_fee_adjusted"));

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](7);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](36, 38, "other.menu_admission.admission_fee_transaction.total_payment"));

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("readOnly", true);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](42, 40, "other.menu_admission.admission_fee_transaction.va_number"));

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("readOnly", true);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](47, 42, "other.menu_admission.admission_fee_transaction.bank_code"));

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("readOnly", true);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](52, 44, "other.menu_admission.admission_fee_transaction.discounts"), " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r2.formEdit.get("discounts").value.length > 0);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r2.formEdit.get("discounts").value.length === 0);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](58, 46, "other.menu_admission.admission_fee_transaction.total_discount"));

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("readOnly", true);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](63, 48, "other.menu_admission.admission_fee_transaction.total_fee_after_discount"));

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("readOnly", true);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("disabled", ctx_r2.loading.save);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](71, 50, "main.cancel"), " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("disabled", ctx_r2.loading.save)("nbSpinner", ctx_r2.loading.save);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](75, 52, "main.save"), " ");
        }
      }

      function AdmissionFeeTransactionV2ListComponent_ng_template_3_div_56_Template(rf, ctx) {
        if (rf & 1) {
          var _r100 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 73);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](1, "nb-card");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](2, "nb-card-header");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](4, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](5, "nb-card-body");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](6, "div", 46);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](7, "label", 47);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](8);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](10, "input", 74);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("input", function AdmissionFeeTransactionV2ListComponent_ng_template_3_div_56_Template_input_input_10_listener($event) {
            var restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r100);

            var i_r98 = restoredCtx.index;

            var ctx_r99 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);

            return ctx_r99.onNominalChange($event, i_r98);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](11, "div", 46);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](12, "label", 47);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](13);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](14, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](15, "input", 75);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var i_r98 = ctx.index;

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("formGroupName", i_r98);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate2"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](4, 7, "other.menu_admission.admission_fee_transaction.installment"), " ", i_r98 + 1, " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](9, 9, "other.menu_admission.admission_fee_transaction.installment_nominal"));

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("formControlName", "installment_nominal_" + i_r98);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](14, 11, "other.menu_admission.admission_fee_transaction.due_date"));

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("formControlName", "due_date_" + i_r98);
        }
      }

      function AdmissionFeeTransactionV2ListComponent_ng_template_3_Template(rf, ctx) {
        if (rf & 1) {
          var _r102 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 38);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](1, "div", 39);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](2, "h5", 40);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](4, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](5, "button", 67);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function AdmissionFeeTransactionV2ListComponent_ng_template_3_Template_button_click_5_listener() {
            var restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r102);

            var d_r95 = restoredCtx.dismiss;
            return d_r95("dismiss");
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](6, "span", 42);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](7, "\xD7");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](8, "div", 43);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](9, "div", 44);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](10, "div", 3);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](11, "div", 46);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](12, "label", 47);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](13);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](14, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](15, "p");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](16);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](17, "div", 46);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](18, "label", 47);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](19);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](20, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](21, "p");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](22);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](23, "div", 46);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](24, "label", 47);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](25);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](26, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](27, "p");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](28);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](29, "div", 46);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](30, "label", 47);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](31);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](32, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](33, "p");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](34);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](35, "currency");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](36, "div", 46);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](37, "label", 47);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](38);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](39, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](40, "p");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](41);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](42, "currency");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](43, "div", 46);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](44, "label", 47);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](45);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](46, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](47, "p");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](48);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](49, "currency");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](50, "div", 46);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](51, "label", 47);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](52);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](53, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](54, "input", 68);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("change", function AdmissionFeeTransactionV2ListComponent_ng_template_3_Template_input_change_54_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r102);

            var ctx_r103 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();

            return ctx_r103.onInstallmentCountChange($event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](55, "div", 69);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](56, AdmissionFeeTransactionV2ListComponent_ng_template_3_div_56_Template, 16, 13, "div", 70);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](57, "div", 58);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](58, "div", 44);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](59, "div", 3);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](60, "button", 71);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function AdmissionFeeTransactionV2ListComponent_ng_template_3_Template_button_click_60_listener() {
            var restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r102);

            var d_r95 = restoredCtx.dismiss;
            return d_r95("dismiss");
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](61, "nb-icon", 60);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](62);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](63, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](64, "button", 72);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function AdmissionFeeTransactionV2ListComponent_ng_template_3_Template_button_click_64_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r102);

            var ctx_r105 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();

            return ctx_r105.onSaveInstallment();
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](65, "nb-icon", 62);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](66);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](67, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("formGroup", ctx_r4.formInstallment);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](4, 22, "other.menu_admission.admission_fee_transaction.create_installment"), " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](10);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"]("", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](14, 24, "main.academic_year"), ":");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](ctx_r4.row.academic_year);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"]("", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](20, 26, "main.candidate_name"), ":");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](ctx_r4.row.candidate_name);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"]("", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](26, 28, "main.fee_name"), ":");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](ctx_r4.row.fee_name);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"]("", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](32, 30, "main.fee_amount"), ":");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind2"](35, 32, ctx_r4.row.fee_amount, "IDR"));

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](39, 35, "main.final_payment_amount"));

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind2"](42, 37, ctx_r4.row.final_payment_amount, "IDR"));

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](46, 40, "main.remaining_amount"));

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind2"](49, 42, ctx_r4.row.fee_amount - ctx_r4.row.final_payment_amount, "IDR"));

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](53, 45, "other.menu_admission.admission_fee_transaction.installment_count"));

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngForOf", ctx_r4.installments);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("nbSpinner", ctx_r4.loading.installment)("disabled", ctx_r4.loading.installment);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](63, 47, "main.cancel"), " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("nbSpinner", ctx_r4.loading.installment)("disabled", !ctx_r4.formInstallment.valid || ctx_r4.loading.installment);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](67, 49, "main.save"), " ");
        }
      }

      var _AdmissionFeeTransactionV2ListComponent = /*#__PURE__*/function () {
        function _AdmissionFeeTransactionV2ListComponent(modal, toastr, ref, admissionService, auth, fb, translate) {
          _classCallCheck(this, _AdmissionFeeTransactionV2ListComponent);

          this.modal = modal;
          this.toastr = toastr;
          this.ref = ref;
          this.admissionService = admissionService;
          this.auth = auth;
          this.fb = fb;
          this.translate = translate;
          this.pageParam = new _core_data_page__WEBPACK_IMPORTED_MODULE_1__.PageParam({
            sorts: [{
              prop: 'school_location_name',
              dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_14__.SortDirection.asc
            }, {
              prop: 'batch_name',
              dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_14__.SortDirection.asc
            }, {
              prop: 'start_datetime',
              dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_14__.SortDirection.asc
            }, {
              prop: 'end_datetime',
              dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_14__.SortDirection.asc
            }]
          });
          this.permissions = {
            view: _core_data_permissions__WEBPACK_IMPORTED_MODULE_2__.PERMISSION_ADMISSION_FEE_TRANSACTION_VIEW,
            "delete": _core_data_permissions__WEBPACK_IMPORTED_MODULE_2__.PERMISSION_ADMISSION_FEE_TRANSACTION_DELETE,
            edit: _core_data_permissions__WEBPACK_IMPORTED_MODULE_2__.PERMISSION_ADMISSION_FEE_TRANSACTION_EDIT,
            numberView: _core_data_permissions__WEBPACK_IMPORTED_MODULE_2__.PERMISSION_ADMISSION_FEE_TRANSACTION_NUMBER_VIEW,
            createInstallment: _core_data_permissions__WEBPACK_IMPORTED_MODULE_2__.PERMISSION_ADMISSION_FEE_TRANSACTION_CREATE_INSTALLMENT
          };
          this.subscription = {
            "delete": null,
            table: null,
            save: null,
            detail: null,
            search: null,
            installment: null
          };
          this.loading = {
            "delete": {},
            table: 0,
            save: false,
            detail: false,
            installment: false
          };
          this.error = null;
          this.rows = [];
          this.currentPage = 1;
          this.columns = [{
            prop: 'school_location_name',
            header: 'other.menu_admission.test_schedule.list.school_name',
            sortable: true
          }, {
            prop: 'candidate_name',
            header: 'other.menu_admission.test_schedule.add.student_name',
            sortable: true
          }, {
            prop: 'current_status',
            header: 'other.menu_admission.candidate.list.all_candidate.current_status',
            sortable: true
          }, {
            prop: 'fee_name',
            header: 'other.menu_admission.admission_fee_transaction.fee_name',
            sortable: true
          }, {
            prop: 'va_number',
            header: 'other.menu_admission.admission_fee_transaction.va_number',
            sortable: true
          }, {
            prop: 'bank_code',
            header: 'other.menu_admission.admission_fee_transaction.bank_code',
            sortable: true
          }, {
            prop: 'fee_amount_original',
            header: 'other.menu_admission.admission_fee_transaction.amount',
            sortable: true
          }, {
            prop: 'total_discount',
            header: 'other.menu_admission.admission_fee_transaction.total_discount',
            sortable: true
          }, {
            prop: 'fee_amount',
            header: 'other.menu_admission.admission_fee_transaction.total_fee_after_discount',
            sortable: true
          }, {
            prop: 'final_payment_amount',
            header: 'other.menu_admission.admission_fee_transaction.total_payment',
            sortable: true
          }, {
            prop: 'status',
            header: 'Status',
            sortable: true
          }];
          this.row = null;
          this.search = new _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormControl(null);
          this.installments = [];
          this.datatableHide = false;
          this.formInstallment = this.fb.group({
            installment_count: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_15__.Validators.required],
            installments: this.fb.array([])
          });
        }

        return _createClass(_AdmissionFeeTransactionV2ListComponent, [{
          key: "ngOnInit",
          value: function ngOnInit() {
            this.initForm();
            this.filter(); // Trigger the initial load so the list shows data immediately on first render.
            // Previously only filter/search changes called setPage(), leaving the table empty.

            this.setPage(null, true);
          }
        }, {
          key: "getRowStyle",
          value: function getRowStyle(row) {
            if (row && row.current_status !== 'payment_final_confirmation_waiting' && row.current_status !== 'payment_final_waiting') {
              return {
                'background-color': 'red'
              };
            }

            return {};
          }
        }, {
          key: "filter",
          value: function filter() {
            var _this = this;

            if (this.subscription.search) {
              this.subscription.search.unsubscribe();
            }

            this.subscription.search = this.search.valueChanges.pipe((0, rxjs_operators__WEBPACK_IMPORTED_MODULE_16__.debounceTime)(1000)).subscribe(function (res) {
              _this.setPage(null, true);
            });
          }
        }, {
          key: "initForm",
          value: function initForm() {
            this.form = new _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormGroup({
              academic_year: new _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormControl(null),
              school_level_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormControl(null),
              school_location_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormControl(null),
              batch_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormControl(null),
              payment_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_15__.Validators.required),
              student_name: new _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormControl({
                value: null,
                disabled: true
              }, _angular_forms__WEBPACK_IMPORTED_MODULE_15__.Validators.required),
              fee_name: new _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormControl({
                value: null,
                disabled: true
              }, _angular_forms__WEBPACK_IMPORTED_MODULE_15__.Validators.required),
              total_fee: new _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_15__.Validators.required),
              total_payment: new _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormControl({
                value: null,
                disabled: true
              }, _angular_forms__WEBPACK_IMPORTED_MODULE_15__.Validators.required),
              remaining_payment: new _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormControl({
                value: null,
                disabled: true
              }, _angular_forms__WEBPACK_IMPORTED_MODULE_15__.Validators.required)
            });
            this.formEdit = new _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormGroup({
              admission_fee_transaction_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormControl({
                value: null
              }, _angular_forms__WEBPACK_IMPORTED_MODULE_15__.Validators.required),
              fee_relation_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormControl({
                value: null
              }, _angular_forms__WEBPACK_IMPORTED_MODULE_15__.Validators.required),
              student_name: new _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormControl({
                value: null
              }, _angular_forms__WEBPACK_IMPORTED_MODULE_15__.Validators.required),
              fee_name: new _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormControl({
                value: null
              }, _angular_forms__WEBPACK_IMPORTED_MODULE_15__.Validators.required),
              total_fee_initial: new _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_15__.Validators.required),
              total_fee_adjusted: new _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_15__.Validators.required),
              discounts: new _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormControl([]),
              total_discount: new _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormControl(null),
              total_fee_after_discount: new _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormControl(null),
              total_payment: new _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormControl({
                value: null
              }, _angular_forms__WEBPACK_IMPORTED_MODULE_15__.Validators.required),
              remaining_payment: new _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormControl({
                value: null
              }, _angular_forms__WEBPACK_IMPORTED_MODULE_15__.Validators.required),
              candidate_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormControl({
                value: null
              }, _angular_forms__WEBPACK_IMPORTED_MODULE_15__.Validators.required),
              va_number: new _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormControl({
                value: null
              }),
              bank_code: new _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormControl({
                value: null
              }),
              type_va: new _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormControl({
                value: null
              })
            });
          }
        }, {
          key: "onChangeAcademicYear",
          value: function onChangeAcademicYear(item) {
            this.form.controls['academic_year'].setValue(item ? item.academic_year_val : null);
            this.form.controls['school_level_id'].setValue(null);
            this.form.controls['school_location_id'].setValue(null);
            this.form.controls['batch_id'].setValue(null);
            this.setPage(null, true);
          }
        }, {
          key: "onChangeSchoolLevelRelation",
          value: function onChangeSchoolLevelRelation(item) {
            this.form.controls['school_level_id'].setValue(item ? +item.school_level_id : null);
            this.form.controls['school_location_id'].setValue(item ? +item.school_location_id : null);
            this.form.controls['batch_id'].setValue(null);
            this.setPage(null, true);
          }
        }, {
          key: "onChangeBatch",
          value: function onChangeBatch(item) {
            this.form.controls['batch_id'].setValue(item ? +item.batch_id : null);
            this.setPage(null, true);
          }
        }, {
          key: "onClickEdit",
          value: function onClickEdit(rowId) {
            this.row = this.rows[rowId];
            this.patchValue(); // this.getDetail(paymentId);

            this.modalRef = this.modal.open(this.modalEditAdmissionFeePayment, {
              centered: true,
              backdrop: 'static',
              keyboard: false,
              size: 'xl'
            });
          } // getDetail(paymentId: number): void {
          //   if (this.subscription.detail) {
          //     this.subscription.detail.unsubscribe();
          //   }
          //   this.loading.detail = true;
          //   this.subscription.detail =
          //     this
          //       .admissionService
          //       .getAdmissionFeeDetailPayment(paymentId)
          //       .subscribe(res => {
          //         if (res.status) {
          //           this.row = res.data;
          //           this.patchValue();
          //         } else {
          //           this.toastr.danger(res.message, code.error.error);
          //         }
          //         this.loading.detail = false;
          //         this.ref.detectChanges();
          //       }, err => {
          //         this.toastr.danger(code.error.internal_server_error, code.error.error);
          //         this.loading.detail = false;
          //         this.ref.detectChanges();
          //       });
          // }

        }, {
          key: "patchValue",
          value: function patchValue() {
            this.formEdit.patchValue({
              admission_fee_transaction_id: this.row.admission_fee_transaction_id,
              fee_relation_id: this.row.fee_relation_id,
              student_name: this.row.candidate_name,
              fee_name: this.row.fee_name,
              total_fee_initial: this.row.fee_amount_original ? this.row.fee_amount_original : 0,
              total_fee_adjusted: this.row.fee_amount_original ? this.row.fee_amount_original : null,
              total_discount: this.row.total_discount ? this.row.total_discount : 0,
              discounts: this.row.discounts,
              total_fee_after_discount: +this.row.fee_amount_original - +this.row.total_discount,
              total_payment: this.row.final_payment_amount,
              candidate_id: this.row.candidate_id,
              va_number: this.row.va_number,
              bank_code: this.row.bank_code,
              type_va: this.row.type_va
            });
          }
        }, {
          key: "calculateLiveDiscount",
          value: function calculateLiveDiscount() {
            var _this2 = this;

            var totalFeeAdjusted = this.formEdit.get('total_fee_adjusted').value;
            var totalDiscount = 0;
            this.formEdit.get('discounts').value.forEach(function (discount) {
              if (discount.discount_type === true) {
                var discountValue = totalFeeAdjusted * (+discount.discount_value / 100);
                totalDiscount += discountValue;

                _this2.formEdit.get('total_discount').setValue(totalDiscount);

                totalFeeAdjusted -= discountValue;

                _this2.formEdit.get('total_fee_after_discount').setValue(totalFeeAdjusted);
              } else {
                totalDiscount += +discount.discount_value;

                _this2.formEdit.get('total_discount').setValue(totalDiscount);

                totalFeeAdjusted -= +discount.discount_value;

                _this2.formEdit.get('total_fee_after_discount').setValue(totalFeeAdjusted);
              }
            });
          }
        }, {
          key: "onTypeAdjustedTotalFee",
          value: function onTypeAdjustedTotalFee(value) {
            if (value === null) {
              this.formEdit.get('total_discount').setValue(+this.row.total_discount);
              this.formEdit.get('total_fee_after_discount').setValue(+this.row.fee_amount_original - +this.row.total_discount);
            } else {
              this.formEdit.get('total_fee_after_discount').setValue(+value - this.formEdit.get('total_discount').value); // hitung diskon secara live kalau ada data diskon

              if (this.formEdit.get('discounts').value.length > 0) {
                this.calculateLiveDiscount();
              }
            } // value = value.replace(/[^0-9]/g, '');
            // if (value === '') {
            // const totalFeeInitialCleaned = this.formEdit.get('total_fee_initial').value.replace(/[^0-9]/g, '');
            // const totalDiscountCleaned = this.formEdit.get('total_discount').value.replace(/[^0-9]/g, '');
            //   this.formEdit.get('total_fee_after_discount').setValue(this.formatCurrency((parseInt(totalFeeInitialCleaned) - parseInt(totalDiscountCleaned)).toString()));
            //   this.formEdit.get('total_fee_adjusted').setValue(null);
            // } else {
            //   this.formEdit.get('total_fee_after_discount').setValue(this.formatCurrency((parseInt(value) - parseInt(this.formEdit.get('total_discount').value.replace(/[^0-9]/g, ''))).toString()));
            //   this.formEdit.get('total_fee_adjusted').setValue(this.formatCurrency(parseInt(value).toString()));
            // }

          } // async forceNumber(formValue: any) {
          //   // ubah semua nominal jadi number
          //   formValue.total_fee_initial = formValue.total_fee_initial === null ? null : parseInt(formValue.total_fee_initial.toString().replace(/[^0-9]/g, ''));
          //   formValue.total_fee_adjusted = formValue.total_fee_adjusted === null ? null : parseInt(formValue.total_fee_adjusted.toString().replace(/[^0-9]/g, ''));
          //   formValue.total_discount = formValue.total_discount === null ? null : parseInt(formValue.total_discount.toString().replace(/[^0-9]/g, ''));
          //   formValue.total_payment = formValue.total_payment === null ? null : parseInt(formValue.total_payment.toString().replace(/[^0-9]/g, ''));
          //   formValue.total_fee_after_discount = formValue.total_fee_after_discount === null ? null : parseInt(formValue.total_fee_after_discount.toString().replace(/[^0-9]/g, ''));
          //   return formValue;
          // }

        }, {
          key: "validateInputs",
          value: function validateInputs() {
            return (0, tslib__WEBPACK_IMPORTED_MODULE_17__.__awaiter)(this, void 0, void 0, /*#__PURE__*/_regeneratorRuntime().mark(function _callee() {
              var result, formEditValue;
              return _regeneratorRuntime().wrap(function _callee$(_context) {
                while (1) switch (_context.prev = _context.next) {
                  case 0:
                    result = {
                      status: false,
                      message_html: ''
                    };
                    formEditValue = this.formEdit.value; // ubah semua nominal jadi number
                    // formEditValue = await this.forceNumber(formEditValue);

                    if (!(formEditValue.total_fee_adjusted === null)) {
                      _context.next = 7;
                      break;
                    }

                    result.message_html = "\n        <strong>Please fill in the required input(s)!</strong><br>\n        Required: Adjusted Total Fee (Total Biaya yang Disesuaikan)\n      ";
                    return _context.abrupt("return", result);

                  case 7:
                    if (!(formEditValue.total_fee_adjusted - formEditValue.total_discount < 0)) {
                      _context.next = 12;
                      break;
                    }

                    result.message_html = "\n        Total Fee after Discount must be 0 or above!\n      ";
                    return _context.abrupt("return", result);

                  case 12:
                    if (!(formEditValue.total_fee_adjusted - formEditValue.total_discount < formEditValue.total_payment)) {
                      _context.next = 15;
                      break;
                    }

                    result.message_html = "\n        Total Fee after Discount must be equal or more than Total Payment!\n      ";
                    return _context.abrupt("return", result);

                  case 15:
                    result.status = true;
                    result.message_html = 'success';
                    return _context.abrupt("return", result);

                  case 18:
                  case "end":
                    return _context.stop();
                }
              }, _callee, this);
            }));
          }
        }, {
          key: "onSave",
          value: function onSave() {
            return (0, tslib__WEBPACK_IMPORTED_MODULE_17__.__awaiter)(this, void 0, void 0, /*#__PURE__*/_regeneratorRuntime().mark(function _callee2() {
              var _this3 = this;

              var validationResult, formEditValue;
              return _regeneratorRuntime().wrap(function _callee2$(_context2) {
                while (1) switch (_context2.prev = _context2.next) {
                  case 0:
                    if (this.subscription.save) {
                      this.subscription.save.unsubscribe();
                    } // validasi dulu


                    _context2.next = 3;
                    return this.validateInputs();

                  case 3:
                    validationResult = _context2.sent;

                    if (validationResult.status === true) {
                      formEditValue = this.formEdit.value; // ubah semua nominal jadi number
                      // formEditValue = await this.forceNumber(formEditValue);

                      this.loading.save = true;
                      this.subscription.save = this.admissionService.updateFeeRelationV2(Object.assign(Object.assign({}, this.row), formEditValue)).subscribe(function (res) {
                        if (res.status) {
                          _this3.toastr.success(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.success.data_updated, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.success.success);

                          _this3.modal.dismissAll();

                          _this3.setPage(null, true);

                          _this3.ref.detectChanges();
                        } else {
                          _this3.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
                        }

                        _this3.loading.save = false;

                        _this3.ref.detectChanges();
                      }, function (err) {
                        _this3.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);

                        _this3.loading.save = false;

                        _this3.ref.detectChanges();
                      });
                    } else {
                      sweetalert2__WEBPACK_IMPORTED_MODULE_3___default().fire({
                        icon: 'warning',
                        title: 'Warning!',
                        html: validationResult.message_html
                      });
                    }

                  case 5:
                  case "end":
                    return _context2.stop();
                }
              }, _callee2, this);
            }));
          }
        }, {
          key: "formatAmount",
          value: function formatAmount(value) {
            if (value === null || value === undefined) {
              return '';
            }

            if (this.auth.userPermission[this.permissions.numberView]) {
              return 'Rp' + Number(value).toLocaleString('id-ID');
            }

            return 'Rp. ' + '*'.repeat(value.toString().length - 1) + value.toString().slice(-1);
          }
        }, {
          key: "onSort",
          value: function onSort(event) {
            this.pageParam.sorts = [{
              prop: event.prop,
              dir: event.dir === _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_14__.SortDirection.desc ? _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_14__.SortDirection.desc : _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_14__.SortDirection.asc
            }]; // get data & reset page

            this.setPage(1, true);
          }
        }, {
          key: "setPage",
          value: function setPage() {
            var _this4 = this;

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
            this.getTransactions().subscribe(function (pagedData) {
              if (!pagedData) {
                _this4.loading.table--;

                _this4.ref.detectChanges();

                return;
              } // update total count


              _this4.pageParam.total_elements = pagedData.page.total_elements;
              _this4.rows = pagedData.data || [];
              _this4.loading.table--;
              _this4.datatableHide = false; // detect changes

              _this4.ref.detectChanges();

              _this4.scrollTableToTop();
            }, function (error) {
              _this4.datatableHide = false;
              _this4.loading.table--; // detect changes

              _this4.ref.detectChanges();
            });
          }
        }, {
          key: "scrollTableToTop",
          value: function scrollTableToTop() {
            (0, _core_utils_scroll_layout__WEBPACK_IMPORTED_MODULE_4__.scrollLayoutToTop)();
          }
        }, {
          key: "getTransactions",
          value: function getTransactions() {
            var _this5 = this;

            return this.admissionService.admissionFeeTransactionsV2(Object.assign(Object.assign({}, _core_data_page__WEBPACK_IMPORTED_MODULE_1__.PageParam.encode(this.pageParam)), {
              search: this.search.value,
              academic_year: this.form.value.academic_year || null,
              school_level_id: this.form.value.school_level_id || null,
              school_location_id: this.form.value.school_location_id || null,
              batch_id: this.form.value.batch_id || null
            })).pipe((0, rxjs_operators__WEBPACK_IMPORTED_MODULE_18__.map)(function (i) {
              if (i.status) {
                // Sort data to prioritize 'payment_final_waiting' and 'payment_final_confirmation_waiting'
                var sortedData = i.data.sort(function (a, b) {
                  var statusOrder = ['payment_final_waiting', 'payment_final_confirmation_waiting'];
                  var aIndex = statusOrder.indexOf(a.current_status);
                  var bIndex = statusOrder.indexOf(b.current_status);

                  if (aIndex === -1 && bIndex === -1) {
                    return 0; // Both statuses are not in the priority list
                  }

                  if (aIndex === -1) {
                    return 1; // 'a' is not in the priority list, 'b' is
                  }

                  if (bIndex === -1) {
                    return -1; // 'b' is not in the priority list, 'a' is
                  }

                  return aIndex - bIndex; // Both are in the priority list, sort by their order
                });
                return {
                  data: sortedData,
                  page: {
                    offset: i.meta.page.offset,
                    size: i.meta.page.size,
                    page_number: i.meta.page.page_number,
                    total_elements: i.meta.page.total_elements
                  }
                };
              } else {
                _this5.error = i.message;

                _this5.toastr.danger(i.message, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
              }
            }));
          }
        }, {
          key: "onInstallmentCountChange",
          value: function onInstallmentCountChange(event) {
            var count = event.target.value;

            if (count > 10) {
              sweetalert2__WEBPACK_IMPORTED_MODULE_3___default().fire({
                icon: 'error',
                title: 'Error',
                text: this.translate.instant('main.installment_count_cannot_exceed_10')
              });
              this.formInstallment.get('installment_count').setValue(null);
              return;
            }

            this.installments = Array.from({
              length: count
            }, function (_, i) {
              return i;
            });
            var installmentArray = this.formInstallment.get('installments');
            installmentArray.clear();

            for (var i = 0; i < count; i++) {
              installmentArray.push(this.fb.group(_defineProperty(_defineProperty({}, 'installment_nominal_' + i, ['', _angular_forms__WEBPACK_IMPORTED_MODULE_15__.Validators.required]), 'due_date_' + i, ['', _angular_forms__WEBPACK_IMPORTED_MODULE_15__.Validators.required])));
            }

            this.ref.detectChanges();
          }
        }, {
          key: "onClickCreateInstallment",
          value: function onClickCreateInstallment(rowIndex) {
            this.installments = [];
            this.row = this.rows[rowIndex];
            this.formInstallment.patchValue({
              installment_count: null
            });
            var installmentArray = this.formInstallment.get('installments');
            installmentArray.clear();
            this.modalRef = this.modal.open(this.modalCreateInstallment, {
              centered: true
            });
            this.ref.detectChanges();
          }
        }, {
          key: "formatCurrency",
          value: function formatCurrency(value) {
            if (!value) {
              return '';
            }

            var formattedValue = 'Rp' + value.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
            var isNegative = formattedValue.includes('-');

            if (isNegative) {
              formattedValue = formattedValue.replace(/-/g, '');
              formattedValue = '-'.concat(formattedValue);
            }

            return formattedValue;
          }
        }, {
          key: "onNominalChange",
          value: function onNominalChange(event, index) {
            var value = event.target.value.replace(/[^0-9]/g, '');
            var formattedValue = this.formatCurrency(value);
            var controlName = 'installment_nominal_' + index;
            var installmentArray = this.formInstallment.get('installments');
            var control = installmentArray.at(index).get(controlName);

            if (control) {
              control.setValue(formattedValue, {
                emitEvent: false
              });
            } // Validasi jumlah nominal


            var totalNominal = installmentArray.controls.reduce(function (sum, group) {
              var nominalControl = group.get(controlName);
              var nominalValue = nominalControl ? parseInt(nominalControl.value.replace(/[^0-9]/g, ''), 10) : 0;
              return sum + nominalValue;
            }, 0);
            var remainingAmount = parseInt(this.row.fee_amount, 10) - parseInt(this.row.final_payment_amount, 10);

            if (control && this.row && totalNominal > remainingAmount) {
              sweetalert2__WEBPACK_IMPORTED_MODULE_3___default().fire({
                icon: 'error',
                title: 'Error',
                text: this.translate.instant('main.total_nominal_cannot_exceed_remaining_amount')
              });
              control.setValue(null);
              this.ref.detectChanges();
            }
          }
        }, {
          key: "onSaveInstallment",
          value: function onSaveInstallment() {
            var _this6 = this;

            if (this.subscription.installment) {
              this.subscription.installment.unsubscribe();
            }

            var data = Object.assign(Object.assign({}, this.formInstallment.value), this.row);
            this.loading.installment = true;
            this.subscription.installment = this.admissionService.createInstallment(data).subscribe(function (res) {
              if (res.status) {
                sweetalert2__WEBPACK_IMPORTED_MODULE_3___default().fire({
                  icon: 'success',
                  title: 'Success',
                  text: _this6.translate.instant('main.installment_created')
                }).then(function (result) {
                  if (result.isConfirmed) {
                    _this6.modalRef.close();

                    _this6.setPage(null, true);

                    _this6.ref.detectChanges();
                  }
                });
              } else {
                sweetalert2__WEBPACK_IMPORTED_MODULE_3___default().fire({
                  icon: 'error',
                  title: 'Error',
                  text: res.message
                });
              }

              _this6.loading.installment = false;

              _this6.ref.detectChanges();
            }, function (err) {
              _this6.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);

              _this6.loading.installment = false;

              _this6.ref.detectChanges();
            });
          }
        }]);
      }();

      _AdmissionFeeTransactionV2ListComponent.ɵfac = function AdmissionFeeTransactionV2ListComponent_Factory(t) {
        return new (t || _AdmissionFeeTransactionV2ListComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵdirectiveInject"](_ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_19__.NgbModal), _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_20__.NbToastrService), _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_13__.ChangeDetectorRef), _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵdirectiveInject"](_core_api_admission_service__WEBPACK_IMPORTED_MODULE_5__.AdmissionService), _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵdirectiveInject"](_core_api_auth_service__WEBPACK_IMPORTED_MODULE_6__.AuthService), _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵdirectiveInject"](_angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormBuilder), _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵdirectiveInject"](_ngx_translate_core__WEBPACK_IMPORTED_MODULE_21__.TranslateService));
      };

      _AdmissionFeeTransactionV2ListComponent.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵdefineComponent"]({
        type: _AdmissionFeeTransactionV2ListComponent,
        selectors: [["skr-admission-fee-transaction-v2-list"]],
        viewQuery: function AdmissionFeeTransactionV2ListComponent_Query(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵviewQuery"](_c0, 5);

            _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵviewQuery"](_c1, 5);

            _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵviewQuery"](_c2, 5);
          }

          if (rf & 2) {
            var _t;

            _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵloadQuery"]()) && (ctx.dataTable = _t.first);
            _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵloadQuery"]()) && (ctx.modalEditAdmissionFeePayment = _t.first);
            _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵloadQuery"]()) && (ctx.modalCreateInstallment = _t.first);
          }
        },
        decls: 5,
        vars: 1,
        consts: [[4, "ngIf"], ["modalEditAdmissionFeePayment", ""], ["modalCreateInstallment", ""], [1, "col-md-12"], [1, "row", "justify-content-end"], [1, "col-md-3"], [3, "tag", "academicYearChanged"], [3, "academicYear", "isDisabled", "schoolLevelAndLocationChanged"], [3, "academicYear", "isDisabled", "schoolLevelId", "placeholder", "schoolLocationId", "isUsedForRead", "batchChanged"], [1, "align-self-lg-end"], ["fullWidth", "", "nbInput", "", "type", "text", 3, "formControl", "placeholder"], ["ghost", "", "nbButton", "", "nbSuffix", ""], ["pack", "eva", 3, "icon"], [1, "skr-data-table"], ["dataTable", ""], [3, "show"], [1, "table-responsive"], [1, "table", "table-bordered", "table-sm"], [1, "text-center", "thead-dark", "text-nowrap"], [3, "skrSortableColumn", "pageParam", "sortable", "sort", 4, "ngFor", "ngForOf"], [4, "ngFor", "ngForOf"], [3, "currentPage", "totalElements", "pageSize", "pageChange"], [3, "skrSortableColumn", "pageParam", "sort"], ["colHeader", "skrSortableColumn"], ["class", "skr-sort-icon", 3, "asc", "desc", 4, "ngIf"], [1, "skr-sort-icon"], [1, "d-flex", "justify-content-between"], ["class", "mr-2", "nbButton", "", "size", "small", "status", "warning", "nbTooltip", "Tombol aktif hanya ketika berstatus 'Final Payment Waiting'", "nbTooltipStatus", "primary", 3, "disabled", "nbTooltipDisabled", "click", 4, "ngIf"], ["class", "mr-2", "nbButton", "", "size", "small", "status", "info", "nbTooltip", "Create Installment", "nbTooltipStatus", "primary", 3, "disabled", "click", 4, "ngIf"], [3, "ngSwitch"], [4, "ngSwitchCase"], [4, "ngSwitchDefault"], [3, "ngStyle"], ["nbButton", "", "size", "small", "status", "warning", "nbTooltip", "Tombol aktif hanya ketika berstatus 'Final Payment Waiting'", "nbTooltipStatus", "primary", 1, "mr-2", 3, "disabled", "nbTooltipDisabled", "click"], ["icon", "edit-outline", 1, "mr-1"], ["nbButton", "", "size", "small", "status", "info", "nbTooltip", "Create Installment", "nbTooltipStatus", "primary", 1, "mr-2", 3, "disabled", "click"], ["icon", "plus-outline", 1, "mr-1"], [1, "text-center", "text-muted", "py-4"], [1, "modal-content", 3, "formGroup"], [1, "modal-header"], [1, "modal-title"], ["aria-label", "Close", "type", "button", 1, "close", 3, "disabled", "click"], ["aria-hidden", "true"], [1, "modal-body"], [1, "row"], [1, "col-md-6"], [1, "form-group"], [1, "label"], ["formControlName", "student_name", "fullWidth", "", "nbInput", "", "placeholder", "Student Name", "type", "text", 1, "read-only", 3, "readOnly"], ["formControlName", "fee_name", "fullWidth", "", "nbInput", "", "placeholder", "Fee Name", "type", "text", 1, "read-only", 3, "readOnly"], ["formControlName", "total_fee_initial", "fullWidth", "", "nbInput", "", "placeholder", "Initial Total Fee", "type", "text", 1, "read-only", 3, "readOnly"], [1, "text-danger"], ["formControlName", "total_fee_adjusted", "fullWidth", "", "nbInput", "", "autofocus", "", "placeholder", "Edit total fee value here", "type", "number", 3, "input"], ["formControlName", "total_payment", "fullWidth", "", "nbInput", "", "placeholder", "Total Payment", "type", "text", 1, "read-only", 3, "readOnly"], ["formControlName", "va_number", "fullWidth", "", "nbInput", "", "placeholder", "VA Number", "type", "text", 1, "read-only", 3, "readOnly"], ["formControlName", "bank_code", "fullWidth", "", "nbInput", "", "placeholder", "Bank Code", "type", "text", 1, "read-only", 3, "readOnly"], ["formControlName", "total_discount", "fullWidth", "", "nbInput", "", "placeholder", "Total Discount", "type", "text", 1, "read-only", 3, "readOnly"], ["formControlName", "total_fee_after_discount", "fullWidth", "", "nbInput", "", "placeholder", "Total Fee after Discount", "type", "text", 1, "read-only", 3, "readOnly"], [1, "modal-footer"], ["nbButton", "", "status", "warning", 1, "mr-3", 3, "disabled", "click"], ["icon", "close-outline", 1, "mr-1"], ["nbButton", "", "status", "success", 3, "disabled", "nbSpinner", "click"], ["icon", "checkmark-outline", 1, "mr-1"], [2, "padding-left", "1.3rem !important"], [1, "text-sm"], ["style", "font-weight: bold", 4, "ngIf"], [2, "font-weight", "bold"], ["aria-label", "Close", "type", "button", 1, "close", 3, "click"], ["formControlName", "installment_count", "fullWidth", "", "nbInput", "", "placeholder", "Installment Count", "type", "number", 3, "change"], ["formArrayName", "installments"], ["class", "form-group", 3, "formGroupName", 4, "ngFor", "ngForOf"], ["nbButton", "", "status", "warning", 1, "mr-3", 3, "nbSpinner", "disabled", "click"], ["nbButton", "", "status", "success", 3, "nbSpinner", "disabled", "click"], [1, "form-group", 3, "formGroupName"], ["fullWidth", "", "nbInput", "", "placeholder", "Nominal", "type", "text", 3, "formControlName", "input"], ["fullWidth", "", "nbInput", "", "placeholder", "Due Date", "type", "date", 3, "formControlName"]],
        template: function AdmissionFeeTransactionV2ListComponent_Template(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](0, AdmissionFeeTransactionV2ListComponent_nb_card_0_Template, 19, 18, "nb-card", 0);

            _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](1, AdmissionFeeTransactionV2ListComponent_ng_template_1_Template, 76, 54, "ng-template", null, 1, _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplateRefExtractor"]);

            _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](3, AdmissionFeeTransactionV2ListComponent_ng_template_3_Template, 68, 51, "ng-template", null, 2, _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplateRefExtractor"]);
          }

          if (rf & 2) {
            _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx.auth.userPermission[ctx.permissions.view]);
          }
        },
        directives: [_angular_common__WEBPACK_IMPORTED_MODULE_22__.NgIf, _nebular_theme__WEBPACK_IMPORTED_MODULE_20__.NbCardComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_20__.NbCardBodyComponent, _theme_components_select_options_academic_year_academic_year_component__WEBPACK_IMPORTED_MODULE_7__.AcademicYearComponent, _theme_components_select_options_school_level_and_location_filtered_school_level_and_location_filtered_component__WEBPACK_IMPORTED_MODULE_8__.SchoolLevelAndLocationFilteredComponent, _core_components_select_batch_select_batch_component__WEBPACK_IMPORTED_MODULE_9__.SelectBatchComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_20__.NbFormFieldComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_20__.NbInputDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_15__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_15__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormControlDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_20__.NbButtonComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_20__.NbSuffixDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_20__.NbIconComponent, _theme_components_status_loading_status_loading_component__WEBPACK_IMPORTED_MODULE_10__.StatusLoadingComponent, _angular_common__WEBPACK_IMPORTED_MODULE_22__.NgForOf, _theme_components_pagination_pagination_component__WEBPACK_IMPORTED_MODULE_11__.PaginationComponent, _theme_directives_sortable_column_directive__WEBPACK_IMPORTED_MODULE_12__.SortableColumnDirective, _angular_common__WEBPACK_IMPORTED_MODULE_22__.NgSwitch, _angular_common__WEBPACK_IMPORTED_MODULE_22__.NgSwitchCase, _angular_common__WEBPACK_IMPORTED_MODULE_22__.NgSwitchDefault, _angular_common__WEBPACK_IMPORTED_MODULE_22__.NgStyle, _angular_forms__WEBPACK_IMPORTED_MODULE_15__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormGroupDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormControlName, _angular_forms__WEBPACK_IMPORTED_MODULE_15__.NumberValueAccessor, _nebular_theme__WEBPACK_IMPORTED_MODULE_20__.NbSpinnerDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormArrayName, _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormGroupName, _nebular_theme__WEBPACK_IMPORTED_MODULE_20__.NbCardHeaderComponent],
        pipes: [_ngx_translate_core__WEBPACK_IMPORTED_MODULE_21__.TranslatePipe, _angular_common__WEBPACK_IMPORTED_MODULE_22__.CurrencyPipe],
        styles: [".skeleton-loader[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 40px;\n  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);\n  background-size: 200% 100%;\n  animation: skeleton-loading 1.5s infinite;\n}\n\n.modal-lg[_ngcontent-%COMP%] {\n  max-width: 90%;\n}\n\n@keyframes skeleton-loading {\n  0% {\n    background-position: 200% 0;\n  }\n  100% {\n    background-position: -200% 0;\n  }\n}\n\n.read-only[_ngcontent-%COMP%] {\n  background-color: #e4e9f2 !important;\n}\n\n  .ng-dropdown-panel .ng-option {\n  white-space: normal !important;\n  word-wrap: break-word;\n  line-height: 1.4;\n  padding: 8px 12px;\n  height: auto;\n  min-height: auto;\n}\n\n  .ng-dropdown-panel .ng-option.ng-option-highlighted {\n  white-space: normal !important;\n}"],
        changeDetection: 0
      });
      /***/
    },

    /***/
    82038:
    /*!*************************************************************************************************************!*\
      !*** ./src/app/pages/admission/admission-fee-transaction-v2/admission-fee-transaction-v2-routing.module.ts ***!
      \*************************************************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "AdmissionFeeTransactionV2RoutingModule": function AdmissionFeeTransactionV2RoutingModule() {
          return (
            /* binding */
            _AdmissionFeeTransactionV2RoutingModule
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! @angular/router */
      29535);
      /* harmony import */


      var _admission_fee_transaction_v2_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ./admission-fee-transaction-v2.component */
      60628);
      /* harmony import */


      var _admission_fee_transaction_v2_list_admission_fee_transaction_v2_list_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! ./admission-fee-transaction-v2-list/admission-fee-transaction-v2-list.component */
      48376);
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! @angular/core */
      42741);

      var routes = [{
        path: '',
        component: _admission_fee_transaction_v2_component__WEBPACK_IMPORTED_MODULE_0__.AdmissionFeeTransactionV2Component,
        children: [{
          path: '',
          component: _admission_fee_transaction_v2_list_admission_fee_transaction_v2_list_component__WEBPACK_IMPORTED_MODULE_1__.AdmissionFeeTransactionV2ListComponent,
          data: {
            breadcrumb: {
              label: 'menu.admission.admission_fee_transaction',
              info: 'percent-outline'
            }
          }
        }]
      }];

      var _AdmissionFeeTransactionV2RoutingModule = /*#__PURE__*/_createClass(function _AdmissionFeeTransactionV2RoutingModule() {
        _classCallCheck(this, _AdmissionFeeTransactionV2RoutingModule);
      });

      _AdmissionFeeTransactionV2RoutingModule.ɵfac = function AdmissionFeeTransactionV2RoutingModule_Factory(t) {
        return new (t || _AdmissionFeeTransactionV2RoutingModule)();
      };

      _AdmissionFeeTransactionV2RoutingModule.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineNgModule"]({
        type: _AdmissionFeeTransactionV2RoutingModule
      });
      _AdmissionFeeTransactionV2RoutingModule.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineInjector"]({
        imports: [[_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)], _angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule]
      });

      (function () {
        (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵsetNgModuleScope"](_AdmissionFeeTransactionV2RoutingModule, {
          imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
          exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule]
        });
      })();
      /***/

    },

    /***/
    60628:
    /*!********************************************************************************************************!*\
      !*** ./src/app/pages/admission/admission-fee-transaction-v2/admission-fee-transaction-v2.component.ts ***!
      \********************************************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "AdmissionFeeTransactionV2Component": function AdmissionFeeTransactionV2Component() {
          return (
            /* binding */
            _AdmissionFeeTransactionV2Component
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

      var _AdmissionFeeTransactionV2Component = /*#__PURE__*/function () {
        function _AdmissionFeeTransactionV2Component() {
          _classCallCheck(this, _AdmissionFeeTransactionV2Component);
        }

        return _createClass(_AdmissionFeeTransactionV2Component, [{
          key: "ngOnInit",
          value: function ngOnInit() {}
        }]);
      }();

      _AdmissionFeeTransactionV2Component.ɵfac = function AdmissionFeeTransactionV2Component_Factory(t) {
        return new (t || _AdmissionFeeTransactionV2Component)();
      };

      _AdmissionFeeTransactionV2Component.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
        type: _AdmissionFeeTransactionV2Component,
        selectors: [["skr-admission-fee-transaction-v2"]],
        decls: 1,
        vars: 0,
        template: function AdmissionFeeTransactionV2Component_Template(rf, ctx) {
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
    73966:
    /*!*****************************************************************************************************!*\
      !*** ./src/app/pages/admission/admission-fee-transaction-v2/admission-fee-transaction-v2.module.ts ***!
      \*****************************************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "AdmissionFeeTransactionV2Module": function AdmissionFeeTransactionV2Module() {
          return (
            /* binding */
            _AdmissionFeeTransactionV2Module
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _admission_fee_transaction_v2_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ./admission-fee-transaction-v2-routing.module */
      82038);
      /* harmony import */


      var _admission_shared_module__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! ../admission-shared.module */
      28483);
      /* harmony import */


      var _theme_theme_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ../../../@theme/theme.module */
      1230);
      /* harmony import */


      var _theme_components_select_options_academic_year_academic_year_module__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! ../../../@theme/components/select-options/academic-year/academic-year.module */
      34297);
      /* harmony import */


      var _theme_components_select_options_school_level_and_location_filtered_school_level_and_location_filtered_module__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! ../../../@theme/components/select-options/school-level-and-location-filtered/school-level-and-location-filtered.module */
      74338);
      /* harmony import */


      var _core_components_select_batch_select_batch_module__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! ../../../@core/components/select-batch/select-batch.module */
      28490);
      /* harmony import */


      var _admission_fee_transaction_v2_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! ./admission-fee-transaction-v2.component */
      60628);
      /* harmony import */


      var _admission_fee_transaction_v2_list_admission_fee_transaction_v2_list_component__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
      /*! ./admission-fee-transaction-v2-list/admission-fee-transaction-v2-list.component */
      48376);
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(
      /*! @angular/core */
      42741); // Components


      var _AdmissionFeeTransactionV2Module = /*#__PURE__*/_createClass(function _AdmissionFeeTransactionV2Module() {
        _classCallCheck(this, _AdmissionFeeTransactionV2Module);
      });

      _AdmissionFeeTransactionV2Module.ɵfac = function AdmissionFeeTransactionV2Module_Factory(t) {
        return new (t || _AdmissionFeeTransactionV2Module)();
      };

      _AdmissionFeeTransactionV2Module.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdefineNgModule"]({
        type: _AdmissionFeeTransactionV2Module
      });
      _AdmissionFeeTransactionV2Module.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdefineInjector"]({
        imports: [[_admission_fee_transaction_v2_routing_module__WEBPACK_IMPORTED_MODULE_0__.AdmissionFeeTransactionV2RoutingModule, _admission_shared_module__WEBPACK_IMPORTED_MODULE_1__.AdmissionSharedModule, _theme_theme_module__WEBPACK_IMPORTED_MODULE_2__.ThemeModule, _theme_components_select_options_academic_year_academic_year_module__WEBPACK_IMPORTED_MODULE_3__.AcademicYearModule, _theme_components_select_options_school_level_and_location_filtered_school_level_and_location_filtered_module__WEBPACK_IMPORTED_MODULE_4__.SchoolLevelAndLocationFilteredModule, _core_components_select_batch_select_batch_module__WEBPACK_IMPORTED_MODULE_5__.SelectBatchModule]]
      });

      (function () {
        (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵsetNgModuleScope"](_AdmissionFeeTransactionV2Module, {
          declarations: [_admission_fee_transaction_v2_component__WEBPACK_IMPORTED_MODULE_6__.AdmissionFeeTransactionV2Component, _admission_fee_transaction_v2_list_admission_fee_transaction_v2_list_component__WEBPACK_IMPORTED_MODULE_7__.AdmissionFeeTransactionV2ListComponent],
          imports: [_admission_fee_transaction_v2_routing_module__WEBPACK_IMPORTED_MODULE_0__.AdmissionFeeTransactionV2RoutingModule, _admission_shared_module__WEBPACK_IMPORTED_MODULE_1__.AdmissionSharedModule, _theme_theme_module__WEBPACK_IMPORTED_MODULE_2__.ThemeModule, _theme_components_select_options_academic_year_academic_year_module__WEBPACK_IMPORTED_MODULE_3__.AcademicYearModule, _theme_components_select_options_school_level_and_location_filtered_school_level_and_location_filtered_module__WEBPACK_IMPORTED_MODULE_4__.SchoolLevelAndLocationFilteredModule, _core_components_select_batch_select_batch_module__WEBPACK_IMPORTED_MODULE_5__.SelectBatchModule]
        });
      })();
      /***/

    }
  }]);
})();