(function () {
  function _regeneratorRuntime() { "use strict"; /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */ _regeneratorRuntime = function _regeneratorRuntime() { return e; }; var t, e = {}, r = Object.prototype, n = r.hasOwnProperty, o = Object.defineProperty || function (t, e, r) { t[e] = r.value; }, i = "function" == typeof Symbol ? Symbol : {}, a = i.iterator || "@@iterator", c = i.asyncIterator || "@@asyncIterator", u = i.toStringTag || "@@toStringTag"; function define(t, e, r) { return Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }), t[e]; } try { define({}, ""); } catch (t) { define = function define(t, e, r) { return t[e] = r; }; } function wrap(t, e, r, n) { var i = e && e.prototype instanceof Generator ? e : Generator, a = Object.create(i.prototype), c = new Context(n || []); return o(a, "_invoke", { value: makeInvokeMethod(t, r, c) }), a; } function tryCatch(t, e, r) { try { return { type: "normal", arg: t.call(e, r) }; } catch (t) { return { type: "throw", arg: t }; } } e.wrap = wrap; var h = "suspendedStart", l = "suspendedYield", f = "executing", s = "completed", y = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} var p = {}; define(p, a, function () { return this; }); var d = Object.getPrototypeOf, v = d && d(d(values([]))); v && v !== r && n.call(v, a) && (p = v); var g = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(p); function defineIteratorMethods(t) { ["next", "throw", "return"].forEach(function (e) { define(t, e, function (t) { return this._invoke(e, t); }); }); } function AsyncIterator(t, e) { function invoke(r, o, i, a) { var c = tryCatch(t[r], t, o); if ("throw" !== c.type) { var u = c.arg, h = u.value; return h && "object" == typeof h && n.call(h, "__await") ? e.resolve(h.__await).then(function (t) { invoke("next", t, i, a); }, function (t) { invoke("throw", t, i, a); }) : e.resolve(h).then(function (t) { u.value = t, i(u); }, function (t) { return invoke("throw", t, i, a); }); } a(c.arg); } var r; o(this, "_invoke", { value: function value(t, n) { function callInvokeWithMethodAndArg() { return new e(function (e, r) { invoke(t, n, e, r); }); } return r = r ? r.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg(); } }); } function makeInvokeMethod(e, r, n) { var o = h; return function (i, a) { if (o === f) throw Error("Generator is already running"); if (o === s) { if ("throw" === i) throw a; return { value: t, done: !0 }; } for (n.method = i, n.arg = a;;) { var c = n.delegate; if (c) { var u = maybeInvokeDelegate(c, n); if (u) { if (u === y) continue; return u; } } if ("next" === n.method) n.sent = n._sent = n.arg;else if ("throw" === n.method) { if (o === h) throw o = s, n.arg; n.dispatchException(n.arg); } else "return" === n.method && n.abrupt("return", n.arg); o = f; var p = tryCatch(e, r, n); if ("normal" === p.type) { if (o = n.done ? s : l, p.arg === y) continue; return { value: p.arg, done: n.done }; } "throw" === p.type && (o = s, n.method = "throw", n.arg = p.arg); } }; } function maybeInvokeDelegate(e, r) { var n = r.method, o = e.iterator[n]; if (o === t) return r.delegate = null, "throw" === n && e.iterator["return"] && (r.method = "return", r.arg = t, maybeInvokeDelegate(e, r), "throw" === r.method) || "return" !== n && (r.method = "throw", r.arg = new TypeError("The iterator does not provide a '" + n + "' method")), y; var i = tryCatch(o, e.iterator, r.arg); if ("throw" === i.type) return r.method = "throw", r.arg = i.arg, r.delegate = null, y; var a = i.arg; return a ? a.done ? (r[e.resultName] = a.value, r.next = e.nextLoc, "return" !== r.method && (r.method = "next", r.arg = t), r.delegate = null, y) : a : (r.method = "throw", r.arg = new TypeError("iterator result is not an object"), r.delegate = null, y); } function pushTryEntry(t) { var e = { tryLoc: t[0] }; 1 in t && (e.catchLoc = t[1]), 2 in t && (e.finallyLoc = t[2], e.afterLoc = t[3]), this.tryEntries.push(e); } function resetTryEntry(t) { var e = t.completion || {}; e.type = "normal", delete e.arg, t.completion = e; } function Context(t) { this.tryEntries = [{ tryLoc: "root" }], t.forEach(pushTryEntry, this), this.reset(!0); } function values(e) { if (e || "" === e) { var r = e[a]; if (r) return r.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) { var o = -1, i = function next() { for (; ++o < e.length;) if (n.call(e, o)) return next.value = e[o], next.done = !1, next; return next.value = t, next.done = !0, next; }; return i.next = i; } } throw new TypeError(typeof e + " is not iterable"); } return GeneratorFunction.prototype = GeneratorFunctionPrototype, o(g, "constructor", { value: GeneratorFunctionPrototype, configurable: !0 }), o(GeneratorFunctionPrototype, "constructor", { value: GeneratorFunction, configurable: !0 }), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, u, "GeneratorFunction"), e.isGeneratorFunction = function (t) { var e = "function" == typeof t && t.constructor; return !!e && (e === GeneratorFunction || "GeneratorFunction" === (e.displayName || e.name)); }, e.mark = function (t) { return Object.setPrototypeOf ? Object.setPrototypeOf(t, GeneratorFunctionPrototype) : (t.__proto__ = GeneratorFunctionPrototype, define(t, u, "GeneratorFunction")), t.prototype = Object.create(g), t; }, e.awrap = function (t) { return { __await: t }; }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, c, function () { return this; }), e.AsyncIterator = AsyncIterator, e.async = function (t, r, n, o, i) { void 0 === i && (i = Promise); var a = new AsyncIterator(wrap(t, r, n, o), i); return e.isGeneratorFunction(r) ? a : a.next().then(function (t) { return t.done ? t.value : a.next(); }); }, defineIteratorMethods(g), define(g, u, "Generator"), define(g, a, function () { return this; }), define(g, "toString", function () { return "[object Generator]"; }), e.keys = function (t) { var e = Object(t), r = []; for (var n in e) r.push(n); return r.reverse(), function next() { for (; r.length;) { var t = r.pop(); if (t in e) return next.value = t, next.done = !1, next; } return next.done = !0, next; }; }, e.values = values, Context.prototype = { constructor: Context, reset: function reset(e) { if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(resetTryEntry), !e) for (var r in this) "t" === r.charAt(0) && n.call(this, r) && !isNaN(+r.slice(1)) && (this[r] = t); }, stop: function stop() { this.done = !0; var t = this.tryEntries[0].completion; if ("throw" === t.type) throw t.arg; return this.rval; }, dispatchException: function dispatchException(e) { if (this.done) throw e; var r = this; function handle(n, o) { return a.type = "throw", a.arg = e, r.next = n, o && (r.method = "next", r.arg = t), !!o; } for (var o = this.tryEntries.length - 1; o >= 0; --o) { var i = this.tryEntries[o], a = i.completion; if ("root" === i.tryLoc) return handle("end"); if (i.tryLoc <= this.prev) { var c = n.call(i, "catchLoc"), u = n.call(i, "finallyLoc"); if (c && u) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } else if (c) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); } else { if (!u) throw Error("try statement without catch or finally"); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } } } }, abrupt: function abrupt(t, e) { for (var r = this.tryEntries.length - 1; r >= 0; --r) { var o = this.tryEntries[r]; if (o.tryLoc <= this.prev && n.call(o, "finallyLoc") && this.prev < o.finallyLoc) { var i = o; break; } } i && ("break" === t || "continue" === t) && i.tryLoc <= e && e <= i.finallyLoc && (i = null); var a = i ? i.completion : {}; return a.type = t, a.arg = e, i ? (this.method = "next", this.next = i.finallyLoc, y) : this.complete(a); }, complete: function complete(t, e) { if ("throw" === t.type) throw t.arg; return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && e && (this.next = e), y; }, finish: function finish(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.finallyLoc === t) return this.complete(r.completion, r.afterLoc), resetTryEntry(r), y; } }, "catch": function _catch(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.tryLoc === t) { var n = r.completion; if ("throw" === n.type) { var o = n.arg; resetTryEntry(r); } return o; } } throw Error("illegal catch attempt"); }, delegateYield: function delegateYield(e, r, n) { return this.delegate = { iterator: values(e), resultName: r, nextLoc: n }, "next" === this.method && (this.arg = t), y; } }, e; }

  function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t["return"] || t["return"](); } finally { if (u) throw o; } } }; }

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

  (self["webpackChunksokrates_admission_frontend"] = self["webpackChunksokrates_admission_frontend"] || []).push([["src_app_pages_admission_transfer-candidate_transfer-candidate_module_ts"], {
    /***/
    36633:
    /*!*****************************************************************************************************************************************************!*\
      !*** ./src/app/pages/admission/transfer-candidate/re-register-candidate/re-register-candidate-list-add/re-register-candidate-list-add.component.ts ***!
      \*****************************************************************************************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "ReRegisterCandidateListAddComponent": function ReRegisterCandidateListAddComponent() {
          return (
            /* binding */
            _ReRegisterCandidateListAddComponent
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _angular_forms__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(
      /*! @angular/forms */
      93324);
      /* harmony import */


      var _core_data_code__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ../../../../../@core/data/code */
      93605);
      /* harmony import */


      var sweetalert2__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! sweetalert2 */
      3420);
      /* harmony import */


      var sweetalert2__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(sweetalert2__WEBPACK_IMPORTED_MODULE_1__);
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(
      /*! @angular/core */
      42741);
      /* harmony import */


      var _angular_router__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(
      /*! @angular/router */
      29535);
      /* harmony import */


      var _nebular_theme__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(
      /*! @nebular/theme */
      53881);
      /* harmony import */


      var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(
      /*! @ngx-translate/core */
      81633);
      /* harmony import */


      var _core_api_auth_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ../../../../../@core/api/auth.service */
      20586);
      /* harmony import */


      var _core_api_admission_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! ../../../../../@core/api/admission.service */
      78891);
      /* harmony import */


      var _angular_common__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(
      /*! @angular/common */
      16274);
      /* harmony import */


      var _theme_components_select_options_academic_year_academic_year_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! ../../../../../@theme/components/select-options/academic-year/academic-year.component */
      51266);
      /* harmony import */


      var _theme_components_select_options_school_level_and_location_filtered_school_level_and_location_filtered_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! ../../../../../@theme/components/select-options/school-level-and-location-filtered/school-level-and-location-filtered.component */
      23414);
      /* harmony import */


      var _core_components_select_batch_select_batch_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! ../../../../../@core/components/select-batch/select-batch.component */
      35860);
      /* harmony import */


      var _core_components_select_batch_step_select_batch_step_component__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
      /*! ../../../../../@core/components/select-batch-step/select-batch-step.component */
      67408);
      /* harmony import */


      var _ng_icons_core__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(
      /*! @ng-icons/core */
      39734);
      /* harmony import */


      var _theme_components_select_options_year_level_filtered_year_level_filtered_component__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(
      /*! ../../../../../@theme/components/select-options/year-level-filtered/year-level-filtered.component */
      23183);
      /* harmony import */


      var _theme_components_status_loading_status_loading_component__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(
      /*! ../../../../../@theme/components/status-loading/status-loading.component */
      43107);

      function ReRegisterCandidateListAddComponent_nb_alert_0_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "nb-alert", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("closable", false);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"](" ", ctx_r0.error, "\n");
        }
      }

      function ReRegisterCandidateListAddComponent_ng_container_30_Template(rf, ctx) {
        if (rf & 1) {
          var _r7 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](1, "div", 6);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](2, "label", 16);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](4, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](5, "skr-select-year-level-filtered", 24);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("yearLevelChanged", function ReRegisterCandidateListAddComponent_ng_container_30_Template_skr_select_year_level_filtered_yearLevelChanged_5_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r7);

            var ctx_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();

            return ctx_r6.onChangeYearLevel($event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](4, 8, "other.menu_admission.re_register_candidate.add.year_level"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("isDisabled", !ctx_r1.reRegisterForm.get("batch_id").value)("schoolLevelId", ctx_r1.reRegisterForm.get("school_level_id").value)("schoolLocationId", ctx_r1.reRegisterForm.get("school_location_id").value)("batches", ctx_r1.batches)("batchId", ctx_r1.reRegisterForm.get("batch_id").value)("isReadOnly", false)("bypassUserAccess", true);
        }
      }

      function ReRegisterCandidateListAddComponent_ng_container_53_Template(rf, ctx) {
        if (rf & 1) {
          var _r9 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](1, "div", 6);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](2, "label", 16);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](4, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](5, "skr-select-year-level-filtered", 24);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("yearLevelChanged", function ReRegisterCandidateListAddComponent_ng_container_53_Template_skr_select_year_level_filtered_yearLevelChanged_5_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r9);

            var ctx_r8 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();

            return ctx_r8.onChangeYearLevelTarget($event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](4, 8, "other.menu_admission.re_register_candidate.add.year_level"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("isDisabled", !ctx_r2.reRegisterForm.get("batch_id_target").value)("schoolLevelId", ctx_r2.reRegisterForm.get("school_level_id_target").value)("schoolLocationId", ctx_r2.reRegisterForm.get("school_location_id_target").value)("batches", ctx_r2.batchTargets)("batchId", ctx_r2.reRegisterForm.get("batch_id_target").value)("isReadOnly", false)("bypassUserAccess", true);
        }
      }

      function ReRegisterCandidateListAddComponent_ng_container_64_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](1, "nb-alert", 25);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](3, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"]("", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](3, 1, "other.menu_admission.re_register_candidate.add.please_select_current_batch"), "!");
        }
      }

      function ReRegisterCandidateListAddComponent_ng_container_65_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](1, "nb-alert", 25);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](3, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"]("", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](3, 1, "other.menu_admission.re_register_candidate.add.please_select_year_level"), "!");
        }
      }

      function ReRegisterCandidateListAddComponent_ng_container_66_ng_container_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](1, "div");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](2, "skr-status-loading", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var ctx_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("show", ctx_r10.loading.candidates);
        }
      }

      function ReRegisterCandidateListAddComponent_ng_container_66_ng_container_2_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](1, "nb-alert", 25);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](3, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"]("", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](3, 1, "other.menu_admission.re_register_candidate.add.no_candidate_found"), "!");
        }
      }

      function ReRegisterCandidateListAddComponent_ng_container_66_ng_container_3_th_20_ng_container_3_ng_container_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](1, "span", 40);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](2, "nb-icon", 41);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](4, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](5, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var ctx_r18 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"](" ", ctx_r18.reRegisterForm.get("batch_step_target").value === "Registration Payment" ? _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](4, 1, "other.menu_admission.re_register_candidate.add.move_registration_payment_data") : _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](5, 3, "other.menu_admission.re_register_candidate.add.move_final_payment_data"), " ");
        }
      }

      function ReRegisterCandidateListAddComponent_ng_container_66_ng_container_3_th_20_ng_container_3_ng_container_2_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](1, "span", 42);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](2, "nb-icon", 43);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](4, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](4, 1, "other.menu_admission.re_register_candidate.add.registration_payment_amount_mismatch"), " ");
        }
      }

      function ReRegisterCandidateListAddComponent_ng_container_66_ng_container_3_th_20_ng_container_3_ng_container_3_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](1, "span", 42);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](2, "nb-icon", 43);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](4, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](4, 1, "other.menu_admission.re_register_candidate.add.final_payment_amount_exceed"), " ");
        }
      }

      function ReRegisterCandidateListAddComponent_ng_container_66_ng_container_3_th_20_ng_container_3_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](1, ReRegisterCandidateListAddComponent_ng_container_66_ng_container_3_th_20_ng_container_3_ng_container_1_Template, 6, 5, "ng-container", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](2, ReRegisterCandidateListAddComponent_ng_container_66_ng_container_3_th_20_ng_container_3_ng_container_2_Template, 5, 3, "ng-container", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](3, ReRegisterCandidateListAddComponent_ng_container_66_ng_container_3_th_20_ng_container_3_ng_container_3_Template, 5, 3, "ng-container", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var ctx_r15 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", ctx_r15.reRegisterForm.get("batch_step_target").value === "Registration Payment" && +ctx_r15.batch.registration_payment_amount === +ctx_r15.batchTarget.registration_payment_amount || ctx_r15.reRegisterForm.get("batch_step_target").value === "Final Payment" && +ctx_r15.feeAmountBatch <= +ctx_r15.feeAmountBatchTarget);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", +ctx_r15.batch.registration_payment_amount !== +ctx_r15.batchTarget.registration_payment_amount && ctx_r15.reRegisterForm.get("batch_step_target").value === "Registration Payment");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", +ctx_r15.feeAmountBatch > +ctx_r15.feeAmountBatchTarget && ctx_r15.reRegisterForm.get("batch_step_target").value === "Final Payment");
        }
      }

      function ReRegisterCandidateListAddComponent_ng_container_66_ng_container_3_th_20_ng_container_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](1, "span", 44);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](2, "nb-icon", 45);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](4, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](4, 1, "other.menu_admission.re_register_candidate.add.please_select_both_batches"), " ");
        }
      }

      function ReRegisterCandidateListAddComponent_ng_container_66_ng_container_3_th_20_ng_container_5_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](1, "span", 44);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](2, "nb-icon", 45);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](4, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](4, 1, "other.menu_admission.re_register_candidate.add.please_select_both_year_levels"), " ");
        }
      }

      var _c0 = function _c0() {
        return {
          standalone: true
        };
      };

      function ReRegisterCandidateListAddComponent_ng_container_66_ng_container_3_th_20_Template(rf, ctx) {
        if (rf & 1) {
          var _r22 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "th", 36);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](1, "div", 37);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](2, "div", 38);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](3, ReRegisterCandidateListAddComponent_ng_container_66_ng_container_3_th_20_ng_container_3_Template, 4, 3, "ng-container", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](4, ReRegisterCandidateListAddComponent_ng_container_66_ng_container_3_th_20_ng_container_4_Template, 5, 3, "ng-container", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](5, ReRegisterCandidateListAddComponent_ng_container_66_ng_container_3_th_20_ng_container_5_Template, 5, 3, "ng-container", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](6, "div");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](7, "nb-checkbox", 39);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("ngModelChange", function ReRegisterCandidateListAddComponent_ng_container_66_ng_container_3_th_20_Template_nb_checkbox_ngModelChange_7_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r22);

            var ctx_r21 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](3);

            return ctx_r21.toggleAllPaymentData = $event;
          })("ngModelChange", function ReRegisterCandidateListAddComponent_ng_container_66_ng_container_3_th_20_Template_nb_checkbox_ngModelChange_7_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r22);

            var ctx_r23 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](3);

            return ctx_r23.onToggleAllPaymentData($event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](8);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", (ctx_r13.batch && ctx_r13.batch.fee_relation_year_levels.length > 0 && ctx_r13.reRegisterForm.get("year_level_id").value || ctx_r13.batch && ctx_r13.batch.fee_relation_year_levels.length === 0 && ctx_r13.reRegisterForm.get("batch_id").value) && (ctx_r13.batchTarget && ctx_r13.batchTarget.fee_relation_year_levels.length > 0 && ctx_r13.reRegisterForm.get("year_level_id_target").value || ctx_r13.batchTarget && ctx_r13.batchTarget.fee_relation_year_levels.length === 0 && ctx_r13.reRegisterForm.get("batch_id_target").value));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", !ctx_r13.batch || !ctx_r13.batchTarget);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", ctx_r13.batch && ctx_r13.batch.fee_relation_year_levels.length > 0 && !ctx_r13.reRegisterForm.get("year_level_id").value || ctx_r13.batchTarget && ctx_r13.batchTarget.fee_relation_year_levels.length > 0 && !ctx_r13.reRegisterForm.get("year_level_id_target").value);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngModel", ctx_r13.toggleAllPaymentData)("ngModelOptions", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpureFunction0"](9, _c0))("disabled", ctx_r13.submitLoading || !ctx_r13.reRegisterForm.get("batch_step_target").value || !ctx_r13.batch || !ctx_r13.batchTarget || ctx_r13.batch && ctx_r13.batchTarget && +ctx_r13.batch.registration_payment_amount !== +ctx_r13.batchTarget.registration_payment_amount && ctx_r13.reRegisterForm.get("batch_step_target").value === "Registration Payment" || ctx_r13.batch && ctx_r13.batchTarget && +ctx_r13.feeAmountBatch > +ctx_r13.feeAmountBatchTarget && ctx_r13.reRegisterForm.get("batch_step_target").value === "Final Payment" || ctx_r13.batch && ctx_r13.batch.fee_relation_year_levels.length > 0 && !ctx_r13.reRegisterForm.get("year_level_id").value && ctx_r13.batchTarget && ctx_r13.batchTarget.fee_relation_year_levels.length > 0 && !ctx_r13.reRegisterForm.get("year_level_id_target").value || ctx_r13.batch && ctx_r13.batch.fee_relation_year_levels.length === 0 && !ctx_r13.reRegisterForm.get("batch_id").value && ctx_r13.batchTarget && ctx_r13.batchTarget.fee_relation_year_levels.length === 0 && !ctx_r13.reRegisterForm.get("batch_id_target").value);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](9, 7, "other.menu_admission.re_register_candidate.add.toggle_all"), " ");
        }
      }

      function ReRegisterCandidateListAddComponent_ng_container_66_ng_container_3_tr_22_td_9_Template(rf, ctx) {
        if (rf & 1) {
          var _r28 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "td");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](1, "nb-toggle", 47);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("ngModelChange", function ReRegisterCandidateListAddComponent_ng_container_66_ng_container_3_tr_22_td_9_Template_nb_toggle_ngModelChange_1_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r28);

            var candidate_r24 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]().$implicit;

            return candidate_r24.is_payment_data_moved = $event;
          })("ngModelChange", function ReRegisterCandidateListAddComponent_ng_container_66_ng_container_3_tr_22_td_9_Template_nb_toggle_ngModelChange_1_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r28);

            var ctx_r29 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](4);

            return ctx_r29.onCandidatePaymentDataChanged();
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](3, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](4, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var candidate_r24 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]().$implicit;

          var ctx_r25 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("disabled", ctx_r25.submitLoading || !ctx_r25.reRegisterForm.get("batch_step_target").value || !ctx_r25.batch || !ctx_r25.batchTarget || ctx_r25.batch && ctx_r25.batchTarget && +ctx_r25.batch.registration_payment_amount !== +ctx_r25.batchTarget.registration_payment_amount && ctx_r25.reRegisterForm.get("batch_step_target").value === "Registration Payment" || ctx_r25.batch && ctx_r25.batchTarget && +ctx_r25.feeAmountBatch > +ctx_r25.feeAmountBatchTarget && ctx_r25.reRegisterForm.get("batch_step_target").value === "Final Payment" || ctx_r25.batch && ctx_r25.batch.fee_relation_year_levels.length > 0 && !ctx_r25.reRegisterForm.get("year_level_id").value && ctx_r25.batchTarget && ctx_r25.batchTarget.fee_relation_year_levels.length > 0 && !ctx_r25.reRegisterForm.get("year_level_id_target").value || ctx_r25.batch && ctx_r25.batch.fee_relation_year_levels.length === 0 && !ctx_r25.reRegisterForm.get("batch_id").value && ctx_r25.batchTarget && ctx_r25.batchTarget.fee_relation_year_levels.length === 0 && !ctx_r25.reRegisterForm.get("batch_id_target").value)("ngModel", candidate_r24.is_payment_data_moved)("ngModelOptions", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpureFunction0"](8, _c0));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"](" ", candidate_r24.is_payment_data_moved ? _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](3, 4, "main.yes") : _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](4, 6, "main.no"), " ");
        }
      }

      function ReRegisterCandidateListAddComponent_ng_container_66_ng_container_3_tr_22_Template(rf, ctx) {
        if (rf & 1) {
          var _r32 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "tr");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](1, "td");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](2, "nb-checkbox", 46);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("ngModelChange", function ReRegisterCandidateListAddComponent_ng_container_66_ng_container_3_tr_22_Template_nb_checkbox_ngModelChange_2_listener($event) {
            var restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r32);

            var candidate_r24 = restoredCtx.$implicit;
            return candidate_r24.selected = $event;
          })("ngModelChange", function ReRegisterCandidateListAddComponent_ng_container_66_ng_container_3_tr_22_Template_nb_checkbox_ngModelChange_2_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r32);

            var ctx_r33 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](3);

            return ctx_r33.onCandidateSelectionChanged();
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](3, "td");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](5, "td");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](6);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](7, "td");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](8);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](9, ReRegisterCandidateListAddComponent_ng_container_66_ng_container_3_tr_22_td_9_Template, 5, 9, "td", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var candidate_r24 = ctx.$implicit;

          var ctx_r14 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpropertyInterpolate1"]("name", "candidate_", candidate_r24.id, "");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngModel", candidate_r24.selected)("disabled", ctx_r14.submitLoading);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](candidate_r24.candidate_name);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](candidate_r24.form_number);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](candidate_r24.formatted_status);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", ctx_r14.reRegisterForm.get("batch_step_target").value === "Registration Payment" || ctx_r14.reRegisterForm.get("batch_step_target").value === "Final Payment");
        }
      }

      function ReRegisterCandidateListAddComponent_ng_container_66_ng_container_3_Template(rf, ctx) {
        if (rf & 1) {
          var _r35 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](1, "table", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](2, "thead");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](3, "tr");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](4, "th", 28);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](5, "div", 29);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](6, "span", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](7);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](8, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](10, "nb-checkbox", 31);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("ngModelChange", function ReRegisterCandidateListAddComponent_ng_container_66_ng_container_3_Template_nb_checkbox_ngModelChange_10_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r35);

            var ctx_r34 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](2);

            return ctx_r34.selectAllCandidates = $event;
          })("ngModelChange", function ReRegisterCandidateListAddComponent_ng_container_66_ng_container_3_Template_nb_checkbox_ngModelChange_10_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r35);

            var ctx_r36 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](2);

            return ctx_r36.onSelectAllCandidates($event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](11, "th");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](12);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](13, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](14, "th", 32);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](15);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](16, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](17, "th", 33);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](18);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](19, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](20, ReRegisterCandidateListAddComponent_ng_container_66_ng_container_3_th_20_Template, 10, 10, "th", 34);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](21, "tbody");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](22, ReRegisterCandidateListAddComponent_ng_container_66_ng_container_3_tr_22_Template, 10, 7, "tr", 35);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var ctx_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](7);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate2"]("", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](8, 10, "main.select"), " ", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](9, 12, "main.all"), "");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngModel", ctx_r12.selectAllCandidates)("ngModelOptions", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpureFunction0"](20, _c0))("disabled", ctx_r12.submitLoading);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](13, 14, "other.menu_admission.re_register_candidate.add.candidate_name"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](16, 16, "other.menu_admission.re_register_candidate.add.form_number"), " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](19, 18, "other.menu_admission.re_register_candidate.add.last_status"), " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", ctx_r12.reRegisterForm.get("batch_step_target").value === "Registration Payment" || ctx_r12.reRegisterForm.get("batch_step_target").value === "Final Payment");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngForOf", ctx_r12.candidateList);
        }
      }

      function ReRegisterCandidateListAddComponent_ng_container_66_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](1, ReRegisterCandidateListAddComponent_ng_container_66_ng_container_1_Template, 3, 1, "ng-container", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](2, ReRegisterCandidateListAddComponent_ng_container_66_ng_container_2_Template, 4, 3, "ng-container", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](3, ReRegisterCandidateListAddComponent_ng_container_66_ng_container_3_Template, 23, 21, "ng-container", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var ctx_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", ctx_r5.loading.candidates);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", !ctx_r5.loading.candidates && ctx_r5.candidateList.length === 0);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", !ctx_r5.loading.candidates && ctx_r5.candidateList.length > 0);
        }
      }

      var _ReRegisterCandidateListAddComponent = /*#__PURE__*/function () {
        function _ReRegisterCandidateListAddComponent(ref, router, toastr, translate, authService, admissionService) {
          _classCallCheck(this, _ReRegisterCandidateListAddComponent);

          this.ref = ref;
          this.router = router;
          this.toastr = toastr;
          this.translate = translate;
          this.authService = authService;
          this.admissionService = admissionService;
          this.error = null;
          this.candidateList = [];
          this.item = null;
          this.selected = [];
          this.students = [];
          this.destinations = [];
          this.submitLoading = false;
          this.toggleAllPaymentData = false;
          this.selectAllCandidates = false;
          this.batch = null;
          this.batchTarget = null;
          this.batchFirstStep = null;
          this.batches = [];
          this.batchTargets = [];
          this.feeRelationsAll = [];
          this.feeRelationsBatch = [];
          this.feeRelationsBatchTarget = [];
          this.feeAmountBatch = 0;
          this.feeAmountBatchTarget = 0;
          this.loading = {
            batch_steps: false,
            candidates: false,
            validate_payment_data: false
          };
          this.subscriber = {
            batchSteps: null,
            validatePaymentData: null
          };
        }

        return _createClass(_ReRegisterCandidateListAddComponent, [{
          key: "ngOnInit",
          value: function ngOnInit() {
            this.loading.batch_steps = false;
            this.loading.candidates = false;
            this.submitLoading = false;
            this.initReRegisterForm();
          }
        }, {
          key: "initReRegisterForm",
          value: function initReRegisterForm() {
            this.reRegisterForm = new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormGroup({
              academic_year: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_11__.Validators.required),
              academic_year_target: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_11__.Validators.required),
              school_level_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_11__.Validators.required),
              school_level_id_target: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_11__.Validators.required),
              school_location_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_11__.Validators.required),
              school_location_id_target: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_11__.Validators.required),
              batch_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_11__.Validators.required),
              batch_id_target: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_11__.Validators.required),
              batch_step_target: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_11__.Validators.required),
              year_level_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null),
              year_level_id_target: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_11__.Validators.required)
            });
            this.ref.detectChanges();
          }
        }, {
          key: "ngOnChanges",
          value: function ngOnChanges(changes) {}
        }, {
          key: "onSubmit",
          value: function onSubmit() {
            var _this = this;

            this.translate.get(['other.menu_admission.waiting_list.add.add_candidate_confirm_title', 'other.menu_admission.waiting_list.add.add_candidate_confirm_text', 'other.menu_admission.waiting_list.add.yes', 'other.menu_admission.waiting_list.add.cancel', 'other.menu_admission.waiting_list.add.add_candidate_success_title', 'other.menu_admission.waiting_list.add.add_candidate_success_text', 'other.menu_admission.waiting_list.add.add_candidate_error_title', 'other.menu_admission.waiting_list.add.error_text', 'other.menu_admission.waiting_list.add.error']).subscribe(function (translations) {
              sweetalert2__WEBPACK_IMPORTED_MODULE_1___default().fire({
                title: translations['other.menu_admission.waiting_list.add.add_candidate_confirm_title'],
                text: translations['other.menu_admission.waiting_list.add.add_candidate_confirm_text'],
                icon: 'warning',
                showCancelButton: true,
                confirmButtonColor: '#3085d6',
                cancelButtonColor: '#d33',
                confirmButtonText: translations['other.menu_admission.waiting_list.add.yes'],
                cancelButtonText: translations['other.menu_admission.waiting_list.add.cancel'],
                reverseButtons: true
              }).then(function (result) {
                if (result.isConfirmed) {
                  // this.postponeCandidate();
                  _this.reRegisterCandidate();
                }
              });
            });
          }
        }, {
          key: "onChangeAcademicYear",
          value: function onChangeAcademicYear(item) {
            this.candidateList = [];
            this.reRegisterForm.controls['academic_year'].markAsTouched();
            this.reRegisterForm.controls['academic_year'].setValue(item ? item.academic_year_val : null);
            this.reRegisterForm.controls['school_location_id'].setValue(null);
            this.reRegisterForm.controls['school_level_id'].setValue(null);
            this.reRegisterForm.controls['batch_id'].setValue(null);
            this.item = null;
            this.ref.detectChanges();
          }
        }, {
          key: "onChangeAcademicYearTarget",
          value: function onChangeAcademicYearTarget(item) {
            this.reRegisterForm.controls['academic_year_target'].markAsTouched();
            this.reRegisterForm.controls['academic_year_target'].setValue(item ? item.academic_year_val : null);
            this.reRegisterForm.controls['school_location_id_target'].setValue(null);
            this.reRegisterForm.controls['school_level_id_target'].setValue(null);
            this.reRegisterForm.controls['batch_id_target'].setValue(null);
            this.reRegisterForm.controls['year_level_id_target'].setValue(null);
            this.reRegisterForm.controls['batch_step_target'].setValue(null);
            this.item = null;
            this.ref.detectChanges();
          }
        }, {
          key: "onChangeSchoolLevelAndLocation",
          value: function onChangeSchoolLevelAndLocation(item) {
            this.candidateList = [];
            this.reRegisterForm.controls['school_location_id'].markAsTouched();
            this.reRegisterForm.controls['school_location_id'].setValue(item ? +item.school_location_id : null);
            this.reRegisterForm.controls['school_level_id'].markAsTouched();
            this.reRegisterForm.controls['school_level_id'].setValue(item ? +item.school_level_id : null);
            this.destinations = [];
            this.students = [];
            this.candidateList = [];
            this.selected = [];
            this.item = null;
            this.ref.detectChanges();
          }
        }, {
          key: "onChangeSchoolLevelAndLocationTarget",
          value: function onChangeSchoolLevelAndLocationTarget(item) {
            this.reRegisterForm.controls['school_level_id_target'].markAsTouched();
            this.reRegisterForm.controls['school_level_id_target'].setValue(item ? +item.school_level_id : null);
            this.reRegisterForm.controls['school_location_id_target'].markAsTouched();
            this.reRegisterForm.controls['school_location_id_target'].setValue(item ? +item.school_location_id : null);
            this.reRegisterForm.controls['batch_id_target'].setValue(null);
            this.reRegisterForm.controls['year_level_id_target'].setValue(null);
            this.reRegisterForm.controls['batch_step_target'].setValue(null);
            this.destinations = [];
            this.students = [];
            this.selected = [];
            this.item = null;
            this.ref.detectChanges();
          }
        }, {
          key: "onChangeBatch",
          value: function onChangeBatch(item) {
            var _this2 = this;

            this.reRegisterForm.controls['batch_id'].setValue(item ? +item.batch_id : null);
            this.batch = item;
            this.batchFirstStep = null;
            this.candidateList = [];

            if (item) {
              this.getBatchSteps();

              if (this.batchTarget && this.batch) {
                this.getFeeRelationsByBatches();
              }

              this.updateCandidatePaymentDataMoved();

              if (item.fee_relation_year_levels.length === 0) {
                this.loading.candidates = true;
                this.reRegisterForm.controls['year_level_id'].setValue(null);
                this.reRegisterForm.controls['year_level_id'].clearValidators();
                this.ref.detectChanges();
                this.admissionService.getReRegisterCancelledCandidateList(this.reRegisterForm.value).subscribe(function (res) {
                  if (res.status) {
                    _this2.candidateList = (res.data || []).map(function (candidate) {
                      return Object.assign(Object.assign({}, candidate), {
                        formatted_status: _this2.formatStatus(candidate.current_status),
                        is_payment_data_moved: _this2.getDefaultPaymentDataMovedValue()
                      });
                    });

                    _this2.updateToggleAllStatus();

                    _this2.updateSelectAllStatus();
                  } else {
                    _this2.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);

                    _this2.candidateList = [];
                  }

                  _this2.loading.candidates = false;

                  _this2.ref.detectChanges();
                }, function (error) {
                  _this2.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);

                  _this2.loading.candidates = false;

                  _this2.ref.detectChanges();
                });
              } else {
                this.reRegisterForm.controls['year_level_id'].setValidators(_angular_forms__WEBPACK_IMPORTED_MODULE_11__.Validators.required);
                this.reRegisterForm.controls['year_level_id'].setValue(null);
              }
            }
          }
        }, {
          key: "onChangeBatchTarget",
          value: function onChangeBatchTarget(item) {
            this.reRegisterForm.controls['batch_id_target'].setValue(item ? +item.batch_id : null);
            this.batchTarget = item;

            if (this.batchTarget && this.batch) {
              this.getFeeRelationsByBatches();
            }

            if (item.fee_relation_year_levels.length === 0) {
              this.reRegisterForm.controls['year_level_id_target'].setValue(null);
              this.reRegisterForm.controls['year_level_id_target'].clearValidators();
              this.ref.detectChanges();
            } else {
              this.reRegisterForm.controls['year_level_id_target'].setValidators(_angular_forms__WEBPACK_IMPORTED_MODULE_11__.Validators.required);
              this.reRegisterForm.controls['year_level_id_target'].setValue(null);
            }

            this.reRegisterForm.controls['year_level_id_target'].setValue(null);
            this.reRegisterForm.controls['batch_step_target'].setValue(null);
            this.updateCandidatePaymentDataMoved();
          }
        }, {
          key: "onChangeYearLevel",
          value: function onChangeYearLevel(item) {
            var _this3 = this;

            this.reRegisterForm.controls['year_level_id'].markAsTouched();
            this.reRegisterForm.controls['year_level_id'].setValue(item ? item.year_level_id : null);

            if (item) {
              this.loading.candidates = true;
              this.ref.detectChanges();
              this.filterFeeRelations();
              this.admissionService.getReRegisterCancelledCandidateList(this.reRegisterForm.value).subscribe(function (res) {
                if (res.status) {
                  _this3.candidateList = (res.data || []).map(function (candidate) {
                    return Object.assign(Object.assign({}, candidate), {
                      formatted_status: _this3.formatStatus(candidate.current_status),
                      is_payment_data_moved: _this3.getDefaultPaymentDataMovedValue()
                    });
                  });

                  _this3.updateToggleAllStatus();

                  _this3.updateSelectAllStatus();
                } else {
                  _this3.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);

                  _this3.candidateList = [];
                }

                _this3.loading.candidates = false;

                _this3.ref.detectChanges();
              }, function (error) {
                _this3.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);

                _this3.loading.candidates = false;

                _this3.ref.detectChanges();
              });
            }
          }
        }, {
          key: "onChangeYearLevelTarget",
          value: function onChangeYearLevelTarget(item) {
            this.reRegisterForm.controls['year_level_id_target'].markAsTouched();
            this.reRegisterForm.controls['year_level_id_target'].setValue(item ? item.year_level_id : null);

            if (item) {
              this.filterFeeRelations();
            }

            this.updateCandidatePaymentDataMoved();
          }
        }, {
          key: "onChangeBatchStepTarget",
          value: function onChangeBatchStepTarget(item) {
            this.reRegisterForm.controls['batch_step_target'].setValue(item ? item : null);
            this.updateCandidatePaymentDataMoved();
          }
        }, {
          key: "formatStatus",
          value: function formatStatus(status) {
            if (!status) return '';
            return status.split('_').map(function (word) {
              return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
            }).join(' ');
          }
        }, {
          key: "getBatchSteps",
          value: function getBatchSteps() {
            var _this4 = this;

            if (this.subscriber.batchSteps) {
              this.subscriber.batchSteps.unsubscribe();
            }

            this.loading.batch_steps = true;
            this.subscriber.batchSteps = this.admissionService.batchSteps({
              academic_year: this.reRegisterForm.get('academic_year').value,
              school_location_id: this.reRegisterForm.get('school_location_id').value,
              school_level_id: this.reRegisterForm.get('school_level_id').value,
              batch_id: this.reRegisterForm.get('batch_id').value
            }).subscribe(function (res) {
              if (res.status) {
                _this4.batchFirstStep = res.data[0];
              } else {
                _this4.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
              }

              _this4.loading.batch_steps = false;

              _this4.ref.detectChanges();
            }, function (err) {
              _this4.loading.batch_steps = false;

              _this4.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);

              _this4.ref.detectChanges();
            });
          }
        }, {
          key: "reRegisterCandidate",
          value: function reRegisterCandidate() {
            var _this5 = this;

            this.submitLoading = true;
            this.ref.detectChanges();

            try {
              var selectedCandidates = this.candidateList.filter(function (candidate) {
                return candidate.selected === true;
              });
              var submittedData = {
                candidates: selectedCandidates.map(function (candidate) {
                  return {
                    candidate_id: candidate.candidate_id,
                    is_payment_data_moved: candidate.is_payment_data_moved !== undefined ? candidate.is_payment_data_moved : false
                  };
                }),
                filters: this.reRegisterForm.value
              };
              this.admissionService.reRegisterCandidates(submittedData).subscribe(function (res) {
                if (res.status) {
                  _this5.toastr.success(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.success.success);

                  _this5.submitLoading = false;

                  _this5.ref.detectChanges();

                  _this5.router.navigate(['/pages/admission/re-register-candidate']);
                } else {
                  _this5.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);

                  _this5.submitLoading = false;

                  _this5.ref.detectChanges();
                }
              }, function (error) {
                _this5.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);

                _this5.submitLoading = false;

                _this5.ref.detectChanges();
              });
            } catch (error) {
              this.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
              this.submitLoading = false;
              this.ref.detectChanges();
            }
          }
        }, {
          key: "isSubmitButtonEnabled",
          get: function get() {
            var batchTargetControl = this.reRegisterForm.get('batch_id_target');
            var batchTargetSelected = (batchTargetControl === null || batchTargetControl === void 0 ? void 0 : batchTargetControl.value) != null;
            var atLeastOneCandidateSelected = this.candidateList.some(function (candidate) {
              return candidate.selected;
            });
            return batchTargetSelected && atLeastOneCandidateSelected && !this.submitLoading;
          }
        }, {
          key: "onGetBatches",
          value: function onGetBatches(batches) {
            if (this.batches.length === 0) {
              this.batches = batches;
            }

            this.ref.detectChanges();
          }
        }, {
          key: "onGetBatchTargets",
          value: function onGetBatchTargets(batchTargets) {
            if (this.batchTargets.length === 0) {
              this.batchTargets = batchTargets;
            }

            this.ref.detectChanges();
          }
        }, {
          key: "getFeeRelationsByBatches",
          value: function getFeeRelationsByBatches() {
            var _this6 = this;

            if (this.subscriber.validatePaymentData) {
              this.subscriber.validatePaymentData.unsubscribe();
            }

            this.loading.validate_payment_data = true;
            this.subscriber.validatePaymentData = this.admissionService.batchesFeeRelations({
              ids: [this.batch.batch_id, this.batchTarget.batch_id]
            }).subscribe(function (res) {
              if (res.status) {
                _this6.feeRelationsAll = res.data;

                _this6.filterFeeRelations();
              } else {
                _this6.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
              }

              _this6.loading.validate_payment_data = false;

              _this6.ref.detectChanges();
            }, function (err) {
              _this6.loading.validate_payment_data = false;

              _this6.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);

              _this6.ref.detectChanges();
            });
          }
        }, {
          key: "filterFeeRelations",
          value: function filterFeeRelations() {
            var _this7 = this;

            this.feeRelationsBatch = [];
            this.feeRelationsBatchTarget = [];
            this.feeAmountBatch = 0;
            this.feeAmountBatchTarget = 0;

            if (this.batch) {
              if (this.batch.fee_relation_year_levels.length > 0 && this.reRegisterForm.get('year_level_id').value) {
                this.feeRelationsBatch = this.feeRelationsAll.filter(function (item) {
                  return +item.batch_id === +_this7.batch.batch_id && +item.year_level_id === +_this7.reRegisterForm.get('year_level_id').value && item.fee_name !== 'Registration Form';
                });
                this.feeAmountBatch = this.feeRelationsBatch.reduce(function (acc, item) {
                  return acc + +item.fee_amount;
                }, 0);
              } else if (this.batch && this.batch.fee_relation_year_levels.length === 0 && this.reRegisterForm.get('batch_id').value) {
                this.feeRelationsBatch = this.feeRelationsAll.filter(function (item) {
                  return +item.batch_id === +_this7.batch.batch_id && item.fee_name !== 'Registration Form';
                });
                this.feeAmountBatch = this.feeRelationsBatch.reduce(function (acc, item) {
                  return acc + +item.fee_amount;
                }, 0);
              }
            }

            if (this.batchTarget) {
              if (this.batchTarget.fee_relation_year_levels.length > 0 && this.reRegisterForm.get('year_level_id_target').value) {
                this.feeRelationsBatchTarget = this.feeRelationsAll.filter(function (item) {
                  return +item.batch_id === +_this7.batchTarget.batch_id && +item.year_level_id === +_this7.reRegisterForm.get('year_level_id_target').value && item.fee_name !== 'Registration Form';
                });
                this.feeAmountBatchTarget = this.feeRelationsBatchTarget.reduce(function (acc, item) {
                  return acc + +item.fee_amount;
                }, 0);
              } else if (this.batchTarget && this.batchTarget.fee_relation_year_levels.length === 0 && this.reRegisterForm.get('batch_id_target').value) {
                this.feeRelationsBatchTarget = this.feeRelationsAll.filter(function (item) {
                  return +item.batch_id === +_this7.batchTarget.batch_id && item.fee_name !== 'Registration Form';
                });
                this.feeAmountBatchTarget = this.feeRelationsBatchTarget.reduce(function (acc, item) {
                  return acc + +item.fee_amount;
                }, 0);
              }
            }
          }
        }, {
          key: "getDefaultPaymentDataMovedValue",
          value: function getDefaultPaymentDataMovedValue() {
            var stepTarget = this.reRegisterForm.get('batch_step_target').value;

            if (!stepTarget) {
              return false;
            }

            var isPaymentStep = stepTarget === 'Registration Payment' || stepTarget === 'Final Payment';
            return isPaymentStep;
          }
        }, {
          key: "updateCandidatePaymentDataMoved",
          value: function updateCandidatePaymentDataMoved() {
            var defaultValue = this.getDefaultPaymentDataMovedValue();
            this.candidateList.forEach(function (candidate) {
              candidate.is_payment_data_moved = defaultValue;
            });
            this.updateToggleAllStatus();
            this.ref.detectChanges();
          }
        }, {
          key: "onToggleAllPaymentData",
          value: function onToggleAllPaymentData(value) {
            this.candidateList.forEach(function (candidate) {
              candidate.is_payment_data_moved = value;
            });
            this.ref.detectChanges();
          }
        }, {
          key: "onCandidatePaymentDataChanged",
          value: function onCandidatePaymentDataChanged() {
            this.updateToggleAllStatus();
          }
        }, {
          key: "updateToggleAllStatus",
          value: function updateToggleAllStatus() {
            if (this.candidateList.length === 0) {
              this.toggleAllPaymentData = false;
              return;
            } // Checkbox "Toggle All" hanya checked jika SEMUA kandidat ter-toggle (true)
            // Jika ada minimal 1 kandidat yang false, maka checkbox menjadi false


            var allTrue = this.candidateList.every(function (candidate) {
              return candidate.is_payment_data_moved === true;
            });
            this.toggleAllPaymentData = allTrue;
          }
        }, {
          key: "onSelectAllCandidates",
          value: function onSelectAllCandidates(value) {
            this.candidateList.forEach(function (candidate) {
              candidate.selected = value;
            });
            this.ref.detectChanges();
          }
        }, {
          key: "onCandidateSelectionChanged",
          value: function onCandidateSelectionChanged() {
            this.updateSelectAllStatus();
          }
        }, {
          key: "updateSelectAllStatus",
          value: function updateSelectAllStatus() {
            if (this.candidateList.length === 0) {
              this.selectAllCandidates = false;
              return;
            } // Checkbox "Select All" hanya checked jika SEMUA kandidat ter-select (true)
            // Jika ada minimal 1 kandidat yang false, maka checkbox menjadi false


            var allSelected = this.candidateList.every(function (candidate) {
              return candidate.selected === true;
            });
            this.selectAllCandidates = allSelected;
          }
        }]);
      }();

      _ReRegisterCandidateListAddComponent.ɵfac = function ReRegisterCandidateListAddComponent_Factory(t) {
        return new (t || _ReRegisterCandidateListAddComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_10__.ChangeDetectorRef), _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_12__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_13__.NbToastrService), _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdirectiveInject"](_ngx_translate_core__WEBPACK_IMPORTED_MODULE_14__.TranslateService), _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdirectiveInject"](_core_api_auth_service__WEBPACK_IMPORTED_MODULE_2__.AuthService), _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdirectiveInject"](_core_api_admission_service__WEBPACK_IMPORTED_MODULE_3__.AdmissionService));
      };

      _ReRegisterCandidateListAddComponent.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdefineComponent"]({
        type: _ReRegisterCandidateListAddComponent,
        selectors: [["skr-re-register-candidate-list-add"]],
        features: [_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵNgOnChangesFeature"]],
        decls: 72,
        vars: 77,
        consts: [["status", "danger", 3, "closable", 4, "ngIf"], [3, "ngSubmit"], [1, "row"], [1, "col-md-6"], [1, "form-group", 2, "border-bottom", "1px solid #e4e9f2"], [1, "text-uppercase"], [1, "form-group"], ["for", "academicYear", 1, "label"], [3, "usingLocalStorage", "academicYearChanged"], ["for", "schoolLocation", 1, "label"], [3, "academicYear", "isDisabled", "usingLocalStorage", "schoolLevelAndLocationChanged"], ["for", "batchName", 1, "label"], [3, "academicYear", "schoolLocationId", "schoolLevelId", "isDisabled", "placeholder", "isUsedForRead", "batchChanged", "batches"], [4, "ngIf"], ["for", "academicYearTarget", 1, "label"], ["for", "schoolLocationTarget", 1, "label"], ["for", "batchTargetName", 1, "label"], [3, "academicYear", "isDisabled", "schoolLevelId", "schoolLocationId", "placeholder", "isUsedForRead", "batchChanged", "batches"], [3, "academicYear", "schoolLocationId", "schoolLevelId", "batchId", "stepName", "isDisabled", "placeholder", "batchStepChanged"], ["for", "candidateTable", 1, "label"], [1, "text-right"], ["nbButton", "", "status", "success", "type", "button", 3, "nbSpinner", "disabled", "click"], ["name", "heroExclamationCircle", 1, "mr-2"], ["status", "danger", 3, "closable"], [3, "isDisabled", "schoolLevelId", "schoolLocationId", "batches", "batchId", "isReadOnly", "bypassUserAccess", "yearLevelChanged"], ["status", "warning"], [1, "mt-3", 3, "show"], ["id", "candidateTable", 1, "table", "table-bordered", "table-striped"], [2, "width", "80px"], [1, "d-flex", "flex-column", "align-items-center"], [1, "mb-1"], [3, "ngModel", "ngModelOptions", "disabled", "ngModelChange"], [2, "width", "150px"], [2, "width", "120px"], ["style", "width: 40%", 4, "ngIf"], [4, "ngFor", "ngForOf"], [2, "width", "40%"], [1, "d-flex", "flex-column"], [1, "validation-info", "mb-2"], [1, "", 3, "ngModel", "ngModelOptions", "disabled", "ngModelChange"], [1, "text-success", "d-block", "mb-1"], ["icon", "checkmark-circle-2-outline", "pack", "eva"], [1, "text-danger", "d-block", "mb-1"], ["icon", "alert-circle-outline", "pack", "eva"], [1, "text-warning", "d-block", "mb-1"], ["icon", "alert-triangle-outline", "pack", "eva"], [3, "ngModel", "name", "disabled", "ngModelChange"], [3, "disabled", "ngModel", "ngModelOptions", "ngModelChange"]],
        template: function ReRegisterCandidateListAddComponent_Template(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](0, ReRegisterCandidateListAddComponent_nb_alert_0_Template, 2, 2, "nb-alert", 0);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](1, "nb-card");

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](2, "nb-card-header");

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](3);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](4, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](5, "nb-card-body");

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](6, "form", 1);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("ngSubmit", function ReRegisterCandidateListAddComponent_Template_form_ngSubmit_6_listener() {
              return ctx.onSubmit();
            });

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](7, "div", 2);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](8, "div", 3);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](9, "div", 4);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](10, "h6");

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](11, "span", 5);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](12);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](13, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](14, "div", 6);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](15, "label", 7);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](16);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](17, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](18, "skr-select-academic-year", 8);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("academicYearChanged", function ReRegisterCandidateListAddComponent_Template_skr_select_academic_year_academicYearChanged_18_listener($event) {
              return ctx.onChangeAcademicYear($event);
            });

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](19, "div", 6);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](20, "label", 9);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](21);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](22, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](23, "skr-select-school-level-and-location-filtered", 10);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("schoolLevelAndLocationChanged", function ReRegisterCandidateListAddComponent_Template_skr_select_school_level_and_location_filtered_schoolLevelAndLocationChanged_23_listener($event) {
              return ctx.onChangeSchoolLevelAndLocation($event);
            });

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](24, "div", 6);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](25, "label", 11);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](26);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](27, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](28, "skr-select-batch", 12);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("batchChanged", function ReRegisterCandidateListAddComponent_Template_skr_select_batch_batchChanged_28_listener($event) {
              return ctx.onChangeBatch($event);
            })("batches", function ReRegisterCandidateListAddComponent_Template_skr_select_batch_batches_28_listener($event) {
              return ctx.onGetBatches($event);
            });

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](29, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](30, ReRegisterCandidateListAddComponent_ng_container_30_Template, 6, 10, "ng-container", 13);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](31, "div", 3);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](32, "div", 4);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](33, "h6");

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](34, "span", 5);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](35);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](36, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](37, "div", 6);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](38, "label", 14);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](39);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](40, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](41, "skr-select-academic-year", 8);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("academicYearChanged", function ReRegisterCandidateListAddComponent_Template_skr_select_academic_year_academicYearChanged_41_listener($event) {
              return ctx.onChangeAcademicYearTarget($event);
            });

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](42, "div", 6);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](43, "label", 15);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](44);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](45, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](46, "skr-select-school-level-and-location-filtered", 10);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("schoolLevelAndLocationChanged", function ReRegisterCandidateListAddComponent_Template_skr_select_school_level_and_location_filtered_schoolLevelAndLocationChanged_46_listener($event) {
              return ctx.onChangeSchoolLevelAndLocationTarget($event);
            });

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](47, "div", 6);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](48, "label", 16);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](49);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](50, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](51, "skr-select-batch", 17);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("batchChanged", function ReRegisterCandidateListAddComponent_Template_skr_select_batch_batchChanged_51_listener($event) {
              return ctx.onChangeBatchTarget($event);
            })("batches", function ReRegisterCandidateListAddComponent_Template_skr_select_batch_batches_51_listener($event) {
              return ctx.onGetBatchTargets($event);
            });

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](52, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](53, ReRegisterCandidateListAddComponent_ng_container_53_Template, 6, 10, "ng-container", 13);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](54, "div", 6);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](55, "label", 16);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](56);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](57, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](58, "skr-select-batch-step", 18);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("batchStepChanged", function ReRegisterCandidateListAddComponent_Template_skr_select_batch_step_batchStepChanged_58_listener($event) {
              return ctx.onChangeBatchStepTarget($event);
            });

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](59, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](60, "div", 6);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](61, "label", 19);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](62);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](63, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](64, ReRegisterCandidateListAddComponent_ng_container_64_Template, 4, 3, "ng-container", 13);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](65, ReRegisterCandidateListAddComponent_ng_container_65_Template, 4, 3, "ng-container", 13);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](66, ReRegisterCandidateListAddComponent_ng_container_66_Template, 4, 3, "ng-container", 13);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](67, "div", 20);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](68, "button", 21);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("click", function ReRegisterCandidateListAddComponent_Template_button_click_68_listener() {
              return ctx.onSubmit();
            });

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](69, "ng-icon", 22);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](70);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](71, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
          }

          if (rf & 2) {
            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", ctx.error);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](4, 47, "other.menu_admission.re_register_candidate.add_re_register_candidate"), " ");

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](9);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](13, 49, "other.menu_admission.re_register_candidate.add.current_batch"));

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](4);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](17, 51, "other.menu_admission.re_register_candidate.add.academic_year"));

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("usingLocalStorage", false);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](22, 53, "other.menu_admission.re_register_candidate.add.school_location"));

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("academicYear", ctx.reRegisterForm.get("academic_year").value)("isDisabled", !ctx.reRegisterForm.get("academic_year").value)("usingLocalStorage", false);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](27, 55, "other.menu_admission.re_register_candidate.add.batch"));

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("academicYear", ctx.reRegisterForm.get("academic_year").value)("schoolLocationId", ctx.reRegisterForm.get("school_location_id").value)("schoolLevelId", ctx.reRegisterForm.get("school_level_id").value)("isDisabled", !ctx.reRegisterForm.get("school_location_id").value)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](29, 57, "other.menu_admission.test_schedule.add.all_registration_batch"))("isUsedForRead", true);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", ctx.batch && ctx.batch.fee_relation_year_levels.length > 0);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](5);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](36, 59, "other.menu_admission.re_register_candidate.add.target_batch"));

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](4);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](40, 61, "other.menu_admission.re_register_candidate.add.academic_year"));

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("usingLocalStorage", false);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](45, 63, "other.menu_admission.re_register_candidate.add.school_location"));

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("academicYear", ctx.reRegisterForm.get("academic_year_target").value)("isDisabled", !ctx.reRegisterForm.get("academic_year_target").value)("usingLocalStorage", false);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](50, 65, "other.menu_admission.re_register_candidate.add.batch"));

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("academicYear", ctx.reRegisterForm.get("academic_year_target").value)("isDisabled", !ctx.reRegisterForm.get("school_location_id_target").value)("schoolLevelId", ctx.reRegisterForm.get("school_level_id_target").value)("schoolLocationId", ctx.reRegisterForm.get("school_location_id_target").value)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](52, 67, "other.menu_admission.test_schedule.add.all_registration_batch"))("isUsedForRead", true);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", ctx.batchTarget && ctx.batchTarget.fee_relation_year_levels.length > 0);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](57, 69, "other.menu_admission.re_register_candidate.add.step"));

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("academicYear", ctx.reRegisterForm.get("academic_year_target").value)("schoolLocationId", ctx.reRegisterForm.get("school_location_id_target").value)("schoolLevelId", ctx.reRegisterForm.get("school_level_id_target").value)("batchId", ctx.reRegisterForm.get("batch_id_target").value)("stepName", ctx.batchFirstStep)("isDisabled", !ctx.reRegisterForm.get("batch_id_target").value)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](59, 71, "other.menu_admission.re_register_candidate.add.all_registration_batch_steps"));

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](4);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](63, 73, "other.menu_admission.re_register_candidate.add.candidate_name"));

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", !ctx.reRegisterForm.get("batch_id").value);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", ctx.reRegisterForm.get("batch_id").value && ctx.batch.fee_relation_year_levels.length > 0 && !ctx.reRegisterForm.get("year_level_id").value);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", ctx.reRegisterForm.get("batch_id").value && (ctx.batch.fee_relation_year_levels.length === 0 || ctx.batch.fee_relation_year_levels.length > 0 && ctx.reRegisterForm.get("year_level_id").value));

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("nbSpinner", ctx.submitLoading)("disabled", ctx.submitLoading || !ctx.isSubmitButtonEnabled);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](71, 75, "main.submit"), " ");
          }
        },
        directives: [_angular_common__WEBPACK_IMPORTED_MODULE_15__.NgIf, _nebular_theme__WEBPACK_IMPORTED_MODULE_13__.NbCardComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_13__.NbCardHeaderComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_13__.NbCardBodyComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_11__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_11__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_11__.NgForm, _theme_components_select_options_academic_year_academic_year_component__WEBPACK_IMPORTED_MODULE_4__.AcademicYearComponent, _theme_components_select_options_school_level_and_location_filtered_school_level_and_location_filtered_component__WEBPACK_IMPORTED_MODULE_5__.SchoolLevelAndLocationFilteredComponent, _core_components_select_batch_select_batch_component__WEBPACK_IMPORTED_MODULE_6__.SelectBatchComponent, _core_components_select_batch_step_select_batch_step_component__WEBPACK_IMPORTED_MODULE_7__.SelectBatchStepComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_13__.NbButtonComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_13__.NbSpinnerDirective, _ng_icons_core__WEBPACK_IMPORTED_MODULE_16__.IconComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_13__.NbAlertComponent, _theme_components_select_options_year_level_filtered_year_level_filtered_component__WEBPACK_IMPORTED_MODULE_8__.YearLevelFilteredComponent, _theme_components_status_loading_status_loading_component__WEBPACK_IMPORTED_MODULE_9__.StatusLoadingComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_13__.NbCheckboxComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_11__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_11__.NgModel, _angular_common__WEBPACK_IMPORTED_MODULE_15__.NgForOf, _nebular_theme__WEBPACK_IMPORTED_MODULE_13__.NbIconComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_13__.NbToggleComponent],
        pipes: [_ngx_translate_core__WEBPACK_IMPORTED_MODULE_14__.TranslatePipe],
        styles: [".validation-info[_ngcontent-%COMP%] {\n  font-size: 0.875rem;\n  font-weight: normal;\n  line-height: 1.4;\n  max-width: 100%;\n}\n.validation-info[_ngcontent-%COMP%]   nb-icon[_ngcontent-%COMP%] {\n  font-size: 1.1rem;\n  vertical-align: middle;\n  margin-right: 0.25rem;\n}\n.validation-info[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  display: inline-block;\n  word-wrap: break-word;\n  white-space: normal;\n}\n.text-success[_ngcontent-%COMP%] {\n  color: #28a745 !important;\n  font-weight: 500;\n}\n.text-danger[_ngcontent-%COMP%] {\n  color: #dc3545 !important;\n  font-weight: 500;\n}\n.text-warning[_ngcontent-%COMP%] {\n  color: #ffc107 !important;\n  font-weight: 500;\n}\n#candidateTable[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], #candidateTable[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  vertical-align: middle;\n}\n#candidateTable[_ngcontent-%COMP%]   th[_ngcontent-%COMP%]:first-child, #candidateTable[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]:first-child {\n  text-align: center;\n}\n#candidateTable[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  font-weight: 600;\n}\n#candidateTable[_ngcontent-%COMP%]   th[_ngcontent-%COMP%]:last-child {\n  min-width: 400px;\n}", "button[_ngcontent-%COMP%] {\n        display: inline-flex;\n        align-items: center;\n      }\n      button[_ngcontent-%COMP%]   ng-icon[_ngcontent-%COMP%] {\n        font-size: 1.2em;\n        margin-right: 0.5rem;\n      }"],
        changeDetection: 0
      });
      /***/
    },

    /***/
    33193:
    /*!******************************************************************************************************************!*\
      !*** ./src/app/pages/admission/transfer-candidate/re-register-candidate/re-register-candidate-list.component.ts ***!
      \******************************************************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "ReRegisterCandidateListComponent": function ReRegisterCandidateListComponent() {
          return (
            /* binding */
            _ReRegisterCandidateListComponent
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

      var _ReRegisterCandidateListComponent = /*#__PURE__*/function () {
        function _ReRegisterCandidateListComponent() {
          _classCallCheck(this, _ReRegisterCandidateListComponent);
        }

        return _createClass(_ReRegisterCandidateListComponent, [{
          key: "ngOnInit",
          value: function ngOnInit() {}
        }]);
      }();

      _ReRegisterCandidateListComponent.ɵfac = function ReRegisterCandidateListComponent_Factory(t) {
        return new (t || _ReRegisterCandidateListComponent)();
      };

      _ReRegisterCandidateListComponent.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
        type: _ReRegisterCandidateListComponent,
        selectors: [["skr-re-register-candidate-list"]],
        decls: 1,
        vars: 0,
        template: function ReRegisterCandidateListComponent_Template(rf, ctx) {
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
    70567:
    /*!**********************************************************************************************************************************************************!*\
      !*** ./src/app/pages/admission/transfer-candidate/re-register-candidate/re-register-candidate-list/all-list/re-register-candidate-list-all.component.ts ***!
      \**********************************************************************************************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "AllReRegisterCandidateListComponent": function AllReRegisterCandidateListComponent() {
          return (
            /* binding */
            _AllReRegisterCandidateListComponent
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _angular_forms__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(
      /*! @angular/forms */
      93324);
      /* harmony import */


      var rxjs_operators__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(
      /*! rxjs/operators */
      37299);
      /* harmony import */


      var rxjs_operators__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(
      /*! rxjs/operators */
      88561);
      /* harmony import */


      var _core_data_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ../../../../../../@core/data/page */
      63784);
      /* harmony import */


      var _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(
      /*! @swimlane/ngx-datatable */
      85297);
      /* harmony import */


      var _core_data_code__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! ../../../../../../@core/data/code */
      93605);
      /* harmony import */


      var _core_data_permissions__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ../../../../../../@core/data/permissions */
      19414);
      /* harmony import */


      var file_saver__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! file-saver */
      66565);
      /* harmony import */


      var file_saver__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(file_saver__WEBPACK_IMPORTED_MODULE_3__);
      /* harmony import */


      var sweetalert2__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! sweetalert2 */
      3420);
      /* harmony import */


      var sweetalert2__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(sweetalert2__WEBPACK_IMPORTED_MODULE_4__);
      /* harmony import */


      var _core_utils_scroll_layout__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! ../../../../../../@core/utils/scroll-layout */
      68049);
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(
      /*! @angular/core */
      42741);
      /* harmony import */


      var _angular_router__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(
      /*! @angular/router */
      29535);
      /* harmony import */


      var _core_api_auth_service__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! ../../../../../../@core/api/auth.service */
      20586);
      /* harmony import */


      var _nebular_theme__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(
      /*! @nebular/theme */
      53881);
      /* harmony import */


      var _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(
      /*! @ng-bootstrap/ng-bootstrap */
      72075);
      /* harmony import */


      var _core_api_admission_service__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
      /*! ../../../../../../@core/api/admission.service */
      78891);
      /* harmony import */


      var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(
      /*! @ngx-translate/core */
      81633);
      /* harmony import */


      var _angular_common__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(
      /*! @angular/common */
      16274);
      /* harmony import */


      var _ng_icons_core__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(
      /*! @ng-icons/core */
      39734);
      /* harmony import */


      var _theme_components_status_loading_status_loading_component__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(
      /*! ../../../../../../@theme/components/status-loading/status-loading.component */
      43107);
      /* harmony import */


      var _theme_components_pagination_pagination_component__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(
      /*! ../../../../../../@theme/components/pagination/pagination.component */
      91301);
      /* harmony import */


      var _theme_directives_sortable_column_directive__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(
      /*! ../../../../../../@theme/directives/sortable-column.directive */
      16410);

      var _c0 = ["dataTable"];
      var _c1 = ["modalViewDetail"];

      function AllReRegisterCandidateListComponent_button_3_Template(rf, ctx) {
        if (rf & 1) {
          var _r6 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "button", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function AllReRegisterCandidateListComponent_button_3_Template_button_click_0_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r6);

            var ctx_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();

            return ctx_r5.addReRegisterCandidate();
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](1, "ng-icon", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](2, "span");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](4, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](4, 1, "other.menu_admission.candidate.list.all_candidate.add_candidate"));
        }
      }

      function AllReRegisterCandidateListComponent_button_4_Template(rf, ctx) {
        if (rf & 1) {
          var _r8 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "button", 14);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function AllReRegisterCandidateListComponent_button_4_Template_button_click_0_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r8);

            var ctx_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();

            return ctx_r7.onClickExportToExcel();
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](1, "ng-icon", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](2, "span");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](4, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("disabled", ctx_r1.rows.length === 0 || ctx_r1.loading.export_excel)("nbSpinner", ctx_r1.loading.export_excel);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](4, 3, "main.export_excel"));
        }
      }

      function AllReRegisterCandidateListComponent_ng_container_11_th_8_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](0, "span", 31);
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();

          var _r17 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵreference"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵclassProp"]("asc", _r17.dir === "asc")("desc", _r17.dir === "desc");
        }
      }

      function AllReRegisterCandidateListComponent_ng_container_11_th_8_Template(rf, ctx) {
        if (rf & 1) {
          var _r20 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "th", 28, 29);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("sort", function AllReRegisterCandidateListComponent_ng_container_11_th_8_Template_th_sort_0_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r20);

            var ctx_r19 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);

            return ctx_r19.onSort($event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](3, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](4, AllReRegisterCandidateListComponent_ng_container_11_th_8_span_4_Template, 1, 4, "span", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var col_r16 = ctx.$implicit;

          var ctx_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵclassProp"]("sortable", col_r16.sortable);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("skrSortableColumn", col_r16)("pageParam", ctx_r10.pageParam);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](3, 6, col_r16.header), " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", col_r16.sortable);
        }
      }

      function AllReRegisterCandidateListComponent_ng_container_11_tr_13_Template(rf, ctx) {
        if (rf & 1) {
          var _r23 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "tr");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "td");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](2, "span", 32);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](4, "td");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](5, "span", 32);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](6);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](7, "td");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](8, "span", 32);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](9);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](10, "td");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](11, "span", 32);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](12);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](13, "td");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](14, "div", 33);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](15, "button", 34);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function AllReRegisterCandidateListComponent_ng_container_11_tr_13_Template_button_click_15_listener() {
            var restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r23);

            var row_r21 = restoredCtx.$implicit;

            var ctx_r22 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);

            return ctx_r22.onViewDetailList(row_r21);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](16);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](17, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var row_r21 = ctx.$implicit;

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](row_r21.batch_target.school_location_name);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](row_r21.batch_target.batch_name);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](row_r21.batch_step_target);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](row_r21.candidates.length);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](17, 5, "detail"), " ");
        }
      }

      function AllReRegisterCandidateListComponent_ng_container_11_tr_14_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "tr");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "td", 35);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](3, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵattribute"]("colspan", ctx_r12.columns.length + 1);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](3, 2, "main.data_not_found"), " ");
        }
      }

      function AllReRegisterCandidateListComponent_ng_container_11_div_17_div_1_div_8_Template(rf, ctx) {
        if (rf & 1) {
          var _r30 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div", 44);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "div", 45);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](2, "div", 46);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](3, "span", 47);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](5, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](6, "span", 48);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](7);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](8, "div", 49);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](9, "div");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](10, "span", 47);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](11);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](12, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](13, "span", 50);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](14);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](15, "div");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](16, "span", 47);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](17);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](18, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](19, "span", 50);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](20);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](21, "div", 51);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](22, "button", 52);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function AllReRegisterCandidateListComponent_ng_container_11_div_17_div_1_div_8_Template_button_click_22_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r30);

            var row_r25 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]().$implicit;

            var ctx_r28 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](3);

            ctx_r28.onViewDetailList(row_r25);
            return $event.stopPropagation();
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](23);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](24, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var row_r25 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]().$implicit;

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](5, 7, "other.menu_admission.re_register_candidate.list.batch_target_school_location"));

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](row_r25.batch_target == null ? null : row_r25.batch_target.school_location_name);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](12, 9, "other.menu_admission.re_register_candidate.list.target_step"));

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](row_r25.batch_step_target);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](18, 11, "other.menu_admission.re_register_candidate.list.total_candidates"));

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](row_r25.candidates.length);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](24, 13, "detail"), " ");
        }
      }

      function AllReRegisterCandidateListComponent_ng_container_11_div_17_div_1_Template(rf, ctx) {
        if (rf & 1) {
          var _r33 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div", 37);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "div", 38);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function AllReRegisterCandidateListComponent_ng_container_11_div_17_div_1_Template_div_click_1_listener() {
            var restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r33);

            var idx_r26 = restoredCtx.index;

            var ctx_r32 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](3);

            return ctx_r32.expandedRowId = ctx_r32.expandedRowId === idx_r26 ? null : idx_r26;
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](2, "div", 39);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](3, "nb-icon", 40);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](4, "h6", 41);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](6, "span", 42);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](7);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](8, AllReRegisterCandidateListComponent_ng_container_11_div_17_div_1_div_8_Template, 25, 15, "div", 43);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var row_r25 = ctx.$implicit;
          var idx_r26 = ctx.index;

          var ctx_r24 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵclassProp"]("is-expanded", ctx_r24.expandedRowId === idx_r26);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("icon", ctx_r24.expandedRowId === idx_r26 ? "chevron-down-outline" : "chevron-right-outline");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", row_r25.batch_target == null ? null : row_r25.batch_target.batch_name, " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", row_r25.candidates.length, " Candidates ");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r24.expandedRowId === idx_r26);
        }
      }

      function AllReRegisterCandidateListComponent_ng_container_11_div_17_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](1, AllReRegisterCandidateListComponent_ng_container_11_div_17_div_1_Template, 9, 6, "div", 36);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngForOf", ctx_r13.rows);
        }
      }

      function AllReRegisterCandidateListComponent_ng_container_11_ng_template_18_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div", 35);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1, "No data available");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        }
      }

      function AllReRegisterCandidateListComponent_ng_container_11_Template(rf, ctx) {
        if (rf & 1) {
          var _r35 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "div", 16, 17);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](3, "skr-status-loading", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](4, "div", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](5, "table", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](6, "thead", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](7, "tr");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](8, AllReRegisterCandidateListComponent_ng_container_11_th_8_Template, 5, 8, "th", 22);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](9, "th");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](10);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](11, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](12, "tbody");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](13, AllReRegisterCandidateListComponent_ng_container_11_tr_13_Template, 18, 7, "tr", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](14, AllReRegisterCandidateListComponent_ng_container_11_tr_14_Template, 4, 4, "tr", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](15, "skr-pagination", 24);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("pageChange", function AllReRegisterCandidateListComponent_ng_container_11_Template_skr_pagination_pageChange_15_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r35);

            var ctx_r34 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();

            return ctx_r34.setPage($event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](16, "div", 25);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](17, AllReRegisterCandidateListComponent_ng_container_11_div_17_Template, 2, 1, "div", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](18, AllReRegisterCandidateListComponent_ng_container_11_ng_template_18_Template, 2, 0, "ng-template", null, 27, _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplateRefExtractor"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var _r14 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵreference"](19);

          var ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("show", ctx_r2.loading.allCandidateList > 0);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngForOf", ctx_r2.columns);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](11, 10, "main.action"));

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngForOf", ctx_r2.rows);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", (ctx_r2.rows == null ? null : ctx_r2.rows.length) === 0);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("currentPage", ctx_r2.currentPage)("totalElements", ctx_r2.pageParam.total_elements)("pageSize", 50);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r2.rows && ctx_r2.rows.length > 0)("ngIfElse", _r14);
        }
      }

      function AllReRegisterCandidateListComponent_ng_template_12_th_69_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "th", 80);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](2, 1, "other.menu_admission.re_register_candidate.list.payment_data_moved"), "? ");
        }
      }

      function AllReRegisterCandidateListComponent_ng_template_12_tr_71_td_22_div_6_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div", 86);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](1, "nb-icon", 87);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](3, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var candidate_r41 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2).$implicit;

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](3, 1, candidate_r41.payment_data_cannot_move_message), " ");
        }
      }

      function AllReRegisterCandidateListComponent_ng_template_12_tr_71_td_22_Template(rf, ctx) {
        if (rf & 1) {
          var _r48 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "td");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "div");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](2, "nb-toggle", 84);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("ngModelChange", function AllReRegisterCandidateListComponent_ng_template_12_tr_71_td_22_Template_nb_toggle_ngModelChange_2_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r48);

            var candidate_r41 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]().$implicit;

            return candidate_r41.is_payment_data_moved = $event;
          })("ngModelChange", function AllReRegisterCandidateListComponent_ng_template_12_tr_71_td_22_Template_nb_toggle_ngModelChange_2_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r48);

            var ctx_r50 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();

            var candidate_r41 = ctx_r50.$implicit;
            var i_r42 = ctx_r50.index;

            var ctx_r49 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);

            return ctx_r49.onCandidatePaymentDataChanged(candidate_r41, i_r42);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](4, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](5, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](6, AllReRegisterCandidateListComponent_ng_template_12_tr_71_td_22_div_6_Template, 4, 3, "div", 85);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var candidate_r41 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]().$implicit;

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngModel", candidate_r41.is_payment_data_moved)("disabled", !candidate_r41.can_move_payment_data);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", candidate_r41.is_payment_data_moved ? _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](4, 4, "main.yes") : _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](5, 6, "main.no"), " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", !candidate_r41.can_move_payment_data && candidate_r41.payment_data_cannot_move_message);
        }
      }

      var _c2 = function _c2(a0) {
        return {
          "bg-warning": a0
        };
      };

      function AllReRegisterCandidateListComponent_ng_template_12_tr_71_Template(rf, ctx) {
        if (rf & 1) {
          var _r53 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "tr", 81);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "td");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](2, "span", 82);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function AllReRegisterCandidateListComponent_ng_template_12_tr_71_Template_span_click_2_listener() {
            var restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r53);

            var candidate_r41 = restoredCtx.$implicit;

            var ctx_r52 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);

            return ctx_r52.onDetailCandidate(candidate_r41);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](4, "td");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](6, "td");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](7, "div", 32);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](8, "div");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](9, "strong");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](10);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](11, "div", 83);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](12);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](13, "td");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](14, "span", 32);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](15);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](16, "td");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](17, "span", 32);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](18);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](19, "td");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](20, "span", 32);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](21);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](22, AllReRegisterCandidateListComponent_ng_template_12_tr_71_td_22_Template, 7, 8, "td", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var candidate_r41 = ctx.$implicit;
          var i_r42 = ctx.index;

          var ctx_r39 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngClass", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpureFunction1"](9, _c2, ctx_r39.isCandidateChanged(candidate_r41, i_r42)));

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", candidate_r41.candidate_name, " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](candidate_r41.form_number);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](candidate_r41.batch_current == null ? null : candidate_r41.batch_current.batch_name);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](candidate_r41.batch_current == null ? null : candidate_r41.batch_current.school_location_name);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", candidate_r41.year_level_name_current || "-", " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", candidate_r41.year_level_name_target || "-", " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", candidate_r41.user_staff == null ? null : candidate_r41.user_staff.fullname, " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r39.reRegisterDetail.batch_step_target === "Registration Payment" || ctx_r39.reRegisterDetail.batch_step_target === "Final Payment");
        }
      }

      function AllReRegisterCandidateListComponent_ng_template_12_button_78_Template(rf, ctx) {
        if (rf & 1) {
          var _r55 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "button", 88);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function AllReRegisterCandidateListComponent_ng_template_12_button_78_Template_button_click_0_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r55);

            var ctx_r54 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);

            return ctx_r54.onSaveChanges();
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r40 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("nbSpinner", ctx_r40.loading.save_changes)("disabled", ctx_r40.loading.save_changes);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](2, 3, "main.save_changes"), " ");
        }
      }

      function AllReRegisterCandidateListComponent_ng_template_12_Template(rf, ctx) {
        if (rf & 1) {
          var _r57 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div", 53);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "div", 54);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](2, "h5", 55);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](4, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](5, "button", 56);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function AllReRegisterCandidateListComponent_ng_template_12_Template_button_click_5_listener() {
            var restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r57);

            var c_r36 = restoredCtx.close;
            var d_r37 = restoredCtx.dismiss;

            var ctx_r56 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();

            return ctx_r56.onCloseModal(c_r36, d_r37);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](6, "span", 57);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](7, "\xD7");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](8, "div", 58);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](9, "div", 59);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](10, "div", 60);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](11, "div", 61);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](12, "h6");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](13);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](14, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](15, "div", 0);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](16, "div", 62);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](17, "div", 63);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](18, "label", 64);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](19);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](20, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](21, "div");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](22);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](23, "div", 63);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](24, "label", 65);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](25);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](26, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](27, "div");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](28);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](29, "div", 63);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](30, "label", 66);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](31);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](32, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](33, "div");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](34);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](35, "div", 62);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](36, "div", 63);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](37, "label", 67);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](38);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](39, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](40, "div");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](41);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](42, "div", 59);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](43, "div", 60);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](44, "label", 68);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](45);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](46, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](47, "div", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](48, "table", 69);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](49, "thead");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](50, "tr");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](51, "th", 70);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](52);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](53, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](54, "th", 71);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](55);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](56, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](57, "th", 70);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](58);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](59, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](60, "th", 71);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](61);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](62, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](63, "th", 71);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](64);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](65, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](66, "th", 72);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](67);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](68, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](69, AllReRegisterCandidateListComponent_ng_template_12_th_69_Template, 3, 3, "th", 73);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](70, "tbody");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](71, AllReRegisterCandidateListComponent_ng_template_12_tr_71_Template, 23, 11, "tr", 74);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](72, "div", 75);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](73, "div", 76);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](74, "div", 77);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](75, "button", 78);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function AllReRegisterCandidateListComponent_ng_template_12_Template_button_click_75_listener() {
            var restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r57);

            var c_r36 = restoredCtx.close;
            var d_r37 = restoredCtx.dismiss;

            var ctx_r58 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();

            return ctx_r58.onCloseModal(c_r36, d_r37);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](76);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](77, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](78, AllReRegisterCandidateListComponent_ng_template_12_button_78_Template, 3, 5, "button", 79);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](4, 22, "other.menu_admission.re_register_candidate.list.re_register_detail"), " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](10);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](14, 24, "other.menu_admission.re_register_candidate.list.target_batch"));

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](6);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](20, 26, "other.menu_admission.re_register_candidate.list.academic_year"));

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", ctx_r4.reRegisterDetail.batch_target.academic_year, " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](26, 28, "other.menu_admission.re_register_candidate.list.school_location"));

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", ctx_r4.reRegisterDetail.batch_target.school_location_name, " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](32, 30, "other.menu_admission.re_register_candidate.list.batch"));

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", ctx_r4.reRegisterDetail.batch_target.batch_name, " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](39, 32, "other.menu_admission.re_register_candidate.list.target_step"));

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", ctx_r4.reRegisterDetail.batch_step_target, " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](46, 34, "other.menu_admission.re_register_candidate.list.candidates_moved"));

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](7);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](53, 36, "other.menu_admission.re_register_candidate.list.candidate_name"), " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](56, 38, "other.menu_admission.re_register_candidate.list.form_number"), " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](59, 40, "other.menu_admission.re_register_candidate.list.current_batch"), " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](62, 42, "other.menu_admission.re_register_candidate.list.current_year_level"), " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](65, 44, "other.menu_admission.re_register_candidate.list.target_year_level"), " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](68, 46, "other.menu_admission.re_register_candidate.list.responsible_staff"), " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r4.reRegisterDetail.batch_step_target === "Registration Payment" || ctx_r4.reRegisterDetail.batch_step_target === "Final Payment");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngForOf", ctx_r4.reRegisterDetail.candidates)("ngForTrackBy", ctx_r4.trackByCandidate);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](77, 48, "main.close"));

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r4.hasUnsavedChanges);
        }
      }

      var _AllReRegisterCandidateListComponent = /*#__PURE__*/function () {
        function _AllReRegisterCandidateListComponent(router, route, auth, toastr, modal, admissionService, ref, translate) {
          _classCallCheck(this, _AllReRegisterCandidateListComponent);

          this.router = router;
          this.route = route;
          this.auth = auth;
          this.toastr = toastr;
          this.modal = modal;
          this.admissionService = admissionService;
          this.ref = ref;
          this.translate = translate;
          this.academic_year = null;
          this.school_location_id = null;
          this.schoolLocationName = null;
          this.school_level_id = null;
          this.schoolLevelName = null;
          this.batch_id = null;
          this.batchName = null;
          this.viewInitialized = false;
          this.pageParam = new _core_data_page__WEBPACK_IMPORTED_MODULE_0__.PageParam({
            sorts: [{
              prop: 'batch_target.school_location_name',
              dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_12__.SortDirection.asc
            }, {
              prop: 'batch_target.batch_name',
              dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_12__.SortDirection.asc
            }, {
              prop: 'batch_step_target',
              dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_12__.SortDirection.asc
            }]
          });
          this.permissions = {
            add: _core_data_permissions__WEBPACK_IMPORTED_MODULE_2__.PERMISSION_WAITING_LIST_ADD,
            "export": _core_data_permissions__WEBPACK_IMPORTED_MODULE_2__.PERMISSION_ADMISSION_CANDIDATE_EXPORT,
            "delete": _core_data_permissions__WEBPACK_IMPORTED_MODULE_2__.PERMISSION_WAITING_LIST_DELETE,
            delete_typo: _core_data_permissions__WEBPACK_IMPORTED_MODULE_2__.PERMISSION_WAITING_LIST_DELETE_TYPO,
            cancel: _core_data_permissions__WEBPACK_IMPORTED_MODULE_2__.PERMISSION_WAITING_LIST_DELETE
          };
          this.subscription = {
            list: null,
            search: null,
            export_excel: null,
            save_changes: null
          };
          this.loading = {
            allCandidateList: 0,
            export_excel: false,
            save_changes: false
          };
          this.open = false;
          this.search = new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null);
          this.error = null;
          this.candidateId = null;
          this.reRegisterDetail = null;
          this.reRegisterDetailOriginal = null;
          this.rows = [];
          this.currentPage = 1;
          this.columns = [{
            prop: 'batch_target.school_location_name',
            header: 'other.menu_admission.re_register_candidate.list.batch_target_school_location',
            sortable: true
          }, {
            prop: 'batch_target.batch_name',
            header: 'other.menu_admission.re_register_candidate.list.target_batch',
            sortable: true
          }, {
            prop: 'batch_step_target',
            header: 'other.menu_admission.re_register_candidate.list.target_step',
            sortable: true
          }, {
            prop: 'total',
            header: 'other.menu_admission.re_register_candidate.list.total_candidates',
            sortable: true
          }];
          this.hasUnsavedChanges = false;
          this.datatableHide = false;
          this.expandedRowId = null;
        }

        return _createClass(_AllReRegisterCandidateListComponent, [{
          key: "ngOnInit",
          value: function ngOnInit() {
            this.initParamForm();
            this.filter();
          }
        }, {
          key: "ngAfterViewInit",
          value: function ngAfterViewInit() {
            this.viewInitialized = true; // Trigger initial load if academic_year is already set

            if (this.academic_year) {
              this.setPage(null, true);
            }
          }
        }, {
          key: "ngOnChanges",
          value: function ngOnChanges(changes) {
            if (changes.academic_year || changes.school_location_id || changes.school_level_id || changes.batch_id) {
              // Only call setPage if view is initialized
              if (this.viewInitialized) {
                this.setPage(null, true);
              }
            }
          }
        }, {
          key: "filter",
          value: function filter() {
            var _this8 = this;

            if (this.subscription.search) {
              this.subscription.search.unsubscribe();
            }

            this.subscription.search = this.search.valueChanges.pipe((0, rxjs_operators__WEBPACK_IMPORTED_MODULE_14__.debounceTime)(1000)).subscribe(function (res) {
              _this8.setPage(null, true);
            });
          }
        }, {
          key: "getAllCandidates",
          value: function getAllCandidates() {
            var _this9 = this;

            return this.admissionService.getReRegisterCandidateListFiltered(Object.assign(Object.assign({}, _core_data_page__WEBPACK_IMPORTED_MODULE_0__.PageParam.encode(this.pageParam)), {
              search: this.search.value,
              academic_year: this.academic_year,
              school_location_id: this.school_location_id,
              school_level_id: this.school_level_id,
              batch_id: this.batch_id,
              action: 're-register',
              is_http_request: 'false'
            })).pipe((0, rxjs_operators__WEBPACK_IMPORTED_MODULE_15__.map)(function (i) {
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
                _this9.error = i.message;

                _this9.toastr.danger(i.message, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error);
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
              dir: event.dir === _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_12__.SortDirection.desc ? _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_12__.SortDirection.desc : _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_12__.SortDirection.asc
            }]; // get data & reset page

            this.setPage(1, true);
          }
        }, {
          key: "setPage",
          value: function setPage() {
            var _this10 = this;

            var pageNumber = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 1;
            var reset = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
            pageNumber = reset ? 1 : pageNumber || this.currentPage || 1;

            if (!this.academic_year) {
              return;
            }

            if (reset) {
              this.datatableHide = true;
              this.loading.allCandidateList = 0;
              this.pageParam.resetPage(50);
              this.rows = [];
              this.currentPage = 1;
            }

            this.currentPage = pageNumber;
            this.pageParam.page_number = pageNumber - 1;
            this.pageParam.size = 50;
            this.pageParam.offset = (pageNumber - 1) * 15;
            this.loading.allCandidateList++;
            this.ref.detectChanges();
            this.getAllCandidates().subscribe(function (pagedData) {
              if (!pagedData) {
                _this10.loading.allCandidateList--;

                _this10.ref.detectChanges();

                return;
              } // update total count


              _this10.pageParam.total_elements = pagedData.page.total_elements;
              _this10.rows = pagedData.data || [];
              _this10.loading.allCandidateList--;
              _this10.datatableHide = false; // detect changes

              _this10.ref.detectChanges();

              _this10.scrollTableToTop();
            }, function (error) {
              _this10.datatableHide = false;
              _this10.loading.allCandidateList--; // detect changes

              _this10.ref.detectChanges();
            });
          }
        }, {
          key: "scrollTableToTop",
          value: function scrollTableToTop() {
            (0, _core_utils_scroll_layout__WEBPACK_IMPORTED_MODULE_5__.scrollLayoutToTop)();
          }
        }, {
          key: "initParamForm",
          value: function initParamForm() {
            this.paramForm = new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormGroup({
              candidate_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null),
              school_level_name: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null),
              username: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null),
              contact: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null),
              email: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null),
              phone_number: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null),
              candidate_name: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null),
              gender: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null),
              date_of_birth: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null),
              current_status: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null),
              participant_category: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null),
              academic_year: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null),
              period_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null),
              angkatan: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null),
              school_location_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null),
              school_level_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null),
              year_level_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null),
              pathway_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null)
            });
          }
        }, {
          key: "addReRegisterCandidate",
          value: function addReRegisterCandidate() {
            this.router.navigate(['./add-re-register-candidate'], {
              relativeTo: this.route
            });
          }
        }, {
          key: "onDetailCandidate",
          value: function onDetailCandidate(candidate) {
            this.router.navigate(["/pages/admission/candidate-v2/information-v2/".concat(candidate.candidate_id, "/profile")], {
              relativeTo: this.route
            });
          }
        }, {
          key: "onViewDetailList",
          value: function onViewDetailList(row) {
            this.reRegisterDetail = JSON.parse(JSON.stringify(row));
            this.reRegisterDetailOriginal = JSON.parse(JSON.stringify(row));
            this.hasUnsavedChanges = false;
            this.modalRef = this.modal.open(this.modalViewDetail, {
              size: 'xl',
              centered: true,
              scrollable: true,
              backdrop: 'static',
              keyboard: false
            });
          }
        }, {
          key: "onClickExportToExcel",
          value: function onClickExportToExcel() {
            var _this11 = this;

            this.loading.export_excel = true;
            this.subscription.export_excel = this.admissionService.candidateReRegisterExportExcel(Object.assign(Object.assign({}, _core_data_page__WEBPACK_IMPORTED_MODULE_0__.PageParam.encode(this.pageParam)), {
              search: this.search.value,
              academic_year: this.academic_year,
              school_location_id: this.school_location_id,
              school_location_name: this.schoolLocationName,
              school_level_id: this.school_level_id,
              batch_id: this.batch_id,
              batch_name: this.batchName,
              action: 're-register',
              is_http_request: 'true',
              lang: this.translate.currentLang
            })).subscribe(function (res) {
              (0, file_saver__WEBPACK_IMPORTED_MODULE_3__.saveAs)(res, 'Sokrates_Admission_Re-Register-Candidate.xlsx');
              _this11.loading.export_excel = false;

              _this11.ref.markForCheck();
            }, function (error) {
              _this11.loading.export_excel = false;

              _this11.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error);

              _this11.ref.markForCheck();
            });
          }
        }, {
          key: "onCandidatePaymentDataChanged",
          value: function onCandidatePaymentDataChanged(candidate, index) {
            this.checkForUnsavedChanges();
            this.ref.detectChanges();
          }
        }, {
          key: "trackByCandidate",
          value: function trackByCandidate(index, candidate) {
            // Use index because candidate_id can be duplicated in the array
            return index;
          }
        }, {
          key: "checkForUnsavedChanges",
          value: function checkForUnsavedChanges() {
            var _this12 = this;

            if (!this.reRegisterDetail || !this.reRegisterDetailOriginal) {
              this.hasUnsavedChanges = false;
              return;
            }

            this.hasUnsavedChanges = this.reRegisterDetail.candidates.some(function (candidate, index) {
              var originalCandidate = _this12.reRegisterDetailOriginal.candidates[index];

              if (!originalCandidate) {
                return false;
              } // Normalize to boolean for comparison


              var currentValue = candidate.is_payment_data_moved === true || candidate.is_payment_data_moved === 'true';
              var originalValue = originalCandidate.is_payment_data_moved === true || originalCandidate.is_payment_data_moved === 'true';
              return currentValue !== originalValue;
            });
          }
        }, {
          key: "isCandidateChanged",
          value: function isCandidateChanged(candidate, index) {
            if (!this.reRegisterDetailOriginal || !this.reRegisterDetailOriginal.candidates) {
              return false;
            }

            var originalCandidate = this.reRegisterDetailOriginal.candidates[index];

            if (!originalCandidate) {
              return false;
            } // Normalize to boolean for comparison


            var currentValue = candidate.is_payment_data_moved === true || candidate.is_payment_data_moved === 'true';
            var originalValue = originalCandidate.is_payment_data_moved === true || originalCandidate.is_payment_data_moved === 'true';
            return currentValue !== originalValue;
          }
        }, {
          key: "onCloseModal",
          value: function onCloseModal(closeFunc, dismissFunc) {
            var _this13 = this;

            if (this.hasUnsavedChanges) {
              this.translate.get(['other.menu_admission.re_register_candidate.list.unsaved_changes_title', 'other.menu_admission.re_register_candidate.list.unsaved_changes_text', 'main.yes', 'main.no']).subscribe(function (translations) {
                sweetalert2__WEBPACK_IMPORTED_MODULE_4___default().fire({
                  title: translations['other.menu_admission.re_register_candidate.list.unsaved_changes_title'],
                  text: translations['other.menu_admission.re_register_candidate.list.unsaved_changes_text'],
                  icon: 'warning',
                  showCancelButton: true,
                  confirmButtonColor: '#3085d6',
                  cancelButtonColor: '#d33',
                  confirmButtonText: translations['main.yes'],
                  cancelButtonText: translations['main.no'],
                  reverseButtons: true
                }).then(function (result) {
                  if (result.isConfirmed) {
                    _this13.hasUnsavedChanges = false;
                    closeFunc('close');
                  }
                });
              });
            } else {
              closeFunc('close');
            }
          }
        }, {
          key: "onSaveChanges",
          value: function onSaveChanges() {
            var _this14 = this;

            if (!this.reRegisterDetail || !this.hasUnsavedChanges) {
              return;
            } // Show confirmation dialog


            sweetalert2__WEBPACK_IMPORTED_MODULE_4___default().fire({
              title: this.translate.instant('other.menu_admission.re_register_candidate.list.confirm_save_title'),
              html: this.translate.instant('other.menu_admission.re_register_candidate.list.confirm_save_text'),
              icon: 'warning',
              showCancelButton: true,
              confirmButtonColor: '#3085d6',
              cancelButtonColor: '#d33',
              confirmButtonText: this.translate.instant('main.yes'),
              cancelButtonText: this.translate.instant('main.cancel'),
              reverseButtons: true
            }).then(function (result) {
              if (result.isConfirmed) {
                _this14.performSaveChanges();
              }
            });
          }
        }, {
          key: "performSaveChanges",
          value: function performSaveChanges() {
            var _this15 = this;

            this.loading.save_changes = true;
            this.ref.detectChanges(); // Get only changed candidates

            var changedCandidates = this.reRegisterDetail.candidates.map(function (candidate, index) {
              var originalCandidate = _this15.reRegisterDetailOriginal.candidates[index];

              if (!originalCandidate) {
                return null;
              } // Normalize to boolean for comparison


              var currentValue = candidate.is_payment_data_moved === true || candidate.is_payment_data_moved === 'true';
              var originalValue = originalCandidate.is_payment_data_moved === true || originalCandidate.is_payment_data_moved === 'true';

              if (currentValue !== originalValue) {
                return {
                  candidate_registration_log_id: candidate.candidate_registration_log_id,
                  candidate_id: candidate.candidate_id,
                  is_payment_data_moved: currentValue
                };
              }

              return null;
            }).filter(function (candidate) {
              return candidate !== null;
            });
            var submittedData = {
              batch_id_target: this.reRegisterDetail.batch_target.batch_id,
              batch_step_target: this.reRegisterDetail.batch_step_target,
              candidates: changedCandidates
            };
            this.subscription.save_changes = this.admissionService.candidateReRegisterEdit(submittedData).subscribe(function (res) {
              if (res.status) {
                _this15.toastr.success(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.success.success);

                _this15.loading.save_changes = false;
                _this15.hasUnsavedChanges = false; // Update original data to reflect saved changes

                _this15.reRegisterDetailOriginal = JSON.parse(JSON.stringify(_this15.reRegisterDetail)); // Refresh the list

                _this15.setPage(null, true);

                _this15.ref.detectChanges(); // Close modal after successful save


                if (_this15.modalRef) {
                  _this15.modalRef.close();
                }
              } else {
                _this15.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error);

                _this15.loading.save_changes = false;

                _this15.ref.detectChanges();
              }
            }, function (error) {
              _this15.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error);

              _this15.loading.save_changes = false;

              _this15.ref.detectChanges();
            });
          }
        }]);
      }();

      _AllReRegisterCandidateListComponent.ɵfac = function AllReRegisterCandidateListComponent_Factory(t) {
        return new (t || _AllReRegisterCandidateListComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_16__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_16__.ActivatedRoute), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_core_api_auth_service__WEBPACK_IMPORTED_MODULE_6__.AuthService), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_17__.NbToastrService), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_18__.NgbModal), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_core_api_admission_service__WEBPACK_IMPORTED_MODULE_7__.AdmissionService), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_11__.ChangeDetectorRef), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_ngx_translate_core__WEBPACK_IMPORTED_MODULE_19__.TranslateService));
      };

      _AllReRegisterCandidateListComponent.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdefineComponent"]({
        type: _AllReRegisterCandidateListComponent,
        selectors: [["skr-all-re-register-candidate-list"]],
        viewQuery: function AllReRegisterCandidateListComponent_Query(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵviewQuery"](_c0, 5);

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵviewQuery"](_c1, 5);
          }

          if (rf & 2) {
            var _t;

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵloadQuery"]()) && (ctx.dataTable = _t.first);
            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵloadQuery"]()) && (ctx.modalViewDetail = _t.first);
          }
        },
        inputs: {
          academic_year: "academic_year",
          school_location_id: "school_location_id",
          schoolLocationName: "schoolLocationName",
          school_level_id: "school_level_id",
          schoolLevelName: "schoolLevelName",
          batch_id: "batch_id",
          batchName: "batchName"
        },
        features: [_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵNgOnChangesFeature"]],
        decls: 14,
        vars: 9,
        consts: [[1, "row"], [1, "col-md-9", "col-12", "mb-3", "mb-md-0"], [1, "skr-actions"], ["nbButton", "", "status", "primary", "type", "button", 3, "click", 4, "ngIf"], ["nbButton", "", "status", "success", 3, "disabled", "nbSpinner", "click", 4, "ngIf"], [1, "col-md-3", "col-12"], [1, "align-self-lg-end", "w-100"], ["type", "text", "fullWidth", "", "nbInput", "", 3, "formControl", "placeholder"], ["nbSuffix", "", "nbButton", "", "ghost", ""], ["pack", "eva", 3, "icon"], [4, "ngIf"], ["modalViewDetail", ""], ["nbButton", "", "status", "primary", "type", "button", 3, "click"], ["name", "feather-user-plus", 1, "mr-2"], ["nbButton", "", "status", "success", 3, "disabled", "nbSpinner", "click"], ["name", "feather-download", 1, "mr-2"], [1, "d-none", "d-md-block", "skr-data-table", "mt-3"], ["dataTable", ""], [3, "show"], [1, "table-responsive"], [1, "table", "table-bordered", "table-sm"], [1, "text-center", "thead-dark", "text-nowrap"], [3, "skrSortableColumn", "pageParam", "sortable", "sort", 4, "ngFor", "ngForOf"], [4, "ngFor", "ngForOf"], [3, "currentPage", "totalElements", "pageSize", "pageChange"], [1, "d-block", "d-md-none", "mobile-cards-container", "mt-3"], [4, "ngIf", "ngIfElse"], ["noDataFallback", ""], [3, "skrSortableColumn", "pageParam", "sort"], ["colHeader", "skrSortableColumn"], ["class", "skr-sort-icon", 3, "asc", "desc", 4, "ngIf"], [1, "skr-sort-icon"], [1, "text-wrap"], [1, "button-action-group"], ["nbButton", "", "size", "small", "status", "info", 3, "click"], [1, "text-center", "text-muted", "py-4"], ["class", "collapsible-mobile-card mb-2", 3, "is-expanded", 4, "ngFor", "ngForOf"], [1, "collapsible-mobile-card", "mb-2"], [1, "card-mobile-header", 3, "click"], [1, "header-left"], ["pack", "eva", 1, "mr-2", "toggle-chevron", 3, "icon"], [1, "mobile-title"], [1, "mobile-status-badge"], ["class", "card-mobile-drawer", 4, "ngIf"], [1, "card-mobile-drawer"], [1, "card-mobile-body"], [1, "mb-2"], [1, "meta-label"], [1, "meta-value-stamp", "font-weight-bold"], [1, "mobile-meta-grid", "mt-2"], [1, "meta-value"], [1, "card-mobile-footer"], ["nbButton", "", "size", "small", "status", "info", 1, "w-100", 3, "click"], ["nbSpinnerSize", "large", "nbSpinnerStatus", "success", 1, "modal-content"], [1, "modal-header"], [1, "modal-title"], ["aria-label", "Close", "type", "button", 1, "close", 3, "click"], ["aria-hidden", "true"], [1, "modal-body"], [1, "row", "form-group"], [1, "col-md-12"], [1, "form-group", "text-uppercase", 2, "border-bottom", "1px solid #e4e9f2"], [1, "col-md-6"], [1, "form-group"], ["for", "academicYear", 1, "label"], ["for", "schoolLocation", 1, "label"], ["for", "batchName", 1, "label"], ["for", "batchStepTarget", 1, "label"], ["for", "candidates", 1, "label"], ["id", "candidateTable", 1, "table", "table-bordered", "table-striped"], [2, "vertical-align", "middle", "text-align", "left", "width", "15%"], [2, "vertical-align", "middle", "text-align", "left", "width", "10%"], [2, "vertical-align", "middle", "text-align", "left", "width", "12%"], ["style", "vertical-align: middle; text-align: left; width: 13%", 4, "ngIf"], [3, "ngClass", 4, "ngFor", "ngForOf", "ngForTrackBy"], [1, "modal-footer"], [1, "row", "w-100"], [1, "col-md-12", "d-flex", "justify-content-between", "p-0"], ["nbButton", "", "status", "danger", 3, "click"], ["class", "ml-2", "nbButton", "", "status", "success", 3, "nbSpinner", "disabled", "click", 4, "ngIf"], [2, "vertical-align", "middle", "text-align", "left", "width", "13%"], [3, "ngClass"], [1, "font-weight-bold", "cursor-pointer", "text-wrap", 3, "click"], [1, "text-muted", "small"], [3, "ngModel", "disabled", "ngModelChange"], ["class", "text-danger small mt-1", 4, "ngIf"], [1, "text-danger", "small", "mt-1"], ["icon", "alert-circle-outline", "pack", "eva"], ["nbButton", "", "status", "success", 1, "ml-2", 3, "nbSpinner", "disabled", "click"]],
        template: function AllReRegisterCandidateListComponent_Template(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div", 0);

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "div", 1);

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](2, "div", 2);

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](3, AllReRegisterCandidateListComponent_button_3_Template, 5, 3, "button", 3);

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](4, AllReRegisterCandidateListComponent_button_4_Template, 5, 5, "button", 4);

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](5, "div", 5);

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](6, "nb-form-field", 6);

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](7, "input", 7);

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](8, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](9, "button", 8);

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](10, "nb-icon", 9);

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](11, AllReRegisterCandidateListComponent_ng_container_11_Template, 20, 12, "ng-container", 10);

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](12, AllReRegisterCandidateListComponent_ng_template_12_Template, 79, 50, "ng-template", null, 11, _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplateRefExtractor"]);
          }

          if (rf & 2) {
            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx.auth.userPermission[ctx.permissions.add]);

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx.auth.userPermission[ctx.permissions["export"]]);

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](8, 7, "other.menu_admission.batch.list.search"));

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("formControl", ctx.search);

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("icon", "search-outline");

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵattribute"]("aria-label", "search data  ");

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", !ctx.datatableHide);
          }
        },
        directives: [_angular_common__WEBPACK_IMPORTED_MODULE_20__.NgIf, _nebular_theme__WEBPACK_IMPORTED_MODULE_17__.NbFormFieldComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_17__.NbInputDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControlDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_17__.NbButtonComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_17__.NbSuffixDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_17__.NbIconComponent, _ng_icons_core__WEBPACK_IMPORTED_MODULE_21__.IconComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_17__.NbSpinnerDirective, _theme_components_status_loading_status_loading_component__WEBPACK_IMPORTED_MODULE_8__.StatusLoadingComponent, _angular_common__WEBPACK_IMPORTED_MODULE_20__.NgForOf, _theme_components_pagination_pagination_component__WEBPACK_IMPORTED_MODULE_9__.PaginationComponent, _theme_directives_sortable_column_directive__WEBPACK_IMPORTED_MODULE_10__.SortableColumnDirective, _angular_common__WEBPACK_IMPORTED_MODULE_20__.NgClass, _nebular_theme__WEBPACK_IMPORTED_MODULE_17__.NbToggleComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.NgModel],
        pipes: [_ngx_translate_core__WEBPACK_IMPORTED_MODULE_19__.TranslatePipe],
        styles: [".card-detail-all-candidate[_ngcontent-%COMP%] {\n  width: 50rem;\n  height: auto;\n}\n\n  .ng-dropdown-panel .ng-option {\n  white-space: normal !important;\n  word-wrap: break-word;\n  line-height: 1.4;\n  padding: 8px 12px;\n  height: auto;\n  min-height: auto;\n}\n\n  .ng-dropdown-panel .ng-option.ng-option-highlighted {\n  white-space: normal !important;\n}\n\n\n\n.text-wrap[_ngcontent-%COMP%] {\n  white-space: normal !important;\n  word-wrap: break-word !important;\n  overflow-wrap: break-word !important;\n}\n\n\n\n.bg-warning[_ngcontent-%COMP%] {\n  background-color: #fff3cd !important;\n}\n\n.bg-warning[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  background-color: #fff3cd !important;\n}\n\n.button-action-group[_ngcontent-%COMP%] {\n  display: flex;\n  grid-gap: 0.35rem;\n  gap: 0.35rem;\n}\n\n\n\n\n\n\n\n.collapsible-mobile-card[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border: 1px solid #edf1f7;\n  border-radius: 0.35rem;\n  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.02);\n  overflow: hidden;\n  transition: border-color 0.2s ease, box-shadow 0.2s ease;\n}\n\n.collapsible-mobile-card.is-expanded[_ngcontent-%COMP%] {\n  border-color: #3366ff;\n  box-shadow: 0 4px 12px rgba(51, 102, 255, 0.08);\n}\n\n.collapsible-mobile-card.is-expanded[_ngcontent-%COMP%]   .card-mobile-header[_ngcontent-%COMP%] {\n  background-color: #f0f4ff;\n}\n\n.collapsible-mobile-card.is-expanded[_ngcontent-%COMP%]   .toggle-chevron[_ngcontent-%COMP%] {\n  color: #3366ff;\n}\n\n.collapsible-mobile-card[_ngcontent-%COMP%]   .card-mobile-header[_ngcontent-%COMP%] {\n  padding: 0.85rem 1rem;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  cursor: pointer;\n  user-select: none;\n  background-color: #ffffff;\n  transition: background-color 0.2s ease;\n}\n\n.collapsible-mobile-card[_ngcontent-%COMP%]   .card-mobile-header[_ngcontent-%COMP%]   .header-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  flex: 1;\n  min-width: 0;\n}\n\n.collapsible-mobile-card[_ngcontent-%COMP%]   .card-mobile-header[_ngcontent-%COMP%]   .toggle-chevron[_ngcontent-%COMP%] {\n  font-size: 1.25rem;\n  color: #8f9bb3;\n  transition: color 0.2s ease;\n}\n\n.collapsible-mobile-card[_ngcontent-%COMP%]   .card-mobile-header[_ngcontent-%COMP%]   .mobile-title[_ngcontent-%COMP%] {\n  font-size: 0.9rem;\n  font-weight: 600;\n  color: #222b45;\n  margin: 0;\n  line-height: 1.3;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.collapsible-mobile-card[_ngcontent-%COMP%]   .card-mobile-header[_ngcontent-%COMP%]   .mobile-status-badge[_ngcontent-%COMP%] {\n  font-size: 0.65rem;\n  font-weight: 700;\n  padding: 0.15rem 0.4rem;\n  border-radius: 0.25rem;\n  text-transform: uppercase;\n  white-space: nowrap;\n  background: #e4e9f2;\n  color: #222b45;\n  margin-left: 0.5rem;\n}\n\n.collapsible-mobile-card[_ngcontent-%COMP%]   .card-mobile-drawer[_ngcontent-%COMP%] {\n  border-top: 1px solid #edf1f7;\n  background-color: #ffffff;\n}\n\n.collapsible-mobile-card[_ngcontent-%COMP%]   .card-mobile-body[_ngcontent-%COMP%] {\n  padding: 1rem;\n}\n\n.collapsible-mobile-card[_ngcontent-%COMP%]   .card-mobile-body[_ngcontent-%COMP%]   .mobile-meta-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  grid-gap: 0.75rem;\n  gap: 0.75rem;\n  border-bottom: 1px dashed #edf1f7;\n  padding-bottom: 0.5rem;\n}\n\n.collapsible-mobile-card[_ngcontent-%COMP%]   .card-mobile-body[_ngcontent-%COMP%]   .meta-label[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 0.7rem;\n  color: #8f9bb3;\n  margin-bottom: 0.15rem;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n\n.collapsible-mobile-card[_ngcontent-%COMP%]   .card-mobile-body[_ngcontent-%COMP%]   .meta-value[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n  font-weight: 600;\n  color: #222b45;\n}\n\n.collapsible-mobile-card[_ngcontent-%COMP%]   .card-mobile-body[_ngcontent-%COMP%]   .meta-value-stamp[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n  color: #222b45;\n}\n\n.collapsible-mobile-card[_ngcontent-%COMP%]   .card-mobile-footer[_ngcontent-%COMP%] {\n  padding: 0.75rem 1rem;\n  background-color: #f7f9fc;\n  border-top: 1px solid #edf1f7;\n  display: flex;\n  grid-gap: 0.5rem;\n  gap: 0.5rem;\n}\n\n.collapsible-mobile-card[_ngcontent-%COMP%]   .card-mobile-footer[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  margin: 0 !important;\n}\n\n@media (max-width: 575.98px) {\n  .w-sm-auto[_ngcontent-%COMP%] {\n    width: 100% !important;\n  }\n}", "button[_ngcontent-%COMP%] {\n        display: inline-flex;\n        align-items: center;\n      }\n      button[_ngcontent-%COMP%]   ng-icon[_ngcontent-%COMP%] {\n        font-size: 1.2em;\n        margin-right: 0.5rem;\n      }"],
        changeDetection: 0
      });
      /***/
    },

    /***/
    6383:
    /*!**************************************************************************************************************************************************!*\
      !*** ./src/app/pages/admission/transfer-candidate/re-register-candidate/re-register-candidate-list/re-register-candidate-list-list.component.ts ***!
      \**************************************************************************************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "ReRegisterCandidateListListComponent": function ReRegisterCandidateListListComponent() {
          return (
            /* binding */
            _ReRegisterCandidateListListComponent
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _angular_forms__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(
      /*! @angular/forms */
      93324);
      /* harmony import */


      var _core_data_permissions__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ../../../../../@core/data/permissions */
      19414);
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
      /*! @angular/core */
      42741);
      /* harmony import */


      var _core_api_auth_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! ../../../../../@core/api/auth.service */
      20586);
      /* harmony import */


      var _nebular_theme__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(
      /*! @nebular/theme */
      53881);
      /* harmony import */


      var _theme_components_select_options_academic_year_academic_year_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ../../../../../@theme/components/select-options/academic-year/academic-year.component */
      51266);
      /* harmony import */


      var _theme_components_select_options_school_level_and_location_filtered_school_level_and_location_filtered_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! ../../../../../@theme/components/select-options/school-level-and-location-filtered/school-level-and-location-filtered.component */
      23414);
      /* harmony import */


      var _core_components_select_batch_select_batch_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! ../../../../../@core/components/select-batch/select-batch.component */
      35860);
      /* harmony import */


      var _angular_common__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(
      /*! @angular/common */
      16274);
      /* harmony import */


      var _theme_components_status_loading_status_loading_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! ../../../../../@theme/components/status-loading/status-loading.component */
      43107);
      /* harmony import */


      var _all_list_re_register_candidate_list_all_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! ./all-list/re-register-candidate-list-all.component */
      70567);
      /* harmony import */


      var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(
      /*! @ngx-translate/core */
      81633);

      function ReRegisterCandidateListListComponent_div_16_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](0, "div", 2);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](1, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelement"](2, "nb-alert", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipe"](3, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("textContent", _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipeBind1"](3, 1, "other.menu_admission.admission_report.academic_year_validation"));
        }
      }

      function ReRegisterCandidateListListComponent_ng_container_17_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelement"](1, "skr-status-loading", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementContainerStart"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](3, "div", 2);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](4, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelement"](5, "skr-all-re-register-candidate-list", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementContainerEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("show", ctx_r1.loading.batch_step);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("academic_year", ctx_r1.paramForm.controls["academic_year"].value)("school_location_id", ctx_r1.paramForm.controls["school_location_id"].value)("schoolLocationName", ctx_r1.paramForm.controls["school_location_name"].value)("school_level_id", ctx_r1.paramForm.controls["school_level_id"].value)("batch_id", ctx_r1.paramForm.controls["batch_id"].value)("batchName", ctx_r1.paramForm.controls["batch_name"].value);
        }
      }

      var _ReRegisterCandidateListListComponent = /*#__PURE__*/function () {
        function _ReRegisterCandidateListListComponent(authService) {
          _classCallCheck(this, _ReRegisterCandidateListListComponent);

          this.authService = authService;
          this.loading = {
            batch_step: false
          };
          this.subscriber = {
            step: null
          };
          this.error = {
            academic_year: 'Please select Academic Year'
          };
          this.activeTab = {
            '1': true,
            '2': false
          };
          this.permissions = {
            view: _core_data_permissions__WEBPACK_IMPORTED_MODULE_0__.PERMISSION_WAITING_LIST_VIEW
          };
          this.batchStep = [];
          this.init = false;
          this.activeTabId = null;
          this.assetType = new _angular_forms__WEBPACK_IMPORTED_MODULE_8__.FormControl(null);
        }

        return _createClass(_ReRegisterCandidateListListComponent, [{
          key: "ngOnInit",
          value: function ngOnInit() {
            this.initParamForm();
          }
        }, {
          key: "initParamForm",
          value: function initParamForm() {
            this.paramForm = new _angular_forms__WEBPACK_IMPORTED_MODULE_8__.FormGroup({
              academic_year: new _angular_forms__WEBPACK_IMPORTED_MODULE_8__.FormControl(null),
              school_level_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_8__.FormControl(null),
              school_level_name: new _angular_forms__WEBPACK_IMPORTED_MODULE_8__.FormControl(null),
              school_location_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_8__.FormControl(null),
              school_location_name: new _angular_forms__WEBPACK_IMPORTED_MODULE_8__.FormControl(null),
              batch_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_8__.FormControl(null),
              batch_name: new _angular_forms__WEBPACK_IMPORTED_MODULE_8__.FormControl(null)
            });
          }
        }, {
          key: "onChangeAcademicYear",
          value: function onChangeAcademicYear(item) {
            this.paramForm.controls['academic_year'].setValue(item ? item.academic_year_val : null);
            this.paramForm.controls['school_location_id'].setValue(null);
            this.paramForm.controls['school_location_name'].setValue(null);
            this.paramForm.controls['school_level_id'].setValue(null);
            this.paramForm.controls['school_level_name'].setValue(null);
            this.paramForm.controls['batch_id'].setValue(null);
            this.paramForm.controls['batch_name'].setValue(null);
          }
        }, {
          key: "onChangeSchoolLevelAndLocation",
          value: function onChangeSchoolLevelAndLocation(item) {
            this.paramForm.controls['school_location_id'].markAsTouched();
            this.paramForm.controls['school_location_id'].setValue(item ? item.school_location_id : null);
            this.paramForm.controls['school_location_name'].setValue(item ? item.school_short_name : null);
            this.paramForm.controls['school_level_id'].markAsTouched();
            this.paramForm.controls['school_level_id'].setValue(item ? item.school_level_id : null);
            this.paramForm.controls['school_level_name'].setValue(item ? item.school_level_name : null);
            this.paramForm.controls['batch_id'].setValue(null);
            this.paramForm.controls['batch_name'].setValue(null);
          }
        }, {
          key: "onChangeBatch",
          value: function onChangeBatch(item) {
            this.paramForm.controls['batch_id'].setValue(item ? item.batch_id : null);
            this.paramForm.controls['batch_name'].setValue(item ? item.batch_name : null);
          }
        }, {
          key: "onChangeTab",
          value: function onChangeTab(item) {
            this.activeTabId = item.tabId;
          }
        }]);
      }();

      _ReRegisterCandidateListListComponent.ɵfac = function ReRegisterCandidateListListComponent_Factory(t) {
        return new (t || _ReRegisterCandidateListListComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵdirectiveInject"](_core_api_auth_service__WEBPACK_IMPORTED_MODULE_1__.AuthService));
      };

      _ReRegisterCandidateListListComponent.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵdefineComponent"]({
        type: _ReRegisterCandidateListListComponent,
        selectors: [["skr-re-register-candidate-list"]],
        decls: 18,
        vars: 21,
        consts: [[3, "formGroup"], [1, "col-md-12", "mt-3"], [1, "row"], [1, "col-md-3", "mb-3", "pl-0"], [3, "tag", "placeholder", "academicYearChanged"], [3, "isDisabled", "academicYear", "usingLocalStorage", "schoolLevelAndLocationChanged"], [3, "academicYear", "isDisabled", "schoolLevelId", "placeholder", "isUsedForRead", "schoolLocationId", "batchChanged"], [1, "col-md-12", "mb-3", "pl-0"], ["class", "row", 4, "ngIf"], [4, "ngIf"], [1, "col-md-12"], ["status", "warning", 3, "textContent"], [1, "mt-3", 3, "show"], [3, "academic_year", "school_location_id", "schoolLocationName", "school_level_id", "batch_id", "batchName"]],
        template: function ReRegisterCandidateListListComponent_Template(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](0, "nb-card");

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](1, "nb-card-body", 0);

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](2, "div", 1);

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](3, "div", 2);

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](4, "div", 3);

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](5, "skr-select-academic-year", 4);

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵlistener"]("academicYearChanged", function ReRegisterCandidateListListComponent_Template_skr_select_academic_year_academicYearChanged_5_listener($event) {
              return ctx.onChangeAcademicYear($event);
            });

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipe"](6, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](7, "div", 3);

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](8, "skr-select-school-level-and-location-filtered", 5);

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵlistener"]("schoolLevelAndLocationChanged", function ReRegisterCandidateListListComponent_Template_skr_select_school_level_and_location_filtered_schoolLevelAndLocationChanged_8_listener($event) {
              return ctx.onChangeSchoolLevelAndLocation($event);
            });

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](9, "div", 3);

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](10, "skr-select-batch", 6);

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵlistener"]("batchChanged", function ReRegisterCandidateListListComponent_Template_skr_select_batch_batchChanged_10_listener($event) {
              return ctx.onChangeBatch($event);
            });

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipe"](11, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](12, "div", 7);

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](13, "span");

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](14);

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipe"](15, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtemplate"](16, ReRegisterCandidateListListComponent_div_16_Template, 4, 3, "div", 8);

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtemplate"](17, ReRegisterCandidateListListComponent_ng_container_17_Template, 6, 7, "ng-container", 9);

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
          }

          if (rf & 2) {
            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("formGroup", ctx.paramForm);

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](4);

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("tag", "re_register_candidate_list")("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipeBind1"](6, 15, "All Academic Years"));

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](3);

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("isDisabled", !ctx.paramForm.get("academic_year").value)("academicYear", ctx.paramForm.get("academic_year").value)("usingLocalStorage", false);

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](2);

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("academicYear", ctx.paramForm.controls["academic_year"].value)("isDisabled", !ctx.paramForm.controls["school_location_id"].value)("schoolLevelId", ctx.paramForm.controls["school_level_id"].value)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipeBind1"](11, 17, "All Batches"))("isUsedForRead", true)("schoolLocationId", ctx.paramForm.controls["school_location_id"].value);

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](4);

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtextInterpolate1"]("*", _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipeBind1"](15, 19, "other.menu_admission.re_register_candidate.list.all_parameters_refer_to_the_batch_target"), "");

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](2);

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("ngIf", !ctx.paramForm.controls["academic_year"].value);

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("ngIf", ctx.paramForm.controls["academic_year"].value);
          }
        },
        directives: [_nebular_theme__WEBPACK_IMPORTED_MODULE_9__.NbCardComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_9__.NbCardBodyComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_8__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_8__.FormGroupDirective, _theme_components_select_options_academic_year_academic_year_component__WEBPACK_IMPORTED_MODULE_2__.AcademicYearComponent, _theme_components_select_options_school_level_and_location_filtered_school_level_and_location_filtered_component__WEBPACK_IMPORTED_MODULE_3__.SchoolLevelAndLocationFilteredComponent, _core_components_select_batch_select_batch_component__WEBPACK_IMPORTED_MODULE_4__.SelectBatchComponent, _angular_common__WEBPACK_IMPORTED_MODULE_10__.NgIf, _nebular_theme__WEBPACK_IMPORTED_MODULE_9__.NbAlertComponent, _theme_components_status_loading_status_loading_component__WEBPACK_IMPORTED_MODULE_5__.StatusLoadingComponent, _all_list_re_register_candidate_list_all_component__WEBPACK_IMPORTED_MODULE_6__.AllReRegisterCandidateListComponent],
        pipes: [_ngx_translate_core__WEBPACK_IMPORTED_MODULE_11__.TranslatePipe],
        styles: [""],
        changeDetection: 0
      });
      /***/
    },

    /***/
    66206:
    /*!*****************************************************************************************!*\
      !*** ./src/app/pages/admission/transfer-candidate/transfer-candidate-routing.module.ts ***!
      \*****************************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "TransferCandidateRoutingModule": function TransferCandidateRoutingModule() {
          return (
            /* binding */
            _TransferCandidateRoutingModule
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _angular_router__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
      /*! @angular/router */
      29535);
      /* harmony import */


      var _waiting_list_waiting_list_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ./waiting-list/waiting-list.component */
      59148);
      /* harmony import */


      var _waiting_list_waiting_list_waiting_list_list_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! ./waiting-list/waiting-list/waiting-list-list.component */
      53669);
      /* harmony import */


      var _waiting_list_waiting_list_add_waiting_list_add_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ./waiting-list/waiting-list-add/waiting-list-add.component */
      84164);
      /* harmony import */


      var _re_register_candidate_re_register_candidate_list_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! ./re-register-candidate/re-register-candidate-list.component */
      33193);
      /* harmony import */


      var _re_register_candidate_re_register_candidate_list_re_register_candidate_list_list_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! ./re-register-candidate/re-register-candidate-list/re-register-candidate-list-list.component */
      6383);
      /* harmony import */


      var _re_register_candidate_re_register_candidate_list_add_re_register_candidate_list_add_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! ./re-register-candidate/re-register-candidate-list-add/re-register-candidate-list-add.component */
      36633);
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! @angular/core */
      42741); // Waiting List Components
      // Re-Register Candidate Components


      var routes = [{
        path: 'waiting-list',
        component: _waiting_list_waiting_list_component__WEBPACK_IMPORTED_MODULE_0__.WaitingListComponent,
        children: [{
          path: '',
          component: _waiting_list_waiting_list_waiting_list_list_component__WEBPACK_IMPORTED_MODULE_1__.WaitingListListComponent,
          data: {
            breadcrumb: {
              label: 'menu.admission.waiting_list',
              info: 'people-outline'
            }
          }
        }, {
          path: 'add-waiting-list',
          component: _waiting_list_waiting_list_add_waiting_list_add_component__WEBPACK_IMPORTED_MODULE_2__.WaitingListAddComponent,
          data: {
            breadcrumb: {
              label: 'other.menu_admission.waiting_list.add_waiting_list',
              info: 'plus-outline'
            }
          }
        }]
      }, {
        path: 're-register-candidate',
        component: _re_register_candidate_re_register_candidate_list_component__WEBPACK_IMPORTED_MODULE_3__.ReRegisterCandidateListComponent,
        children: [{
          path: '',
          component: _re_register_candidate_re_register_candidate_list_re_register_candidate_list_list_component__WEBPACK_IMPORTED_MODULE_4__.ReRegisterCandidateListListComponent,
          data: {
            breadcrumb: {
              label: 'menu.admission.re_register_candidate',
              info: 'people-outline'
            }
          }
        }, {
          path: 'add-re-register-candidate',
          component: _re_register_candidate_re_register_candidate_list_add_re_register_candidate_list_add_component__WEBPACK_IMPORTED_MODULE_5__.ReRegisterCandidateListAddComponent,
          data: {
            breadcrumb: {
              label: 'other.menu_admission.re_register_candidate.add_re_register_candidate',
              info: 'plus-outline'
            }
          }
        }]
      }];

      var _TransferCandidateRoutingModule = /*#__PURE__*/_createClass(function _TransferCandidateRoutingModule() {
        _classCallCheck(this, _TransferCandidateRoutingModule);
      });

      _TransferCandidateRoutingModule.ɵfac = function TransferCandidateRoutingModule_Factory(t) {
        return new (t || _TransferCandidateRoutingModule)();
      };

      _TransferCandidateRoutingModule.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdefineNgModule"]({
        type: _TransferCandidateRoutingModule
      });
      _TransferCandidateRoutingModule.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdefineInjector"]({
        imports: [[_angular_router__WEBPACK_IMPORTED_MODULE_7__.RouterModule.forChild(routes)], _angular_router__WEBPACK_IMPORTED_MODULE_7__.RouterModule]
      });

      (function () {
        (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵsetNgModuleScope"](_TransferCandidateRoutingModule, {
          imports: [_angular_router__WEBPACK_IMPORTED_MODULE_7__.RouterModule],
          exports: [_angular_router__WEBPACK_IMPORTED_MODULE_7__.RouterModule]
        });
      })();
      /***/

    },

    /***/
    79508:
    /*!*********************************************************************************!*\
      !*** ./src/app/pages/admission/transfer-candidate/transfer-candidate.module.ts ***!
      \*********************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "TransferCandidateModule": function TransferCandidateModule() {
          return (
            /* binding */
            _TransferCandidateModule
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _angular_common__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(
      /*! @angular/common */
      16274);
      /* harmony import */


      var _angular_forms__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(
      /*! @angular/forms */
      93324);
      /* harmony import */


      var _transfer_candidate_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ./transfer-candidate-routing.module */
      66206);
      /* harmony import */


      var _nebular_theme__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(
      /*! @nebular/theme */
      53881);
      /* harmony import */


      var _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(
      /*! @swimlane/ngx-datatable */
      85297);
      /* harmony import */


      var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(
      /*! @ngx-translate/core */
      81633);
      /* harmony import */


      var _ng_icons_core__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(
      /*! @ng-icons/core */
      39734);
      /* harmony import */


      var _ng_icons_heroicons__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(
      /*! @ng-icons/heroicons */
      45711);
      /* harmony import */


      var _theme_theme_module__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! ../../../@theme/theme.module */
      1230);
      /* harmony import */


      var _core_components_admission_candidate_export_excel_admission_candidate_export_excel_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ../../../@core/components/admission-candidate-export-excel/admission-candidate-export-excel.module */
      77745);
      /* harmony import */


      var _core_components_select_batch_select_batch_module__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! ../../../@core/components/select-batch/select-batch.module */
      28490);
      /* harmony import */


      var _core_components_select_batch_step_select_batch_step_module__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! ../../../@core/components/select-batch-step/select-batch-step.module */
      37793);
      /* harmony import */


      var _theme_components_select_options_academic_year_academic_year_module__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! ../../../@theme/components/select-options/academic-year/academic-year.module */
      34297);
      /* harmony import */


      var _theme_components_select_options_school_level_and_location_filtered_school_level_and_location_filtered_module__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! ../../../@theme/components/select-options/school-level-and-location-filtered/school-level-and-location-filtered.module */
      74338);
      /* harmony import */


      var _theme_components_select_options_year_level_filtered_year_level_filtered_module__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
      /*! ../../../@theme/components/select-options/year-level-filtered/year-level-filtered.module */
      80794);
      /* harmony import */


      var _waiting_list_waiting_list_component__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(
      /*! ./waiting-list/waiting-list.component */
      59148);
      /* harmony import */


      var _waiting_list_waiting_list_waiting_list_list_component__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(
      /*! ./waiting-list/waiting-list/waiting-list-list.component */
      53669);
      /* harmony import */


      var _waiting_list_waiting_list_all_list_waiting_list_all_component__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(
      /*! ./waiting-list/waiting-list/all-list/waiting-list-all.component */
      39423);
      /* harmony import */


      var _waiting_list_waiting_list_add_waiting_list_add_component__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(
      /*! ./waiting-list/waiting-list-add/waiting-list-add.component */
      84164);
      /* harmony import */


      var _re_register_candidate_re_register_candidate_list_component__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(
      /*! ./re-register-candidate/re-register-candidate-list.component */
      33193);
      /* harmony import */


      var _re_register_candidate_re_register_candidate_list_re_register_candidate_list_list_component__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(
      /*! ./re-register-candidate/re-register-candidate-list/re-register-candidate-list-list.component */
      6383);
      /* harmony import */


      var _re_register_candidate_re_register_candidate_list_all_list_re_register_candidate_list_all_component__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(
      /*! ./re-register-candidate/re-register-candidate-list/all-list/re-register-candidate-list-all.component */
      70567);
      /* harmony import */


      var _re_register_candidate_re_register_candidate_list_add_re_register_candidate_list_add_component__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(
      /*! ./re-register-candidate/re-register-candidate-list-add/re-register-candidate-list-add.component */
      36633);
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(
      /*! @angular/core */
      42741); // Nebular Modules
      // Third-party Modules
      // Sokrates Modules
      // Waiting List Components
      // Re-Register Candidate Components


      var _TransferCandidateModule = /*#__PURE__*/_createClass(function _TransferCandidateModule() {
        _classCallCheck(this, _TransferCandidateModule);
      });

      _TransferCandidateModule.ɵfac = function TransferCandidateModule_Factory(t) {
        return new (t || _TransferCandidateModule)();
      };

      _TransferCandidateModule.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵdefineNgModule"]({
        type: _TransferCandidateModule
      });
      _TransferCandidateModule.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵdefineInjector"]({
        imports: [[_angular_common__WEBPACK_IMPORTED_MODULE_17__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_18__.FormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_18__.ReactiveFormsModule, _transfer_candidate_routing_module__WEBPACK_IMPORTED_MODULE_0__.TransferCandidateRoutingModule, // Nebular
        _nebular_theme__WEBPACK_IMPORTED_MODULE_19__.NbAlertModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_19__.NbButtonModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_19__.NbCardModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_19__.NbCheckboxModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_19__.NbFormFieldModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_19__.NbIconModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_19__.NbInputModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_19__.NbSearchModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_19__.NbSpinnerModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_19__.NbTabsetModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_19__.NbToggleModule, // Third-party
        _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_20__.NgxDatatableModule, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_21__.TranslateModule, _ng_icons_core__WEBPACK_IMPORTED_MODULE_22__.NgIconsModule.withIcons({
          HeroExclamationCircle: _ng_icons_heroicons__WEBPACK_IMPORTED_MODULE_23__.HeroExclamationCircle
        }), // Sokrates
        _theme_theme_module__WEBPACK_IMPORTED_MODULE_1__.ThemeModule, _core_components_admission_candidate_export_excel_admission_candidate_export_excel_module__WEBPACK_IMPORTED_MODULE_2__.AdmissionCandidateExportExcelModule, _core_components_select_batch_select_batch_module__WEBPACK_IMPORTED_MODULE_3__.SelectBatchModule, _core_components_select_batch_step_select_batch_step_module__WEBPACK_IMPORTED_MODULE_4__.SelectBatchStepModule, _theme_components_select_options_academic_year_academic_year_module__WEBPACK_IMPORTED_MODULE_5__.AcademicYearModule, _theme_components_select_options_school_level_and_location_filtered_school_level_and_location_filtered_module__WEBPACK_IMPORTED_MODULE_6__.SchoolLevelAndLocationFilteredModule, _theme_components_select_options_year_level_filtered_year_level_filtered_module__WEBPACK_IMPORTED_MODULE_7__.YearLevelFilteredModule]]
      });

      (function () {
        (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵsetNgModuleScope"](_TransferCandidateModule, {
          declarations: [// Waiting List
          _waiting_list_waiting_list_component__WEBPACK_IMPORTED_MODULE_8__.WaitingListComponent, _waiting_list_waiting_list_waiting_list_list_component__WEBPACK_IMPORTED_MODULE_9__.WaitingListListComponent, _waiting_list_waiting_list_all_list_waiting_list_all_component__WEBPACK_IMPORTED_MODULE_10__.AllCandidateWaitingListComponent, _waiting_list_waiting_list_add_waiting_list_add_component__WEBPACK_IMPORTED_MODULE_11__.WaitingListAddComponent, // Re-Register Candidate
          _re_register_candidate_re_register_candidate_list_component__WEBPACK_IMPORTED_MODULE_12__.ReRegisterCandidateListComponent, _re_register_candidate_re_register_candidate_list_re_register_candidate_list_list_component__WEBPACK_IMPORTED_MODULE_13__.ReRegisterCandidateListListComponent, _re_register_candidate_re_register_candidate_list_all_list_re_register_candidate_list_all_component__WEBPACK_IMPORTED_MODULE_14__.AllReRegisterCandidateListComponent, _re_register_candidate_re_register_candidate_list_add_re_register_candidate_list_add_component__WEBPACK_IMPORTED_MODULE_15__.ReRegisterCandidateListAddComponent],
          imports: [_angular_common__WEBPACK_IMPORTED_MODULE_17__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_18__.FormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_18__.ReactiveFormsModule, _transfer_candidate_routing_module__WEBPACK_IMPORTED_MODULE_0__.TransferCandidateRoutingModule, // Nebular
          _nebular_theme__WEBPACK_IMPORTED_MODULE_19__.NbAlertModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_19__.NbButtonModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_19__.NbCardModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_19__.NbCheckboxModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_19__.NbFormFieldModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_19__.NbIconModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_19__.NbInputModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_19__.NbSearchModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_19__.NbSpinnerModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_19__.NbTabsetModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_19__.NbToggleModule, // Third-party
          _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_20__.NgxDatatableModule, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_21__.TranslateModule, _ng_icons_core__WEBPACK_IMPORTED_MODULE_22__.NgIconsModule, // Sokrates
          _theme_theme_module__WEBPACK_IMPORTED_MODULE_1__.ThemeModule, _core_components_admission_candidate_export_excel_admission_candidate_export_excel_module__WEBPACK_IMPORTED_MODULE_2__.AdmissionCandidateExportExcelModule, _core_components_select_batch_select_batch_module__WEBPACK_IMPORTED_MODULE_3__.SelectBatchModule, _core_components_select_batch_step_select_batch_step_module__WEBPACK_IMPORTED_MODULE_4__.SelectBatchStepModule, _theme_components_select_options_academic_year_academic_year_module__WEBPACK_IMPORTED_MODULE_5__.AcademicYearModule, _theme_components_select_options_school_level_and_location_filtered_school_level_and_location_filtered_module__WEBPACK_IMPORTED_MODULE_6__.SchoolLevelAndLocationFilteredModule, _theme_components_select_options_year_level_filtered_year_level_filtered_module__WEBPACK_IMPORTED_MODULE_7__.YearLevelFilteredModule]
        });
      })();
      /***/

    },

    /***/
    84164:
    /*!****************************************************************************************************************!*\
      !*** ./src/app/pages/admission/transfer-candidate/waiting-list/waiting-list-add/waiting-list-add.component.ts ***!
      \****************************************************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "WaitingListAddComponent": function WaitingListAddComponent() {
          return (
            /* binding */
            _WaitingListAddComponent
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _angular_forms__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(
      /*! @angular/forms */
      93324);
      /* harmony import */


      var _core_data_code__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ../../../../../@core/data/code */
      93605);
      /* harmony import */


      var sweetalert2__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! sweetalert2 */
      3420);
      /* harmony import */


      var sweetalert2__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(sweetalert2__WEBPACK_IMPORTED_MODULE_1__);
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(
      /*! @angular/core */
      42741);
      /* harmony import */


      var _angular_router__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(
      /*! @angular/router */
      29535);
      /* harmony import */


      var _nebular_theme__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(
      /*! @nebular/theme */
      53881);
      /* harmony import */


      var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(
      /*! @ngx-translate/core */
      81633);
      /* harmony import */


      var _core_api_auth_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ../../../../../@core/api/auth.service */
      20586);
      /* harmony import */


      var _core_api_admission_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! ../../../../../@core/api/admission.service */
      78891);
      /* harmony import */


      var _angular_common__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(
      /*! @angular/common */
      16274);
      /* harmony import */


      var _theme_components_select_options_academic_year_academic_year_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! ../../../../../@theme/components/select-options/academic-year/academic-year.component */
      51266);
      /* harmony import */


      var _theme_components_select_options_school_level_and_location_filtered_school_level_and_location_filtered_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! ../../../../../@theme/components/select-options/school-level-and-location-filtered/school-level-and-location-filtered.component */
      23414);
      /* harmony import */


      var _core_components_select_batch_select_batch_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! ../../../../../@core/components/select-batch/select-batch.component */
      35860);
      /* harmony import */


      var _ng_icons_core__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(
      /*! @ng-icons/core */
      39734);
      /* harmony import */


      var _theme_components_status_loading_status_loading_component__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
      /*! ../../../../../@theme/components/status-loading/status-loading.component */
      43107);

      function WaitingListAddComponent_nb_alert_0_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "nb-alert", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("closable", false);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", ctx_r0.error, "\n");
        }
      }

      function WaitingListAddComponent_tr_44_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "tr");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "td", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](2, "skr-status-loading", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("show", ctx_r2.loading);
        }
      }

      function WaitingListAddComponent_tr_45_Template(rf, ctx) {
        if (rf & 1) {
          var _r6 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "tr");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "td");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "nb-checkbox", 22);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("ngModelChange", function WaitingListAddComponent_tr_45_Template_nb_checkbox_ngModelChange_2_listener($event) {
            var restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r6);

            var candidate_r4 = restoredCtx.$implicit;
            return candidate_r4.selected = $event;
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](3, "td");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](5, "td");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](6);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](7, "td");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](8);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var candidate_r4 = ctx.$implicit;

          var ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpropertyInterpolate1"]("name", "candidate_", candidate_r4.id, "");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngModel", candidate_r4.selected)("disabled", ctx_r3.submitLoading);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](candidate_r4.candidate_name);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](candidate_r4.form_number);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](candidate_r4.formatted_status);
        }
      }

      var _WaitingListAddComponent = /*#__PURE__*/function () {
        function _WaitingListAddComponent(ref, router, route, toastr, fb, translate, authService, admissionService) {
          _classCallCheck(this, _WaitingListAddComponent);

          this.ref = ref;
          this.router = router;
          this.route = route;
          this.toastr = toastr;
          this.fb = fb;
          this.translate = translate;
          this.authService = authService;
          this.admissionService = admissionService;
          this.error = null;
          this.candidateList = [];
          this.item = null;
          this.selected = [];
          this.students = [];
          this.destinations = [];
          this.loading = false;
          this.submitLoading = false;
        }

        return _createClass(_WaitingListAddComponent, [{
          key: "ngOnInit",
          value: function ngOnInit() {
            this.loading = false;
            this.submitLoading = false;
            this.initInternalForm();
          }
        }, {
          key: "initInternalForm",
          value: function initInternalForm() {
            this.internalForm = new _angular_forms__WEBPACK_IMPORTED_MODULE_9__.FormGroup({
              academic_year: new _angular_forms__WEBPACK_IMPORTED_MODULE_9__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.Validators.required),
              school_level_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_9__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.Validators.required),
              school_level_id_target: new _angular_forms__WEBPACK_IMPORTED_MODULE_9__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.Validators.required),
              school_location_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_9__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.Validators.required),
              school_location_id_target: new _angular_forms__WEBPACK_IMPORTED_MODULE_9__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.Validators.required),
              batch_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_9__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.Validators.required),
              batch_id_target: new _angular_forms__WEBPACK_IMPORTED_MODULE_9__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.Validators.required)
            });
            this.ref.detectChanges();
          }
        }, {
          key: "ngOnChanges",
          value: function ngOnChanges(changes) {}
        }, {
          key: "onSubmit",
          value: function onSubmit() {
            var _this16 = this;

            this.translate.get(['other.menu_admission.waiting_list.add.add_candidate_confirm_title', 'other.menu_admission.waiting_list.add.add_candidate_confirm_text', 'other.menu_admission.waiting_list.add.yes', 'other.menu_admission.waiting_list.add.cancel', 'other.menu_admission.waiting_list.add.add_candidate_success_title', 'other.menu_admission.waiting_list.add.add_candidate_success_text', 'other.menu_admission.waiting_list.add.add_candidate_error_title', 'other.menu_admission.waiting_list.add.error_text', 'other.menu_admission.waiting_list.add.error']).subscribe(function (translations) {
              sweetalert2__WEBPACK_IMPORTED_MODULE_1___default().fire({
                title: translations['other.menu_admission.waiting_list.add.add_candidate_confirm_title'],
                text: translations['other.menu_admission.waiting_list.add.add_candidate_confirm_text'],
                icon: 'warning',
                showCancelButton: true,
                confirmButtonColor: '#3085d6',
                cancelButtonColor: '#d33',
                confirmButtonText: translations['other.menu_admission.waiting_list.add.yes'],
                cancelButtonText: translations['other.menu_admission.waiting_list.add.cancel'],
                reverseButtons: true
              }).then(function (result) {
                if (result.isConfirmed) {
                  _this16.postponeCandidate();
                }
              });
            });
          }
        }, {
          key: "onChangeAcademicYear",
          value: function onChangeAcademicYear(item) {
            this.candidateList = [];
            this.internalForm.controls['academic_year'].markAsTouched();
            this.internalForm.controls['academic_year'].setValue(item ? item.academic_year_val : null);
            this.internalForm.controls['school_location_id'].setValue(null);
            this.internalForm.controls['school_level_id'].setValue(null);
            this.internalForm.controls['batch_id'].setValue(null);
            this.item = null;
            this.ref.detectChanges();
          }
        }, {
          key: "onChangeSchoolLevelAndLocation",
          value: function onChangeSchoolLevelAndLocation(item) {
            this.candidateList = [];
            this.internalForm.controls['school_location_id'].markAsTouched();
            this.internalForm.controls['school_location_id'].setValue(item ? +item.school_location_id : null);
            this.internalForm.controls['school_level_id'].markAsTouched();
            this.internalForm.controls['school_level_id'].setValue(item ? +item.school_level_id : null);
            this.destinations = [];
            this.students = [];
            this.selected = [];
            this.item = null;
            this.ref.detectChanges();
          }
        }, {
          key: "onChangeSchoolLevelAndLocationTarget",
          value: function onChangeSchoolLevelAndLocationTarget(item) {
            this.internalForm.controls['school_level_id_target'].markAsTouched();
            this.internalForm.controls['school_level_id_target'].setValue(item ? +item.school_level_id : null);
            this.internalForm.controls['school_location_id_target'].markAsTouched();
            this.internalForm.controls['school_location_id_target'].setValue(item ? +item.school_location_id : null);
            this.destinations = [];
            this.students = [];
            this.selected = [];
            this.item = null;
            this.ref.detectChanges();
          }
        }, {
          key: "onChangeBatch",
          value: function onChangeBatch(item) {
            var _this17 = this;

            this.internalForm.controls['batch_id'].setValue(item ? +item.batch_id : null);
            this.loading = true;
            this.candidateList = [];
            this.ref.detectChanges();
            this.admissionService.getListWaitingListCandidate(this.internalForm.value).subscribe(function (res) {
              if (res.status) {
                _this17.candidateList = (res.data || []).map(function (candidate) {
                  return Object.assign(Object.assign({}, candidate), {
                    formatted_status: _this17.formatStatus(candidate.current_status)
                  });
                });
              } else {
                _this17.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);

                _this17.candidateList = [];
              }

              _this17.loading = false;

              _this17.ref.detectChanges();
            }, function (error) {
              _this17.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);

              _this17.loading = false;

              _this17.ref.detectChanges();
            });
          }
        }, {
          key: "formatStatus",
          value: function formatStatus(status) {
            if (!status) return '';
            return status.split('_').map(function (word) {
              return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
            }).join(' ');
          }
        }, {
          key: "postponeCandidate",
          value: function postponeCandidate() {
            var _this18 = this;

            this.submitLoading = true;
            this.ref.detectChanges();

            try {
              var submittedData = {
                candidate_ids: this.candidateList.filter(function (candidate) {
                  return candidate.selected === true;
                }).map(function (candidate) {
                  return candidate.candidate_id;
                }),
                filters: this.internalForm.value
              };
              this.admissionService.postponeCandidate(submittedData).subscribe(function (res) {
                if (res.status) {
                  _this18.toastr.success(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.success.success);

                  _this18.submitLoading = false;

                  _this18.ref.detectChanges();

                  _this18.router.navigate(['/pages/admission/waiting-list']);
                } else {
                  _this18.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);

                  _this18.submitLoading = false;

                  _this18.ref.detectChanges();
                }
              }, function (error) {
                _this18.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);

                _this18.submitLoading = false;

                _this18.ref.detectChanges();
              });
            } catch (error) {
              this.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
              this.submitLoading = false;
              this.ref.detectChanges();
            }
          }
        }, {
          key: "onChangeBatchTarget",
          value: function onChangeBatchTarget(item) {
            this.internalForm.controls['batch_id_target'].setValue(item ? +item.batch_id : null);
          }
        }, {
          key: "isSubmitButtonEnabled",
          get: function get() {
            var batchTargetControl = this.internalForm.get('batch_id_target');
            var batchTargetSelected = (batchTargetControl === null || batchTargetControl === void 0 ? void 0 : batchTargetControl.value) != null;
            var atLeastOneCandidateSelected = this.candidateList.some(function (candidate) {
              return candidate.selected;
            });
            return batchTargetSelected && atLeastOneCandidateSelected && !this.submitLoading;
          }
        }]);
      }();

      _WaitingListAddComponent.ɵfac = function WaitingListAddComponent_Factory(t) {
        return new (t || _WaitingListAddComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_8__.ChangeDetectorRef), _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_10__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_10__.ActivatedRoute), _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_11__.NbToastrService), _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](_angular_forms__WEBPACK_IMPORTED_MODULE_9__.FormBuilder), _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](_ngx_translate_core__WEBPACK_IMPORTED_MODULE_12__.TranslateService), _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](_core_api_auth_service__WEBPACK_IMPORTED_MODULE_2__.AuthService), _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](_core_api_admission_service__WEBPACK_IMPORTED_MODULE_3__.AdmissionService));
      };

      _WaitingListAddComponent.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdefineComponent"]({
        type: _WaitingListAddComponent,
        selectors: [["skr-waiting-list-add"]],
        features: [_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵNgOnChangesFeature"]],
        decls: 49,
        vars: 29,
        consts: [["status", "danger", 3, "closable", 4, "ngIf"], [3, "ngSubmit"], ["waitingListForm", "ngForm"], [1, "form-group"], ["for", "academicYear"], [3, "usingLocalStorage", "academicYearChanged"], ["for", "schoolLocation"], [3, "academicYear", "isDisabled", "usingLocalStorage", "schoolLevelAndLocationChanged"], ["for", "batchName"], [3, "academicYear", "isDisabled", "schoolLevelId", "placeholder", "isUsedForRead", "schoolLocationId", "batchChanged"], ["for", "schoolLocationTarget"], ["for", "batchTargetName"], [3, "academicYear", "isDisabled", "schoolLevelId", "schoolLocationId", "placeholder", "isUsedForRead", "batchChanged"], ["for", "candidateTable"], ["id", "candidateTable", 1, "table", "table-bordered", "table-striped"], [4, "ngIf"], [4, "ngFor", "ngForOf"], ["nbButton", "", "status", "warning", "type", "button", 3, "nbSpinner", "disabled", "click"], ["name", "heroExclamationCircle", 1, "mr-2"], ["status", "danger", 3, "closable"], ["colspan", "3"], [1, "mt-3", 3, "show"], [3, "ngModel", "name", "disabled", "ngModelChange"]],
        template: function WaitingListAddComponent_Template(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](0, WaitingListAddComponent_nb_alert_0_Template, 2, 2, "nb-alert", 0);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "nb-card");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "nb-card-header");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3, " Tambah Kandidat ke Waiting List ");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](4, "nb-card-body");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](5, "form", 1, 2);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("ngSubmit", function WaitingListAddComponent_Template_form_ngSubmit_5_listener() {
              return ctx.onSubmit();
            });

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](7, "div", 3);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](8, "label", 4);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](9, "Tahun Akademik");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](10, "skr-select-academic-year", 5);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("academicYearChanged", function WaitingListAddComponent_Template_skr_select_academic_year_academicYearChanged_10_listener($event) {
              return ctx.onChangeAcademicYear($event);
            });

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](11, "div", 3);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](12, "label", 6);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](13, "Lokasi Sekolah");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](14, "skr-select-school-level-and-location-filtered", 7);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("schoolLevelAndLocationChanged", function WaitingListAddComponent_Template_skr_select_school_level_and_location_filtered_schoolLevelAndLocationChanged_14_listener($event) {
              return ctx.onChangeSchoolLevelAndLocation($event);
            });

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](15, "div", 3);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](16, "label", 8);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](17, "Nama Batch");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](18, "skr-select-batch", 9);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("batchChanged", function WaitingListAddComponent_Template_skr_select_batch_batchChanged_18_listener($event) {
              return ctx.onChangeBatch($event);
            });

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](19, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](20, "div", 3);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](21, "label", 10);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](22, "Lokasi Sekolah Target");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](23, "skr-select-school-level-and-location-filtered", 7);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("schoolLevelAndLocationChanged", function WaitingListAddComponent_Template_skr_select_school_level_and_location_filtered_schoolLevelAndLocationChanged_23_listener($event) {
              return ctx.onChangeSchoolLevelAndLocationTarget($event);
            });

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](24, "div", 3);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](25, "label", 11);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](26, "Target Batch");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](27, "skr-select-batch", 12);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("batchChanged", function WaitingListAddComponent_Template_skr_select_batch_batchChanged_27_listener($event) {
              return ctx.onChangeBatchTarget($event);
            });

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](28, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](29, "div", 3);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](30, "label", 13);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](31, "Nama Kandidat");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](32, "table", 14);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](33, "thead");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](34, "tr");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](35, "th");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](36, "Pilih");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](37, "th");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](38, "Nama");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](39, "th");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](40, "Nomor Form");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](41, "th");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](42, "Status Terakhir");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](43, "tbody");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](44, WaitingListAddComponent_tr_44_Template, 3, 1, "tr", 15);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](45, WaitingListAddComponent_tr_45_Template, 9, 6, "tr", 16);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](46, "button", 17);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function WaitingListAddComponent_Template_button_click_46_listener() {
              return ctx.onSubmit();
            });

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](47, "ng-icon", 18);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](48, " Tambahkan ke Waiting List ");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          }

          if (rf & 2) {
            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.error);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](10);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("usingLocalStorage", false);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("academicYear", ctx.internalForm.get("academic_year").value)("isDisabled", !ctx.internalForm.get("academic_year").value)("usingLocalStorage", false);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("academicYear", ctx.internalForm.get("academic_year").value)("isDisabled", !ctx.internalForm.get("academic_year").value)("schoolLevelId", ctx.internalForm.get("school_level_id").value)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](19, 25, "other.menu_admission.test_schedule.add.all_registration_batch"))("isUsedForRead", true)("schoolLocationId", ctx.internalForm.value.school_location_id);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](5);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("academicYear", ctx.internalForm.get("academic_year").value)("isDisabled", !ctx.internalForm.get("academic_year").value)("usingLocalStorage", false);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("academicYear", ctx.internalForm.get("academic_year").value)("isDisabled", !ctx.internalForm.get("academic_year").value)("schoolLevelId", ctx.internalForm.get("school_level_id_target").value)("schoolLocationId", ctx.internalForm.get("school_location_id_target").value)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](28, 27, "other.menu_admission.test_schedule.add.all_registration_batch"))("isUsedForRead", true)("schoolLocationId", ctx.internalForm.value.school_location_id);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](17);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.loading);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngForOf", ctx.candidateList);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("nbSpinner", ctx.submitLoading)("disabled", ctx.submitLoading || !ctx.isSubmitButtonEnabled);
          }
        },
        directives: [_angular_common__WEBPACK_IMPORTED_MODULE_13__.NgIf, _nebular_theme__WEBPACK_IMPORTED_MODULE_11__.NbCardComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_11__.NbCardHeaderComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_11__.NbCardBodyComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_9__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_9__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.NgForm, _theme_components_select_options_academic_year_academic_year_component__WEBPACK_IMPORTED_MODULE_4__.AcademicYearComponent, _theme_components_select_options_school_level_and_location_filtered_school_level_and_location_filtered_component__WEBPACK_IMPORTED_MODULE_5__.SchoolLevelAndLocationFilteredComponent, _core_components_select_batch_select_batch_component__WEBPACK_IMPORTED_MODULE_6__.SelectBatchComponent, _angular_common__WEBPACK_IMPORTED_MODULE_13__.NgForOf, _nebular_theme__WEBPACK_IMPORTED_MODULE_11__.NbButtonComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_11__.NbSpinnerDirective, _ng_icons_core__WEBPACK_IMPORTED_MODULE_14__.IconComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_11__.NbAlertComponent, _theme_components_status_loading_status_loading_component__WEBPACK_IMPORTED_MODULE_7__.StatusLoadingComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_11__.NbCheckboxComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.NgModel],
        pipes: [_ngx_translate_core__WEBPACK_IMPORTED_MODULE_12__.TranslatePipe],
        styles: ["", "button[_ngcontent-%COMP%] {\n        display: inline-flex;\n        align-items: center;\n      }\n      button[_ngcontent-%COMP%]   ng-icon[_ngcontent-%COMP%] {\n        font-size: 1.2em;\n        margin-right: 0.5rem;\n      }"],
        changeDetection: 0
      });
      /***/
    },

    /***/
    59148:
    /*!*******************************************************************************************!*\
      !*** ./src/app/pages/admission/transfer-candidate/waiting-list/waiting-list.component.ts ***!
      \*******************************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "WaitingListComponent": function WaitingListComponent() {
          return (
            /* binding */
            _WaitingListComponent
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

      var _WaitingListComponent = /*#__PURE__*/function () {
        function _WaitingListComponent() {
          _classCallCheck(this, _WaitingListComponent);
        }

        return _createClass(_WaitingListComponent, [{
          key: "ngOnInit",
          value: function ngOnInit() {}
        }]);
      }();

      _WaitingListComponent.ɵfac = function WaitingListComponent_Factory(t) {
        return new (t || _WaitingListComponent)();
      };

      _WaitingListComponent.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
        type: _WaitingListComponent,
        selectors: [["skr-waiting"]],
        decls: 1,
        vars: 0,
        template: function WaitingListComponent_Template(rf, ctx) {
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
    39423:
    /*!*********************************************************************************************************************!*\
      !*** ./src/app/pages/admission/transfer-candidate/waiting-list/waiting-list/all-list/waiting-list-all.component.ts ***!
      \*********************************************************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "AllCandidateWaitingListComponent": function AllCandidateWaitingListComponent() {
          return (
            /* binding */
            _AllCandidateWaitingListComponent
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var tslib__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(
      /*! tslib */
      65353);
      /* harmony import */


      var _angular_forms__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(
      /*! @angular/forms */
      93324);
      /* harmony import */


      var rxjs_operators__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(
      /*! rxjs/operators */
      37299);
      /* harmony import */


      var rxjs_operators__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(
      /*! rxjs/operators */
      88561);
      /* harmony import */


      var rxjs_operators__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(
      /*! rxjs/operators */
      63305);
      /* harmony import */


      var _core_data_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ../../../../../../@core/data/page */
      63784);
      /* harmony import */


      var _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(
      /*! @swimlane/ngx-datatable */
      85297);
      /* harmony import */


      var _core_data_code__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! ../../../../../../@core/data/code */
      93605);
      /* harmony import */


      var _core_data_permissions__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ../../../../../../@core/data/permissions */
      19414);
      /* harmony import */


      var _core_utils_scroll_layout__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! ../../../../../../@core/utils/scroll-layout */
      68049);
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(
      /*! @angular/core */
      42741);
      /* harmony import */


      var _angular_router__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(
      /*! @angular/router */
      29535);
      /* harmony import */


      var _core_api_auth_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! ../../../../../../@core/api/auth.service */
      20586);
      /* harmony import */


      var _nebular_theme__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(
      /*! @nebular/theme */
      53881);
      /* harmony import */


      var _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(
      /*! @ng-bootstrap/ng-bootstrap */
      72075);
      /* harmony import */


      var _core_api_admission_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! ../../../../../../@core/api/admission.service */
      78891);
      /* harmony import */


      var _core_utils_file_service__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! ../../../../../../@core/utils/file.service */
      95779);
      /* harmony import */


      var _angular_common__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(
      /*! @angular/common */
      16274);
      /* harmony import */


      var _core_components_admission_candidate_export_excel_admission_candidate_export_excel_component__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
      /*! ../../../../../../@core/components/admission-candidate-export-excel/admission-candidate-export-excel.component */
      86770);
      /* harmony import */


      var _ng_icons_core__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(
      /*! @ng-icons/core */
      39734);
      /* harmony import */


      var _theme_components_status_loading_status_loading_component__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(
      /*! ../../../../../../@theme/components/status-loading/status-loading.component */
      43107);
      /* harmony import */


      var _theme_components_pagination_pagination_component__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(
      /*! ../../../../../../@theme/components/pagination/pagination.component */
      91301);
      /* harmony import */


      var _theme_directives_sortable_column_directive__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(
      /*! ../../../../../../@theme/directives/sortable-column.directive */
      16410);
      /* harmony import */


      var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(
      /*! @ngx-translate/core */
      81633);

      var _c0 = ["dataTable"];
      var _c1 = ["modalExportExcel"];
      var _c2 = ["modalViewFiles"];

      function AllCandidateWaitingListComponent_button_8_Template(rf, ctx) {
        if (rf & 1) {
          var _r6 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "button", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function AllCandidateWaitingListComponent_button_8_Template_button_click_0_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r6);

            var ctx_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();

            return ctx_r5.addWaitingListCandidate();
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](1, "ng-icon", 16);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](2, "span");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](4, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](4, 1, "other.menu_admission.candidate.list.all_candidate.add_candidate"));
        }
      }

      function AllCandidateWaitingListComponent_button_9_Template(rf, ctx) {
        if (rf & 1) {
          var _r8 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "button", 17);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function AllCandidateWaitingListComponent_button_9_Template_button_click_0_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r8);

            var ctx_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();

            return ctx_r7.openModal();
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](1, "ng-icon", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](2, "span");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](4, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](4, 1, "main.export_excel"));
        }
      }

      function AllCandidateWaitingListComponent_ng_container_16_th_8_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](0, "span", 34);
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();

          var _r17 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵreference"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵclassProp"]("asc", _r17.dir === "asc")("desc", _r17.dir === "desc");
        }
      }

      function AllCandidateWaitingListComponent_ng_container_16_th_8_Template(rf, ctx) {
        if (rf & 1) {
          var _r20 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "th", 31, 32);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("sort", function AllCandidateWaitingListComponent_ng_container_16_th_8_Template_th_sort_0_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r20);

            var ctx_r19 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);

            return ctx_r19.onSort($event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](3, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](4, AllCandidateWaitingListComponent_ng_container_16_th_8_span_4_Template, 1, 4, "span", 33);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var col_r16 = ctx.$implicit;

          var ctx_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵclassProp"]("sortable", col_r16.sortable);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("skrSortableColumn", col_r16)("pageParam", ctx_r10.pageParam);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](3, 6, col_r16.header), " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", col_r16.sortable);
        }
      }

      var _c3 = function _c3(a0, a1, a7, a8) {
        return {
          title: a0,
          text: a1,
          showCloseButton: true,
          showCancelButton: true,
          confirmButtonColor: "#3085d6",
          cancelButtonColor: "#cc8800",
          icon: "warning",
          cancelButtonText: a7,
          confirmButtonText: a8,
          reverseButtons: true
        };
      };

      function AllCandidateWaitingListComponent_ng_container_16_tr_13_button_49_Template(rf, ctx) {
        if (rf & 1) {
          var _r25 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "button", 43);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("confirm", function AllCandidateWaitingListComponent_ng_container_16_tr_13_button_49_Template_button_confirm_0_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r25);

            var row_r21 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]().$implicit;

            var ctx_r23 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);

            return ctx_r23.onClickDelete(row_r21);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](1, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](3, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](4, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](5, "nb-icon", 44);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](6);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](7, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var row_r21 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]().$implicit;

          var ctx_r22 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("nbSpinner", !!ctx_r22.loading["delete"][row_r21.candidate_id])("swal", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpureFunction4"](13, _c3, _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](1, 3, "main.confirmation"), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](2, 5, "other.menu_admission.waiting_list.all_list.delete_confirmation") + row_r21.candidate_name, _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](3, 7, "main.cancel"), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](4, 9, "main.yes")));

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](6);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](7, 11, "other.menu_admission.batch.list.delete"), " ");
        }
      }

      function AllCandidateWaitingListComponent_ng_container_16_tr_13_Template(rf, ctx) {
        if (rf & 1) {
          var _r28 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "tr");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "td");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](2, "span", 35);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](4, "td");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](5, "span", 35);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](6);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](7, "td");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](8, " Email:");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](9, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](10, "span", 36);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](11);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](12, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](13);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](14, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](15, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](16, "span", 36);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](17);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](18, "td");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](19, "span", 37);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function AllCandidateWaitingListComponent_ng_container_16_tr_13_Template_span_click_19_listener() {
            var restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r28);

            var row_r21 = restoredCtx.$implicit;

            var ctx_r27 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);

            return ctx_r27.onDetailCandidate(row_r21);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](20);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](21, "td");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](22, "span");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](23);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](24, "td");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](25, "span");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](26);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](27, "date");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](28, "td");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](29, "span", 35);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](30);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](31, "td");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](32, "span", 36);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](33);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](34, "td");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](35, "span", 38);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function AllCandidateWaitingListComponent_ng_container_16_tr_13_Template_span_click_35_listener() {
            var restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r28);

            var row_r21 = restoredCtx.$implicit;

            var ctx_r29 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);

            return ctx_r29.onDetailBatch(row_r21.batch_details_previous.batch_id);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](36);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](37, "td");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](38, "span", 38);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function AllCandidateWaitingListComponent_ng_container_16_tr_13_Template_span_click_38_listener() {
            var restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r28);

            var row_r21 = restoredCtx.$implicit;

            var ctx_r30 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);

            return ctx_r30.onDetailBatch(row_r21.batch_details_targets.batch_id);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](39);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](40, "td");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](41, "span");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](42);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](43, "td");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](44, "div", 39);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](45, "button", 40);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function AllCandidateWaitingListComponent_ng_container_16_tr_13_Template_button_click_45_listener() {
            var restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r28);

            var row_r21 = restoredCtx.$implicit;

            var ctx_r31 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);

            return ctx_r31.onClickFiles(row_r21.candidate_id);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](46, "nb-icon", 41);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](47);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](48, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](49, AllCandidateWaitingListComponent_ng_container_16_tr_13_button_49_Template, 8, 18, "button", 42);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var row_r21 = ctx.$implicit;

          var ctx_r11 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](row_r21.school_location_name);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](row_r21.username);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](row_r21.email);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](14, 15, "other.menu_admission.candidate.list.all_candidate.phone"), ":");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](row_r21.phone_number);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", row_r21.candidate_name, " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](row_r21.gender);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind2"](27, 17, row_r21.date_of_birth, "dd LLLL yyyy"));

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](row_r21.current_status_label);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](row_r21.waiting_list_assigned_by.name);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", row_r21.batch_details_previous.batch_name, " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", row_r21.batch_details_targets.batch_name, " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](row_r21.participant_category);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](48, 20, "other.menu_admission.candidate.list.all_candidate.files"), " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r11.auth.userPermission[ctx_r11.permissions["delete"]] || ctx_r11.auth.userPermission[ctx_r11.permissions.delete_typo]);
        }
      }

      function AllCandidateWaitingListComponent_ng_container_16_tr_14_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "tr");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "td", 45);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](3, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵattribute"]("colspan", ctx_r12.columns.length + 1);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](3, 2, "main.data_not_found"), " ");
        }
      }

      function AllCandidateWaitingListComponent_ng_container_16_div_17_div_1_div_8_button_70_Template(rf, ctx) {
        if (rf & 1) {
          var _r38 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "button", 68);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("confirm", function AllCandidateWaitingListComponent_ng_container_16_div_17_div_1_div_8_button_70_Template_button_confirm_0_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r38);

            var row_r33 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2).$implicit;

            var ctx_r36 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](3);

            ctx_r36.onClickDelete(row_r33);
            return $event.stopPropagation();
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](1, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](3, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](4, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](5, "nb-icon", 44);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](6);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](7, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var row_r33 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2).$implicit;

          var ctx_r35 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("nbSpinner", !!ctx_r35.loading["delete"][row_r33.candidate_id])("swal", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpureFunction4"](13, _c3, _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](1, 3, "main.confirmation"), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](2, 5, "other.menu_admission.waiting_list.all_list.delete_confirmation") + row_r33.candidate_name, _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](3, 7, "main.cancel"), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](4, 9, "main.yes")));

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](6);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](7, 11, "other.menu_admission.batch.list.delete"), " ");
        }
      }

      function AllCandidateWaitingListComponent_ng_container_16_div_17_div_1_div_8_Template(rf, ctx) {
        if (rf & 1) {
          var _r42 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div", 54);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "div", 55);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](2, "div", 56);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](3, "div");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](4, "span", 57);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](5, "Username");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](6, "span", 58);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](7);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](8, "div");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](9, "span", 57);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](10);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](11, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](12, "span", 58);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](13);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](14, "div", 59);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](15, "div");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](16, "span", 57);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](17);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](18, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](19, "span", 58);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](20);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](21, "div");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](22, "span", 57);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](23);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](24, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](25, "span", 58);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](26);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](27, "date");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](28, "div", 60);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](29, "span", 57);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](30, "Email");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](31, "span", 61);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](32);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](33, "div", 62);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](34, "span", 57);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](35);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](36, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](37, "span", 61);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](38);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](39, "div", 63);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](40, "div");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](41, "span", 57);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](42);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](43, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](44, "span", 64);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function AllCandidateWaitingListComponent_ng_container_16_div_17_div_1_div_8_Template_span_click_44_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r42);

            var row_r33 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]().$implicit;

            var ctx_r40 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](3);

            return ctx_r40.onDetailBatch(row_r33.batch_details_previous.batch_id);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](45);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](46, "div");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](47, "span", 57);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](48);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](49, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](50, "span", 64);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function AllCandidateWaitingListComponent_ng_container_16_div_17_div_1_div_8_Template_span_click_50_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r42);

            var row_r33 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]().$implicit;

            var ctx_r43 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](3);

            return ctx_r43.onDetailBatch(row_r33.batch_details_targets.batch_id);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](51);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](52, "div", 59);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](53, "div");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](54, "span", 57);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](55);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](56, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](57, "span", 58);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](58);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](59, "div");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](60, "span", 57);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](61);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](62, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](63, "span", 58);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](64);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](65, "div", 65);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](66, "button", 66);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function AllCandidateWaitingListComponent_ng_container_16_div_17_div_1_div_8_Template_button_click_66_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r42);

            var row_r33 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]().$implicit;

            var ctx_r45 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](3);

            ctx_r45.onClickFiles(row_r33.candidate_id);
            return $event.stopPropagation();
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](67, "nb-icon", 41);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](68);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](69, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](70, AllCandidateWaitingListComponent_ng_container_16_div_17_div_1_div_8_button_70_Template, 8, 18, "button", 67);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var row_r33 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]().$implicit;

          var ctx_r34 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](7);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](row_r33.username);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](11, 20, "other.menu_admission.test_score.school_level"));

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](row_r33.school_location_name);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](18, 22, "other.menu_admission.test_attendance.gender"));

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](row_r33.gender);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](24, 24, "other.menu_admission.test_attendance.dob"));

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind2"](27, 26, row_r33.date_of_birth, "dd LLLL yyyy"));

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](6);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](row_r33.email);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](36, 29, "other.menu_admission.candidate.list.all_candidate.phone"));

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](row_r33.phone_number);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](43, 31, "other.menu_admission.waiting_list.all_list.batch_previous"));

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", row_r33.batch_details_previous.batch_name, " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](49, 33, "other.menu_admission.waiting_list.all_list.batch_target"));

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", row_r33.batch_details_targets.batch_name, " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](56, 35, "other.menu_admission.waiting_list.all_list.assigned_by"));

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](row_r33.waiting_list_assigned_by.name);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](62, 37, "other.menu_admission.candidate.list.all_candidate.participant_category"));

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](row_r33.participant_category);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](69, 39, "other.menu_admission.candidate.list.all_candidate.files"), " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r34.auth.userPermission[ctx_r34.permissions["delete"]] || ctx_r34.auth.userPermission[ctx_r34.permissions.delete_typo]);
        }
      }

      function AllCandidateWaitingListComponent_ng_container_16_div_17_div_1_Template(rf, ctx) {
        if (rf & 1) {
          var _r49 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div", 47);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "div", 48);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function AllCandidateWaitingListComponent_ng_container_16_div_17_div_1_Template_div_click_1_listener() {
            var restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r49);

            var row_r33 = restoredCtx.$implicit;

            var ctx_r48 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](3);

            return ctx_r48.expandedRowId = ctx_r48.expandedRowId === row_r33.candidate_id ? null : row_r33.candidate_id;
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](2, "div", 49);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](3, "nb-icon", 50);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](4, "h6", 51);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function AllCandidateWaitingListComponent_ng_container_16_div_17_div_1_Template_h6_click_4_listener($event) {
            var restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r49);

            var row_r33 = restoredCtx.$implicit;

            var ctx_r50 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](3);

            ctx_r50.onDetailCandidate(row_r33);
            return $event.stopPropagation();
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](6, "span", 52);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](7);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](8, AllCandidateWaitingListComponent_ng_container_16_div_17_div_1_div_8_Template, 71, 41, "div", 53);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var row_r33 = ctx.$implicit;

          var ctx_r32 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵclassProp"]("is-expanded", ctx_r32.expandedRowId === row_r33.candidate_id);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("icon", ctx_r32.expandedRowId === row_r33.candidate_id ? "chevron-down-outline" : "chevron-right-outline");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", row_r33.candidate_name, " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", row_r33.current_status_label, " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r32.expandedRowId === row_r33.candidate_id);
        }
      }

      function AllCandidateWaitingListComponent_ng_container_16_div_17_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](1, AllCandidateWaitingListComponent_ng_container_16_div_17_div_1_Template, 9, 6, "div", 46);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngForOf", ctx_r13.rows);
        }
      }

      function AllCandidateWaitingListComponent_ng_container_16_ng_template_18_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div", 45);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1, "No data available");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        }
      }

      function AllCandidateWaitingListComponent_ng_container_16_Template(rf, ctx) {
        if (rf & 1) {
          var _r52 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "div", 19, 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](3, "skr-status-loading", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](4, "div", 22);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](5, "table", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](6, "thead", 24);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](7, "tr");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](8, AllCandidateWaitingListComponent_ng_container_16_th_8_Template, 5, 8, "th", 25);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](9, "th");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](10);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](11, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](12, "tbody");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](13, AllCandidateWaitingListComponent_ng_container_16_tr_13_Template, 50, 22, "tr", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](14, AllCandidateWaitingListComponent_ng_container_16_tr_14_Template, 4, 4, "tr", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](15, "skr-pagination", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("pageChange", function AllCandidateWaitingListComponent_ng_container_16_Template_skr_pagination_pageChange_15_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r52);

            var ctx_r51 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();

            return ctx_r51.setPage($event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](16, "div", 28);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](17, AllCandidateWaitingListComponent_ng_container_16_div_17_Template, 2, 1, "div", 29);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](18, AllCandidateWaitingListComponent_ng_container_16_ng_template_18_Template, 2, 0, "ng-template", null, 30, _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplateRefExtractor"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var _r14 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵreference"](19);

          var ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("show", ctx_r2.loading.allCandidateList > 0);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngForOf", ctx_r2.columns);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](11, 10, "main.action"));

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngForOf", ctx_r2.rows);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", (ctx_r2.rows == null ? null : ctx_r2.rows.length) === 0);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("currentPage", ctx_r2.currentPage)("totalElements", ctx_r2.pageParam.total_elements)("pageSize", 50);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r2.rows && ctx_r2.rows.length > 0)("ngIfElse", _r14);
        }
      }

      function AllCandidateWaitingListComponent_ng_template_17_ngx_dropzone_image_preview_20_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "ngx-dropzone-image-preview", 85);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "ngx-dropzone-label");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var f_r60 = ctx.$implicit;

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("file", f_r60)("removable", false);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate2"]("", f_r60.name, " ", f_r60.type, "");
        }
      }

      function AllCandidateWaitingListComponent_ng_template_17_nb_alert_24_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "nb-alert", 86);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "div");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](2, "nb-icon", 87);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](3, "span");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](4, "\xA0 ");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](5, "i");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](6);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](7, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](6);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](7, 1, "other.menu_admission.candidate.list.all_candidate.staff_has_no_file"));
        }
      }

      function AllCandidateWaitingListComponent_ng_template_17_div_25_ng_template_5_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](0);
        }

        if (rf & 2) {
          var value_r66 = ctx.rowIndex;

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](value_r66 + 1);
        }
      }

      function AllCandidateWaitingListComponent_ng_template_17_div_25_ng_template_8_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "a", 96);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "span");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var row_r67 = ctx.row;
          var value_r68 = ctx.value;

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpropertyInterpolate"]("href", row_r67.candidate_pathfile, _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵsanitizeUrl"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](value_r68 ? value_r68 : "Preview");
        }
      }

      function AllCandidateWaitingListComponent_ng_template_17_div_25_ng_template_11_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](0);
        }

        if (rf & 2) {
          var value_r69 = ctx.value;

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](value_r69 ? value_r69 : "SUPER ADMIN");
        }
      }

      var _c4 = function _c4(a0, a1, a7, a8) {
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

      function AllCandidateWaitingListComponent_ng_template_17_div_25_ng_template_14_Template(rf, ctx) {
        if (rf & 1) {
          var _r73 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "button", 97);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("confirm", function AllCandidateWaitingListComponent_ng_template_17_div_25_ng_template_14_Template_button_confirm_0_listener() {
            var restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r73);

            var value_r71 = restoredCtx.value;

            var ctx_r72 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](3);

            return ctx_r72.onDeleteFile(value_r71);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](1, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](3, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](4, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](6, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var row_r70 = ctx.row;

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("swal", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpureFunction4"](12, _c4, _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](1, 2, "main.confirmation"), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](2, 4, "Delete file " + row_r70.candidate_pathfile + " ?"), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](3, 6, "main.yes"), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](4, 8, "main.cancel")));

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](6, 10, "main.delete"));
        }
      }

      function AllCandidateWaitingListComponent_ng_template_17_div_25_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div", 88);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "ngx-datatable", 89, 90);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](3, "ngx-datatable-column", 91);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](4, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](5, AllCandidateWaitingListComponent_ng_template_17_div_25_ng_template_5_Template, 1, 1, "ng-template", 92);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](6, "ngx-datatable-column", 93);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](7, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](8, AllCandidateWaitingListComponent_ng_template_17_div_25_ng_template_8_Template, 3, 2, "ng-template", 92);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](9, "ngx-datatable-column", 94);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](10, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](11, AllCandidateWaitingListComponent_ng_template_17_div_25_ng_template_11_Template, 1, 1, "ng-template", 92);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](12, "ngx-datatable-column", 95);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](13, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](14, AllCandidateWaitingListComponent_ng_template_17_div_25_ng_template_14_Template, 7, 17, "ng-template", 92);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r57 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("count", ctx_r57.staffs.length)("externalPaging", true)("externalSorting", true)("footerHeight", 40)("headerHeight", 40)("loadingIndicator", ctx_r57.loading.file)("rowHeight", 40)("rows", ctx_r57.staffs)("scrollbarV", true);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpropertyInterpolate"]("name", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](4, 19, "#"));

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("flexGrow", 1);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpropertyInterpolate"]("name", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](7, 21, "other.menu_admission.candidate.list.all_candidate.files"));

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("flexGrow", 3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpropertyInterpolate"]("name", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](10, 23, "other.menu_admission.candidate.list.all_candidate.uploaded_by"));

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("flexGrow", 2)("sortable", false);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpropertyInterpolate"]("name", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](13, 25, "main.action"));

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("flexGrow", 2)("sortable", false);
        }
      }

      function AllCandidateWaitingListComponent_ng_template_17_nb_alert_31_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "nb-alert", 98);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "div");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](2, "nb-icon", 87);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](3, "span");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](4, "\xA0 ");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](5, "i");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](6);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](7, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](6);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](7, 1, "other.menu_admission.candidate.list.all_candidate.candidate_has_no_file"));
        }
      }

      function AllCandidateWaitingListComponent_ng_template_17_div_32_ng_template_5_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](0);
        }

        if (rf & 2) {
          var value_r77 = ctx.rowIndex;

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](value_r77 + 1);
        }
      }

      function AllCandidateWaitingListComponent_ng_template_17_div_32_ng_template_8_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "a", 96);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "span");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var row_r78 = ctx.row;
          var value_r79 = ctx.value;

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpropertyInterpolate"]("href", row_r78.candidate_pathfile, _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵsanitizeUrl"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](value_r79 ? value_r79 : "Preview");
        }
      }

      function AllCandidateWaitingListComponent_ng_template_17_div_32_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div", 88);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "ngx-datatable", 89, 99);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](3, "ngx-datatable-column", 91);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](4, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](5, AllCandidateWaitingListComponent_ng_template_17_div_32_ng_template_5_Template, 1, 1, "ng-template", 92);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](6, "ngx-datatable-column", 93);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](7, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](8, AllCandidateWaitingListComponent_ng_template_17_div_32_ng_template_8_Template, 3, 2, "ng-template", 92);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r59 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("count", ctx_r59.myFiles.length)("externalPaging", true)("externalSorting", true)("footerHeight", 40)("headerHeight", 40)("loadingIndicator", ctx_r59.loading.file)("rowHeight", 40)("rows", ctx_r59.myFiles)("scrollbarV", true);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpropertyInterpolate"]("name", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](4, 13, "#"));

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("flexGrow", 1);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpropertyInterpolate"]("name", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](7, 15, "other.menu_admission.candidate.list.all_candidate.candidate_files"));

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("flexGrow", 5);
        }
      }

      function AllCandidateWaitingListComponent_ng_template_17_Template(rf, ctx) {
        if (rf & 1) {
          var _r81 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div", 69);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "div", 70);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](2, "h5", 71);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](4, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](5, "button", 72);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function AllCandidateWaitingListComponent_ng_template_17_Template_button_click_5_listener() {
            var restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r81);

            var d_r54 = restoredCtx.dismiss;
            return d_r54("dismiss");
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](6, "span", 73);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](7, "\xD7");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](8, "div", 74);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](9, "div", 75);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](10, "div", 76);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](11, "h5");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](12);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](13, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](14, "ngx-dropzone", 77);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("change", function AllCandidateWaitingListComponent_ng_template_17_Template_ngx_dropzone_change_14_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r81);

            var ctx_r82 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();

            return ctx_r82.onFilesAdded($event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](15, "ngx-dropzone-label");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](16, "div");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](17, "span");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](18);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](19, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](20, AllCandidateWaitingListComponent_ng_template_17_ngx_dropzone_image_preview_20_Template, 3, 4, "ngx-dropzone-image-preview", 78);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](21, "span");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](22);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](23, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](24, AllCandidateWaitingListComponent_ng_template_17_nb_alert_24_Template, 8, 3, "nb-alert", 79);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](25, AllCandidateWaitingListComponent_ng_template_17_div_25_Template, 15, 27, "div", 80);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](26, "div", 81);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](27, "div", 76);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](28, "h5");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](29);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](30, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](31, AllCandidateWaitingListComponent_ng_template_17_nb_alert_31_Template, 8, 3, "nb-alert", 82);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](32, AllCandidateWaitingListComponent_ng_template_17_div_32_Template, 9, 17, "div", 80);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](33, "div", 83);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](34, "button", 84);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function AllCandidateWaitingListComponent_ng_template_17_Template_button_click_34_listener() {
            var restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r81);

            var c_r53 = restoredCtx.close;
            return c_r53("close");
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](35);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](36, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("nbSpinner", ctx_r4.loading.file);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](4, 14, "other.menu_admission.candidate.list.all_candidate.files"));

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](9);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](13, 16, "other.menu_admission.candidate.list.all_candidate.staff_files"));

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("accept", "image/jpeg,image/jpg,.doc,.docx,.pdf")("expandable", true);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](19, 18, "other.menu_admission.candidate.list.all_candidate.click_here_to_upload_files"));

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngForOf", ctx_r4.files);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"]("", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](23, 20, "other.menu_admission.candidate.list.all_candidate.file_format_validation"), ": (.doc, .docx, .pdf, .jpg, .jpeg)");

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r4.staffs.length === 0);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r4.staffs.length > 0);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](30, 22, "other.menu_admission.candidate.list.all_candidate.candidate_files"));

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r4.myFiles.length === 0);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r4.myFiles.length > 0);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](36, 24, "main.close"));
        }
      }

      var _AllCandidateWaitingListComponent = /*#__PURE__*/function () {
        function _AllCandidateWaitingListComponent(router, route, auth, toastr, nbMenuService, modal, admissionService, ref, fileService) {
          _classCallCheck(this, _AllCandidateWaitingListComponent);

          this.router = router;
          this.route = route;
          this.auth = auth;
          this.toastr = toastr;
          this.nbMenuService = nbMenuService;
          this.modal = modal;
          this.admissionService = admissionService;
          this.ref = ref;
          this.fileService = fileService;
          this.activeTab = null;
          this.academic_year = null;
          this.school_location_id = null;
          this.schoolLocationName = null;
          this.school_level_id = null;
          this.schoolLevelName = null;
          this.batch_id = null;
          this.batchName = null;
          this.pageParam = new _core_data_page__WEBPACK_IMPORTED_MODULE_0__.PageParam({
            sorts: [{
              prop: 'school_location_name',
              dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_12__.SortDirection.asc
            }, {
              prop: 'username',
              dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_12__.SortDirection.asc
            }, {
              prop: 'contact',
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
            }, {
              prop: 'current_status',
              dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_12__.SortDirection.asc
            }, {
              prop: 'participant_category',
              dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_12__.SortDirection.asc
            }]
          });
          this.dropdownAddCandidate = [{
            title: 'Internal',
            icon: 'person-outline'
          }, {
            title: 'External',
            icon: 'globe-2-outline'
          }];
          this.permissions = {
            add: _core_data_permissions__WEBPACK_IMPORTED_MODULE_2__.PERMISSION_WAITING_LIST_ADD,
            "export": _core_data_permissions__WEBPACK_IMPORTED_MODULE_2__.PERMISSION_ADMISSION_CANDIDATE_EXPORT,
            "delete": _core_data_permissions__WEBPACK_IMPORTED_MODULE_2__.PERMISSION_WAITING_LIST_DELETE,
            delete_typo: _core_data_permissions__WEBPACK_IMPORTED_MODULE_2__.PERMISSION_WAITING_LIST_DELETE_TYPO,
            cancel: _core_data_permissions__WEBPACK_IMPORTED_MODULE_2__.PERMISSION_WAITING_LIST_DELETE
          };
          this.subscription = {
            list: null,
            search: null,
            update: null,
            "delete": null,
            upload: null,
            cancel: null,
            file: null,
            user: null,
            delete_file: null
          };
          this.loading = {
            page: false,
            view: false,
            "delete": {},
            allCandidateList: 0,
            upload: false,
            cancel: {},
            file: false,
            delete_file: null
          };
          this.open = false;
          this.myFiles = [];
          this.staffs = [];
          this.files = [];
          this.addedFiles = [];
          this.search = new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null);
          this.error = null;
          this.candidateId = null;
          this.rows = [];
          this.currentPage = 1;
          this.columns = [{
            prop: 'school_location_name',
            header: 'other.menu_admission.test_score.school_level',
            sortable: true
          }, {
            prop: 'username',
            header: 'Username',
            sortable: true
          }, {
            prop: 'contact',
            header: 'other.menu_admission.candidate.list.all_candidate.contact',
            sortable: false
          }, {
            prop: 'candidate_name',
            header: 'other.menu_admission.test_attendance.candidate_name',
            sortable: true
          }, {
            prop: 'gender',
            header: 'other.menu_admission.test_attendance.gender',
            sortable: true
          }, {
            prop: 'date_of_birth',
            header: 'other.menu_admission.test_attendance.dob',
            sortable: true
          }, {
            prop: 'current_status_label',
            header: 'other.menu_admission.candidate.list.all_candidate.current_status',
            sortable: true
          }, {
            prop: 'waiting_list_assigned_by',
            header: 'other.menu_admission.waiting_list.all_list.assigned_by',
            sortable: true
          }, {
            prop: 'batch_details_previous',
            header: 'other.menu_admission.waiting_list.all_list.batch_previous',
            sortable: true
          }, {
            prop: 'batch_details_targets',
            header: 'other.menu_admission.waiting_list.all_list.batch_target',
            sortable: true
          }, {
            prop: 'participant_category',
            header: 'other.menu_admission.candidate.list.all_candidate.participant_category',
            sortable: true
          }];
          this.staffId = null;
          this.datatableHide = false;
          this.expandedRowId = null;
        }

        return _createClass(_AllCandidateWaitingListComponent, [{
          key: "ngOnInit",
          value: function ngOnInit() {
            this.getCurrentUser();
            this.initContextMenuAddCandidate();
            this.initParamForm();
            this.filter();
          }
        }, {
          key: "ngOnChanges",
          value: function ngOnChanges(changes) {
            if (changes.academic_year || changes.school_level_id || changes.school_location_id || changes.batch_id || changes.activeTab) {
              if (this.activeTab === 'all') {
                this.setPage(null, true);
              }
            }
          }
        }, {
          key: "getCurrentUser",
          value: function getCurrentUser() {
            var _this19 = this;

            if (this.subscription.user) {
              this.subscription.user.unsubscribe();
            }

            this.subscription.user = this.auth.getUser().subscribe(function (user) {
              _this19.staffId = user ? user.staff_id : null;

              _this19.ref.detectChanges();
            }, function (err) {
              _this19.ref.detectChanges();
            });
          }
        }, {
          key: "filter",
          value: function filter() {
            var _this20 = this;

            if (this.subscription.search) {
              this.subscription.search.unsubscribe();
            }

            this.subscription.search = this.search.valueChanges.pipe((0, rxjs_operators__WEBPACK_IMPORTED_MODULE_14__.debounceTime)(1000)).subscribe(function (res) {
              _this20.setPage(null, true);
            });
          }
        }, {
          key: "getAllCandidates",
          value: function getAllCandidates() {
            var _this21 = this;

            return this.admissionService.candidateWaitingList(Object.assign(Object.assign({}, _core_data_page__WEBPACK_IMPORTED_MODULE_0__.PageParam.encode(this.pageParam)), {
              search: this.search.value,
              academic_year: this.academic_year,
              school_location_id: this.school_location_id,
              school_level_id: this.school_level_id,
              batch_id: this.batch_id,
              step: 'All',
              action: 'waiting-list'
            })).pipe((0, rxjs_operators__WEBPACK_IMPORTED_MODULE_15__.map)(function (i) {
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
                _this21.error = i.message;

                _this21.toastr.danger(i.message, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error);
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
              dir: event.dir === _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_12__.SortDirection.desc ? _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_12__.SortDirection.desc : _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_12__.SortDirection.asc
            }]; // get data & reset page

            this.setPage(1, true);
          }
        }, {
          key: "setPage",
          value: function setPage() {
            var _this22 = this;

            var pageNumber = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 1;
            var reset = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
            pageNumber = reset ? 1 : pageNumber || this.currentPage || 1;

            if (!this.academic_year || !this.activeTab || this.activeTab !== 'all') {
              return;
            }

            if (reset) {
              this.datatableHide = true;
              this.pageParam.resetPage(50);
              this.rows = [];
              this.currentPage = 1;
            }

            this.currentPage = pageNumber;
            this.pageParam.page_number = pageNumber - 1;
            this.pageParam.size = 50;
            this.pageParam.offset = (pageNumber - 1) * 15;
            this.loading.allCandidateList++;
            this.ref.detectChanges();
            this.getAllCandidates().subscribe(function (pagedData) {
              if (!pagedData) {
                _this22.loading.allCandidateList--;

                _this22.ref.detectChanges();

                return;
              } // update total count


              _this22.pageParam.total_elements = pagedData.page.total_elements;
              _this22.rows = pagedData.data || [];
              _this22.loading.allCandidateList--;
              _this22.datatableHide = false; // detect changes

              _this22.ref.detectChanges();

              _this22.scrollTableToTop();
            }, function (error) {
              _this22.datatableHide = false;
              _this22.loading.allCandidateList--; // detect changes

              _this22.ref.detectChanges();
            });
          }
        }, {
          key: "scrollTableToTop",
          value: function scrollTableToTop() {
            (0, _core_utils_scroll_layout__WEBPACK_IMPORTED_MODULE_3__.scrollLayoutToTop)();
          }
        }, {
          key: "initContextMenuAddCandidate",
          value: function initContextMenuAddCandidate() {
            var _this23 = this;

            this.nbMenuService.onItemClick().pipe((0, rxjs_operators__WEBPACK_IMPORTED_MODULE_16__.filter)(function (_ref) {
              var tag = _ref.tag;
              return tag === 'add-candidate-menu';
            }), (0, rxjs_operators__WEBPACK_IMPORTED_MODULE_15__.map)(function (_ref2) {
              var title = _ref2.item.title;
              return title;
            })).subscribe(function (title) {
              if (title === 'Internal') {
                _this23.onAddInternalCandidate();
              } else if (title === 'External') {
                _this23.onAddExternalCandidate();
              }
            });
          }
        }, {
          key: "initParamForm",
          value: function initParamForm() {
            this.paramForm = new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormGroup({
              candidate_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null),
              school_level_name: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null),
              username: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null),
              contact: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null),
              email: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null),
              phone_number: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null),
              candidate_name: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null),
              gender: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null),
              date_of_birth: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null),
              current_status: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null),
              participant_category: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null),
              academic_year: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null),
              period_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null),
              angkatan: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null),
              school_location_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null),
              school_level_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null),
              year_level_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null),
              pathway_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControl(null)
            });
          }
        }, {
          key: "onClickCancel",
          value: function onClickCancel(candidateId) {
            var _this24 = this;

            if (this.subscription.cancel) {
              this.subscription.cancel.unsubscribe();
            }

            this.loading.cancel[candidateId] = true;
            this.subscription.cancel = this.admissionService.cancelCandidate(candidateId).subscribe(function (res) {
              if (res.status) {
                var index = _this24.rows.findIndex(function (row) {
                  return +row.candidate_id === candidateId;
                });

                _this24.rows.splice(index, 1);

                _this24.toastr.success(_core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.success.data_updated, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.success.success);

                _this24.setPage(null, true);
              } else {
                _this24.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error);
              }

              _this24.loading.cancel[candidateId] = false;

              _this24.ref.detectChanges();
            }, function (err) {
              _this24.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error);

              _this24.loading.cancel[candidateId] = false;

              _this24.ref.detectChanges();
            });
          }
        }, {
          key: "onClickDelete",
          value: function onClickDelete(data) {
            var _this25 = this;

            if (this.subscription["delete"]) {
              this.subscription["delete"].unsubscribe();
            } // this.loading.delete[candidateId] = true;


            this.subscription.cancel = this.admissionService.deleteCandidateWaitingList(data).subscribe(function (res) {
              if (res.status) {
                var index = _this25.rows.findIndex(function (row) {
                  return +row.candidate_id === data.candidate_id;
                });

                _this25.rows.splice(index, 1);

                _this25.toastr.success(_core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.success.data_updated, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.success.success);

                _this25.setPage(null, true);
              } else {
                _this25.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error);
              }

              _this25.loading["delete"][data.candidate_id] = false;

              _this25.ref.detectChanges();
            }, function (err) {
              _this25.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error);

              _this25.loading["delete"][data.candidate_id] = false;

              _this25.ref.detectChanges();
            });
          }
        }, {
          key: "onClickFiles",
          value: function onClickFiles(candidateId) {
            this.modalRef = this.modal.open(this.modalViewFiles, {
              size: 'lg',
              centered: true,
              scrollable: true
            });
            this.candidateId = candidateId;
            this.getFiles(candidateId);
          }
        }, {
          key: "addWaitingListCandidate",
          value: function addWaitingListCandidate() {
            this.router.navigate(['./add-waiting-list'], {
              relativeTo: this.route
            });
          }
        }, {
          key: "onAddInternalCandidate",
          value: function onAddInternalCandidate() {
            this.router.navigate(['./add-internal'], {
              relativeTo: this.route
            });
          }
        }, {
          key: "onAddExternalCandidate",
          value: function onAddExternalCandidate() {
            this.router.navigate(['../registration'], {
              relativeTo: this.route
            });
          }
        }, {
          key: "onDetailCandidate",
          value: function onDetailCandidate(row) {
            this.router.navigate(["/pages/admission/candidate/information/".concat(row.candidate_id, "/profile")]);
          }
        }, {
          key: "onDetailBatch",
          value: function onDetailBatch(batchId) {
            this.router.navigate(["/pages/admission/batch/".concat(batchId, "/edit")]);
          }
        }, {
          key: "getFiles",
          value: function getFiles(candidateId) {
            var _this26 = this;

            if (this.subscription.file) {
              this.subscription.file.unsubscribe();
            }

            this.loading.file = true;
            this.subscription.file = this.admissionService.candidateFiles(candidateId).subscribe(function (res) {
              if (res.status) {
                _this26.myFiles = [];
                _this26.staffs = [];
                _this26.myFiles = res.data.my_files;
                _this26.staffs = res.data.staffs;
              } else {
                _this26.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error);
              }

              _this26.loading.file = false;

              _this26.ref.detectChanges();
            }, function (err) {
              _this26.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error);

              _this26.loading.file = false;

              _this26.ref.detectChanges();
            });
          }
        }, {
          key: "onFilesAdded",
          value: function onFilesAdded(files) {
            var _this$files,
                _this27 = this;

            (_this$files = this.files).push.apply(_this$files, _toConsumableArray(files.addedFiles));

            this.addedFiles.splice(0, this.addedFiles.length);

            var _iterator = _createForOfIteratorHelper(files.addedFiles),
                _step;

            try {
              for (_iterator.s(); !(_step = _iterator.n()).done;) {
                var file = _step.value;
                this.addedFiles.push({
                  candidate_pathfile: {
                    name: file.name,
                    type: file.type
                  },
                  is_uploaded_by_staff: true,
                  staff_id: this.staffId
                });
              }
            } catch (err) {
              _iterator.e(err);
            } finally {
              _iterator.f();
            }

            if (this.addedFiles.length === 0) {
              return;
            }

            setTimeout(function () {
              _this27.ref.detectChanges();

              if (_this27.subscription.upload) {
                _this27.subscription.upload.unsubscribe();
              }

              var toast = null;

              if (_this27.addedFiles.length > 0) {
                toast = _this27.toastr.info(_core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.info.running_in_background, 'Uploading Candidate Files', {
                  destroyByClick: false,
                  duration: 0,
                  icon: 'square',
                  toastClass: 'bg-none',
                  hasIcon: true
                });
              }

              _this27.loading.upload = true;
              _this27.subscription.upload = _this27.admissionService.uploadCandidateFiles(_this27.candidateId, {
                candidate_id: _this27.candidateId,
                files: _this27.addedFiles
              }).subscribe(function (res) {
                return (0, tslib__WEBPACK_IMPORTED_MODULE_17__.__awaiter)(_this27, void 0, void 0, /*#__PURE__*/_regeneratorRuntime().mark(function _callee() {
                  var isError, index, _iterator2, _step2, item;

                  return _regeneratorRuntime().wrap(function _callee$(_context) {
                    while (1) switch (_context.prev = _context.next) {
                      case 0:
                        if (!res.status) {
                          _context.next = 34;
                          break;
                        }

                        isError = false;
                        index = 0;
                        _iterator2 = _createForOfIteratorHelper(res.data);
                        _context.prev = 4;

                        _iterator2.s();

                      case 6:
                        if ((_step2 = _iterator2.n()).done) {
                          _context.next = 23;
                          break;
                        }

                        item = _step2.value;
                        _context.prev = 8;
                        _context.next = 11;
                        return this.fileService.uploadFile(item.s3, this.files[index]).toPromise();

                      case 11:
                        _context.next = 20;
                        break;

                      case 13:
                        _context.prev = 13;
                        _context.t0 = _context["catch"](8);
                        isError = true;
                        this.loading.upload = false;
                        toast.close();
                        this.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.file_upload_error, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error);
                        return _context.abrupt("break", 23);

                      case 20:
                        index++;

                      case 21:
                        _context.next = 6;
                        break;

                      case 23:
                        _context.next = 28;
                        break;

                      case 25:
                        _context.prev = 25;
                        _context.t1 = _context["catch"](4);

                        _iterator2.e(_context.t1);

                      case 28:
                        _context.prev = 28;

                        _iterator2.f();

                        return _context.finish(28);

                      case 31:
                        if (!isError) {
                          this.toastr.success(_core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.success.file_upload_succeed, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.success.success);
                          this.loading.upload = false;
                          toast.close();
                          this.files = [];
                          this.addedFiles = [];
                          this.getFiles(this.candidateId);
                          this.ref.detectChanges();
                        }

                        _context.next = 35;
                        break;

                      case 34:
                        this.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error);

                      case 35:
                        this.loading.upload = false;
                        this.ref.detectChanges();

                      case 37:
                      case "end":
                        return _context.stop();
                    }
                  }, _callee, this, [[4, 25, 28, 31], [8, 13]]);
                }));
              }, function (err) {
                _this27.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error);

                _this27.loading.upload = false;

                _this27.ref.detectChanges();
              });
            }, 1000);
          }
        }, {
          key: "onDeleteFile",
          value: function onDeleteFile(filesId) {
            var _this28 = this;

            if (this.subscription.delete_file) {
              this.subscription.delete_file.unsubscribe();
            }

            this.loading.delete_file = true;
            this.subscription.delete_file = this.admissionService.deleteCandidateFile(this.candidateId, filesId).subscribe(function (res) {
              if (res.status) {
                var index = _this28.staffs.findIndex(function (staff) {
                  return +staff.files_id === filesId;
                });

                _this28.staffs.splice(index, 1);

                _this28.toastr.success(_core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.success.data_deleted, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.success.success);
              } else {
                _this28.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error);
              }

              _this28.loading.delete_file = false;

              _this28.ref.detectChanges();
            }, function (err) {
              _this28.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error);

              _this28.loading.delete_file = false;

              _this28.ref.detectChanges();
            });
          }
        }, {
          key: "openModal",
          value: function openModal() {
            this.open = !this.open;
          }
        }, {
          key: "closeModal",
          value: function closeModal(item) {
            this.open = !item;
          }
        }]);
      }();

      _AllCandidateWaitingListComponent.ɵfac = function AllCandidateWaitingListComponent_Factory(t) {
        return new (t || _AllCandidateWaitingListComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_18__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_18__.ActivatedRoute), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_core_api_auth_service__WEBPACK_IMPORTED_MODULE_4__.AuthService), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_19__.NbToastrService), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_19__.NbMenuService), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_20__.NgbModal), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_core_api_admission_service__WEBPACK_IMPORTED_MODULE_5__.AdmissionService), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_11__.ChangeDetectorRef), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_core_utils_file_service__WEBPACK_IMPORTED_MODULE_6__.FileService));
      };

      _AllCandidateWaitingListComponent.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdefineComponent"]({
        type: _AllCandidateWaitingListComponent,
        selectors: [["skr-all-waiting-list"]],
        viewQuery: function AllCandidateWaitingListComponent_Query(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵviewQuery"](_c0, 5);

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵviewQuery"](_c1, 5);

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵviewQuery"](_c2, 5);
          }

          if (rf & 2) {
            var _t;

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵloadQuery"]()) && (ctx.dataTable = _t.first);
            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵloadQuery"]()) && (ctx.modalExportExcel = _t.first);
            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵloadQuery"]()) && (ctx.modalViewFiles = _t.first);
          }
        },
        inputs: {
          activeTab: "activeTab",
          academic_year: "academic_year",
          school_location_id: "school_location_id",
          schoolLocationName: "schoolLocationName",
          school_level_id: "school_level_id",
          schoolLevelName: "schoolLevelName",
          batch_id: "batch_id",
          batchName: "batchName"
        },
        features: [_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵNgOnChangesFeature"]],
        decls: 20,
        vars: 21,
        consts: [[1, "row"], [1, "col-12"], [1, "row", "mt-3"], [1, "col-md-9", "col-12", "mb-3", "mb-md-0"], [1, "skr-actions"], ["nbButton", "", "status", "primary", "type", "button", 3, "click", 4, "ngIf"], ["nbButton", "", "status", "success", 3, "click", 4, "ngIf"], [1, "col-md-3", "col-12"], [1, "align-self-lg-end", "w-100"], ["type", "text", "fullWidth", "", "nbInput", "", 3, "formControl", "placeholder"], ["nbSuffix", "", "nbButton", "", "ghost", ""], ["pack", "eva", 3, "icon"], [4, "ngIf"], ["modalViewFiles", ""], ["step", "All", "action", "waiting-list", 3, "academicYear", "batchId", "batchName", "open", "schoolLevelId", "schoolLevelName", "schoolLocationId", "schoolLocationName", "isWaitingList", "close"], ["nbButton", "", "status", "primary", "type", "button", 3, "click"], ["name", "feather-user-plus", 1, "mr-2"], ["nbButton", "", "status", "success", 3, "click"], ["name", "feather-download", 1, "mr-2"], [1, "d-none", "d-md-block", "skr-data-table", "mt-3"], ["dataTable", ""], [3, "show"], [1, "table-responsive"], [1, "table", "table-bordered", "table-sm"], [1, "text-center", "thead-dark", "text-nowrap"], [3, "skrSortableColumn", "pageParam", "sortable", "sort", 4, "ngFor", "ngForOf"], [4, "ngFor", "ngForOf"], [3, "currentPage", "totalElements", "pageSize", "pageChange"], [1, "d-block", "d-md-none", "mobile-cards-container", "mt-3"], [4, "ngIf", "ngIfElse"], ["noDataFallback", ""], [3, "skrSortableColumn", "pageParam", "sort"], ["colHeader", "skrSortableColumn"], ["class", "skr-sort-icon", 3, "asc", "desc", 4, "ngIf"], [1, "skr-sort-icon"], [1, "text-wrap-dynamic"], [1, "font-weight-bold", "text-wrap-dynamic"], [1, "font-weight-bold", "cursor-pointer", "text-wrap-dynamic", "text-primary", "text-decoration-underline", 3, "click"], [1, "font-weight-bold", "cursor-pointer", "text-wrap-dynamic", "text-primary", 3, "click"], [1, "button-action-group"], ["nbButton", "", "size", "small", "status", "info", 3, "click"], ["icon", "folder-open-outline"], ["nbButton", "", "status", "danger", "size", "small", 3, "nbSpinner", "swal", "confirm", 4, "ngIf"], ["nbButton", "", "status", "danger", "size", "small", 3, "nbSpinner", "swal", "confirm"], ["icon", "trash-2-outline"], [1, "text-center", "text-muted", "py-4"], ["class", "collapsible-mobile-card mb-2", 3, "is-expanded", 4, "ngFor", "ngForOf"], [1, "collapsible-mobile-card", "mb-2"], [1, "card-mobile-header", 3, "click"], [1, "header-left"], ["pack", "eva", 1, "mr-2", "toggle-chevron", 3, "icon"], [1, "mobile-title", 3, "click"], [1, "mobile-status-badge"], ["class", "card-mobile-drawer", 4, "ngIf"], [1, "card-mobile-drawer"], [1, "card-mobile-body"], [1, "mobile-meta-grid"], [1, "meta-label"], [1, "meta-value"], [1, "mobile-meta-grid", "mt-2"], [1, "mt-2", "border-top", "pt-2"], [1, "meta-value-stamp", "font-weight-bold"], [1, "mt-1"], [1, "mobile-meta-grid", "mt-2", "border-top", "pt-2"], [1, "meta-value", "text-primary", "cursor-pointer", 3, "click"], [1, "card-mobile-footer"], ["nbButton", "", "size", "small", "status", "info", 1, "flex-grow-1", 3, "click"], ["nbButton", "", "status", "danger", "size", "small", "class", "flex-grow-1", 3, "nbSpinner", "swal", "confirm", 4, "ngIf"], ["nbButton", "", "status", "danger", "size", "small", 1, "flex-grow-1", 3, "nbSpinner", "swal", "confirm"], ["nbSpinnerSize", "large", "nbSpinnerStatus", "success", 1, "modal-content", 3, "nbSpinner"], [1, "modal-header"], [1, "modal-title"], ["aria-label", "Close", "type", "button", 1, "close", 3, "click"], ["aria-hidden", "true"], [1, "modal-body"], [1, "row", "border", "border-bottom", "p-md-3"], [1, "col-md-12"], [3, "accept", "expandable", "change"], ["ngProjectAs", "ngx-dropzone-preview", 5, ["ngx-dropzone-preview"], 3, "file", "removable", 4, "ngFor", "ngForOf"], ["status", "warning", "class", "mt-2", 4, "ngIf"], ["class", "table-responsive mt-2", 4, "ngIf"], [1, "row", "p-md-3"], ["status", "warning", 4, "ngIf"], [1, "modal-footer"], ["nbButton", "", "status", "danger", 3, "click"], ["ngProjectAs", "ngx-dropzone-preview", 5, ["ngx-dropzone-preview"], 3, "file", "removable"], ["status", "warning", 1, "mt-2"], ["icon", "alert-triangle", "pack", "eva", 2, "font-size", "1em"], [1, "table-responsive", "mt-2"], ["columnMode", "flex", "virtualization", "", 1, "material", 3, "count", "externalPaging", "externalSorting", "footerHeight", "headerHeight", "loadingIndicator", "rowHeight", "rows", "scrollbarV"], ["tableStaffs", ""], ["canAutoResize", "true", "sortable", "false", "width", "50", 3, "flexGrow", "name"], ["ngx-datatable-cell-template", ""], ["canAutoResize", "true", "prop", "candidate_pathfile", "sortable", "true", 3, "flexGrow", "name"], ["canAutoResize", "true", "prop", "staff_name", 3, "flexGrow", "sortable", "name"], ["canAutoResize", "true", "prop", "files_id", 3, "flexGrow", "sortable", "name"], ["target", "_blank", 1, "link", "text-info", "font-weight-bold", "break-all", 3, "href"], ["nbButton", "", "size", "small", "status", "danger", 3, "swal", "confirm"], ["status", "warning"], ["tableMyFiles", ""]],
        template: function AllCandidateWaitingListComponent_Template(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div", 0);

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "div", 1);

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](2, "p");

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](3);

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](4, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](5, "div", 2);

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](6, "div", 3);

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](7, "div", 4);

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](8, AllCandidateWaitingListComponent_button_8_Template, 5, 3, "button", 5);

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](9, AllCandidateWaitingListComponent_button_9_Template, 5, 3, "button", 6);

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](10, "div", 7);

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](11, "nb-form-field", 8);

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](12, "input", 9);

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](13, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](14, "button", 10);

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](15, "nb-icon", 11);

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](16, AllCandidateWaitingListComponent_ng_container_16_Template, 20, 12, "ng-container", 12);

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](17, AllCandidateWaitingListComponent_ng_template_17_Template, 37, 26, "ng-template", null, 13, _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplateRefExtractor"]);

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](19, "skr-admission-candidate-export-excel", 14);

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("close", function AllCandidateWaitingListComponent_Template_skr_admission_candidate_export_excel_close_19_listener($event) {
              return ctx.closeModal($event);
            });

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
          }

          if (rf & 2) {
            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](4, 17, "other.menu_admission.candidate.list.all_candidate.show_all_candidate_list"));

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](5);

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx.auth.userPermission[ctx.permissions.add]);

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx.auth.userPermission[ctx.permissions["export"]]);

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](13, 19, "other.menu_admission.batch.list.search"));

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("formControl", ctx.search);

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("icon", "search-outline");

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵattribute"]("aria-label", "search data  ");

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", !ctx.datatableHide);

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);

            _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("academicYear", ctx.academic_year)("batchId", ctx.batch_id)("batchName", ctx.batchName)("open", ctx.open)("schoolLevelId", ctx.school_level_id)("schoolLevelName", ctx.schoolLevelName)("schoolLocationId", ctx.school_location_id)("schoolLocationName", ctx.schoolLocationName)("isWaitingList", true);
          }
        },
        directives: [_angular_common__WEBPACK_IMPORTED_MODULE_21__.NgIf, _nebular_theme__WEBPACK_IMPORTED_MODULE_19__.NbFormFieldComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_19__.NbInputDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControlDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_19__.NbButtonComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_19__.NbSuffixDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_19__.NbIconComponent, _core_components_admission_candidate_export_excel_admission_candidate_export_excel_component__WEBPACK_IMPORTED_MODULE_7__.AdmissionCandidateExportExcelComponent, _ng_icons_core__WEBPACK_IMPORTED_MODULE_22__.IconComponent, _theme_components_status_loading_status_loading_component__WEBPACK_IMPORTED_MODULE_8__.StatusLoadingComponent, _angular_common__WEBPACK_IMPORTED_MODULE_21__.NgForOf, _theme_components_pagination_pagination_component__WEBPACK_IMPORTED_MODULE_9__.PaginationComponent, _theme_directives_sortable_column_directive__WEBPACK_IMPORTED_MODULE_10__.SortableColumnDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_19__.NbSpinnerDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_19__.NbAlertComponent, _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_12__.DatatableComponent, _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_12__.DataTableColumnDirective, _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_12__.DataTableColumnCellDirective],
        pipes: [_ngx_translate_core__WEBPACK_IMPORTED_MODULE_23__.TranslatePipe, _angular_common__WEBPACK_IMPORTED_MODULE_21__.DatePipe],
        styles: [".card-detail-all-candidate[_ngcontent-%COMP%] {\n  width: 50rem;\n  height: auto;\n}\n\n.text-wrap-dynamic[_ngcontent-%COMP%] {\n  white-space: normal !important;\n  word-break: break-word !important;\n  overflow-wrap: break-word !important;\n}\n\n.break-all[_ngcontent-%COMP%] {\n  word-break: break-all !important;\n}\n\n.button-action-group[_ngcontent-%COMP%] {\n  display: flex;\n  grid-gap: 0.35rem;\n  gap: 0.35rem;\n}\n\n\n\n\n\n\n\n.collapsible-mobile-card[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border: 1px solid #edf1f7;\n  border-radius: 0.35rem;\n  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.02);\n  overflow: hidden;\n  transition: border-color 0.2s ease, box-shadow 0.2s ease;\n}\n\n.collapsible-mobile-card.is-expanded[_ngcontent-%COMP%] {\n  border-color: #3366ff;\n  box-shadow: 0 4px 12px rgba(51, 102, 255, 0.08);\n}\n\n.collapsible-mobile-card.is-expanded[_ngcontent-%COMP%]   .card-mobile-header[_ngcontent-%COMP%] {\n  background-color: #f0f4ff;\n}\n\n.collapsible-mobile-card.is-expanded[_ngcontent-%COMP%]   .toggle-chevron[_ngcontent-%COMP%] {\n  color: #3366ff;\n}\n\n.collapsible-mobile-card[_ngcontent-%COMP%]   .card-mobile-header[_ngcontent-%COMP%] {\n  padding: 0.85rem 1rem;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  cursor: pointer;\n  user-select: none;\n  background-color: #ffffff;\n  transition: background-color 0.2s ease;\n}\n\n.collapsible-mobile-card[_ngcontent-%COMP%]   .card-mobile-header[_ngcontent-%COMP%]   .header-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  flex: 1;\n  min-width: 0;\n}\n\n.collapsible-mobile-card[_ngcontent-%COMP%]   .card-mobile-header[_ngcontent-%COMP%]   .toggle-chevron[_ngcontent-%COMP%] {\n  font-size: 1.25rem;\n  color: #8f9bb3;\n  transition: color 0.2s ease;\n}\n\n.collapsible-mobile-card[_ngcontent-%COMP%]   .card-mobile-header[_ngcontent-%COMP%]   .mobile-title[_ngcontent-%COMP%] {\n  font-size: 0.9rem;\n  font-weight: 600;\n  color: #222b45;\n  margin: 0;\n  line-height: 1.3;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.collapsible-mobile-card[_ngcontent-%COMP%]   .card-mobile-header[_ngcontent-%COMP%]   .mobile-status-badge[_ngcontent-%COMP%] {\n  font-size: 0.65rem;\n  font-weight: 700;\n  padding: 0.15rem 0.4rem;\n  border-radius: 0.25rem;\n  text-transform: uppercase;\n  white-space: nowrap;\n  background: #e4e9f2;\n  color: #222b45;\n  margin-left: 0.5rem;\n}\n\n.collapsible-mobile-card[_ngcontent-%COMP%]   .card-mobile-drawer[_ngcontent-%COMP%] {\n  border-top: 1px solid #edf1f7;\n  background-color: #ffffff;\n}\n\n.collapsible-mobile-card[_ngcontent-%COMP%]   .card-mobile-body[_ngcontent-%COMP%] {\n  padding: 1rem;\n}\n\n.collapsible-mobile-card[_ngcontent-%COMP%]   .card-mobile-body[_ngcontent-%COMP%]   .mobile-meta-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  grid-gap: 0.75rem;\n  gap: 0.75rem;\n  border-bottom: 1px dashed #edf1f7;\n  padding-bottom: 0.5rem;\n}\n\n.collapsible-mobile-card[_ngcontent-%COMP%]   .card-mobile-body[_ngcontent-%COMP%]   .meta-label[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 0.7rem;\n  color: #8f9bb3;\n  margin-bottom: 0.15rem;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n\n.collapsible-mobile-card[_ngcontent-%COMP%]   .card-mobile-body[_ngcontent-%COMP%]   .meta-value[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n  font-weight: 600;\n  color: #222b45;\n}\n\n.collapsible-mobile-card[_ngcontent-%COMP%]   .card-mobile-body[_ngcontent-%COMP%]   .meta-value-stamp[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n  color: #222b45;\n}\n\n.collapsible-mobile-card[_ngcontent-%COMP%]   .card-mobile-footer[_ngcontent-%COMP%] {\n  padding: 0.75rem 1rem;\n  background-color: #f7f9fc;\n  border-top: 1px solid #edf1f7;\n  display: flex;\n  grid-gap: 0.5rem;\n  gap: 0.5rem;\n}\n\n.collapsible-mobile-card[_ngcontent-%COMP%]   .card-mobile-footer[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  margin: 0 !important;\n}\n\n@media (max-width: 575.98px) {\n  .w-sm-auto[_ngcontent-%COMP%] {\n    width: 100% !important;\n  }\n\n  .card-mobile-footer[_ngcontent-%COMP%] {\n    flex-direction: column;\n  }\n}", "button[_ngcontent-%COMP%] {\n        display: inline-flex;\n        align-items: center;\n      }\n\n      button[_ngcontent-%COMP%]   ng-icon[_ngcontent-%COMP%] {\n        font-size: 1.2em;\n        margin-right: 0.5rem;\n      }"],
        changeDetection: 0
      });
      /***/
    },

    /***/
    53669:
    /*!*************************************************************************************************************!*\
      !*** ./src/app/pages/admission/transfer-candidate/waiting-list/waiting-list/waiting-list-list.component.ts ***!
      \*************************************************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "WaitingListListComponent": function WaitingListListComponent() {
          return (
            /* binding */
            _WaitingListListComponent
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _angular_forms__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(
      /*! @angular/forms */
      93324);
      /* harmony import */


      var _core_data_code__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ../../../../../@core/data/code */
      93605);
      /* harmony import */


      var _core_data_permissions__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! ../../../../../@core/data/permissions */
      19414);
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(
      /*! @angular/core */
      42741);
      /* harmony import */


      var _core_utils_local_storage_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ../../../../../@core/utils/local-storage.service */
      74216);
      /* harmony import */


      var _core_api_admission_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! ../../../../../@core/api/admission.service */
      78891);
      /* harmony import */


      var _nebular_theme__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(
      /*! @nebular/theme */
      53881);
      /* harmony import */


      var _core_api_auth_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! ../../../../../@core/api/auth.service */
      20586);
      /* harmony import */


      var _angular_common__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(
      /*! @angular/common */
      16274);
      /* harmony import */


      var _theme_components_select_options_academic_year_academic_year_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! ../../../../../@theme/components/select-options/academic-year/academic-year.component */
      51266);
      /* harmony import */


      var _theme_components_select_options_school_level_and_location_filtered_school_level_and_location_filtered_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! ../../../../../@theme/components/select-options/school-level-and-location-filtered/school-level-and-location-filtered.component */
      23414);
      /* harmony import */


      var _core_components_select_batch_select_batch_component__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
      /*! ../../../../../@core/components/select-batch/select-batch.component */
      35860);
      /* harmony import */


      var _theme_components_status_loading_status_loading_component__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(
      /*! ../../../../../@theme/components/status-loading/status-loading.component */
      43107);
      /* harmony import */


      var _all_list_waiting_list_all_component__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(
      /*! ./all-list/waiting-list-all.component */
      39423);
      /* harmony import */


      var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(
      /*! @ngx-translate/core */
      81633);

      function WaitingListListComponent_nb_card_0_div_14_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "div", 3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](1, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](2, "nb-alert", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](3, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("textContent", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](3, 1, "other.menu_admission.admission_report.academic_year_validation"));
        }
      }

      function WaitingListListComponent_nb_card_0_ng_container_15_ng_container_2_div_2_nb_tab_2_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "nb-tab", 16);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](1, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](2, "skr-all-waiting-list", 17);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("tabIcon", "people-outline")("tabTitle", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](1, 11, "other.menu_admission.candidate.list.all_candidate.all_candidate"))("responsive", true);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("academic_year", ctx_r5.paramForm.get("academic_year").value)("activeTab", ctx_r5.activeTabId)("batchName", ctx_r5.paramForm.get("batch_name").value)("batch_id", ctx_r5.paramForm.get("batch_id").value)("schoolLevelName", ctx_r5.paramForm.get("school_level_name").value)("schoolLocationName", ctx_r5.paramForm.get("school_location_name").value)("school_level_id", ctx_r5.paramForm.get("school_level_id").value)("school_location_id", ctx_r5.paramForm.get("school_location_id").value);
        }
      }

      function WaitingListListComponent_nb_card_0_ng_container_15_ng_container_2_div_2_nb_tab_3_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "nb-tab", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](1, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](2, "skr-canceled", 17);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("tabIcon", "close-square-outline")("tabTitle", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](1, 11, "other.menu_admission.candidate.list.canceled.canceled"))("responsive", true);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("academic_year", ctx_r6.paramForm.get("academic_year").value)("activeTab", ctx_r6.activeTabId)("batchName", ctx_r6.paramForm.get("batch_name").value)("batch_id", ctx_r6.paramForm.get("batch_id").value)("schoolLevelName", ctx_r6.paramForm.get("school_level_name").value)("schoolLocationName", ctx_r6.paramForm.get("school_location_name").value)("school_level_id", ctx_r6.paramForm.get("school_level_id").value)("school_location_id", ctx_r6.paramForm.get("school_location_id").value);
        }
      }

      function WaitingListListComponent_nb_card_0_ng_container_15_ng_container_2_div_2_Template(rf, ctx) {
        if (rf & 1) {
          var _r8 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](1, "nb-tabset", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("changeTab", function WaitingListListComponent_nb_card_0_ng_container_15_ng_container_2_div_2_Template_nb_tabset_changeTab_1_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r8);

            var ctx_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](4);

            return ctx_r7.onChangeTab($event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](2, WaitingListListComponent_nb_card_0_ng_container_15_ng_container_2_div_2_nb_tab_2_Template, 3, 13, "nb-tab", 14);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](3, WaitingListListComponent_nb_card_0_ng_container_15_ng_container_2_div_2_nb_tab_3_Template, 3, 13, "nb-tab", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", ctx_r4.activeTab["1"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", ctx_r4.activeTab["2"]);
        }
      }

      function WaitingListListComponent_nb_card_0_ng_container_15_ng_container_2_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](1, "div", 3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](2, WaitingListListComponent_nb_card_0_ng_container_15_ng_container_2_div_2_Template, 4, 2, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", !ctx_r3.init);
        }
      }

      function WaitingListListComponent_nb_card_0_ng_container_15_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](1, "skr-status-loading", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](2, WaitingListListComponent_nb_card_0_ng_container_15_ng_container_2_Template, 3, 1, "ng-container", 0);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("show", ctx_r2.loading.batch_step);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", !ctx_r2.loading.batch_step);
        }
      }

      function WaitingListListComponent_nb_card_0_Template(rf, ctx) {
        if (rf & 1) {
          var _r10 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "nb-card");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](1, "nb-card-body", 1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](2, "div", 2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](3, "div", 3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](4, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](5, "skr-select-academic-year", 5);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("academicYearChanged", function WaitingListListComponent_nb_card_0_Template_skr_select_academic_year_academicYearChanged_5_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r10);

            var ctx_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();

            return ctx_r9.onChangeAcademicYear($event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](6, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](7, "skr-select-school-level-and-location-filtered", 6);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("schoolLevelAndLocationChanged", function WaitingListListComponent_nb_card_0_Template_skr_select_school_level_and_location_filtered_schoolLevelAndLocationChanged_7_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r10);

            var ctx_r11 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();

            return ctx_r11.onChangeSchoolLevelAndLocation($event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](8, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](9, "skr-select-batch", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("batchChanged", function WaitingListListComponent_nb_card_0_Template_skr_select_batch_batchChanged_9_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r10);

            var ctx_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();

            return ctx_r12.onChangeBatch($event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](10, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](11, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](12, "skr-select-batch", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("batchChanged", function WaitingListListComponent_nb_card_0_Template_skr_select_batch_batchChanged_12_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r10);

            var ctx_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();

            return ctx_r13.onChangeBatchTarget($event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](13, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](14, WaitingListListComponent_nb_card_0_div_14_Template, 4, 3, "div", 8);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](15, WaitingListListComponent_nb_card_0_ng_container_15_Template, 3, 2, "ng-container", 0);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("formGroup", ctx_r0.paramForm);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("tag", "waiting_list");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("isDisabled", !ctx_r0.paramForm.get("academic_year").value)("academicYear", ctx_r0.paramForm.get("academic_year").value)("usingLocalStorage", false);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("academicYear", ctx_r0.paramForm.controls["academic_year"].value)("isDisabled", !ctx_r0.paramForm.controls["school_location_id"].value)("schoolLevelId", ctx_r0.paramForm.controls["school_level_id"].value)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](10, 19, "other.menu_admission.test_schedule.add.all_waiting_batch_source"))("isUsedForRead", true)("schoolLocationId", ctx_r0.paramForm.controls["school_location_id"].value);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("academicYear", ctx_r0.paramForm.controls["academic_year"].value)("isDisabled", !ctx_r0.paramForm.controls["school_location_id"].value && !ctx_r0.paramForm.controls["batch_id"].value)("schoolLevelId", ctx_r0.paramForm.controls["school_level_id"].value)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](13, 21, "other.menu_admission.test_schedule.add.all_waiting_batch_target"))("isUsedForRead", true)("schoolLocationId", ctx_r0.paramForm.controls["school_location_id"].value);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", !ctx_r0.paramForm.controls["academic_year"].value);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", ctx_r0.paramForm.controls["academic_year"].value);
        }
      }

      var _WaitingListListComponent = /*#__PURE__*/function () {
        function _WaitingListListComponent(localStorageService, ref, admissionService, toastr, authService) {
          _classCallCheck(this, _WaitingListListComponent);

          this.localStorageService = localStorageService;
          this.ref = ref;
          this.admissionService = admissionService;
          this.toastr = toastr;
          this.authService = authService;
          this.loading = {
            batch_step: false
          };
          this.subscriber = {
            step: null
          };
          this.error = {
            academic_year: 'Please select Academic Year'
          };
          this.activeTab = {
            '1': true,
            '2': false
          };
          this.permissions = {
            view: _core_data_permissions__WEBPACK_IMPORTED_MODULE_1__.PERMISSION_WAITING_LIST_VIEW
          };
          this.batchStep = [];
          this.init = false;
          this.activeTabId = 'all';
          this.assetType = new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null);
        }

        return _createClass(_WaitingListListComponent, [{
          key: "ngOnInit",
          value: function ngOnInit() {
            this.initParamForm();
          }
        }, {
          key: "initParamForm",
          value: function initParamForm() {
            this.paramForm = new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormGroup({
              academic_year: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null),
              school_level_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null),
              school_level_name: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null),
              school_location_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null),
              school_location_name: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null),
              batch_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null),
              batch_name: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null)
            });
          }
        }, {
          key: "onChangeAcademicYear",
          value: function onChangeAcademicYear(item) {
            this.paramForm.controls['academic_year'].setValue(item ? item.academic_year_val : null);
            this.paramForm.controls['school_location_id'].setValue(null);
            this.paramForm.controls['school_location_name'].setValue(null);
            this.paramForm.controls['school_level_id'].setValue(null);
            this.paramForm.controls['school_level_name'].setValue(null);
            this.paramForm.controls['batch_id'].setValue(null);
            this.paramForm.controls['batch_name'].setValue(null);
            this.paramForm.controls['batch_target_id'].setValue(null);
            this.paramForm.controls['batch_target_name'].setValue(null);
            this.onClearTabActive();
            this.onGetBatchStep();
          }
        }, {
          key: "onChangeSchoolLevelAndLocation",
          value: function onChangeSchoolLevelAndLocation(item) {
            this.paramForm.controls['school_location_id'].markAsTouched();
            this.paramForm.controls['school_location_id'].setValue(item ? item.school_location_id : null);
            this.paramForm.controls['school_location_name'].setValue(item ? item.school_location_name : null);
            this.paramForm.controls['school_level_id'].markAsTouched();
            this.paramForm.controls['school_level_id'].setValue(item ? item.school_level_id : null);
            this.paramForm.controls['school_level_name'].setValue(item ? item.school_level_name : null);
            this.paramForm.controls['batch_id'].setValue(null);
            this.paramForm.controls['batch_name'].setValue(null);
            this.paramForm.controls['batch_target_id'].setValue(null);
            this.paramForm.controls['batch_target_name'].setValue(null);
            this.onClearTabActive();
            this.onGetBatchStep();
          }
        }, {
          key: "onChangeBatch",
          value: function onChangeBatch(item) {
            this.paramForm.controls['batch_id'].setValue(item ? item.batch_id : null);
            this.paramForm.controls['batch_name'].setValue(item ? item.batch_name : null);
          }
        }, {
          key: "onChangeBatchTarget",
          value: function onChangeBatchTarget(item) {
            this.paramForm.controls['batch_target_id'].setValue(item ? item.batch_target_id : null);
            this.paramForm.controls['batch_target_name'].setValue(item ? item.batch_target_name : null);
          }
        }, {
          key: "onGetBatchStep",
          value: function onGetBatchStep() {
            var _this29 = this;

            if (!this.paramForm.value.academic_year) {
              return;
            }

            if (this.subscriber.step) {
              this.subscriber.step.unsubscribe();
            }

            this.loading.batch_step = true;
            this.subscriber.step = this.admissionService.batchSteps({
              academic_year: this.paramForm.value.academic_year,
              school_location_id: this.paramForm.value.school_location_id,
              school_level_id: this.paramForm.value.school_level_id,
              batch_id: this.paramForm.value.batch_id
            }).subscribe(function (response) {
              if (response.status) {
                _this29.batchStep = response.data;

                _this29.batchStep.forEach(function (step) {
                  if (step === 'Registration') {
                    _this29.activeTab['2'] = true;
                  }

                  if (step === 'Registration Payment') {
                    _this29.activeTab['3'] = true;
                  }

                  if (step === 'Test Schedule') {
                    _this29.activeTab['4'] = true;
                  }

                  if (step === 'Test Result') {
                    _this29.activeTab['5'] = true;
                  }

                  if (step === 'Store') {
                    _this29.activeTab['6'] = true;
                  }

                  if (step === 'Final Payment') {
                    _this29.activeTab['7'] = true;
                  }
                });
              } else {
                _this29.toastr.danger(response.message, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
              }

              _this29.loading.batch_step = false;

              _this29.ref.detectChanges();
            }, function (error) {
              _this29.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);

              _this29.loading.batch_step = false;

              _this29.ref.detectChanges();
            });
          }
        }, {
          key: "onClearTabActive",
          value: function onClearTabActive() {
            this.activeTab['2'] = false;
            this.activeTab['3'] = false;
            this.activeTab['4'] = false;
            this.activeTab['5'] = false;
            this.activeTab['6'] = false;
          }
        }, {
          key: "onChangeTab",
          value: function onChangeTab(item) {
            this.activeTabId = item.tabId;
          }
        }]);
      }();

      _WaitingListListComponent.ɵfac = function WaitingListListComponent_Factory(t) {
        return new (t || _WaitingListListComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdirectiveInject"](_core_utils_local_storage_service__WEBPACK_IMPORTED_MODULE_2__.LocalStorageService), _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_10__.ChangeDetectorRef), _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdirectiveInject"](_core_api_admission_service__WEBPACK_IMPORTED_MODULE_3__.AdmissionService), _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_12__.NbToastrService), _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdirectiveInject"](_core_api_auth_service__WEBPACK_IMPORTED_MODULE_4__.AuthService));
      };

      _WaitingListListComponent.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdefineComponent"]({
        type: _WaitingListListComponent,
        selectors: [["skr-waiting-list"]],
        decls: 1,
        vars: 1,
        consts: [[4, "ngIf"], [3, "formGroup"], [1, "col-md-12", "mt-3"], [1, "row"], [1, "col-md-3", "mb-3", "pl-0"], [3, "tag", "academicYearChanged"], [3, "isDisabled", "academicYear", "usingLocalStorage", "schoolLevelAndLocationChanged"], [3, "academicYear", "isDisabled", "schoolLevelId", "placeholder", "isUsedForRead", "schoolLocationId", "batchChanged"], ["class", "row", 4, "ngIf"], [1, "col-md-12"], ["status", "warning", 3, "textContent"], [1, "mt-3", 3, "show"], ["class", "col-md-12", 4, "ngIf"], [3, "changeTab"], ["tabId", "all", 3, "tabIcon", "tabTitle", "responsive", 4, "ngIf"], ["tabId", "canceled", 3, "tabIcon", "tabTitle", "responsive", 4, "ngIf"], ["tabId", "all", 3, "tabIcon", "tabTitle", "responsive"], [3, "academic_year", "activeTab", "batchName", "batch_id", "schoolLevelName", "schoolLocationName", "school_level_id", "school_location_id"], ["tabId", "canceled", 3, "tabIcon", "tabTitle", "responsive"]],
        template: function WaitingListListComponent_Template(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](0, WaitingListListComponent_nb_card_0_Template, 16, 23, "nb-card", 0);
          }

          if (rf & 2) {
            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", ctx.authService.userPermission[ctx.permissions.view]);
          }
        },
        directives: [_angular_common__WEBPACK_IMPORTED_MODULE_13__.NgIf, _nebular_theme__WEBPACK_IMPORTED_MODULE_12__.NbCardComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_12__.NbCardBodyComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_11__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormGroupDirective, _theme_components_select_options_academic_year_academic_year_component__WEBPACK_IMPORTED_MODULE_5__.AcademicYearComponent, _theme_components_select_options_school_level_and_location_filtered_school_level_and_location_filtered_component__WEBPACK_IMPORTED_MODULE_6__.SchoolLevelAndLocationFilteredComponent, _core_components_select_batch_select_batch_component__WEBPACK_IMPORTED_MODULE_7__.SelectBatchComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_12__.NbAlertComponent, _theme_components_status_loading_status_loading_component__WEBPACK_IMPORTED_MODULE_8__.StatusLoadingComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_12__.NbTabsetComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_12__.NbTabComponent, _all_list_waiting_list_all_component__WEBPACK_IMPORTED_MODULE_9__.AllCandidateWaitingListComponent],
        pipes: [_ngx_translate_core__WEBPACK_IMPORTED_MODULE_14__.TranslatePipe],
        styles: [""],
        changeDetection: 0
      });
      /***/
    }
  }]);
})();