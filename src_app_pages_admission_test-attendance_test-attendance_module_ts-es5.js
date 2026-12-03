(function () {
  function _regeneratorRuntime() { "use strict"; /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */ _regeneratorRuntime = function _regeneratorRuntime() { return e; }; var t, e = {}, r = Object.prototype, n = r.hasOwnProperty, o = Object.defineProperty || function (t, e, r) { t[e] = r.value; }, i = "function" == typeof Symbol ? Symbol : {}, a = i.iterator || "@@iterator", c = i.asyncIterator || "@@asyncIterator", u = i.toStringTag || "@@toStringTag"; function define(t, e, r) { return Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }), t[e]; } try { define({}, ""); } catch (t) { define = function define(t, e, r) { return t[e] = r; }; } function wrap(t, e, r, n) { var i = e && e.prototype instanceof Generator ? e : Generator, a = Object.create(i.prototype), c = new Context(n || []); return o(a, "_invoke", { value: makeInvokeMethod(t, r, c) }), a; } function tryCatch(t, e, r) { try { return { type: "normal", arg: t.call(e, r) }; } catch (t) { return { type: "throw", arg: t }; } } e.wrap = wrap; var h = "suspendedStart", l = "suspendedYield", f = "executing", s = "completed", y = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} var p = {}; define(p, a, function () { return this; }); var d = Object.getPrototypeOf, v = d && d(d(values([]))); v && v !== r && n.call(v, a) && (p = v); var g = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(p); function defineIteratorMethods(t) { ["next", "throw", "return"].forEach(function (e) { define(t, e, function (t) { return this._invoke(e, t); }); }); } function AsyncIterator(t, e) { function invoke(r, o, i, a) { var c = tryCatch(t[r], t, o); if ("throw" !== c.type) { var u = c.arg, h = u.value; return h && "object" == typeof h && n.call(h, "__await") ? e.resolve(h.__await).then(function (t) { invoke("next", t, i, a); }, function (t) { invoke("throw", t, i, a); }) : e.resolve(h).then(function (t) { u.value = t, i(u); }, function (t) { return invoke("throw", t, i, a); }); } a(c.arg); } var r; o(this, "_invoke", { value: function value(t, n) { function callInvokeWithMethodAndArg() { return new e(function (e, r) { invoke(t, n, e, r); }); } return r = r ? r.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg(); } }); } function makeInvokeMethod(e, r, n) { var o = h; return function (i, a) { if (o === f) throw Error("Generator is already running"); if (o === s) { if ("throw" === i) throw a; return { value: t, done: !0 }; } for (n.method = i, n.arg = a;;) { var c = n.delegate; if (c) { var u = maybeInvokeDelegate(c, n); if (u) { if (u === y) continue; return u; } } if ("next" === n.method) n.sent = n._sent = n.arg;else if ("throw" === n.method) { if (o === h) throw o = s, n.arg; n.dispatchException(n.arg); } else "return" === n.method && n.abrupt("return", n.arg); o = f; var p = tryCatch(e, r, n); if ("normal" === p.type) { if (o = n.done ? s : l, p.arg === y) continue; return { value: p.arg, done: n.done }; } "throw" === p.type && (o = s, n.method = "throw", n.arg = p.arg); } }; } function maybeInvokeDelegate(e, r) { var n = r.method, o = e.iterator[n]; if (o === t) return r.delegate = null, "throw" === n && e.iterator["return"] && (r.method = "return", r.arg = t, maybeInvokeDelegate(e, r), "throw" === r.method) || "return" !== n && (r.method = "throw", r.arg = new TypeError("The iterator does not provide a '" + n + "' method")), y; var i = tryCatch(o, e.iterator, r.arg); if ("throw" === i.type) return r.method = "throw", r.arg = i.arg, r.delegate = null, y; var a = i.arg; return a ? a.done ? (r[e.resultName] = a.value, r.next = e.nextLoc, "return" !== r.method && (r.method = "next", r.arg = t), r.delegate = null, y) : a : (r.method = "throw", r.arg = new TypeError("iterator result is not an object"), r.delegate = null, y); } function pushTryEntry(t) { var e = { tryLoc: t[0] }; 1 in t && (e.catchLoc = t[1]), 2 in t && (e.finallyLoc = t[2], e.afterLoc = t[3]), this.tryEntries.push(e); } function resetTryEntry(t) { var e = t.completion || {}; e.type = "normal", delete e.arg, t.completion = e; } function Context(t) { this.tryEntries = [{ tryLoc: "root" }], t.forEach(pushTryEntry, this), this.reset(!0); } function values(e) { if (e || "" === e) { var r = e[a]; if (r) return r.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) { var o = -1, i = function next() { for (; ++o < e.length;) if (n.call(e, o)) return next.value = e[o], next.done = !1, next; return next.value = t, next.done = !0, next; }; return i.next = i; } } throw new TypeError(typeof e + " is not iterable"); } return GeneratorFunction.prototype = GeneratorFunctionPrototype, o(g, "constructor", { value: GeneratorFunctionPrototype, configurable: !0 }), o(GeneratorFunctionPrototype, "constructor", { value: GeneratorFunction, configurable: !0 }), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, u, "GeneratorFunction"), e.isGeneratorFunction = function (t) { var e = "function" == typeof t && t.constructor; return !!e && (e === GeneratorFunction || "GeneratorFunction" === (e.displayName || e.name)); }, e.mark = function (t) { return Object.setPrototypeOf ? Object.setPrototypeOf(t, GeneratorFunctionPrototype) : (t.__proto__ = GeneratorFunctionPrototype, define(t, u, "GeneratorFunction")), t.prototype = Object.create(g), t; }, e.awrap = function (t) { return { __await: t }; }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, c, function () { return this; }), e.AsyncIterator = AsyncIterator, e.async = function (t, r, n, o, i) { void 0 === i && (i = Promise); var a = new AsyncIterator(wrap(t, r, n, o), i); return e.isGeneratorFunction(r) ? a : a.next().then(function (t) { return t.done ? t.value : a.next(); }); }, defineIteratorMethods(g), define(g, u, "Generator"), define(g, a, function () { return this; }), define(g, "toString", function () { return "[object Generator]"; }), e.keys = function (t) { var e = Object(t), r = []; for (var n in e) r.push(n); return r.reverse(), function next() { for (; r.length;) { var t = r.pop(); if (t in e) return next.value = t, next.done = !1, next; } return next.done = !0, next; }; }, e.values = values, Context.prototype = { constructor: Context, reset: function reset(e) { if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(resetTryEntry), !e) for (var r in this) "t" === r.charAt(0) && n.call(this, r) && !isNaN(+r.slice(1)) && (this[r] = t); }, stop: function stop() { this.done = !0; var t = this.tryEntries[0].completion; if ("throw" === t.type) throw t.arg; return this.rval; }, dispatchException: function dispatchException(e) { if (this.done) throw e; var r = this; function handle(n, o) { return a.type = "throw", a.arg = e, r.next = n, o && (r.method = "next", r.arg = t), !!o; } for (var o = this.tryEntries.length - 1; o >= 0; --o) { var i = this.tryEntries[o], a = i.completion; if ("root" === i.tryLoc) return handle("end"); if (i.tryLoc <= this.prev) { var c = n.call(i, "catchLoc"), u = n.call(i, "finallyLoc"); if (c && u) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } else if (c) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); } else { if (!u) throw Error("try statement without catch or finally"); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } } } }, abrupt: function abrupt(t, e) { for (var r = this.tryEntries.length - 1; r >= 0; --r) { var o = this.tryEntries[r]; if (o.tryLoc <= this.prev && n.call(o, "finallyLoc") && this.prev < o.finallyLoc) { var i = o; break; } } i && ("break" === t || "continue" === t) && i.tryLoc <= e && e <= i.finallyLoc && (i = null); var a = i ? i.completion : {}; return a.type = t, a.arg = e, i ? (this.method = "next", this.next = i.finallyLoc, y) : this.complete(a); }, complete: function complete(t, e) { if ("throw" === t.type) throw t.arg; return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && e && (this.next = e), y; }, finish: function finish(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.finallyLoc === t) return this.complete(r.completion, r.afterLoc), resetTryEntry(r), y; } }, "catch": function _catch(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.tryLoc === t) { var n = r.completion; if ("throw" === n.type) { var o = n.arg; resetTryEntry(r); } return o; } } throw Error("illegal catch attempt"); }, delegateYield: function delegateYield(e, r, n) { return this.delegate = { iterator: values(e), resultName: r, nextLoc: n }, "next" === this.method && (this.arg = t), y; } }, e; }

  function _classCallCheck(a, n) { if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function"); }

  function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }

  function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }

  function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }

  function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }

  (self["webpackChunksokrates_admission_frontend"] = self["webpackChunksokrates_admission_frontend"] || []).push([["src_app_pages_admission_test-attendance_test-attendance_module_ts"], {
    /***/
    47695:
    /*!********************************************************************************************************!*\
      !*** ./src/app/pages/admission/test-attendance/test-attendance-list/test-attendance-list.component.ts ***!
      \********************************************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "TestAttendanceListComponent": function TestAttendanceListComponent() {
          return (
            /* binding */
            _TestAttendanceListComponent
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _angular_forms__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(
      /*! @angular/forms */
      93324);
      /* harmony import */


      var rxjs_operators__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(
      /*! rxjs/operators */
      37299);
      /* harmony import */


      var rxjs_operators__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(
      /*! rxjs/operators */
      88561);
      /* harmony import */


      var _core_data_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ../../../../@core/data/page */
      63784);
      /* harmony import */


      var _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(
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


      var _angular_core__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(
      /*! @angular/core */
      42741);
      /* harmony import */


      var _core_api_admission_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! ../../../../@core/api/admission.service */
      78891);
      /* harmony import */


      var _core_api_attendance_service__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! ../../../../@core/api/attendance.service */
      33995);
      /* harmony import */


      var _nebular_theme__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(
      /*! @nebular/theme */
      53881);
      /* harmony import */


      var _core_api_auth_service__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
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


      var _core_components_select_criteria_select_criteria_component__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(
      /*! ../../../../@core/components/select-criteria/select-criteria.component */
      66398);
      /* harmony import */


      var _theme_components_status_loading_status_loading_component__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(
      /*! ../../../../@theme/components/status-loading/status-loading.component */
      43107);
      /* harmony import */


      var _theme_components_pagination_pagination_component__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(
      /*! ../../../../@theme/components/pagination/pagination.component */
      91301);
      /* harmony import */


      var _angular_router__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(
      /*! @angular/router */
      29535);
      /* harmony import */


      var _theme_directives_sortable_column_directive__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(
      /*! ../../../../@theme/directives/sortable-column.directive */
      16410);

      var _c0 = ["dataTable"];

      function TestAttendanceListComponent_nb_card_0_div_17_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](0, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](1, "div", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](2, "nb-alert", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](4, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate1"]("", _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind1"](4, 1, "other.menu_admission.test_attendance.please_select_test_criteria"), "!");
        }
      }

      function TestAttendanceListComponent_nb_card_0_ng_container_19_button_8_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](0, "button", 29);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelement"](1, "i", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](3, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind1"](3, 1, "other.menu_admission.test_attendance.scan_qr_code"), " ");
        }
      }

      function TestAttendanceListComponent_nb_card_0_ng_container_19_div_15_th_4_Template(rf, ctx) {
        if (rf & 1) {
          var _r13 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](0, "th", 35);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵlistener"]("sort", function TestAttendanceListComponent_nb_card_0_ng_container_19_div_15_th_4_Template_th_sort_0_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵrestoreView"](_r13);

            var ctx_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"](4);

            return ctx_r12.onSort($event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var col_r11 = ctx.$implicit;

          var ctx_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵclassProp"]("is-sortable", col_r11.sortable);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("skrSortableColumn", col_r11)("pageParam", ctx_r9.pageParam);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind1"](2, 5, col_r11.header), " ");
        }
      }

      function TestAttendanceListComponent_nb_card_0_ng_container_19_div_15_tr_9_Template(rf, ctx) {
        if (rf & 1) {
          var _r16 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](0, "tr");

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](1, "td");

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](3, "date");

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](4, "td");

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](6, "td");

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](7);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](8, "td");

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](9);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](10, "td");

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](11);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](12, "date");

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](13, "td");

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](14, "select", 36);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵlistener"]("change", function TestAttendanceListComponent_nb_card_0_ng_container_19_div_15_tr_9_Template_select_change_14_listener($event) {
            var restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵrestoreView"](_r16);

            var row_r14 = restoredCtx.$implicit;

            var ctx_r15 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"](4);

            return ctx_r15.onAttendanceSelectChange($event, row_r14);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](15, "option", 37);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](16);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](17, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](18, "option", 38);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](19, "PRESENT");

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](20, "option", 39);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](21, "ABSENT");

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var row_r14 = ctx.$implicit;

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate"](row_r14.test_date ? _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind2"](3, 7, row_r14.test_date, "dd MMM yyyy") : "-");

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate"](row_r14.candidate_name || "-");

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate"](row_r14.form_number || "-");

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate"](row_r14.gender || "-");

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate"](row_r14.date_of_birth ? _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind2"](12, 10, row_r14.date_of_birth, "dd MMM yyyy") : "-");

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("value", row_r14.attendance === true ? "true" : row_r14.attendance === false ? "false" : "");

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind1"](17, 13, "other.menu_admission.test_attendance.select_status"));
        }
      }

      function TestAttendanceListComponent_nb_card_0_ng_container_19_div_15_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](0, "div", 31);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](1, "table", 32);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](2, "thead");

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](3, "tr");

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtemplate"](4, TestAttendanceListComponent_nb_card_0_ng_container_19_div_15_th_4_Template, 3, 7, "th", 33);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](5, "th");

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](6);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](7, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](8, "tbody");

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtemplate"](9, TestAttendanceListComponent_nb_card_0_ng_container_19_div_15_tr_9_Template, 22, 15, "tr", 34);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("ngForOf", ctx_r5.columns);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind1"](7, 3, "other.menu_admission.test_attendance.attendance"));

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("ngForOf", ctx_r5.rows);
        }
      }

      function TestAttendanceListComponent_nb_card_0_ng_container_19_ng_template_16_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](0, "div", 40);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind1"](2, 1, "main.data_not_found"));
        }
      }

      function TestAttendanceListComponent_nb_card_0_ng_container_19_div_20_Template(rf, ctx) {
        if (rf & 1) {
          var _r18 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](0, "div", 41);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](1, "div", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](2, "button", 42);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵlistener"]("click", function TestAttendanceListComponent_nb_card_0_ng_container_19_div_20_Template_button_click_2_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵrestoreView"](_r18);

            var ctx_r17 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"](3);

            return ctx_r17.onSave();
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelement"](3, "nb-icon", 43);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](5, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r8 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("disabled", ctx_r8.attendancesToBeUpdated.length === 0)("nbSpinner", ctx_r8.loading.save);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind1"](5, 3, "main.save"), " ");
        }
      }

      function TestAttendanceListComponent_nb_card_0_ng_container_19_Template(rf, ctx) {
        if (rf & 1) {
          var _r20 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](1, "div", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](2, "div", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](3, "div", 14, 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](5, "div", 16);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](6, "div", 17);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](7, "div", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtemplate"](8, TestAttendanceListComponent_nb_card_0_ng_container_19_button_8_Template, 4, 3, "button", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](9, "div", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelement"](10, "i", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelement"](11, "input", 22);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](12, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](13, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelement"](14, "skr-status-loading", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtemplate"](15, TestAttendanceListComponent_nb_card_0_ng_container_19_div_15_Template, 10, 5, "div", 24);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtemplate"](16, TestAttendanceListComponent_nb_card_0_ng_container_19_ng_template_16_Template, 3, 3, "ng-template", null, 25, _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtemplateRefExtractor"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](18, "div", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](19, "skr-pagination", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵlistener"]("pageChange", function TestAttendanceListComponent_nb_card_0_ng_container_19_Template_skr_pagination_pageChange_19_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵrestoreView"](_r20);

            var ctx_r19 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"](2);

            return ctx_r19.setPage($event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtemplate"](20, TestAttendanceListComponent_nb_card_0_ng_container_19_div_20_Template, 6, 5, "div", 28);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var _r6 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵreference"](17);

          var ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](8);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("ngIf", ctx_r2.authService.userPermission[ctx_r2.permissions.scan]);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind1"](12, 11, "other.menu_admission.batch.list.search"));

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("formControl", ctx_r2.search);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵattribute"]("aria-label", _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind1"](13, 13, "other.menu_admission.batch.list.search"));

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("show", ctx_r2.loading.table > 0);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("ngIf", ctx_r2.rows == null ? null : ctx_r2.rows.length)("ngIfElse", _r6);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("currentPage", ctx_r2.currentPage)("totalElements", ctx_r2.pageParam.total_elements)("pageSize", 50);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("ngIf", ctx_r2.authService.userPermission[ctx_r2.permissions.save]);
        }
      }

      function TestAttendanceListComponent_nb_card_0_Template(rf, ctx) {
        if (rf & 1) {
          var _r22 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](0, "nb-card");

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](1, "nb-card-body");

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](2, "div", 1);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](3, "div", 2);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](4, "skr-select-academic-year", 3);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵlistener"]("academicYearChanged", function TestAttendanceListComponent_nb_card_0_Template_skr_select_academic_year_academicYearChanged_4_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵrestoreView"](_r22);

            var ctx_r21 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"]();

            return ctx_r21.onChangeAcademicYear($event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](5, "div", 2);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](6, "skr-select-school-level-and-location-filtered", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵlistener"]("schoolLevelAndLocationChanged", function TestAttendanceListComponent_nb_card_0_Template_skr_select_school_level_and_location_filtered_schoolLevelAndLocationChanged_6_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵrestoreView"](_r22);

            var ctx_r23 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"]();

            return ctx_r23.onChangeSchoolLevelAndLocation($event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](7, "div", 2);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](8, "skr-select-batch", 5);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵlistener"]("batchChanged", function TestAttendanceListComponent_nb_card_0_Template_skr_select_batch_batchChanged_8_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵrestoreView"](_r22);

            var ctx_r24 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"]();

            return ctx_r24.onChangeBatch($event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](10, "div", 2);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](11, "skr-select-criteria", 6);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵlistener"]("criteriaChanged", function TestAttendanceListComponent_nb_card_0_Template_skr_select_criteria_criteriaChanged_11_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵrestoreView"](_r22);

            var ctx_r25 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"]();

            return ctx_r25.onChangeCriteria($event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](12, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](13, "div", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](14, "div", 2);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](15, "span");

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](16);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtemplate"](17, TestAttendanceListComponent_nb_card_0_div_17_Template, 5, 3, "div", 8);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelement"](18, "skr-status-loading", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtemplate"](19, TestAttendanceListComponent_nb_card_0_ng_container_19_Template, 21, 15, "ng-container", 0);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("formGroup", ctx_r0.paramForm);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("tag", "test_attendance_list");

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("academicYear", ctx_r0.paramForm.get("academic_year").value)("isDisabled", !ctx_r0.paramForm.get("academic_year").value)("usingLocalStorage", false);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("academicYear", ctx_r0.paramForm.get("academic_year").value)("isDisabled", !ctx_r0.paramForm.get("school_level_id").value)("schoolLevelId", ctx_r0.paramForm.get("school_level_id").value)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind1"](9, 20, "other.menu_admission.test_schedule.add.all_registration_batch"))("schoolLocationId", ctx_r0.paramForm.get("school_location_id").value)("isUsedForRead", true);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("academicYear", ctx_r0.paramForm.get("academic_year").value)("isDisabled", !ctx_r0.paramForm.get("batch_id").value)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind1"](12, 22, "other.menu_admission.test_schedule.add.select_test_criteria"))("schoolLevelId", ctx_r0.paramForm.get("school_level_id").value)("schoolLocationId", ctx_r0.paramForm.get("school_location_id").value);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate1"]("", ctx_r0.totalItems, " Items in Total");

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("ngIf", !ctx_r0.paramForm.get("criteria_id").value);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("show", ctx_r0.datatableHide);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("ngIf", ctx_r0.paramForm.get("criteria_id").value && !ctx_r0.datatableHide);
        }
      }

      var _TestAttendanceListComponent = /*#__PURE__*/function () {
        function _TestAttendanceListComponent(ref, admissionService, attendanceService, toastr, authService, translate) {
          _classCallCheck(this, _TestAttendanceListComponent);

          this.ref = ref;
          this.admissionService = admissionService;
          this.attendanceService = attendanceService;
          this.toastr = toastr;
          this.authService = authService;
          this.translate = translate;
          this.loading = {
            table: 0,
            save: false
          };
          this.subscriber = {
            table: null,
            save: null,
            search: null
          };
          this.search = new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(null);
          this.pageParam = new _core_data_page__WEBPACK_IMPORTED_MODULE_0__.PageParam({
            sorts: [{
              prop: 'test_date',
              dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_17__.SortDirection.asc
            }, {
              prop: 'candidate_name',
              dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_17__.SortDirection.asc
            }, {
              prop: 'form_number',
              dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_17__.SortDirection.asc
            }, {
              prop: 'gender',
              dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_17__.SortDirection.asc
            }]
          });
          this.status = [{
            label: 'PRESENT',
            value: true
          }, {
            label: 'ABSENT',
            value: false
          }];
          this.permissions = {
            view: _core_data_permissions__WEBPACK_IMPORTED_MODULE_2__.PERMISSION_ADMISSION_TEST_ATTENDANCE_VIEW,
            scan: _core_data_permissions__WEBPACK_IMPORTED_MODULE_2__.PERMISSION_ADMISSION_TEST_ATTENDANCE_SCAN,
            save: _core_data_permissions__WEBPACK_IMPORTED_MODULE_2__.PERMISSION_ADMISSION_TEST_ATTENDANCE_SAVE
          };
          this.rows = [];
          this.currentPage = 1;
          this.columns = [{
            prop: 'test_date',
            header: 'other.menu_admission.test_attendance.test_date',
            sortable: true,
            type: 'date',
            format: 'dd LLLL yyyy'
          }, {
            prop: 'candidate_name',
            header: 'other.menu_admission.test_attendance.candidate_name',
            sortable: true
          }, {
            prop: 'form_number',
            header: 'other.menu_admission.test_attendance.form_number',
            sortable: true
          }, {
            prop: 'gender',
            header: 'other.menu_admission.test_attendance.gender',
            sortable: true
          }, {
            prop: 'date_of_birth',
            header: 'other.menu_admission.test_attendance.dob',
            sortable: true,
            type: 'date',
            format: 'dd LLLL yyyy'
          }];
          this.totalItems = 0;
          this.attendancesToBeUpdated = [];
          this.datatableHide = false;
        }

        return _createClass(_TestAttendanceListComponent, [{
          key: "ngOnInit",
          value: function ngOnInit() {
            this.initParamForm();
            this.filter();
          }
        }, {
          key: "initParamForm",
          value: function initParamForm() {
            this.paramForm = new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormGroup({
              academic_year: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(null),
              school_location_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(null),
              school_level_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(null),
              batch_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(null),
              criteria_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControl(null)
            });
          }
        }, {
          key: "filter",
          value: function filter() {
            var _this = this;

            if (this.subscriber.search) {
              this.subscriber.search.unsubscribe();
            }

            this.subscriber.search = this.search.valueChanges.pipe((0, rxjs_operators__WEBPACK_IMPORTED_MODULE_18__.debounceTime)(1000)).subscribe(function (res) {
              if (_this.paramForm.get('criteria_id').value) {
                _this.setPage(null, true);
              }
            });
          }
        }, {
          key: "onChangeStatus",
          value: function onChangeStatus(item, row) {
            if (!row) {
              return;
            }

            row.attendance = item ? item.value : null;
            var attendancesToBeUpdatedIndex = this.attendancesToBeUpdated.findIndex(function (attendance) {
              return +attendance.candidate_id === +row.candidate_id;
            });

            if (attendancesToBeUpdatedIndex !== -1) {
              this.attendancesToBeUpdated[attendancesToBeUpdatedIndex] = row;
            } else {
              this.attendancesToBeUpdated.push(row);
            }

            this.ref.markForCheck();
          }
        }, {
          key: "onAttendanceSelectChange",
          value: function onAttendanceSelectChange(event, row) {
            var value = event.target.value;

            if (value === '') {
              this.onChangeStatus(null, row);
              return;
            }

            this.onChangeStatus({
              value: value === 'true'
            }, row);
          }
        }, {
          key: "onChangeAcademicYear",
          value: function onChangeAcademicYear(item) {
            this.paramForm.controls['academic_year'].setValue(item ? item.academic_year_val : null);
            this.paramForm.controls['school_location_id'].setValue(null);
            this.paramForm.controls['school_level_id'].setValue(null);
            this.paramForm.controls['batch_id'].setValue(null);
            this.paramForm.controls['criteria_id'].setValue(null);
          }
        }, {
          key: "onChangeSchoolLevelAndLocation",
          value: function onChangeSchoolLevelAndLocation(item) {
            this.paramForm.controls['school_location_id'].setValue(item ? item.school_location_id : null);
            this.paramForm.controls['school_level_id'].setValue(item ? item.school_level_id : null);
            this.paramForm.controls['batch_id'].setValue(null);
            this.paramForm.controls['criteria_id'].setValue(null);
          }
        }, {
          key: "onChangeBatch",
          value: function onChangeBatch(item) {
            this.paramForm.controls['batch_id'].setValue(item ? item.batch_id : null);
            this.paramForm.controls['criteria_id'].setValue(null);
          }
        }, {
          key: "onChangeCriteria",
          value: function onChangeCriteria(item) {
            this.paramForm.controls['criteria_id'].setValue(item ? item.criteria_id : null);
            this.setPage(null, true);
          }
        }, {
          key: "onSort",
          value: function onSort(event) {
            if (!event) {
              return;
            }

            this.pageParam.sorts = [{
              prop: event.prop,
              dir: event.dir === _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_17__.SortDirection.desc ? _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_17__.SortDirection.desc : _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_17__.SortDirection.asc
            }]; // get data & reset page

            this.setPage(1, true);
          }
        }, {
          key: "getAttendanceList",
          value: function getAttendanceList() {
            var _this2 = this;

            return this.admissionService.testAttendanceList(Object.assign(Object.assign({}, _core_data_page__WEBPACK_IMPORTED_MODULE_0__.PageParam.encode(this.pageParam)), {
              search: this.search.value,
              academic_year: this.paramForm.controls['academic_year'].value,
              school_location_id: this.paramForm.controls['school_location_id'].value,
              school_level_id: this.paramForm.controls['school_level_id'].value,
              batch_id: this.paramForm.controls['batch_id'].value,
              criteria_id: this.paramForm.controls['criteria_id'].value
            })).pipe((0, rxjs_operators__WEBPACK_IMPORTED_MODULE_19__.map)(function (i) {
              if (i.status) {
                _this2.totalItems = i.meta.page.total_elements;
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
                _this2.toastr.danger(i.message, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error);
              }
            }));
          }
        }, {
          key: "setPage",
          value: function setPage() {
            var _this3 = this;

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
            this.pageParam.offset = (pageNumber - 1) * 15; // counter of pages loading

            this.loading.table++;
            this.ref.detectChanges();

            if (this.subscriber.table) {
              this.subscriber.table.unsubscribe();
            }

            this.subscriber.table = this.getAttendanceList().subscribe(function (pagedData) {
              if (!pagedData) {
                _this3.loading.table--;

                _this3.ref.detectChanges();

                return;
              } // update total count


              _this3.pageParam.total_elements = pagedData.page.total_elements;
              _this3.rows = pagedData.data || [];
              _this3.loading.table--;
              _this3.datatableHide = false; // detect changes

              _this3.ref.detectChanges();

              _this3.scrollTableToTop();
            }, function (error) {
              _this3.loading.table--;
              _this3.datatableHide = false; // detect changes

              _this3.ref.detectChanges();
            });
          }
        }, {
          key: "scrollTableToTop",
          value: function scrollTableToTop() {
            (0, _core_utils_scroll_layout__WEBPACK_IMPORTED_MODULE_4__.scrollLayoutToTop)();
          }
        }, {
          key: "onSave",
          value: function onSave() {
            var _this4 = this;

            if (this.subscriber.save) {
              this.subscriber.save.unsubscribe();
            }

            if (this.attendancesToBeUpdated.length === 0) {
              this.toastr.warning('No data to save', 'Warning!');
              return;
            }

            sweetalert2__WEBPACK_IMPORTED_MODULE_3___default().fire({
              title: this.translate.instant('main.confirmation'),
              text: this.translate.instant('other.menu_admission.batch.add.are_you_sure_to_add_this_batch'),
              showCloseButton: true,
              cancelButtonColor: '#cc8800',
              confirmButtonColor: '#3085d6',
              showCancelButton: true,
              icon: 'warning',
              confirmButtonText: this.translate.instant('OK'),
              cancelButtonText: this.translate.instant('main.cancel'),
              reverseButtons: true
            }).then(function (button) {
              if (button.isConfirmed) {
                _this4.loading.save = true;
                _this4.subscriber.save = _this4.attendanceService.saveTestAttendance(_this4.paramForm.controls['criteria_id'].value, {
                  attendances: _this4.attendancesToBeUpdated
                }).subscribe(function (res) {
                  if (res.status) {
                    _this4.toastr.success(_core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.success.data_saved, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.success.success);

                    _this4.attendancesToBeUpdated = [];

                    _this4.setPage(null, true);
                  } else {
                    _this4.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error);
                  }

                  _this4.loading.save = false;

                  _this4.ref.detectChanges();
                }, function (err) {
                  _this4.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error);

                  _this4.loading.save = false;

                  _this4.ref.detectChanges();
                });
              }
            });
          }
        }]);
      }();

      _TestAttendanceListComponent.ɵfac = function TestAttendanceListComponent_Factory(t) {
        return new (t || _TestAttendanceListComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_15__.ChangeDetectorRef), _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵdirectiveInject"](_core_api_admission_service__WEBPACK_IMPORTED_MODULE_5__.AdmissionService), _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵdirectiveInject"](_core_api_attendance_service__WEBPACK_IMPORTED_MODULE_6__.AttendanceService), _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_20__.NbToastrService), _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵdirectiveInject"](_core_api_auth_service__WEBPACK_IMPORTED_MODULE_7__.AuthService), _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵdirectiveInject"](_ngx_translate_core__WEBPACK_IMPORTED_MODULE_21__.TranslateService));
      };

      _TestAttendanceListComponent.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵdefineComponent"]({
        type: _TestAttendanceListComponent,
        selectors: [["skr-test-attendance-list"]],
        viewQuery: function TestAttendanceListComponent_Query(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵviewQuery"](_c0, 5);
          }

          if (rf & 2) {
            var _t;

            _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵloadQuery"]()) && (ctx.dataTable = _t.first);
          }
        },
        decls: 1,
        vars: 1,
        consts: [[4, "ngIf"], [1, "row", "mt-3", 3, "formGroup"], [1, "col-md-3", "form-group"], [3, "tag", "academicYearChanged"], [3, "academicYear", "isDisabled", "usingLocalStorage", "schoolLevelAndLocationChanged"], [3, "academicYear", "isDisabled", "schoolLevelId", "placeholder", "schoolLocationId", "isUsedForRead", "batchChanged"], [3, "academicYear", "isDisabled", "placeholder", "schoolLevelId", "schoolLocationId", "criteriaChanged"], [1, "row"], ["class", "row mt-3", 4, "ngIf"], [1, "", 3, "show"], [1, "row", "mt-3"], [1, "col-md-12"], ["status", "warning"], [1, "row", "mt-1"], [1, "skr-list-card"], ["dataTable", ""], [1, "skr-list-card__header"], [1, "skr-list-card__toolbar"], [1, "skr-list-card__actions"], ["type", "button", "class", "skr-list-btn skr-list-btn--success", "routerLink", "./qr-code", 4, "ngIf"], [1, "skr-list-search"], ["aria-hidden", "true", 1, "fas", "fa-search", "skr-list-search__icon"], ["type", "text", 1, "skr-list-search__input", 3, "formControl", "placeholder"], [3, "show"], ["class", "skr-list-table-scroll", 4, "ngIf", "ngIfElse"], ["emptyTestAttendanceList", ""], [1, "d-flex", "justify-content-center", "mt-3"], [3, "currentPage", "totalElements", "pageSize", "pageChange"], ["class", "row mt-3 float-right", 4, "ngIf"], ["type", "button", "routerLink", "./qr-code", 1, "skr-list-btn", "skr-list-btn--success"], ["aria-hidden", "true", 1, "fas", "fa-camera", "skr-list-btn__icon"], [1, "skr-list-table-scroll"], [1, "skr-list-table"], [3, "skrSortableColumn", "pageParam", "is-sortable", "sort", 4, "ngFor", "ngForOf"], [4, "ngFor", "ngForOf"], [3, "skrSortableColumn", "pageParam", "sort"], [1, "form-control", "form-control-sm", 3, "value", "change"], ["value", ""], ["value", "true"], ["value", "false"], [1, "skr-list-empty-row"], [1, "row", "mt-3", "float-right"], ["nbButton", "", "status", "success", 3, "disabled", "nbSpinner", "click"], ["icon", "checkmark-outline", 1, "mr-1"]],
        template: function TestAttendanceListComponent_Template(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtemplate"](0, TestAttendanceListComponent_nb_card_0_Template, 20, 24, "nb-card", 0);
          }

          if (rf & 2) {
            _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("ngIf", ctx.authService.userPermission[ctx.permissions.view]);
          }
        },
        directives: [_angular_common__WEBPACK_IMPORTED_MODULE_22__.NgIf, _nebular_theme__WEBPACK_IMPORTED_MODULE_20__.NbCardComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_20__.NbCardBodyComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormGroupDirective, _theme_components_select_options_academic_year_academic_year_component__WEBPACK_IMPORTED_MODULE_8__.AcademicYearComponent, _theme_components_select_options_school_level_and_location_filtered_school_level_and_location_filtered_component__WEBPACK_IMPORTED_MODULE_9__.SchoolLevelAndLocationFilteredComponent, _core_components_select_batch_select_batch_component__WEBPACK_IMPORTED_MODULE_10__.SelectBatchComponent, _core_components_select_criteria_select_criteria_component__WEBPACK_IMPORTED_MODULE_11__.SelectCriteriaComponent, _theme_components_status_loading_status_loading_component__WEBPACK_IMPORTED_MODULE_12__.StatusLoadingComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_20__.NbAlertComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormControlDirective, _theme_components_pagination_pagination_component__WEBPACK_IMPORTED_MODULE_13__.PaginationComponent, _angular_router__WEBPACK_IMPORTED_MODULE_23__.RouterLink, _angular_common__WEBPACK_IMPORTED_MODULE_22__.NgForOf, _theme_directives_sortable_column_directive__WEBPACK_IMPORTED_MODULE_14__.SortableColumnDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.NgSelectOption, _angular_forms__WEBPACK_IMPORTED_MODULE_16__["ɵNgSelectMultipleOption"], _nebular_theme__WEBPACK_IMPORTED_MODULE_20__.NbButtonComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_20__.NbSpinnerDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_20__.NbIconComponent],
        pipes: [_ngx_translate_core__WEBPACK_IMPORTED_MODULE_21__.TranslatePipe, _angular_common__WEBPACK_IMPORTED_MODULE_22__.DatePipe],
        styles: [".ng-dropdown-panel .ng-option {\n  white-space: normal !important;\n  word-wrap: break-word;\n  line-height: 1.4;\n  padding: 8px 12px;\n  height: auto;\n  min-height: auto;\n}\n\n  .ng-dropdown-panel .ng-option.ng-option-highlighted {\n  white-space: normal !important;\n}"],
        changeDetection: 0
      });
      /***/
    },

    /***/
    87882:
    /*!************************************************************************************************************!*\
      !*** ./src/app/pages/admission/test-attendance/test-attendance-qrcode/test-attendance-qrcode.component.ts ***!
      \************************************************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "TestAttendanceQrcodeComponent": function TestAttendanceQrcodeComponent() {
          return (
            /* binding */
            _TestAttendanceQrcodeComponent
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! tslib */
      65353);
      /* harmony import */


      var _core_data_code__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ../../../../@core/data/code */
      93605);
      /* harmony import */


      var ngx_scanner_qrcode__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! ngx-scanner-qrcode */
      34987);
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! @angular/core */
      42741);
      /* harmony import */


      var _angular_router__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! @angular/router */
      29535);
      /* harmony import */


      var _nebular_theme__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! @nebular/theme */
      53881);
      /* harmony import */


      var _core_api_attendance_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! ../../../../@core/api/attendance.service */
      33995);
      /* harmony import */


      var _sweetalert2_ngx_sweetalert2__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
      /*! @sweetalert2/ngx-sweetalert2 */
      38402);
      /* harmony import */


      var _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(
      /*! @ng-select/ng-select */
      21499);
      /* harmony import */


      var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(
      /*! @ngx-translate/core */
      81633);

      var _c0 = ["action"];

      var _c1 = function _c1(a0, a1, a5, a6) {
        return {
          title: a0,
          text: a1,
          showCloseButton: true,
          showCancelButton: true,
          icon: "warning",
          confirmButtonText: a5,
          cancelButtonText: a6,
          reverseButtons: true
        };
      };

      var _TestAttendanceQrcodeComponent = /*#__PURE__*/function () {
        function _TestAttendanceQrcodeComponent(router, route, toastr, attendanceService, ref) {
          _classCallCheck(this, _TestAttendanceQrcodeComponent);

          this.router = router;
          this.route = route;
          this.toastr = toastr;
          this.attendanceService = attendanceService;
          this.ref = ref;
          this.config = {
            medias: {
              audio: false,
              video: {
                width: {
                  ideal: 1280
                },
                height: {
                  ideal: 720
                },
                facingMode: 'environment'
              }
            },
            canvasStyles: [{
              lineWidth: 1,
              strokeStyle: 'green',
              fillStyle: '#55f02880'
            }, {
              font: '0px serif',
              strokeStyle: '#fff0',
              fillStyle: '#ff0000'
            }]
          };
          this.loading = false;
          this.subscription = {
            scan: null,
            constraint: null
          };
          this.selectDevice = [];
          this.tempQR = null;
          this.wasmLoaded = false;
        }

        return _createClass(_TestAttendanceQrcodeComponent, [{
          key: "ngOnInit",
          value: function ngOnInit() {
            return (0, tslib__WEBPACK_IMPORTED_MODULE_2__.__awaiter)(this, void 0, void 0, /*#__PURE__*/_regeneratorRuntime().mark(function _callee() {
              return _regeneratorRuntime().wrap(function _callee$(_context) {
                while (1) switch (_context.prev = _context.next) {
                  case 0:
                    if (this.wasmLoaded) {
                      _context.next = 11;
                      break;
                    }

                    _context.prev = 1;
                    _context.next = 4;
                    return (0, ngx_scanner_qrcode__WEBPACK_IMPORTED_MODULE_3__.LOAD_WASM)().toPromise();

                  case 4:
                    this.wasmLoaded = true; // tslint:disable-next-line:no-console

                    console.log('QR Scanner WASM loaded successfully');
                    _context.next = 11;
                    break;

                  case 8:
                    _context.prev = 8;
                    _context.t0 = _context["catch"](1);
                    console.error('Failed to load QR Scanner WASM:', _context.t0);

                  case 11:
                  case "end":
                    return _context.stop();
                }
              }, _callee, this, [[1, 8]]);
            }));
          }
        }, {
          key: "onBackToAttendace",
          value: function onBackToAttendace() {
            this.router.navigate(["../"], {
              relativeTo: this.route
            });
          }
        }, {
          key: "ngAfterViewInit",
          value: function ngAfterViewInit() {
            this.action.isReady.subscribe(function (res) {// this.handle(this.action, 'start');
            });
          }
        }, {
          key: "handle",
          value: function handle(action, fn) {
            var _this5 = this;

            var playDeviceFacingBack = function playDeviceFacingBack(devices) {
              var device = devices.find(function (f) {
                return /back|rear|environment/gi.test(f.label);
              });
              action.playDevice(device ? device.deviceId : devices[0].deviceId);
              _this5.selectDevice = devices;
            };

            if (fn === 'start') {
              action[fn](playDeviceFacingBack).subscribe();
              this.ref.detectChanges();
            } else {
              action[fn]().subscribe();
              this.subscription.constraint.unsubscribe();
            }

            this.ref.detectChanges();
          }
        }, {
          key: "onChangeDevice",
          value: function onChangeDevice($event) {
            this.action.playDevice($event.deviceId);
          }
        }, {
          key: "onEvent",
          value: function onEvent(e) {
            return (0, tslib__WEBPACK_IMPORTED_MODULE_2__.__awaiter)(this, void 0, void 0, /*#__PURE__*/_regeneratorRuntime().mark(function _callee2() {
              return _regeneratorRuntime().wrap(function _callee2$(_context2) {
                while (1) switch (_context2.prev = _context2.next) {
                  case 0:
                    if (e[0].value) {
                      if (e[0].value !== this.tempQR) {
                        this.scanAttendance(e[0]);
                        this.tempQR = e[0].value;
                      } else {
                        this.tempQR = e[0].value;
                      }
                    }

                  case 1:
                  case "end":
                    return _context2.stop();
                }
              }, _callee2, this);
            }));
          }
        }, {
          key: "scanAttendance",
          value: function scanAttendance(qr) {
            var _this6 = this;

            var value = qr.value;

            if (qr.typeName !== 'ZBAR_QRCODE') {
              return null;
            }

            if (this.subscription.scan) {
              this.subscription.scan.unsubscribe();
            } // schedule_participant_id#schedule_criteria_id#criteria_id#schedule_id#start_date#end_date


            var codes = value.split('#');

            if (codes.length !== 6) {
              return null;
            }

            var criteriaId = codes[2];
            var data = {
              schedule_participant_id: +codes[0],
              schedule_criteria_id: +codes[1],
              current_date: new Date(),
              schedule_id: codes[3],
              start_date: new Date(codes[4]),
              end_date: new Date(codes[5])
            };
            this.loading = true;
            this.subscription.scan = this.attendanceService.scanAttendance(criteriaId, data).subscribe(function (res) {
              if (res.status) {
                _this6.toastr.success(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.success.data_saved, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.success.success);
              } else {
                _this6.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
              }

              _this6.loading = false;

              _this6.ref.detectChanges();
            }, function (err) {
              _this6.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);

              _this6.loading = false;

              _this6.ref.detectChanges();
            });
          }
        }]);
      }();

      _TestAttendanceQrcodeComponent.ɵfac = function TestAttendanceQrcodeComponent_Factory(t) {
        return new (t || _TestAttendanceQrcodeComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_5__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_5__.ActivatedRoute), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_6__.NbToastrService), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](_core_api_attendance_service__WEBPACK_IMPORTED_MODULE_1__.AttendanceService), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_4__.ChangeDetectorRef));
      };

      _TestAttendanceQrcodeComponent.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdefineComponent"]({
        type: _TestAttendanceQrcodeComponent,
        selectors: [["skr-test-attendance-qrcode"]],
        viewQuery: function TestAttendanceQrcodeComponent_Query(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵviewQuery"](_c0, 5);
          }

          if (rf & 2) {
            var _t;

            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵloadQuery"]()) && (ctx.action = _t.first);
          }
        },
        decls: 26,
        vars: 29,
        consts: [[1, "row"], [1, "col-md-12"], ["nbButton", "", "status", "success", "type", "button", 1, "mr-3", 3, "swal", "confirm"], [1, "row", "mt-3"], [1, "form-group"], [1, "row", "justify-content-between"], [1, "col-md-4"], ["placeholder", "Select Camera", "bindValue", "deviceId", "bindLabel", "label", 3, "items", "change"], [1, "col-md-2"], ["nbButton", "", 1, "float-right", 3, "status", "disabled", "click"], [1, "row", "mt-2", "justify-content-center"], [1, "col-md-9"], [3, "config", "event"], ["action", "scanner"]],
        template: function TestAttendanceQrcodeComponent_Template(rf, ctx) {
          if (rf & 1) {
            var _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵgetCurrentView"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "nb-card");

            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](1, "nb-card-body");

            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](2, "div", 0);

            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](3, "div", 1);

            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](4, "button", 2);

            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("confirm", function TestAttendanceQrcodeComponent_Template_button_confirm_4_listener() {
              return ctx.onBackToAttendace();
            });

            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipe"](5, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipe"](6, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipe"](7, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipe"](8, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](9);

            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipe"](10, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](11, "div", 3);

            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](12, "div", 1);

            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](13, "div", 4);

            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](14);

            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipe"](15, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](16, "div", 5);

            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](17, "div", 6);

            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](18, "ng-select", 7);

            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("change", function TestAttendanceQrcodeComponent_Template_ng_select_change_18_listener($event) {
              return ctx.onChangeDevice($event);
            });

            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](19, "div", 8);

            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](20, "button", 9);

            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("click", function TestAttendanceQrcodeComponent_Template_button_click_20_listener() {
              _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r1);

              var _r0 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵreference"](25);

              return ctx.handle(_r0, _r0.isStart ? "stop" : "start");
            });

            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](21);

            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](22, "div", 10);

            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](23, "div", 11);

            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](24, "ngx-scanner-qrcode", 12, 13);

            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("event", function TestAttendanceQrcodeComponent_Template_ngx_scanner_qrcode_event_24_listener($event) {
              return ctx.onEvent($event);
            });

            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          }

          if (rf & 2) {
            var _r0 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵreference"](25);

            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](4);

            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("swal", _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpureFunction4"](24, _c1, _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipeBind1"](5, 12, "main.confirmation"), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipeBind1"](6, 14, "other.menu_admission.batch.add.your_change_will_not_be_saved"), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipeBind1"](7, 16, "other.menu_admission.batch.add.yes"), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipeBind1"](8, 18, "main.cancel")));

            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](5);

            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipeBind1"](10, 20, "other.menu_admission.test_attendance.back_to_attendance"), " ");

            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](5);

            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipeBind1"](15, 22, "other.menu_admission.test_attendance.please_allow_camera_access"), "! ");

            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](4);

            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("items", ctx.selectDevice);

            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);

            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵclassProp"]("btn-info", !_r0.isStart)("btn-warning", _r0.isStart);

            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("status", _r0.isStart ? "warning" : "success")("disabled", _r0.isLoading);

            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"](" ", _r0.isStart ? "Stop Attendance" : "Start Attendance", " ");

            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](3);

            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("config", ctx.config);
          }
        },
        directives: [_nebular_theme__WEBPACK_IMPORTED_MODULE_6__.NbCardComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_6__.NbCardBodyComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_6__.NbButtonComponent, _sweetalert2_ngx_sweetalert2__WEBPACK_IMPORTED_MODULE_7__.SwalDirective, _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_8__.NgSelectComponent, ngx_scanner_qrcode__WEBPACK_IMPORTED_MODULE_3__.NgxScannerQrcodeComponent],
        pipes: [_ngx_translate_core__WEBPACK_IMPORTED_MODULE_9__.TranslatePipe],
        styles: [".ng-dropdown-panel .ng-option {\n  white-space: normal !important;\n  word-wrap: break-word;\n  line-height: 1.4;\n  padding: 8px 12px;\n  height: auto;\n  min-height: auto;\n}\n\n  .ng-dropdown-panel .ng-option.ng-option-highlighted {\n  white-space: normal !important;\n}"],
        changeDetection: 0
      });
      /***/
    },

    /***/
    20607:
    /*!***********************************************************************************!*\
      !*** ./src/app/pages/admission/test-attendance/test-attendance-routing.module.ts ***!
      \***********************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "TestAttendanceRoutingModule": function TestAttendanceRoutingModule() {
          return (
            /* binding */
            _TestAttendanceRoutingModule
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _angular_router__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! @angular/router */
      29535);
      /* harmony import */


      var _test_attendance_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ./test-attendance.component */
      52409);
      /* harmony import */


      var _test_attendance_list_test_attendance_list_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! ./test-attendance-list/test-attendance-list.component */
      47695);
      /* harmony import */


      var _test_attendance_qrcode_test_attendance_qrcode_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ./test-attendance-qrcode/test-attendance-qrcode.component */
      87882);
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! @angular/core */
      42741);

      var routes = [{
        path: '',
        component: _test_attendance_component__WEBPACK_IMPORTED_MODULE_0__.TestAttendanceComponent,
        children: [{
          path: '',
          component: _test_attendance_list_test_attendance_list_component__WEBPACK_IMPORTED_MODULE_1__.TestAttendanceListComponent,
          data: {
            breadcrumb: {
              label: 'menu.admission.test_attendance',
              info: 'calendar-outline'
            }
          }
        }, {
          path: 'qr-code',
          component: _test_attendance_qrcode_test_attendance_qrcode_component__WEBPACK_IMPORTED_MODULE_2__.TestAttendanceQrcodeComponent,
          data: {
            breadcrumb: {
              label: 'other.menu_admission.test_attendance.scan_qr_code',
              info: 'calendar-outline'
            }
          }
        }]
      }];

      var _TestAttendanceRoutingModule = /*#__PURE__*/_createClass(function _TestAttendanceRoutingModule() {
        _classCallCheck(this, _TestAttendanceRoutingModule);
      });

      _TestAttendanceRoutingModule.ɵfac = function TestAttendanceRoutingModule_Factory(t) {
        return new (t || _TestAttendanceRoutingModule)();
      };

      _TestAttendanceRoutingModule.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineNgModule"]({
        type: _TestAttendanceRoutingModule
      });
      _TestAttendanceRoutingModule.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineInjector"]({
        imports: [[_angular_router__WEBPACK_IMPORTED_MODULE_4__.RouterModule.forChild(routes)], _angular_router__WEBPACK_IMPORTED_MODULE_4__.RouterModule]
      });

      (function () {
        (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵsetNgModuleScope"](_TestAttendanceRoutingModule, {
          imports: [_angular_router__WEBPACK_IMPORTED_MODULE_4__.RouterModule],
          exports: [_angular_router__WEBPACK_IMPORTED_MODULE_4__.RouterModule]
        });
      })();
      /***/

    },

    /***/
    52409:
    /*!******************************************************************************!*\
      !*** ./src/app/pages/admission/test-attendance/test-attendance.component.ts ***!
      \******************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "TestAttendanceComponent": function TestAttendanceComponent() {
          return (
            /* binding */
            _TestAttendanceComponent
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

      var _TestAttendanceComponent = /*#__PURE__*/function () {
        function _TestAttendanceComponent() {
          _classCallCheck(this, _TestAttendanceComponent);
        }

        return _createClass(_TestAttendanceComponent, [{
          key: "ngOnInit",
          value: function ngOnInit() {}
        }]);
      }();

      _TestAttendanceComponent.ɵfac = function TestAttendanceComponent_Factory(t) {
        return new (t || _TestAttendanceComponent)();
      };

      _TestAttendanceComponent.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
        type: _TestAttendanceComponent,
        selectors: [["skr-test-attendance"]],
        decls: 1,
        vars: 0,
        template: function TestAttendanceComponent_Template(rf, ctx) {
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
    10740:
    /*!***************************************************************************!*\
      !*** ./src/app/pages/admission/test-attendance/test-attendance.module.ts ***!
      \***************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "TestAttendanceModule": function TestAttendanceModule() {
          return (
            /* binding */
            _TestAttendanceModule
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _test_attendance_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ./test-attendance-routing.module */
      20607);
      /* harmony import */


      var _admission_shared_module__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! ../admission-shared.module */
      28483);
      /* harmony import */


      var _theme_theme_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ../../../@theme/theme.module */
      1230);
      /* harmony import */


      var _core_components_select_batch_select_batch_module__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! ../../../@core/components/select-batch/select-batch.module */
      28490);
      /* harmony import */


      var _core_components_select_criteria_select_criteria_module__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! ../../../@core/components/select-criteria/select-criteria.module */
      20936);
      /* harmony import */


      var _theme_components_select_options_academic_year_academic_year_module__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! ../../../@theme/components/select-options/academic-year/academic-year.module */
      34297);
      /* harmony import */


      var _theme_components_select_options_school_level_and_location_filtered_school_level_and_location_filtered_module__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! ../../../@theme/components/select-options/school-level-and-location-filtered/school-level-and-location-filtered.module */
      74338);
      /* harmony import */


      var _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(
      /*! @ng-select/ng-select */
      21499);
      /* harmony import */


      var ngx_scanner_qrcode__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(
      /*! ngx-scanner-qrcode */
      34987);
      /* harmony import */


      var _sweetalert2_ngx_sweetalert2__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(
      /*! @sweetalert2/ngx-sweetalert2 */
      38402);
      /* harmony import */


      var _test_attendance_component__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
      /*! ./test-attendance.component */
      52409);
      /* harmony import */


      var _test_attendance_list_test_attendance_list_component__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(
      /*! ./test-attendance-list/test-attendance-list.component */
      47695);
      /* harmony import */


      var _test_attendance_qrcode_test_attendance_qrcode_component__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(
      /*! ./test-attendance-qrcode/test-attendance-qrcode.component */
      87882);
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(
      /*! @angular/core */
      42741); // Components


      var _TestAttendanceModule = /*#__PURE__*/_createClass(function _TestAttendanceModule() {
        _classCallCheck(this, _TestAttendanceModule);
      });

      _TestAttendanceModule.ɵfac = function TestAttendanceModule_Factory(t) {
        return new (t || _TestAttendanceModule)();
      };

      _TestAttendanceModule.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdefineNgModule"]({
        type: _TestAttendanceModule
      });
      _TestAttendanceModule.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdefineInjector"]({
        imports: [[_test_attendance_routing_module__WEBPACK_IMPORTED_MODULE_0__.TestAttendanceRoutingModule, _admission_shared_module__WEBPACK_IMPORTED_MODULE_1__.AdmissionSharedModule, _theme_theme_module__WEBPACK_IMPORTED_MODULE_2__.ThemeModule, _core_components_select_batch_select_batch_module__WEBPACK_IMPORTED_MODULE_3__.SelectBatchModule, _core_components_select_criteria_select_criteria_module__WEBPACK_IMPORTED_MODULE_4__.SelectCriteriaModule, _theme_components_select_options_academic_year_academic_year_module__WEBPACK_IMPORTED_MODULE_5__.AcademicYearModule, _theme_components_select_options_school_level_and_location_filtered_school_level_and_location_filtered_module__WEBPACK_IMPORTED_MODULE_6__.SchoolLevelAndLocationFilteredModule, _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_11__.NgSelectModule, ngx_scanner_qrcode__WEBPACK_IMPORTED_MODULE_12__.NgxScannerQrcodeModule, _sweetalert2_ngx_sweetalert2__WEBPACK_IMPORTED_MODULE_13__.SweetAlert2Module]]
      });

      (function () {
        (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵsetNgModuleScope"](_TestAttendanceModule, {
          declarations: [_test_attendance_component__WEBPACK_IMPORTED_MODULE_7__.TestAttendanceComponent, _test_attendance_list_test_attendance_list_component__WEBPACK_IMPORTED_MODULE_8__.TestAttendanceListComponent, _test_attendance_qrcode_test_attendance_qrcode_component__WEBPACK_IMPORTED_MODULE_9__.TestAttendanceQrcodeComponent],
          imports: [_test_attendance_routing_module__WEBPACK_IMPORTED_MODULE_0__.TestAttendanceRoutingModule, _admission_shared_module__WEBPACK_IMPORTED_MODULE_1__.AdmissionSharedModule, _theme_theme_module__WEBPACK_IMPORTED_MODULE_2__.ThemeModule, _core_components_select_batch_select_batch_module__WEBPACK_IMPORTED_MODULE_3__.SelectBatchModule, _core_components_select_criteria_select_criteria_module__WEBPACK_IMPORTED_MODULE_4__.SelectCriteriaModule, _theme_components_select_options_academic_year_academic_year_module__WEBPACK_IMPORTED_MODULE_5__.AcademicYearModule, _theme_components_select_options_school_level_and_location_filtered_school_level_and_location_filtered_module__WEBPACK_IMPORTED_MODULE_6__.SchoolLevelAndLocationFilteredModule, _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_11__.NgSelectModule, ngx_scanner_qrcode__WEBPACK_IMPORTED_MODULE_12__.NgxScannerQrcodeModule, _sweetalert2_ngx_sweetalert2__WEBPACK_IMPORTED_MODULE_13__.SweetAlert2Module]
        });
      })();
      /***/

    }
  }]);
})();