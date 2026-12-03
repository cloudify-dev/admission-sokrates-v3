(function () {
  function _regeneratorRuntime() { "use strict"; /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */ _regeneratorRuntime = function _regeneratorRuntime() { return e; }; var t, e = {}, r = Object.prototype, n = r.hasOwnProperty, o = Object.defineProperty || function (t, e, r) { t[e] = r.value; }, i = "function" == typeof Symbol ? Symbol : {}, a = i.iterator || "@@iterator", c = i.asyncIterator || "@@asyncIterator", u = i.toStringTag || "@@toStringTag"; function define(t, e, r) { return Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }), t[e]; } try { define({}, ""); } catch (t) { define = function define(t, e, r) { return t[e] = r; }; } function wrap(t, e, r, n) { var i = e && e.prototype instanceof Generator ? e : Generator, a = Object.create(i.prototype), c = new Context(n || []); return o(a, "_invoke", { value: makeInvokeMethod(t, r, c) }), a; } function tryCatch(t, e, r) { try { return { type: "normal", arg: t.call(e, r) }; } catch (t) { return { type: "throw", arg: t }; } } e.wrap = wrap; var h = "suspendedStart", l = "suspendedYield", f = "executing", s = "completed", y = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} var p = {}; define(p, a, function () { return this; }); var d = Object.getPrototypeOf, v = d && d(d(values([]))); v && v !== r && n.call(v, a) && (p = v); var g = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(p); function defineIteratorMethods(t) { ["next", "throw", "return"].forEach(function (e) { define(t, e, function (t) { return this._invoke(e, t); }); }); } function AsyncIterator(t, e) { function invoke(r, o, i, a) { var c = tryCatch(t[r], t, o); if ("throw" !== c.type) { var u = c.arg, h = u.value; return h && "object" == typeof h && n.call(h, "__await") ? e.resolve(h.__await).then(function (t) { invoke("next", t, i, a); }, function (t) { invoke("throw", t, i, a); }) : e.resolve(h).then(function (t) { u.value = t, i(u); }, function (t) { return invoke("throw", t, i, a); }); } a(c.arg); } var r; o(this, "_invoke", { value: function value(t, n) { function callInvokeWithMethodAndArg() { return new e(function (e, r) { invoke(t, n, e, r); }); } return r = r ? r.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg(); } }); } function makeInvokeMethod(e, r, n) { var o = h; return function (i, a) { if (o === f) throw Error("Generator is already running"); if (o === s) { if ("throw" === i) throw a; return { value: t, done: !0 }; } for (n.method = i, n.arg = a;;) { var c = n.delegate; if (c) { var u = maybeInvokeDelegate(c, n); if (u) { if (u === y) continue; return u; } } if ("next" === n.method) n.sent = n._sent = n.arg;else if ("throw" === n.method) { if (o === h) throw o = s, n.arg; n.dispatchException(n.arg); } else "return" === n.method && n.abrupt("return", n.arg); o = f; var p = tryCatch(e, r, n); if ("normal" === p.type) { if (o = n.done ? s : l, p.arg === y) continue; return { value: p.arg, done: n.done }; } "throw" === p.type && (o = s, n.method = "throw", n.arg = p.arg); } }; } function maybeInvokeDelegate(e, r) { var n = r.method, o = e.iterator[n]; if (o === t) return r.delegate = null, "throw" === n && e.iterator["return"] && (r.method = "return", r.arg = t, maybeInvokeDelegate(e, r), "throw" === r.method) || "return" !== n && (r.method = "throw", r.arg = new TypeError("The iterator does not provide a '" + n + "' method")), y; var i = tryCatch(o, e.iterator, r.arg); if ("throw" === i.type) return r.method = "throw", r.arg = i.arg, r.delegate = null, y; var a = i.arg; return a ? a.done ? (r[e.resultName] = a.value, r.next = e.nextLoc, "return" !== r.method && (r.method = "next", r.arg = t), r.delegate = null, y) : a : (r.method = "throw", r.arg = new TypeError("iterator result is not an object"), r.delegate = null, y); } function pushTryEntry(t) { var e = { tryLoc: t[0] }; 1 in t && (e.catchLoc = t[1]), 2 in t && (e.finallyLoc = t[2], e.afterLoc = t[3]), this.tryEntries.push(e); } function resetTryEntry(t) { var e = t.completion || {}; e.type = "normal", delete e.arg, t.completion = e; } function Context(t) { this.tryEntries = [{ tryLoc: "root" }], t.forEach(pushTryEntry, this), this.reset(!0); } function values(e) { if (e || "" === e) { var r = e[a]; if (r) return r.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) { var o = -1, i = function next() { for (; ++o < e.length;) if (n.call(e, o)) return next.value = e[o], next.done = !1, next; return next.value = t, next.done = !0, next; }; return i.next = i; } } throw new TypeError(typeof e + " is not iterable"); } return GeneratorFunction.prototype = GeneratorFunctionPrototype, o(g, "constructor", { value: GeneratorFunctionPrototype, configurable: !0 }), o(GeneratorFunctionPrototype, "constructor", { value: GeneratorFunction, configurable: !0 }), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, u, "GeneratorFunction"), e.isGeneratorFunction = function (t) { var e = "function" == typeof t && t.constructor; return !!e && (e === GeneratorFunction || "GeneratorFunction" === (e.displayName || e.name)); }, e.mark = function (t) { return Object.setPrototypeOf ? Object.setPrototypeOf(t, GeneratorFunctionPrototype) : (t.__proto__ = GeneratorFunctionPrototype, define(t, u, "GeneratorFunction")), t.prototype = Object.create(g), t; }, e.awrap = function (t) { return { __await: t }; }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, c, function () { return this; }), e.AsyncIterator = AsyncIterator, e.async = function (t, r, n, o, i) { void 0 === i && (i = Promise); var a = new AsyncIterator(wrap(t, r, n, o), i); return e.isGeneratorFunction(r) ? a : a.next().then(function (t) { return t.done ? t.value : a.next(); }); }, defineIteratorMethods(g), define(g, u, "Generator"), define(g, a, function () { return this; }), define(g, "toString", function () { return "[object Generator]"; }), e.keys = function (t) { var e = Object(t), r = []; for (var n in e) r.push(n); return r.reverse(), function next() { for (; r.length;) { var t = r.pop(); if (t in e) return next.value = t, next.done = !1, next; } return next.done = !0, next; }; }, e.values = values, Context.prototype = { constructor: Context, reset: function reset(e) { if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(resetTryEntry), !e) for (var r in this) "t" === r.charAt(0) && n.call(this, r) && !isNaN(+r.slice(1)) && (this[r] = t); }, stop: function stop() { this.done = !0; var t = this.tryEntries[0].completion; if ("throw" === t.type) throw t.arg; return this.rval; }, dispatchException: function dispatchException(e) { if (this.done) throw e; var r = this; function handle(n, o) { return a.type = "throw", a.arg = e, r.next = n, o && (r.method = "next", r.arg = t), !!o; } for (var o = this.tryEntries.length - 1; o >= 0; --o) { var i = this.tryEntries[o], a = i.completion; if ("root" === i.tryLoc) return handle("end"); if (i.tryLoc <= this.prev) { var c = n.call(i, "catchLoc"), u = n.call(i, "finallyLoc"); if (c && u) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } else if (c) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); } else { if (!u) throw Error("try statement without catch or finally"); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } } } }, abrupt: function abrupt(t, e) { for (var r = this.tryEntries.length - 1; r >= 0; --r) { var o = this.tryEntries[r]; if (o.tryLoc <= this.prev && n.call(o, "finallyLoc") && this.prev < o.finallyLoc) { var i = o; break; } } i && ("break" === t || "continue" === t) && i.tryLoc <= e && e <= i.finallyLoc && (i = null); var a = i ? i.completion : {}; return a.type = t, a.arg = e, i ? (this.method = "next", this.next = i.finallyLoc, y) : this.complete(a); }, complete: function complete(t, e) { if ("throw" === t.type) throw t.arg; return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && e && (this.next = e), y; }, finish: function finish(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.finallyLoc === t) return this.complete(r.completion, r.afterLoc), resetTryEntry(r), y; } }, "catch": function _catch(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.tryLoc === t) { var n = r.completion; if ("throw" === n.type) { var o = n.arg; resetTryEntry(r); } return o; } } throw Error("illegal catch attempt"); }, delegateYield: function delegateYield(e, r, n) { return this.delegate = { iterator: values(e), resultName: r, nextLoc: n }, "next" === this.method && (this.arg = t), y; } }, e; }

  function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }

  function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }

  function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }

  function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }

  function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }

  function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }

  function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }

  function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }

  function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t["return"] || t["return"](); } finally { if (u) throw o; } } }; }

  function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }

  function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }

  function _classCallCheck(a, n) { if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function"); }

  function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }

  function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }

  function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }

  function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }

  (self["webpackChunksokrates_admission_frontend"] = self["webpackChunksokrates_admission_frontend"] || []).push([["src_app_pages_admission_custom-registration-form_custom-registration-form_module_ts"], {
    /***/
    14651:
    /*!********************************************************************************************************************************************************************************************************!*\
      !*** ./src/app/pages/admission/custom-registration-form/custom-registration-form-add/custom-parent-profile-form/custom-form-template/custom-father-parent-form/custom-father-parent-form.component.ts ***!
      \********************************************************************************************************************************************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "CustomFatherParentFormComponent": function CustomFatherParentFormComponent() {
          return (
            /* binding */
            _CustomFatherParentFormComponent
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(
      /*! @angular/core */
      42741);
      /* harmony import */


      var _angular_forms__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(
      /*! @angular/forms */
      93324);
      /* harmony import */


      var _nebular_theme__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(
      /*! @nebular/theme */
      53881);
      /* harmony import */


      var _core_directives_registration_tiers_directive__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ../../../../../../../@core/directives/registration-tiers.directive */
      94379);
      /* harmony import */


      var _angular_common__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(
      /*! @angular/common */
      16274);
      /* harmony import */


      var _theme_components_select_options_religion_religion_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! ../../../../../../../@theme/components/select-options/religion/religion.component */
      51329);
      /* harmony import */


      var _theme_components_select_options_nationality_nationality_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ../../../../../../../@theme/components/select-options/nationality/nationality.component */
      63951);
      /* harmony import */


      var _theme_components_select_options_select_province_select_province_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! ../../../../../../../@theme/components/select-options/select-province/select-province.component */
      68545);
      /* harmony import */


      var _theme_components_select_options_select_regency_select_regency_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! ../../../../../../../@theme/components/select-options/select-regency/select-regency.component */
      27415);
      /* harmony import */


      var _theme_components_select_options_select_subdistrict_select_subdistrict_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! ../../../../../../../@theme/components/select-options/select-subdistrict/select-subdistrict.component */
      88005);
      /* harmony import */


      var _theme_components_select_options_select_village_select_village_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! ../../../../../../../@theme/components/select-options/select-village/select-village.component */
      26489);
      /* harmony import */


      var _theme_components_select_options_additional_category_additional_category_component__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
      /*! ../../../../../../../@theme/components/select-options/additional-category/additional-category.component */
      30733);
      /* harmony import */


      var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(
      /*! @ngx-translate/core */
      81633);

      function CustomFatherParentFormComponent_nb_alert_12_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "nb-alert", 17);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, " This section will not appear in the registration form because all fields are hidden. ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](2, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](3, "span", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](4, "Bagian ini tidak akan muncul di formulir registrasi karena semua field disembunyikan.");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }
      }

      function CustomFatherParentFormComponent_div_14_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "span", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }
      }

      function CustomFatherParentFormComponent_div_14_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "label", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3, " Father Name ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](4, CustomFatherParentFormComponent_div_14_span_4_Template, 2, 0, "span", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "label", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7, " Nama Ayah ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](8, "input", 22);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r1.formSetting[0]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](9, 2, "other.menu_admission.candidate.add.external.parent_profile.input_father_name"));
        }
      }

      function CustomFatherParentFormComponent_div_15_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "span", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }
      }

      function CustomFatherParentFormComponent_div_15_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "label", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3, " Cellular Number ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](4, CustomFatherParentFormComponent_div_15_span_4_Template, 2, 0, "span", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "label", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7, " Nomor Handphone ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](8, "input", 22);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r2.formSetting[1]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](9, 2, "other.menu_admission.candidate.add.external.parent_profile.input_cellular_number"));
        }
      }

      function CustomFatherParentFormComponent_div_16_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "span", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }
      }

      function CustomFatherParentFormComponent_div_16_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "label", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3, " Full Address ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](4, CustomFatherParentFormComponent_div_16_span_4_Template, 2, 0, "span", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "label", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7, " Alamat Lengkap ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](8, "textarea", 24);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r3.formSetting[2]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](9, 2, "other.menu_admission.candidate.add.external.parent_profile.input_full_address"));
        }
      }

      function CustomFatherParentFormComponent_div_17_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "span", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }
      }

      function CustomFatherParentFormComponent_div_17_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "label", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3, " Religion ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](4, CustomFatherParentFormComponent_div_17_span_4_Template, 2, 0, "span", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "label", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7, " Agama ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](8, "skr-select-religion", 25);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r4.formSetting[3]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("isDisabled", true)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](9, 3, "other.menu_admission.candidate.add.external.parent_profile.select_religion"));
        }
      }

      function CustomFatherParentFormComponent_div_18_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "span", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }
      }

      function CustomFatherParentFormComponent_div_18_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "label", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3, " Place of Birth ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](4, CustomFatherParentFormComponent_div_18_span_4_Template, 2, 0, "span", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "label", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7, " Tempat Lahir ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](8, "input", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r5.formSetting[4]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](9, 2, "other.menu_admission.candidate.add.external.parent_profile.input_pob"));
        }
      }

      function CustomFatherParentFormComponent_div_19_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "span", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }
      }

      function CustomFatherParentFormComponent_div_19_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "label", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3, " Date of Birth ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](4, CustomFatherParentFormComponent_div_19_span_4_Template, 2, 0, "span", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "label", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7, " Tanggal Lahir ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](8, "input", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("keydown", function CustomFatherParentFormComponent_div_19_Template_input_keydown_8_listener() {
            return false;
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](10, "nb-datepicker", 28, 29);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var _r32 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵreference"](11);

          var ctx_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r6.formSetting[5]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](9, 3, "other.menu_admission.candidate.add.external.parent_profile.input_dob"));

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("nbDatepicker", _r32);
        }
      }

      function CustomFatherParentFormComponent_div_20_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "span", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }
      }

      function CustomFatherParentFormComponent_div_20_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "label", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3, " Nationality ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](4, CustomFatherParentFormComponent_div_20_span_4_Template, 2, 0, "span", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "label", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7, " Kebangsaan ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](8, "skr-select-nationality", 25);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r7.formSetting[6]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("isDisabled", true)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](9, 3, "other.menu_admission.candidate.add.external.parent_profile.select_nationality"));
        }
      }

      function CustomFatherParentFormComponent_div_21_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "span", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }
      }

      function CustomFatherParentFormComponent_div_21_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "label", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3, " Nationality ID ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](4, CustomFatherParentFormComponent_div_21_span_4_Template, 2, 0, "span", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "label", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7, " Nomor Induk Kependudukan ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](8, "input", 22);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r8 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r8.formSetting[7]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](9, 2, "other.menu_admission.candidate.add.external.parent_profile.input_nationality_id"));
        }
      }

      function CustomFatherParentFormComponent_div_22_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "span", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }
      }

      function CustomFatherParentFormComponent_div_22_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "label", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3, " Passport Number ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](4, CustomFatherParentFormComponent_div_22_span_4_Template, 2, 0, "span", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "label", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7, " Nomor Paspor ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](8, "input", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r9.formSetting[8]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](9, 2, "other.menu_admission.candidate.add.external.parent_profile.input_passport_number"));
        }
      }

      function CustomFatherParentFormComponent_div_23_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "span", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }
      }

      function CustomFatherParentFormComponent_div_23_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "label", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3, " Passport Expiry Date ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](4, CustomFatherParentFormComponent_div_23_span_4_Template, 2, 0, "span", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "label", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7, " Tanggal Masa Paspor Berakhir ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](8, "input", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("keydown", function CustomFatherParentFormComponent_div_23_Template_input_keydown_8_listener() {
            return false;
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](10, "nb-datepicker", 28, 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var _r38 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵreference"](11);

          var ctx_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r10.formSetting[9]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](9, 3, "other.menu_admission.candidate.add.external.parent_profile.input_passport_expiry_date"));

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("nbDatepicker", _r38);
        }
      }

      function CustomFatherParentFormComponent_div_24_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "span", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }
      }

      function CustomFatherParentFormComponent_div_24_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "label", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3, " Education ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](4, CustomFatherParentFormComponent_div_24_span_4_Template, 2, 0, "span", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "label", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7, " Pendidikan ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](8, "input", 22);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r11 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r11.formSetting[10]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](9, 2, "other.menu_admission.candidate.add.external.parent_profile.select_education"));
        }
      }

      function CustomFatherParentFormComponent_div_25_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "span", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }
      }

      function CustomFatherParentFormComponent_div_25_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "label", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3, " Home Phone Number ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](4, CustomFatherParentFormComponent_div_25_span_4_Template, 2, 0, "span", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "label", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7, " Nomor Telepon Rumah ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](8, "input", 22);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r12.formSetting[11]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](9, 2, "other.menu_admission.candidate.add.external.parent_profile.input_home_phone_number"));
        }
      }

      function CustomFatherParentFormComponent_nb_alert_34_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "nb-alert", 17);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, " This section will not appear in the registration form because all fields are hidden. ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](2, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](3, "span", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](4, "Bagian ini tidak akan muncul di formulir registrasi karena semua field disembunyikan.");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }
      }

      function CustomFatherParentFormComponent_div_36_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "span", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }
      }

      function CustomFatherParentFormComponent_div_36_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "label", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3, " Province ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](4, CustomFatherParentFormComponent_div_36_span_4_Template, 2, 0, "span", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "label", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7, " Provinsi ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](8, "skr-select-province", 31);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r14 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r14.formSetting[12]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("isDisabled", true);
        }
      }

      function CustomFatherParentFormComponent_div_37_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "span", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }
      }

      function CustomFatherParentFormComponent_div_37_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "label", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3, " Regency ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](4, CustomFatherParentFormComponent_div_37_span_4_Template, 2, 0, "span", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "label", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7, " Kabupaten/Kota ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](8, "skr-select-regency", 31);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r15 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r15.formSetting[13]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("isDisabled", true);
        }
      }

      function CustomFatherParentFormComponent_div_38_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "span", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }
      }

      function CustomFatherParentFormComponent_div_38_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "label", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3, " Sub District ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](4, CustomFatherParentFormComponent_div_38_span_4_Template, 2, 0, "span", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "label", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7, " Kecamatan ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](8, "skr-select-subdistrict", 31);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r16 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r16.formSetting[14]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("isDisabled", true);
        }
      }

      function CustomFatherParentFormComponent_div_39_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "span", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }
      }

      function CustomFatherParentFormComponent_div_39_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "label", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3, " Village ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](4, CustomFatherParentFormComponent_div_39_span_4_Template, 2, 0, "span", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "label", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7, " Kelurahan ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](8, "skr-select-village", 31);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r17 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r17.formSetting[15]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("isDisabled", true);
        }
      }

      function CustomFatherParentFormComponent_div_40_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "span", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }
      }

      function CustomFatherParentFormComponent_div_40_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "label", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3, " Postal Code ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](4, CustomFatherParentFormComponent_div_40_span_4_Template, 2, 0, "span", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "label", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7, " Kode Pos ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](8, "input", 22);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r18 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r18.formSetting[16]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](9, 2, "other.menu_admission.candidate.add.external.parent_profile.input_postal_code"));
        }
      }

      function CustomFatherParentFormComponent_nb_alert_49_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "nb-alert", 17);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, " This section will not appear in the registration form because all fields are hidden. ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](2, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](3, "span", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](4, "Bagian ini tidak akan muncul di formulir registrasi karena semua field disembunyikan.");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }
      }

      function CustomFatherParentFormComponent_div_51_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "span", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }
      }

      function CustomFatherParentFormComponent_div_51_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "label", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3, " Company ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](4, CustomFatherParentFormComponent_div_51_span_4_Template, 2, 0, "span", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "label", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7, " Perusahaan ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](8, "input", 22);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r20 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r20.formSetting[17]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](9, 2, "other.menu_admission.candidate.add.external.parent_profile.input_company_name"));
        }
      }

      function CustomFatherParentFormComponent_div_52_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "span", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }
      }

      function CustomFatherParentFormComponent_div_52_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "label", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3, " Job Title ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](4, CustomFatherParentFormComponent_div_52_span_4_Template, 2, 0, "span", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "label", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7, " Pekerjaan ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](8, "input", 22);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r21 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r21.formSetting[18]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](9, 2, "other.menu_admission.candidate.add.external.parent_profile.input_job_title"));
        }
      }

      function CustomFatherParentFormComponent_div_53_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "span", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }
      }

      function CustomFatherParentFormComponent_div_53_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "label", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3, " Salary Range ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](4, CustomFatherParentFormComponent_div_53_span_4_Template, 2, 0, "span", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "label", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7, " Kisaran Upah ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](8, "input", 22);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r22 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r22.formSetting[19]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](9, 2, "other.menu_admission.candidate.add.external.parent_profile.select_salary_range"));
        }
      }

      function CustomFatherParentFormComponent_nb_accordion_item_54_div_9_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "label", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](4, "input", 22);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var question_r51 = ctx.$implicit;

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", question_r51.question, " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpropertyInterpolate1"]("placeholder", "Input ", question_r51.question, "");
        }
      }

      function CustomFatherParentFormComponent_nb_accordion_item_54_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "nb-accordion-item", 3);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "nb-accordion-item-header");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](3, "strong");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](4, "Additional Information");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](5, "span", 5);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](6, "Informasi Tambahan");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](7, "nb-accordion-item-body");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](8, "div", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](9, CustomFatherParentFormComponent_nb_accordion_item_54_div_9_Template, 5, 2, "div", 32);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r23 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](9);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngForOf", ctx_r23.customQuestion);
        }
      }

      function CustomFatherParentFormComponent_div_58_Template(rf, ctx) {
        if (rf & 1) {
          var _r56 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 33);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 34);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](3, "label", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "label", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](8, "div", 35);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](9, "nb-toggle", 36);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("checkedChange", function CustomFatherParentFormComponent_div_58_Template_nb_toggle_checkedChange_9_listener($event) {
            var restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r56);

            var index_r54 = restoredCtx.index;

            var ctx_r55 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

            return ctx_r55.onToggleFormArray($event, index_r54, "toggle");
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](10);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](11, "div", 35);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](12, "nb-toggle", 36);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("checkedChange", function CustomFatherParentFormComponent_div_58_Template_nb_toggle_checkedChange_12_listener($event) {
            var restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r56);

            var index_r54 = restoredCtx.index;

            var ctx_r57 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

            return ctx_r57.onToggleFormArray($event, index_r54, "required");
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](13);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var form_r53 = ctx.$implicit;
          var index_r54 = ctx.index;

          var ctx_r24 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", form_r53.english, " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](form_r53.indo);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("disabled", ctx_r24.formSetting[index_r54]["force"])("checked", ctx_r24.formSetting[index_r54]["toggle"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"]("", ctx_r24.formSetting[index_r54]["toggle"] ? "Shown" : "Hidden", " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("disabled", !ctx_r24.formSetting[index_r54]["toggle"] || ctx_r24.formSetting[index_r54]["force"])("checked", ctx_r24.formSetting[index_r54]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"]("", ctx_r24.formSetting[index_r54]["required"] ? "Required" : "Not Required", " ");
        }
      }

      function CustomFatherParentFormComponent_div_60_Template(rf, ctx) {
        if (rf & 1) {
          var _r61 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 37);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 38);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "div", 39);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](3, "skr-select-additional-category", 40);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("additionalCategoryChanged", function CustomFatherParentFormComponent_div_60_Template_skr_select_additional_category_additionalCategoryChanged_3_listener($event) {
            var restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r61);

            var index_r59 = restoredCtx.index;

            var ctx_r60 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

            return ctx_r60.onChangeCategory($event, index_r59);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](4, "div", 41);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](5, "button", 42);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function CustomFatherParentFormComponent_div_60_Template_button_click_5_listener() {
            var restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r61);

            var index_r59 = restoredCtx.index;

            var ctx_r62 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

            return ctx_r62.onClickRemoveCustomQuestion(index_r59);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](6, " Delete ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var question_r58 = ctx.$implicit;

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("additional_category_id", question_r58.additional_category_id);
        }
      }

      var _CustomFatherParentFormComponent = /*#__PURE__*/function () {
        function _CustomFatherParentFormComponent(ref) {
          _classCallCheck(this, _CustomFatherParentFormComponent);

          this.ref = ref;
          this.primaryContact = null;
          this.parentForm = null;
          this.onNext = new _angular_core__WEBPACK_IMPORTED_MODULE_8__.EventEmitter();
          this.onPrev = new _angular_core__WEBPACK_IMPORTED_MODULE_8__.EventEmitter();
          this.onCancel = new _angular_core__WEBPACK_IMPORTED_MODULE_8__.EventEmitter();
          this.formSetting = [{
            english: 'Father Name',
            indo: 'Nama Ayah',
            toggle: true,
            required: true,
            force: true
          }, {
            english: 'Cellular Number',
            indo: 'Nomor Handphone',
            toggle: true,
            required: true,
            force: true
          }, {
            english: 'Full Address',
            indo: 'Alamat Lengkap',
            toggle: true,
            required: true,
            force: true
          }, {
            english: 'Religion',
            indo: 'Agama',
            toggle: true,
            required: false
          }, {
            english: 'Place of Birth',
            indo: 'Tempat Lahir',
            toggle: true,
            required: false
          }, {
            english: 'Date of Birth',
            indo: 'Tanggal Lahir',
            toggle: true,
            required: false
          }, {
            english: 'Nationality',
            indo: 'Kebanggasan',
            toggle: true,
            required: false
          }, {
            english: 'Nationality ID',
            indo: 'Nomor Induk Kependudukan',
            toggle: true,
            required: false
          }, {
            english: 'Passport Number',
            indo: 'Nomor Passport',
            toggle: true,
            required: false
          }, {
            english: 'Passport Expiry Date',
            indo: 'Tanggal Kadaluwarsa Passport',
            toggle: true,
            required: false
          }, {
            english: 'Education',
            indo: 'Pendidikan',
            toggle: true,
            required: false
          }, {
            english: 'Home Phone Number',
            indo: 'Nomor Telepon Rumah',
            toggle: true,
            required: false
          }, {
            english: 'Province',
            indo: 'Provinsi',
            toggle: true,
            required: false
          }, {
            english: 'Regency',
            indo: 'Kabupaten/Kota',
            toggle: true,
            required: false
          }, {
            english: 'Sub District',
            indo: 'Kecamatan',
            toggle: true,
            required: false
          }, {
            english: 'Village',
            indo: 'Kelurahan',
            toggle: true,
            required: false
          }, {
            english: 'Postcode',
            indo: 'Kode Pos',
            toggle: true,
            required: false
          }, {
            english: 'Company',
            indo: 'Perusahaan',
            toggle: true,
            required: false
          }, {
            english: 'Job Title',
            indo: 'Pekerjaan',
            toggle: true,
            required: false
          }, {
            english: 'Salary Range',
            indo: 'Kisaran Upah',
            toggle: true,
            required: false
          }];
          this.customQuestion = [];
        }

        return _createClass(_CustomFatherParentFormComponent, [{
          key: "ngOnInit",
          value: function ngOnInit() {
            if (this.parentForm) {
              var _iterator = _createForOfIteratorHelper(this.parentForm.entries()),
                  _step;

              try {
                for (_iterator.s(); !(_step = _iterator.n()).done;) {
                  var _step$value = _slicedToArray(_step.value, 2),
                      key = _step$value[0],
                      value = _step$value[1];

                  // @ts-ignore
                  if ('toggle' in value) this.formSetting[key].toggle = value.toggle; // @ts-ignore

                  if ('required' in value) this.formSetting[key].required = value.required;

                  if ('custom_question_registration_id' in value) {
                    this.customQuestion.push(value);
                  }
                }
              } catch (err) {
                _iterator.e(err);
              } finally {
                _iterator.f();
              }
            }
          }
        }, {
          key: "checkForm",
          value: function checkForm(type) {
            if (type === 'address') {
              return this.formSetting.slice(12, 16).some(function (form) {
                return form.toggle;
              });
            } else if (type === 'employment') {
              return this.formSetting.slice(17, 19).some(function (form) {
                return form.toggle;
              });
            }
          }
        }, {
          key: "isSectionAllHidden",
          value: function isSectionAllHidden(from, to) {
            for (var i = from; i <= to && i < this.formSetting.length; i++) {
              if (this.formSetting[i]['toggle']) return false;
            }

            return true;
          }
        }, {
          key: "onToggleFormArray",
          value: function onToggleFormArray(event, index, type) {
            this.formSetting[index][type] = event;
          }
        }, {
          key: "onClickNext",
          value: function onClickNext() {
            this.onNext.emit({
              formSetting: this.formSetting,
              customQuestion: this.customQuestion
            });
          }
        }, {
          key: "onClickAddCustomQuestion",
          value: function onClickAddCustomQuestion() {
            this.customQuestion.push({
              question: '',
              additional_category_id: null
            });
          }
        }, {
          key: "onClickRemoveCustomQuestion",
          value: function onClickRemoveCustomQuestion(index) {
            this.customQuestion.splice(index, 1);
          }
        }, {
          key: "onChangeCategory",
          value: function onChangeCategory(event, index) {
            if (event) {
              this.customQuestion[index] = {
                question: event.category_desc,
                additional_category_id: event.additional_category_id
              };
            } else {
              this.customQuestion[index] = {
                question: '',
                additional_category_id: null
              };
            }

            this.ref.detectChanges();
          }
        }]);
      }();

      _CustomFatherParentFormComponent.ɵfac = function CustomFatherParentFormComponent_Factory(t) {
        return new (t || _CustomFatherParentFormComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_8__.ChangeDetectorRef));
      };

      _CustomFatherParentFormComponent.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdefineComponent"]({
        type: _CustomFatherParentFormComponent,
        selectors: [["skr-custom-father-parent-form"]],
        inputs: {
          primaryContact: "primaryContact",
          parentForm: "parentForm"
        },
        outputs: {
          onNext: "onNext",
          onPrev: "onPrev",
          onCancel: "onCancel"
        },
        decls: 74,
        vars: 32,
        consts: [[1, "row", "mb-3"], [1, "col-md-6"], ["multi", "", "skrRegistrationTiers", ""], ["expanded", ""], [1, "text-uppercase"], [1, "font-italic", "d-block"], ["status", "info", "class", "mb-3", 4, "ngIf"], [1, "row"], ["class", "form-group col-md-6", 4, "ngIf"], ["expanded", "", 4, "ngIf"], ["class", "row mt-1", 4, "ngFor", "ngForOf"], ["class", "col-12", 4, "ngFor", "ngForOf"], [1, "d-flex", "mt-1", "justify-content-end"], ["nbButton", "", "status", "success", 3, "click"], [1, "col-md-12"], [1, "form-group", "d-flex", "justify-content-between"], ["nbButton", "", "status", "danger", "type", "button", 3, "click"], ["status", "info", 1, "mb-3"], [1, "font-italic"], [1, "form-group", "col-md-6"], [1, "label"], ["class", "text-danger", 4, "ngIf"], ["disabled", "", "fullWidth", "", "nbInput", "", "type", "text", 3, "placeholder"], [1, "text-danger"], ["disabled", "", "fullWidth", "", "nbInput", "", "rows", "3", "type", "text", 3, "placeholder"], [3, "isDisabled", "placeholder"], ["disabled", "", "fullWidth", "", "nbInput", "", "size", "small", "type", "text", 3, "placeholder"], ["disabled", "", "fullWidth", "", "nbInput", "", "size", "small", "type", "text", 3, "nbDatepicker", "placeholder", "keydown"], ["format", "MMM, dd yyyy"], ["datepickerDateBirth", ""], ["datepickerDateExpire", ""], [3, "isDisabled"], ["class", "form-group col-md-6", 4, "ngFor", "ngForOf"], [1, "row", "mt-1"], [1, "col-md-5"], [1, "col-md-3"], [3, "disabled", "checked", "checkedChange"], [1, "col-12"], [1, "row", "mb-2"], [1, "col-md-10"], [3, "additional_category_id", "additionalCategoryChanged"], [1, "col-md-2"], ["nbButton", "", "status", "danger", "size", "small", 3, "click"]],
        template: function CustomFatherParentFormComponent_Template(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "form");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 0);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "div", 1);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](3, "nb-accordion", 2);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](4, "nb-accordion-item", 3);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](5, "nb-accordion-item-header");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "div", 4);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](7, "strong");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](8, "Father Identity");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](9, "span", 5);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](10, "Identitas Ayah");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](11, "nb-accordion-item-body");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](12, CustomFatherParentFormComponent_nb_alert_12_Template, 5, 0, "nb-alert", 6);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](13, "div", 7);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](14, CustomFatherParentFormComponent_div_14_Template, 10, 4, "div", 8);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](15, CustomFatherParentFormComponent_div_15_Template, 10, 4, "div", 8);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](16, CustomFatherParentFormComponent_div_16_Template, 10, 4, "div", 8);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](17, CustomFatherParentFormComponent_div_17_Template, 10, 5, "div", 8);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](18, CustomFatherParentFormComponent_div_18_Template, 10, 4, "div", 8);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](19, CustomFatherParentFormComponent_div_19_Template, 12, 5, "div", 8);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](20, CustomFatherParentFormComponent_div_20_Template, 10, 5, "div", 8);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](21, CustomFatherParentFormComponent_div_21_Template, 10, 4, "div", 8);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](22, CustomFatherParentFormComponent_div_22_Template, 10, 4, "div", 8);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](23, CustomFatherParentFormComponent_div_23_Template, 12, 5, "div", 8);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](24, CustomFatherParentFormComponent_div_24_Template, 10, 4, "div", 8);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](25, CustomFatherParentFormComponent_div_25_Template, 10, 4, "div", 8);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](26, "nb-accordion-item", 3);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](27, "nb-accordion-item-header");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](28, "div", 4);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](29, "strong");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](30, "Father Address Information");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](31, "span", 5);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](32, "Informasi Alamat Ayah");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](33, "nb-accordion-item-body");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](34, CustomFatherParentFormComponent_nb_alert_34_Template, 5, 0, "nb-alert", 6);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](35, "div", 7);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](36, CustomFatherParentFormComponent_div_36_Template, 9, 2, "div", 8);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](37, CustomFatherParentFormComponent_div_37_Template, 9, 2, "div", 8);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](38, CustomFatherParentFormComponent_div_38_Template, 9, 2, "div", 8);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](39, CustomFatherParentFormComponent_div_39_Template, 9, 2, "div", 8);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](40, CustomFatherParentFormComponent_div_40_Template, 10, 4, "div", 8);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](41, "nb-accordion-item", 3);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](42, "nb-accordion-item-header");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](43, "div", 4);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](44, "strong");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](45, "Father Employment");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](46, "span", 5);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](47, "Pekerjaan Ayah");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](48, "nb-accordion-item-body");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](49, CustomFatherParentFormComponent_nb_alert_49_Template, 5, 0, "nb-alert", 6);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](50, "div", 7);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](51, CustomFatherParentFormComponent_div_51_Template, 10, 4, "div", 8);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](52, CustomFatherParentFormComponent_div_52_Template, 10, 4, "div", 8);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](53, CustomFatherParentFormComponent_div_53_Template, 10, 4, "div", 8);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](54, CustomFatherParentFormComponent_nb_accordion_item_54_Template, 10, 1, "nb-accordion-item", 9);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](55, "div", 1);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](56, "nb-card");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](57, "nb-card-body");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](58, CustomFatherParentFormComponent_div_58_Template, 14, 8, "div", 10);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](59, "hr");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](60, CustomFatherParentFormComponent_div_60_Template, 7, 1, "div", 11);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](61, "div", 12);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](62, "button", 13);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function CustomFatherParentFormComponent_Template_button_click_62_listener() {
              return ctx.onClickAddCustomQuestion();
            });

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](63, "Add Custom Question");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](64, "hr");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](65, "div", 7);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](66, "div", 14);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](67, "div", 15);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](68, "button", 16);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function CustomFatherParentFormComponent_Template_button_click_68_listener() {
              return ctx.onCancel.emit();
            });

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](69);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](70, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](71, "button", 13);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function CustomFatherParentFormComponent_Template_button_click_71_listener() {
              return ctx.onClickNext();
            });

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](72);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](73, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          }

          if (rf & 2) {
            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](12);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.isSectionAllHidden(0, 11));

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.formSetting[0]["toggle"]);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.formSetting[1]["toggle"]);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.formSetting[2]["toggle"]);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.formSetting[3]["toggle"]);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.formSetting[4]["toggle"]);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.formSetting[5]["toggle"]);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.formSetting[6]["toggle"]);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.formSetting[7]["toggle"]);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.formSetting[8]["toggle"]);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.formSetting[9]["toggle"]);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.formSetting[10]["toggle"]);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.formSetting[11]["toggle"]);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](9);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.isSectionAllHidden(12, 16));

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.formSetting[12]["toggle"]);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.formSetting[13]["toggle"]);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.formSetting[14]["toggle"]);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.formSetting[15]["toggle"]);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.formSetting[16]["toggle"]);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](9);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.isSectionAllHidden(17, 19));

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.formSetting[17]["toggle"]);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.formSetting[18]["toggle"]);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.formSetting[19]["toggle"]);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.customQuestion == null ? null : ctx.customQuestion.length);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngForOf", ctx.formSetting);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngForOf", ctx.customQuestion);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](9);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](70, 28, "main.cancel"), " ");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](3);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](73, 30, "other.menu_admission.candidate.add.external.parent_profile.next_step"), " ");
          }
        },
        directives: [_angular_forms__WEBPACK_IMPORTED_MODULE_9__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_9__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.NgForm, _nebular_theme__WEBPACK_IMPORTED_MODULE_10__.NbAccordionComponent, _core_directives_registration_tiers_directive__WEBPACK_IMPORTED_MODULE_0__.RegistrationTiersDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_10__.NbAccordionItemComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_10__.NbAccordionItemHeaderComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_10__.NbAccordionItemBodyComponent, _angular_common__WEBPACK_IMPORTED_MODULE_11__.NgIf, _nebular_theme__WEBPACK_IMPORTED_MODULE_10__.NbCardComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_10__.NbCardBodyComponent, _angular_common__WEBPACK_IMPORTED_MODULE_11__.NgForOf, _nebular_theme__WEBPACK_IMPORTED_MODULE_10__.NbButtonComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_10__.NbAlertComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_10__.NbInputDirective, _theme_components_select_options_religion_religion_component__WEBPACK_IMPORTED_MODULE_1__.ReligionComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_10__.NbDatepickerDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_10__.NbDatepickerComponent, _theme_components_select_options_nationality_nationality_component__WEBPACK_IMPORTED_MODULE_2__.NationalityComponent, _theme_components_select_options_select_province_select_province_component__WEBPACK_IMPORTED_MODULE_3__.SelectProvinceComponent, _theme_components_select_options_select_regency_select_regency_component__WEBPACK_IMPORTED_MODULE_4__.SelectRegencyComponent, _theme_components_select_options_select_subdistrict_select_subdistrict_component__WEBPACK_IMPORTED_MODULE_5__.SelectSubdistrictComponent, _theme_components_select_options_select_village_select_village_component__WEBPACK_IMPORTED_MODULE_6__.SelectVillageComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_10__.NbToggleComponent, _theme_components_select_options_additional_category_additional_category_component__WEBPACK_IMPORTED_MODULE_7__.AdditionalCategoryComponent],
        pipes: [_ngx_translate_core__WEBPACK_IMPORTED_MODULE_12__.TranslatePipe],
        styles: ["nb-accordion-item-body .item-body {\n  overflow-x: hidden !important;\n}"],
        changeDetection: 0
      });
      /***/
    },

    /***/
    97085:
    /*!************************************************************************************************************************************************************************************************************!*\
      !*** ./src/app/pages/admission/custom-registration-form/custom-registration-form-add/custom-parent-profile-form/custom-form-template/custom-guardian-parent-form/custom-guardian-parent-form.component.ts ***!
      \************************************************************************************************************************************************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "CustomGuardianParentFormComponent": function CustomGuardianParentFormComponent() {
          return (
            /* binding */
            _CustomGuardianParentFormComponent
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(
      /*! @angular/core */
      42741);
      /* harmony import */


      var _angular_forms__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(
      /*! @angular/forms */
      93324);
      /* harmony import */


      var _nebular_theme__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(
      /*! @nebular/theme */
      53881);
      /* harmony import */


      var _core_directives_registration_tiers_directive__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ../../../../../../../@core/directives/registration-tiers.directive */
      94379);
      /* harmony import */


      var _angular_common__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(
      /*! @angular/common */
      16274);
      /* harmony import */


      var _theme_components_select_options_religion_religion_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! ../../../../../../../@theme/components/select-options/religion/religion.component */
      51329);
      /* harmony import */


      var _theme_components_select_options_nationality_nationality_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ../../../../../../../@theme/components/select-options/nationality/nationality.component */
      63951);
      /* harmony import */


      var _theme_components_select_options_select_province_select_province_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! ../../../../../../../@theme/components/select-options/select-province/select-province.component */
      68545);
      /* harmony import */


      var _theme_components_select_options_select_regency_select_regency_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! ../../../../../../../@theme/components/select-options/select-regency/select-regency.component */
      27415);
      /* harmony import */


      var _theme_components_select_options_select_subdistrict_select_subdistrict_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! ../../../../../../../@theme/components/select-options/select-subdistrict/select-subdistrict.component */
      88005);
      /* harmony import */


      var _theme_components_select_options_select_village_select_village_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! ../../../../../../../@theme/components/select-options/select-village/select-village.component */
      26489);
      /* harmony import */


      var _theme_components_select_options_additional_category_additional_category_component__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
      /*! ../../../../../../../@theme/components/select-options/additional-category/additional-category.component */
      30733);
      /* harmony import */


      var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(
      /*! @ngx-translate/core */
      81633);

      function CustomGuardianParentFormComponent_nb_alert_12_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "nb-alert", 17);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, " This section will not appear in the registration form because all fields are hidden. ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](2, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](3, "span", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](4, "Bagian ini tidak akan muncul di formulir registrasi karena semua field disembunyikan.");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }
      }

      function CustomGuardianParentFormComponent_div_14_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "span", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }
      }

      function CustomGuardianParentFormComponent_div_14_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "label", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3, " Guardian Name ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](4, CustomGuardianParentFormComponent_div_14_span_4_Template, 2, 0, "span", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "label", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7, " Nama Wali ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](8, "input", 22);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r1.formSetting[0]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](9, 2, "other.menu_admission.candidate.add.external.parent_profile.input_guardian_name"));
        }
      }

      function CustomGuardianParentFormComponent_div_15_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "span", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }
      }

      function CustomGuardianParentFormComponent_div_15_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "label", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3, " Gender ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](4, CustomGuardianParentFormComponent_div_15_span_4_Template, 2, 0, "span", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "label", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7, " Jenis Kelamin ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](8, "input", 22);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r2.formSetting[1]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](9, 2, "other.menu_admission.candidate.add.external.student_profile.select_gender"));
        }
      }

      function CustomGuardianParentFormComponent_div_16_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "span", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }
      }

      function CustomGuardianParentFormComponent_div_16_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "label", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3, " Cellular Number ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](4, CustomGuardianParentFormComponent_div_16_span_4_Template, 2, 0, "span", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "label", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7, " Nomor Handphone ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](8, "input", 22);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r3.formSetting[2]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](9, 2, "other.menu_admission.candidate.add.external.parent_profile.input_cellular_number"));
        }
      }

      function CustomGuardianParentFormComponent_div_17_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "span", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }
      }

      function CustomGuardianParentFormComponent_div_17_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "label", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3, " Full Address ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](4, CustomGuardianParentFormComponent_div_17_span_4_Template, 2, 0, "span", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "label", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7, " Alamat Lengkap ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](8, "textarea", 24);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r4.formSetting[3]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](9, 2, "other.menu_admission.candidate.add.external.parent_profile.input_full_address"));
        }
      }

      function CustomGuardianParentFormComponent_div_18_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "span", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }
      }

      function CustomGuardianParentFormComponent_div_18_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "label", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3, " Religion ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](4, CustomGuardianParentFormComponent_div_18_span_4_Template, 2, 0, "span", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "label", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7, " Agama ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](8, "skr-select-religion", 25);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r5.formSetting[4]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("isDisabled", true)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](9, 3, "other.menu_admission.candidate.add.external.parent_profile.select_religion"));
        }
      }

      function CustomGuardianParentFormComponent_div_19_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "span", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }
      }

      function CustomGuardianParentFormComponent_div_19_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "label", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3, " Place of Birth ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](4, CustomGuardianParentFormComponent_div_19_span_4_Template, 2, 0, "span", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "label", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7, " Tempat Lahir ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](8, "input", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r6.formSetting[5]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](9, 2, "other.menu_admission.candidate.add.external.parent_profile.input_pob"));
        }
      }

      function CustomGuardianParentFormComponent_div_20_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "span", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }
      }

      function CustomGuardianParentFormComponent_div_20_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "label", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3, " Date of Birth ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](4, CustomGuardianParentFormComponent_div_20_span_4_Template, 2, 0, "span", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "label", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7, " Tanggal Lahir ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](8, "input", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("keydown", function CustomGuardianParentFormComponent_div_20_Template_input_keydown_8_listener() {
            return false;
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](10, "nb-datepicker", 28, 29);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var _r34 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵreference"](11);

          var ctx_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r7.formSetting[6]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](9, 3, "other.menu_admission.candidate.add.external.parent_profile.input_dob"));

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("nbDatepicker", _r34);
        }
      }

      function CustomGuardianParentFormComponent_div_21_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "span", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }
      }

      function CustomGuardianParentFormComponent_div_21_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "label", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3, " Nationality ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](4, CustomGuardianParentFormComponent_div_21_span_4_Template, 2, 0, "span", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "label", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7, " Kebangsaan ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](8, "skr-select-nationality", 25);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r8 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r8.formSetting[7]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("isDisabled", true)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](9, 3, "other.menu_admission.candidate.add.external.parent_profile.select_nationality"));
        }
      }

      function CustomGuardianParentFormComponent_div_22_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "span", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }
      }

      function CustomGuardianParentFormComponent_div_22_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "label", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3, " Nationality ID ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](4, CustomGuardianParentFormComponent_div_22_span_4_Template, 2, 0, "span", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "label", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7, " Nomor Induk Kependudukan ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](8, "input", 22);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r9.formSetting[8]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](9, 2, "other.menu_admission.candidate.add.external.parent_profile.input_nationality_id"));
        }
      }

      function CustomGuardianParentFormComponent_div_23_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "span", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }
      }

      function CustomGuardianParentFormComponent_div_23_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "label", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3, " Passport Number ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](4, CustomGuardianParentFormComponent_div_23_span_4_Template, 2, 0, "span", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "label", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7, " Nomor Paspor ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](8, "input", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r10.formSetting[9]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](9, 2, "other.menu_admission.candidate.add.external.parent_profile.input_passport_number"));
        }
      }

      function CustomGuardianParentFormComponent_div_24_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "span", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }
      }

      function CustomGuardianParentFormComponent_div_24_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "label", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3, " Passport Expiry Date ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](4, CustomGuardianParentFormComponent_div_24_span_4_Template, 2, 0, "span", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "label", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7, " Tanggal Masa Paspor Berakhir ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](8, "input", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("keydown", function CustomGuardianParentFormComponent_div_24_Template_input_keydown_8_listener() {
            return false;
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](10, "nb-datepicker", 28, 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var _r40 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵreference"](11);

          var ctx_r11 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r11.formSetting[10]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](9, 3, "other.menu_admission.candidate.add.external.parent_profile.input_passport_expiry_date"));

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("nbDatepicker", _r40);
        }
      }

      function CustomGuardianParentFormComponent_div_25_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "span", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }
      }

      function CustomGuardianParentFormComponent_div_25_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "label", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3, " Education ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](4, CustomGuardianParentFormComponent_div_25_span_4_Template, 2, 0, "span", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "label", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7, " Pendidikan ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](8, "input", 22);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r12.formSetting[11]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](9, 2, "other.menu_admission.candidate.add.external.parent_profile.select_education"));
        }
      }

      function CustomGuardianParentFormComponent_div_26_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "span", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }
      }

      function CustomGuardianParentFormComponent_div_26_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "label", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3, " Home Phone Number ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](4, CustomGuardianParentFormComponent_div_26_span_4_Template, 2, 0, "span", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "label", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7, " Nomor Telepon Rumah ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](8, "input", 22);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r13.formSetting[12]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](9, 2, "other.menu_admission.candidate.add.external.parent_profile.input_home_phone_number"));
        }
      }

      function CustomGuardianParentFormComponent_nb_alert_35_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "nb-alert", 17);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, " This section will not appear in the registration form because all fields are hidden. ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](2, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](3, "span", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](4, "Bagian ini tidak akan muncul di formulir registrasi karena semua field disembunyikan.");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }
      }

      function CustomGuardianParentFormComponent_div_37_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "span", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }
      }

      function CustomGuardianParentFormComponent_div_37_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "label", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3, " Province ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](4, CustomGuardianParentFormComponent_div_37_span_4_Template, 2, 0, "span", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "label", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7, " Provinsi ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](8, "skr-select-province", 31);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r15 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r15.formSetting[13]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("isDisabled", true);
        }
      }

      function CustomGuardianParentFormComponent_div_38_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "span", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }
      }

      function CustomGuardianParentFormComponent_div_38_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "label", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3, " Regency ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](4, CustomGuardianParentFormComponent_div_38_span_4_Template, 2, 0, "span", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "label", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7, " Kabupaten/Kota ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](8, "skr-select-regency", 31);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r16 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r16.formSetting[14]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("isDisabled", true);
        }
      }

      function CustomGuardianParentFormComponent_div_39_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "span", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }
      }

      function CustomGuardianParentFormComponent_div_39_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "label", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3, " Sub District ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](4, CustomGuardianParentFormComponent_div_39_span_4_Template, 2, 0, "span", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "label", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7, " Kecamatan ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](8, "skr-select-subdistrict", 31);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r17 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r17.formSetting[15]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("isDisabled", true);
        }
      }

      function CustomGuardianParentFormComponent_div_40_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "span", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }
      }

      function CustomGuardianParentFormComponent_div_40_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "label", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3, " Village ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](4, CustomGuardianParentFormComponent_div_40_span_4_Template, 2, 0, "span", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "label", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7, " Kelurahan ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](8, "skr-select-village", 31);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r18 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r18.formSetting[16]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("isDisabled", true);
        }
      }

      function CustomGuardianParentFormComponent_div_41_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "span", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }
      }

      function CustomGuardianParentFormComponent_div_41_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "label", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3, " Postal Code ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](4, CustomGuardianParentFormComponent_div_41_span_4_Template, 2, 0, "span", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "label", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7, " Kode Pos ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](8, "input", 22);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r19 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r19.formSetting[17]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](9, 2, "other.menu_admission.candidate.add.external.parent_profile.input_postal_code"));
        }
      }

      function CustomGuardianParentFormComponent_nb_alert_50_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "nb-alert", 17);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, " This section will not appear in the registration form because all fields are hidden. ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](2, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](3, "span", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](4, "Bagian ini tidak akan muncul di formulir registrasi karena semua field disembunyikan.");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }
      }

      function CustomGuardianParentFormComponent_div_52_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "span", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }
      }

      function CustomGuardianParentFormComponent_div_52_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "label", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3, " Company ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](4, CustomGuardianParentFormComponent_div_52_span_4_Template, 2, 0, "span", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "label", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7, " Perusahaan ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](8, "input", 22);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r21 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r21.formSetting[18]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](9, 2, "other.menu_admission.candidate.add.external.parent_profile.input_company_name"));
        }
      }

      function CustomGuardianParentFormComponent_div_53_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "span", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }
      }

      function CustomGuardianParentFormComponent_div_53_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "label", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3, " Job Title ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](4, CustomGuardianParentFormComponent_div_53_span_4_Template, 2, 0, "span", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "label", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7, " Pekerjaan ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](8, "input", 22);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r22 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r22.formSetting[19]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](9, 2, "other.menu_admission.candidate.add.external.parent_profile.input_job_title"));
        }
      }

      function CustomGuardianParentFormComponent_div_54_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "span", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }
      }

      function CustomGuardianParentFormComponent_div_54_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "label", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3, " Salary Range ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](4, CustomGuardianParentFormComponent_div_54_span_4_Template, 2, 0, "span", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "label", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7, " Kisaran Upah ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](8, "input", 22);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r23 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r23.formSetting[20]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](9, 2, "other.menu_admission.candidate.add.external.parent_profile.select_salary_range"));
        }
      }

      function CustomGuardianParentFormComponent_nb_accordion_item_55_div_9_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "label", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](4, "input", 22);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var question_r53 = ctx.$implicit;

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", question_r53.question, " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpropertyInterpolate1"]("placeholder", "Input ", question_r53.question, "");
        }
      }

      function CustomGuardianParentFormComponent_nb_accordion_item_55_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "nb-accordion-item", 3);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "nb-accordion-item-header");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](3, "strong");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](4, "Additional Information");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](5, "span", 5);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](6, "Informasi Tambahan");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](7, "nb-accordion-item-body");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](8, "div", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](9, CustomGuardianParentFormComponent_nb_accordion_item_55_div_9_Template, 5, 2, "div", 32);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r24 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](9);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngForOf", ctx_r24.customQuestion);
        }
      }

      function CustomGuardianParentFormComponent_div_59_Template(rf, ctx) {
        if (rf & 1) {
          var _r58 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 33);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 34);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](3, "label", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "label", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](8, "div", 35);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](9, "nb-toggle", 36);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("checkedChange", function CustomGuardianParentFormComponent_div_59_Template_nb_toggle_checkedChange_9_listener($event) {
            var restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r58);

            var index_r56 = restoredCtx.index;

            var ctx_r57 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

            return ctx_r57.onToggleFormArray($event, index_r56, "toggle");
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](10);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](11, "div", 35);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](12, "nb-toggle", 36);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("checkedChange", function CustomGuardianParentFormComponent_div_59_Template_nb_toggle_checkedChange_12_listener($event) {
            var restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r58);

            var index_r56 = restoredCtx.index;

            var ctx_r59 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

            return ctx_r59.onToggleFormArray($event, index_r56, "required");
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](13);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var form_r55 = ctx.$implicit;
          var index_r56 = ctx.index;

          var ctx_r25 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", form_r55.english, " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](form_r55.indo);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("disabled", ctx_r25.formSetting[index_r56]["force"])("checked", ctx_r25.formSetting[index_r56]["toggle"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"]("", ctx_r25.formSetting[index_r56]["toggle"] ? "Shown" : "Hidden", " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("disabled", !ctx_r25.formSetting[index_r56]["toggle"] || ctx_r25.formSetting[index_r56]["force"])("checked", ctx_r25.formSetting[index_r56]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"]("", ctx_r25.formSetting[index_r56]["required"] ? "Required" : "Not Required", " ");
        }
      }

      function CustomGuardianParentFormComponent_div_61_Template(rf, ctx) {
        if (rf & 1) {
          var _r63 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 37);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 38);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "div", 39);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](3, "skr-select-additional-category", 40);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("additionalCategoryChanged", function CustomGuardianParentFormComponent_div_61_Template_skr_select_additional_category_additionalCategoryChanged_3_listener($event) {
            var restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r63);

            var index_r61 = restoredCtx.index;

            var ctx_r62 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

            return ctx_r62.onChangeCategory($event, index_r61);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](4, "div", 41);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](5, "button", 42);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function CustomGuardianParentFormComponent_div_61_Template_button_click_5_listener() {
            var restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r63);

            var index_r61 = restoredCtx.index;

            var ctx_r64 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

            return ctx_r64.onClickRemoveCustomQuestion(index_r61);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](6, " Delete ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var question_r60 = ctx.$implicit;

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("additional_category_id", question_r60.additional_category_id);
        }
      }

      var _CustomGuardianParentFormComponent = /*#__PURE__*/function () {
        function _CustomGuardianParentFormComponent(ref) {
          _classCallCheck(this, _CustomGuardianParentFormComponent);

          this.ref = ref;
          this.primaryContact = null;
          this.parentForm = null;
          this.onNext = new _angular_core__WEBPACK_IMPORTED_MODULE_8__.EventEmitter();
          this.onPrev = new _angular_core__WEBPACK_IMPORTED_MODULE_8__.EventEmitter();
          this.formSetting = [{
            english: 'Guardian Name',
            indo: 'Nama Wali',
            toggle: true,
            required: true,
            force: true
          }, {
            english: 'Gender',
            indo: 'Jenis Kelamin',
            toggle: true,
            required: true,
            force: true
          }, {
            english: 'Cellular Number',
            indo: 'Nomor Handphone',
            toggle: true,
            required: true,
            force: true
          }, {
            english: 'Full Address',
            indo: 'Alamat Lengkap',
            toggle: true,
            required: true,
            force: true
          }, {
            english: 'Religion',
            indo: 'Agama',
            toggle: true,
            required: false
          }, {
            english: 'Place of Birth',
            indo: 'Tempat Lahir',
            toggle: true,
            required: false
          }, {
            english: 'Date of Birth',
            indo: 'Tanggal Lahir',
            toggle: true,
            required: false
          }, {
            english: 'Nationality',
            indo: 'Kebanggasan',
            toggle: true,
            required: false
          }, {
            english: 'Nationality ID',
            indo: 'Nomor Induk Kependudukan',
            toggle: true,
            required: false
          }, {
            english: 'Passport Number',
            indo: 'Nomor Passport',
            toggle: true,
            required: false
          }, {
            english: 'Passport Expiry Date',
            indo: 'Tanggal Kadaluwarsa Passport',
            toggle: true,
            required: false
          }, {
            english: 'Education',
            indo: 'Pendidikan',
            toggle: true,
            required: false
          }, {
            english: 'Home Phone Number',
            indo: 'Nomor Telepon Rumah',
            toggle: true,
            required: false
          }, {
            english: 'Province',
            indo: 'Provinsi',
            toggle: true,
            required: false
          }, {
            english: 'Regency',
            indo: 'Kabupaten/Kota',
            toggle: true,
            required: false
          }, {
            english: 'Sub District',
            indo: 'Kecamatan',
            toggle: true,
            required: false
          }, {
            english: 'Village',
            indo: 'Kelurahan',
            toggle: true,
            required: false
          }, {
            english: 'Postcode',
            indo: 'Kode Pos',
            toggle: true,
            required: false
          }, {
            english: 'Company',
            indo: 'Perusahaan',
            toggle: true,
            required: false
          }, {
            english: 'Job Title',
            indo: 'Pekerjaan',
            toggle: true,
            required: false
          }, {
            english: 'Salary Range',
            indo: 'Kisaran Upah',
            toggle: true,
            required: false
          }];
          this.customQuestion = [];
        }

        return _createClass(_CustomGuardianParentFormComponent, [{
          key: "ngOnInit",
          value: function ngOnInit() {
            if (this.parentForm) {
              var _iterator2 = _createForOfIteratorHelper(this.parentForm.entries()),
                  _step2;

              try {
                for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
                  var _step2$value = _slicedToArray(_step2.value, 2),
                      key = _step2$value[0],
                      value = _step2$value[1];

                  // @ts-ignore
                  if ('toggle' in value) this.formSetting[key].toggle = value.toggle; // @ts-ignore

                  if ('required' in value) this.formSetting[key].required = value.required;

                  if ('custom_question_registration_id' in value) {
                    this.customQuestion.push(value);
                  }
                }
              } catch (err) {
                _iterator2.e(err);
              } finally {
                _iterator2.f();
              }
            }
          }
        }, {
          key: "checkForm",
          value: function checkForm(type) {
            if (type === 'address') {
              return this.formSetting.slice(13, 17).some(function (form) {
                return form.toggle;
              });
            } else if (type === 'employment') {
              return this.formSetting.slice(18, 20).some(function (form) {
                return form.toggle;
              });
            }
          }
        }, {
          key: "isSectionAllHidden",
          value: function isSectionAllHidden(from, to) {
            for (var i = from; i <= to && i < this.formSetting.length; i++) {
              if (this.formSetting[i]['toggle']) return false;
            }

            return true;
          }
        }, {
          key: "onToggleFormArray",
          value: function onToggleFormArray(event, index, type) {
            this.formSetting[index][type] = event;
          }
        }, {
          key: "onClickNext",
          value: function onClickNext() {
            this.onNext.emit({
              formSetting: this.formSetting,
              customQuestion: this.customQuestion
            });
          }
        }, {
          key: "onClickPrev",
          value: function onClickPrev() {
            this.onPrev.emit(this.formSetting);
          }
        }, {
          key: "onClickAddCustomQuestion",
          value: function onClickAddCustomQuestion() {
            this.customQuestion.push({
              question: '',
              additional_category_id: null
            });
          }
        }, {
          key: "onClickRemoveCustomQuestion",
          value: function onClickRemoveCustomQuestion(index) {
            this.customQuestion.splice(index, 1);
          }
        }, {
          key: "onChangeCategory",
          value: function onChangeCategory(event, index) {
            if (event) {
              this.customQuestion[index] = {
                question: event.category_desc,
                additional_category_id: event.additional_category_id
              };
            } else {
              this.customQuestion[index] = {
                question: '',
                additional_category_id: null
              };
            }

            this.ref.detectChanges();
          }
        }]);
      }();

      _CustomGuardianParentFormComponent.ɵfac = function CustomGuardianParentFormComponent_Factory(t) {
        return new (t || _CustomGuardianParentFormComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_8__.ChangeDetectorRef));
      };

      _CustomGuardianParentFormComponent.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdefineComponent"]({
        type: _CustomGuardianParentFormComponent,
        selectors: [["skr-custom-guardian-parent-form"]],
        inputs: {
          primaryContact: "primaryContact",
          parentForm: "parentForm"
        },
        outputs: {
          onNext: "onNext",
          onPrev: "onPrev"
        },
        decls: 75,
        vars: 33,
        consts: [[1, "row", "mb-3"], [1, "col-md-6"], ["multi", "", "skrRegistrationTiers", ""], ["expanded", ""], [1, "text-uppercase"], [1, "font-italic", "d-block"], ["status", "info", "class", "mb-3", 4, "ngIf"], [1, "row"], ["class", "form-group col-md-6", 4, "ngIf"], ["expanded", "", 4, "ngIf"], ["class", "row mt-1", 4, "ngFor", "ngForOf"], ["class", "col-12", 4, "ngFor", "ngForOf"], [1, "d-flex", "mt-1", "justify-content-end"], ["nbButton", "", "status", "success", 3, "click"], [1, "col-md-12"], [1, "form-group", "d-flex", "justify-content-between"], ["nbButton", "", "status", "warning", "type", "button", 3, "click"], ["status", "info", 1, "mb-3"], [1, "font-italic"], [1, "form-group", "col-md-6"], [1, "label"], ["class", "text-danger", 4, "ngIf"], ["disabled", "", "fullWidth", "", "nbInput", "", "type", "text", 3, "placeholder"], [1, "text-danger"], ["disabled", "", "fullWidth", "", "nbInput", "", "rows", "3", "type", "text", 3, "placeholder"], [3, "isDisabled", "placeholder"], ["disabled", "", "fullWidth", "", "nbInput", "", "size", "small", "type", "text", 3, "placeholder"], ["disabled", "", "fullWidth", "", "nbInput", "", "size", "small", "type", "text", 3, "nbDatepicker", "placeholder", "keydown"], ["format", "MMM, dd yyyy"], ["datepickerDateBirth", ""], ["datepickerDateExpire", ""], [3, "isDisabled"], ["class", "form-group col-md-6", 4, "ngFor", "ngForOf"], [1, "row", "mt-1"], [1, "col-md-5"], [1, "col-md-3"], [3, "disabled", "checked", "checkedChange"], [1, "col-12"], [1, "row", "mb-2"], [1, "col-md-10"], [3, "additional_category_id", "additionalCategoryChanged"], [1, "col-md-2"], ["nbButton", "", "status", "danger", "size", "small", 3, "click"]],
        template: function CustomGuardianParentFormComponent_Template(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "form");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 0);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "div", 1);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](3, "nb-accordion", 2);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](4, "nb-accordion-item", 3);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](5, "nb-accordion-item-header");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "div", 4);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](7, "strong");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](8, "Guardian Identity");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](9, "span", 5);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](10, "Identitas Wali");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](11, "nb-accordion-item-body");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](12, CustomGuardianParentFormComponent_nb_alert_12_Template, 5, 0, "nb-alert", 6);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](13, "div", 7);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](14, CustomGuardianParentFormComponent_div_14_Template, 10, 4, "div", 8);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](15, CustomGuardianParentFormComponent_div_15_Template, 10, 4, "div", 8);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](16, CustomGuardianParentFormComponent_div_16_Template, 10, 4, "div", 8);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](17, CustomGuardianParentFormComponent_div_17_Template, 10, 4, "div", 8);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](18, CustomGuardianParentFormComponent_div_18_Template, 10, 5, "div", 8);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](19, CustomGuardianParentFormComponent_div_19_Template, 10, 4, "div", 8);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](20, CustomGuardianParentFormComponent_div_20_Template, 12, 5, "div", 8);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](21, CustomGuardianParentFormComponent_div_21_Template, 10, 5, "div", 8);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](22, CustomGuardianParentFormComponent_div_22_Template, 10, 4, "div", 8);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](23, CustomGuardianParentFormComponent_div_23_Template, 10, 4, "div", 8);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](24, CustomGuardianParentFormComponent_div_24_Template, 12, 5, "div", 8);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](25, CustomGuardianParentFormComponent_div_25_Template, 10, 4, "div", 8);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](26, CustomGuardianParentFormComponent_div_26_Template, 10, 4, "div", 8);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](27, "nb-accordion-item", 3);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](28, "nb-accordion-item-header");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](29, "div", 4);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](30, "strong");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](31, "Guardian Address Information");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](32, "span", 5);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](33, "Informasi Alamat Wali");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](34, "nb-accordion-item-body");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](35, CustomGuardianParentFormComponent_nb_alert_35_Template, 5, 0, "nb-alert", 6);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](36, "div", 7);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](37, CustomGuardianParentFormComponent_div_37_Template, 9, 2, "div", 8);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](38, CustomGuardianParentFormComponent_div_38_Template, 9, 2, "div", 8);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](39, CustomGuardianParentFormComponent_div_39_Template, 9, 2, "div", 8);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](40, CustomGuardianParentFormComponent_div_40_Template, 9, 2, "div", 8);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](41, CustomGuardianParentFormComponent_div_41_Template, 10, 4, "div", 8);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](42, "nb-accordion-item", 3);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](43, "nb-accordion-item-header");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](44, "div", 4);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](45, "strong");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](46, "Guardian Employment");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](47, "span", 5);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](48, "Pekerjaan Wali");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](49, "nb-accordion-item-body");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](50, CustomGuardianParentFormComponent_nb_alert_50_Template, 5, 0, "nb-alert", 6);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](51, "div", 7);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](52, CustomGuardianParentFormComponent_div_52_Template, 10, 4, "div", 8);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](53, CustomGuardianParentFormComponent_div_53_Template, 10, 4, "div", 8);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](54, CustomGuardianParentFormComponent_div_54_Template, 10, 4, "div", 8);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](55, CustomGuardianParentFormComponent_nb_accordion_item_55_Template, 10, 1, "nb-accordion-item", 9);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](56, "div", 1);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](57, "nb-card");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](58, "nb-card-body");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](59, CustomGuardianParentFormComponent_div_59_Template, 14, 8, "div", 10);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](60, "hr");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](61, CustomGuardianParentFormComponent_div_61_Template, 7, 1, "div", 11);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](62, "div", 12);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](63, "button", 13);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function CustomGuardianParentFormComponent_Template_button_click_63_listener() {
              return ctx.onClickAddCustomQuestion();
            });

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](64, "Add Custom Question");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](65, "hr");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](66, "div", 7);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](67, "div", 14);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](68, "div", 15);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](69, "button", 16);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function CustomGuardianParentFormComponent_Template_button_click_69_listener() {
              return ctx.onClickPrev();
            });

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](70);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](71, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](72, "button", 13);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function CustomGuardianParentFormComponent_Template_button_click_72_listener() {
              return ctx.onClickNext();
            });

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](73);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](74, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          }

          if (rf & 2) {
            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](12);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.isSectionAllHidden(0, 12));

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.formSetting[0]["toggle"]);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.formSetting[1]["toggle"]);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.formSetting[2]["toggle"]);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.formSetting[3]["toggle"]);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.formSetting[4]["toggle"]);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.formSetting[5]["toggle"]);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.formSetting[6]["toggle"]);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.formSetting[7]["toggle"]);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.formSetting[8]["toggle"]);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.formSetting[9]["toggle"]);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.formSetting[10]["toggle"]);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.formSetting[11]["toggle"]);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.formSetting[12]["toggle"]);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](9);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.isSectionAllHidden(13, 17));

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.formSetting[13]["toggle"]);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.formSetting[14]["toggle"]);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.formSetting[15]["toggle"]);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.formSetting[16]["toggle"]);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.formSetting[17]["toggle"]);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](9);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.isSectionAllHidden(18, 20));

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.formSetting[18]["toggle"]);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.formSetting[19]["toggle"]);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.formSetting[20]["toggle"]);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.customQuestion == null ? null : ctx.customQuestion.length);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngForOf", ctx.formSetting);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngForOf", ctx.customQuestion);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](9);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](71, 29, "other.menu_admission.candidate.add.external.parent_profile.prev_step"), " ");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](3);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](74, 31, "other.menu_admission.candidate.add.external.parent_profile.next_step"), " ");
          }
        },
        directives: [_angular_forms__WEBPACK_IMPORTED_MODULE_9__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_9__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.NgForm, _nebular_theme__WEBPACK_IMPORTED_MODULE_10__.NbAccordionComponent, _core_directives_registration_tiers_directive__WEBPACK_IMPORTED_MODULE_0__.RegistrationTiersDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_10__.NbAccordionItemComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_10__.NbAccordionItemHeaderComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_10__.NbAccordionItemBodyComponent, _angular_common__WEBPACK_IMPORTED_MODULE_11__.NgIf, _nebular_theme__WEBPACK_IMPORTED_MODULE_10__.NbCardComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_10__.NbCardBodyComponent, _angular_common__WEBPACK_IMPORTED_MODULE_11__.NgForOf, _nebular_theme__WEBPACK_IMPORTED_MODULE_10__.NbButtonComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_10__.NbAlertComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_10__.NbInputDirective, _theme_components_select_options_religion_religion_component__WEBPACK_IMPORTED_MODULE_1__.ReligionComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_10__.NbDatepickerDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_10__.NbDatepickerComponent, _theme_components_select_options_nationality_nationality_component__WEBPACK_IMPORTED_MODULE_2__.NationalityComponent, _theme_components_select_options_select_province_select_province_component__WEBPACK_IMPORTED_MODULE_3__.SelectProvinceComponent, _theme_components_select_options_select_regency_select_regency_component__WEBPACK_IMPORTED_MODULE_4__.SelectRegencyComponent, _theme_components_select_options_select_subdistrict_select_subdistrict_component__WEBPACK_IMPORTED_MODULE_5__.SelectSubdistrictComponent, _theme_components_select_options_select_village_select_village_component__WEBPACK_IMPORTED_MODULE_6__.SelectVillageComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_10__.NbToggleComponent, _theme_components_select_options_additional_category_additional_category_component__WEBPACK_IMPORTED_MODULE_7__.AdditionalCategoryComponent],
        pipes: [_ngx_translate_core__WEBPACK_IMPORTED_MODULE_12__.TranslatePipe],
        styles: ["nb-accordion-item-body .item-body {\n  overflow-x: hidden !important;\n}"],
        changeDetection: 0
      });
      /***/
    },

    /***/
    72666:
    /*!********************************************************************************************************************************************************************************************************!*\
      !*** ./src/app/pages/admission/custom-registration-form/custom-registration-form-add/custom-parent-profile-form/custom-form-template/custom-mother-parent-form/custom-mother-parent-form.component.ts ***!
      \********************************************************************************************************************************************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "CustomMotherParentFormComponent": function CustomMotherParentFormComponent() {
          return (
            /* binding */
            _CustomMotherParentFormComponent
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(
      /*! @angular/core */
      42741);
      /* harmony import */


      var _angular_forms__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(
      /*! @angular/forms */
      93324);
      /* harmony import */


      var _nebular_theme__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(
      /*! @nebular/theme */
      53881);
      /* harmony import */


      var _core_directives_registration_tiers_directive__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ../../../../../../../@core/directives/registration-tiers.directive */
      94379);
      /* harmony import */


      var _angular_common__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(
      /*! @angular/common */
      16274);
      /* harmony import */


      var _theme_components_select_options_religion_religion_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! ../../../../../../../@theme/components/select-options/religion/religion.component */
      51329);
      /* harmony import */


      var _theme_components_select_options_nationality_nationality_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ../../../../../../../@theme/components/select-options/nationality/nationality.component */
      63951);
      /* harmony import */


      var _theme_components_select_options_select_province_select_province_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! ../../../../../../../@theme/components/select-options/select-province/select-province.component */
      68545);
      /* harmony import */


      var _theme_components_select_options_select_regency_select_regency_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! ../../../../../../../@theme/components/select-options/select-regency/select-regency.component */
      27415);
      /* harmony import */


      var _theme_components_select_options_select_subdistrict_select_subdistrict_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! ../../../../../../../@theme/components/select-options/select-subdistrict/select-subdistrict.component */
      88005);
      /* harmony import */


      var _theme_components_select_options_select_village_select_village_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! ../../../../../../../@theme/components/select-options/select-village/select-village.component */
      26489);
      /* harmony import */


      var _theme_components_select_options_additional_category_additional_category_component__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
      /*! ../../../../../../../@theme/components/select-options/additional-category/additional-category.component */
      30733);
      /* harmony import */


      var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(
      /*! @ngx-translate/core */
      81633);

      function CustomMotherParentFormComponent_nb_alert_12_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "nb-alert", 17);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, " This section will not appear in the registration form because all fields are hidden. ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](2, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](3, "span", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](4, "Bagian ini tidak akan muncul di formulir registrasi karena semua field disembunyikan.");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }
      }

      function CustomMotherParentFormComponent_div_14_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "span", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }
      }

      function CustomMotherParentFormComponent_div_14_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "label", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3, " Mother Name ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](4, CustomMotherParentFormComponent_div_14_span_4_Template, 2, 0, "span", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "label", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7, " Nama Ibu ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](8, "input", 22);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r1.formSetting[0]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](9, 2, "other.menu_admission.candidate.add.external.parent_profile.input_mother_name"));
        }
      }

      function CustomMotherParentFormComponent_div_15_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "span", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }
      }

      function CustomMotherParentFormComponent_div_15_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "label", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3, " Cellular Number ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](4, CustomMotherParentFormComponent_div_15_span_4_Template, 2, 0, "span", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "label", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7, " Nomor Handphone ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](8, "input", 22);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r2.formSetting[1]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](9, 2, "other.menu_admission.candidate.add.external.parent_profile.input_cellular_number"));
        }
      }

      function CustomMotherParentFormComponent_div_16_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "span", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }
      }

      function CustomMotherParentFormComponent_div_16_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "label", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3, " Full Address ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](4, CustomMotherParentFormComponent_div_16_span_4_Template, 2, 0, "span", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "label", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7, " Alamat Lengkap ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](8, "textarea", 24);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r3.formSetting[2]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](9, 2, "other.menu_admission.candidate.add.external.parent_profile.input_full_address"));
        }
      }

      function CustomMotherParentFormComponent_div_17_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "span", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }
      }

      function CustomMotherParentFormComponent_div_17_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "label", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3, " Religion ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](4, CustomMotherParentFormComponent_div_17_span_4_Template, 2, 0, "span", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "label", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7, " Agama ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](8, "skr-select-religion", 25);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r4.formSetting[3]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("isDisabled", true)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](9, 3, "other.menu_admission.candidate.add.external.parent_profile.select_religion"));
        }
      }

      function CustomMotherParentFormComponent_div_18_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "span", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }
      }

      function CustomMotherParentFormComponent_div_18_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "label", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3, " Place of Birth ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](4, CustomMotherParentFormComponent_div_18_span_4_Template, 2, 0, "span", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "label", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7, " Tempat Lahir ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](8, "input", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r5.formSetting[4]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](9, 2, "other.menu_admission.candidate.add.external.parent_profile.input_pob"));
        }
      }

      function CustomMotherParentFormComponent_div_19_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "span", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }
      }

      function CustomMotherParentFormComponent_div_19_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "label", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3, " Date of Birth ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](4, CustomMotherParentFormComponent_div_19_span_4_Template, 2, 0, "span", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "label", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7, " Tanggal Lahir ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](8, "input", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("keydown", function CustomMotherParentFormComponent_div_19_Template_input_keydown_8_listener() {
            return false;
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](10, "nb-datepicker", 28, 29);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var _r32 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵreference"](11);

          var ctx_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r6.formSetting[5]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](9, 3, "other.menu_admission.candidate.add.external.parent_profile.input_dob"));

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("nbDatepicker", _r32);
        }
      }

      function CustomMotherParentFormComponent_div_20_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "span", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }
      }

      function CustomMotherParentFormComponent_div_20_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "label", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3, " Nationality ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](4, CustomMotherParentFormComponent_div_20_span_4_Template, 2, 0, "span", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "label", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7, " Kebangsaan ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](8, "skr-select-nationality", 25);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r7.formSetting[6]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("isDisabled", true)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](9, 3, "other.menu_admission.candidate.add.external.parent_profile.select_nationality"));
        }
      }

      function CustomMotherParentFormComponent_div_21_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "span", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }
      }

      function CustomMotherParentFormComponent_div_21_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "label", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3, " Nationality ID ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](4, CustomMotherParentFormComponent_div_21_span_4_Template, 2, 0, "span", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "label", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7, " Nomor Induk Kependudukan ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](8, "input", 22);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r8 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r8.formSetting[7]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](9, 2, "other.menu_admission.candidate.add.external.parent_profile.input_nationality_id"));
        }
      }

      function CustomMotherParentFormComponent_div_22_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "span", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }
      }

      function CustomMotherParentFormComponent_div_22_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "label", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3, " Passport Number ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](4, CustomMotherParentFormComponent_div_22_span_4_Template, 2, 0, "span", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "label", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7, " Nomor Paspor ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](8, "input", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r9.formSetting[8]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](9, 2, "other.menu_admission.candidate.add.external.parent_profile.input_passport_number"));
        }
      }

      function CustomMotherParentFormComponent_div_23_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "span", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }
      }

      function CustomMotherParentFormComponent_div_23_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "label", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3, " Passport Expiry Date ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](4, CustomMotherParentFormComponent_div_23_span_4_Template, 2, 0, "span", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "label", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7, " Tanggal Masa Paspor Berakhir ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](8, "input", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("keydown", function CustomMotherParentFormComponent_div_23_Template_input_keydown_8_listener() {
            return false;
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](10, "nb-datepicker", 28, 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var _r38 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵreference"](11);

          var ctx_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r10.formSetting[9]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](9, 3, "other.menu_admission.candidate.add.external.parent_profile.input_passport_expiry_date"));

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("nbDatepicker", _r38);
        }
      }

      function CustomMotherParentFormComponent_div_24_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "span", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }
      }

      function CustomMotherParentFormComponent_div_24_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "label", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3, " Education ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](4, CustomMotherParentFormComponent_div_24_span_4_Template, 2, 0, "span", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "label", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7, " Pendidikan ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](8, "input", 22);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r11 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r11.formSetting[10]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](9, 2, "other.menu_admission.candidate.add.external.parent_profile.select_education"));
        }
      }

      function CustomMotherParentFormComponent_div_25_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "span", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }
      }

      function CustomMotherParentFormComponent_div_25_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "label", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3, " Home Phone Number ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](4, CustomMotherParentFormComponent_div_25_span_4_Template, 2, 0, "span", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "label", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7, " Nomor Telepon Rumah ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](8, "input", 22);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r12.formSetting[11]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](9, 2, "other.menu_admission.candidate.add.external.parent_profile.input_home_phone_number"));
        }
      }

      function CustomMotherParentFormComponent_nb_alert_34_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "nb-alert", 17);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, " This section will not appear in the registration form because all fields are hidden. ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](2, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](3, "span", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](4, "Bagian ini tidak akan muncul di formulir registrasi karena semua field disembunyikan.");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }
      }

      function CustomMotherParentFormComponent_div_36_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "span", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }
      }

      function CustomMotherParentFormComponent_div_36_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "label", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3, " Province ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](4, CustomMotherParentFormComponent_div_36_span_4_Template, 2, 0, "span", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "label", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7, " Provinsi ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](8, "skr-select-province", 31);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r14 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r14.formSetting[12]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("isDisabled", true);
        }
      }

      function CustomMotherParentFormComponent_div_37_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "span", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }
      }

      function CustomMotherParentFormComponent_div_37_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "label", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3, " Regency ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](4, CustomMotherParentFormComponent_div_37_span_4_Template, 2, 0, "span", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "label", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7, " Kabupaten/Kota ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](8, "skr-select-regency", 31);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r15 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r15.formSetting[13]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("isDisabled", true);
        }
      }

      function CustomMotherParentFormComponent_div_38_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "span", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }
      }

      function CustomMotherParentFormComponent_div_38_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "label", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3, " Sub District ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](4, CustomMotherParentFormComponent_div_38_span_4_Template, 2, 0, "span", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "label", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7, " Kecamatan ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](8, "skr-select-subdistrict", 31);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r16 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r16.formSetting[14]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("isDisabled", true);
        }
      }

      function CustomMotherParentFormComponent_div_39_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "span", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }
      }

      function CustomMotherParentFormComponent_div_39_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "label", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3, " Village ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](4, CustomMotherParentFormComponent_div_39_span_4_Template, 2, 0, "span", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "label", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7, " Kelurahan ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](8, "skr-select-village", 31);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r17 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r17.formSetting[15]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("isDisabled", true);
        }
      }

      function CustomMotherParentFormComponent_div_40_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "span", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }
      }

      function CustomMotherParentFormComponent_div_40_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "label", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3, " Postal Code ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](4, CustomMotherParentFormComponent_div_40_span_4_Template, 2, 0, "span", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "label", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7, " Kode Pos ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](8, "input", 22);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r18 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r18.formSetting[16]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](9, 2, "other.menu_admission.candidate.add.external.parent_profile.input_postal_code"));
        }
      }

      function CustomMotherParentFormComponent_nb_alert_49_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "nb-alert", 17);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, " This section will not appear in the registration form because all fields are hidden. ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](2, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](3, "span", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](4, "Bagian ini tidak akan muncul di formulir registrasi karena semua field disembunyikan.");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }
      }

      function CustomMotherParentFormComponent_div_51_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "span", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }
      }

      function CustomMotherParentFormComponent_div_51_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "label", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3, " Company ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](4, CustomMotherParentFormComponent_div_51_span_4_Template, 2, 0, "span", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "label", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7, " Perusahaan ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](8, "input", 22);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r20 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r20.formSetting[17]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](9, 2, "other.menu_admission.candidate.add.external.parent_profile.input_company_name"));
        }
      }

      function CustomMotherParentFormComponent_div_52_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "span", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }
      }

      function CustomMotherParentFormComponent_div_52_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "label", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3, " Job Title ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](4, CustomMotherParentFormComponent_div_52_span_4_Template, 2, 0, "span", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "label", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7, " Pekerjaan ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](8, "input", 22);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r21 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r21.formSetting[18]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](9, 2, "other.menu_admission.candidate.add.external.parent_profile.input_job_title"));
        }
      }

      function CustomMotherParentFormComponent_div_53_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "span", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }
      }

      function CustomMotherParentFormComponent_div_53_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "label", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3, " Salary Range ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](4, CustomMotherParentFormComponent_div_53_span_4_Template, 2, 0, "span", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "label", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7, " Kisaran Upah ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](8, "input", 22);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r22 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r22.formSetting[19]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](9, 2, "other.menu_admission.candidate.add.external.parent_profile.select_salary_range"));
        }
      }

      function CustomMotherParentFormComponent_nb_accordion_item_54_div_9_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "label", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](4, "input", 22);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var question_r51 = ctx.$implicit;

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", question_r51.question, " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpropertyInterpolate1"]("placeholder", "Input ", question_r51.question, "");
        }
      }

      function CustomMotherParentFormComponent_nb_accordion_item_54_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "nb-accordion-item", 3);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "nb-accordion-item-header");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](3, "strong");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](4, "Additional Information");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](5, "span", 5);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](6, "Informasi Tambahan");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](7, "nb-accordion-item-body");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](8, "div", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](9, CustomMotherParentFormComponent_nb_accordion_item_54_div_9_Template, 5, 2, "div", 32);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r23 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](9);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngForOf", ctx_r23.customQuestion);
        }
      }

      function CustomMotherParentFormComponent_div_58_Template(rf, ctx) {
        if (rf & 1) {
          var _r56 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 33);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 34);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](3, "label", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "label", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](8, "div", 35);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](9, "nb-toggle", 36);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("checkedChange", function CustomMotherParentFormComponent_div_58_Template_nb_toggle_checkedChange_9_listener($event) {
            var restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r56);

            var index_r54 = restoredCtx.index;

            var ctx_r55 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

            return ctx_r55.onToggleFormArray($event, index_r54, "toggle");
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](10);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](11, "div", 35);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](12, "nb-toggle", 36);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("checkedChange", function CustomMotherParentFormComponent_div_58_Template_nb_toggle_checkedChange_12_listener($event) {
            var restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r56);

            var index_r54 = restoredCtx.index;

            var ctx_r57 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

            return ctx_r57.onToggleFormArray($event, index_r54, "required");
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](13);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var form_r53 = ctx.$implicit;
          var index_r54 = ctx.index;

          var ctx_r24 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", form_r53.english, " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](form_r53.indo);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("disabled", ctx_r24.formSetting[index_r54]["force"])("checked", ctx_r24.formSetting[index_r54]["toggle"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"]("", ctx_r24.formSetting[index_r54]["toggle"] ? "Shown" : "Hidden", " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("disabled", !ctx_r24.formSetting[index_r54]["toggle"] || ctx_r24.formSetting[index_r54]["force"])("checked", ctx_r24.formSetting[index_r54]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"]("", ctx_r24.formSetting[index_r54]["required"] ? "Required" : "Not Required", " ");
        }
      }

      function CustomMotherParentFormComponent_div_60_Template(rf, ctx) {
        if (rf & 1) {
          var _r61 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 37);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 38);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "div", 39);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](3, "skr-select-additional-category", 40);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("additionalCategoryChanged", function CustomMotherParentFormComponent_div_60_Template_skr_select_additional_category_additionalCategoryChanged_3_listener($event) {
            var restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r61);

            var index_r59 = restoredCtx.index;

            var ctx_r60 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

            return ctx_r60.onChangeCategory($event, index_r59);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](4, "div", 41);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](5, "button", 42);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function CustomMotherParentFormComponent_div_60_Template_button_click_5_listener() {
            var restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r61);

            var index_r59 = restoredCtx.index;

            var ctx_r62 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

            return ctx_r62.onClickRemoveCustomQuestion(index_r59);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](6, " Delete ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var question_r58 = ctx.$implicit;

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("additional_category_id", question_r58.additional_category_id);
        }
      }

      var _CustomMotherParentFormComponent = /*#__PURE__*/function () {
        function _CustomMotherParentFormComponent(ref) {
          _classCallCheck(this, _CustomMotherParentFormComponent);

          this.ref = ref;
          this.primaryContact = null;
          this.parentForm = null;
          this.onNext = new _angular_core__WEBPACK_IMPORTED_MODULE_8__.EventEmitter();
          this.onPrev = new _angular_core__WEBPACK_IMPORTED_MODULE_8__.EventEmitter();
          this.formSetting = [{
            english: 'Mother Name',
            indo: 'Nama Ibu',
            toggle: true,
            required: true,
            force: true
          }, {
            english: 'Cellular Number',
            indo: 'Nomor Handphone',
            toggle: true,
            required: true,
            force: true
          }, {
            english: 'Full Address',
            indo: 'Alamat Lengkap',
            toggle: true,
            required: true,
            force: true
          }, {
            english: 'Religion',
            indo: 'Agama',
            toggle: true,
            required: false
          }, {
            english: 'Place of Birth',
            indo: 'Tempat Lahir',
            toggle: true,
            required: false
          }, {
            english: 'Date of Birth',
            indo: 'Tanggal Lahir',
            toggle: true,
            required: false
          }, {
            english: 'Nationality',
            indo: 'Kebanggasan',
            toggle: true,
            required: false
          }, {
            english: 'Nationality ID',
            indo: 'Nomor Induk Kependudukan',
            toggle: true,
            required: false
          }, {
            english: 'Passport Number',
            indo: 'Nomor Passport',
            toggle: true,
            required: false
          }, {
            english: 'Passport Expiry Date',
            indo: 'Tanggal Kadaluwarsa Passport',
            toggle: true,
            required: false
          }, {
            english: 'Education',
            indo: 'Pendidikan',
            toggle: true,
            required: false
          }, {
            english: 'Home Phone Number',
            indo: 'Nomor Telepon Rumah',
            toggle: true,
            required: false
          }, {
            english: 'Province',
            indo: 'Provinsi',
            toggle: true,
            required: false
          }, {
            english: 'Regency',
            indo: 'Kabupaten/Kota',
            toggle: true,
            required: false
          }, {
            english: 'Sub District',
            indo: 'Kecamatan',
            toggle: true,
            required: false
          }, {
            english: 'Village',
            indo: 'Kelurahan',
            toggle: true,
            required: false
          }, {
            english: 'Postcode',
            indo: 'Kode Pos',
            toggle: true,
            required: false
          }, {
            english: 'Company',
            indo: 'Perusahaan',
            toggle: true,
            required: false
          }, {
            english: 'Job Title',
            indo: 'Pekerjaan',
            toggle: true,
            required: false
          }, {
            english: 'Salary Range',
            indo: 'Kisaran Upah',
            toggle: true,
            required: false
          }];
          this.customQuestion = [];
        }

        return _createClass(_CustomMotherParentFormComponent, [{
          key: "ngOnInit",
          value: function ngOnInit() {
            if (this.parentForm) {
              var _iterator3 = _createForOfIteratorHelper(this.parentForm.entries()),
                  _step3;

              try {
                for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
                  var _step3$value = _slicedToArray(_step3.value, 2),
                      key = _step3$value[0],
                      value = _step3$value[1];

                  // @ts-ignore
                  if ('toggle' in value) this.formSetting[key].toggle = value.toggle; // @ts-ignore

                  if ('required' in value) this.formSetting[key].required = value.required;

                  if ('custom_question_registration_id' in value) {
                    this.customQuestion.push(value);
                  }
                }
              } catch (err) {
                _iterator3.e(err);
              } finally {
                _iterator3.f();
              }
            }
          }
        }, {
          key: "checkForm",
          value: function checkForm(type) {
            if (type === 'address') {
              return this.formSetting.slice(12, 16).some(function (form) {
                return form.toggle;
              });
            } else if (type === 'employment') {
              return this.formSetting.slice(17, 19).some(function (form) {
                return form.toggle;
              });
            }
          }
        }, {
          key: "isSectionAllHidden",
          value: function isSectionAllHidden(from, to) {
            for (var i = from; i <= to && i < this.formSetting.length; i++) {
              if (this.formSetting[i]['toggle']) return false;
            }

            return true;
          }
        }, {
          key: "onToggleFormArray",
          value: function onToggleFormArray(event, index, type) {
            this.formSetting[index][type] = event;
          }
        }, {
          key: "onClickNext",
          value: function onClickNext() {
            this.onNext.emit({
              formSetting: this.formSetting,
              customQuestion: this.customQuestion
            });
          }
        }, {
          key: "onClickPrev",
          value: function onClickPrev() {
            this.onPrev.emit(this.formSetting);
          }
        }, {
          key: "onClickAddCustomQuestion",
          value: function onClickAddCustomQuestion() {
            this.customQuestion.push({
              question: '',
              additional_category_id: null
            });
          }
        }, {
          key: "onClickRemoveCustomQuestion",
          value: function onClickRemoveCustomQuestion(index) {
            this.customQuestion.splice(index, 1);
          }
        }, {
          key: "onChangeCategory",
          value: function onChangeCategory(event, index) {
            if (event) {
              this.customQuestion[index] = {
                question: event.category_desc,
                additional_category_id: event.additional_category_id
              };
            } else {
              this.customQuestion[index] = {
                question: '',
                additional_category_id: null
              };
            }

            this.ref.detectChanges();
          }
        }]);
      }();

      _CustomMotherParentFormComponent.ɵfac = function CustomMotherParentFormComponent_Factory(t) {
        return new (t || _CustomMotherParentFormComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_8__.ChangeDetectorRef));
      };

      _CustomMotherParentFormComponent.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdefineComponent"]({
        type: _CustomMotherParentFormComponent,
        selectors: [["skr-custom-mother-parent-form"]],
        inputs: {
          primaryContact: "primaryContact",
          parentForm: "parentForm"
        },
        outputs: {
          onNext: "onNext",
          onPrev: "onPrev"
        },
        decls: 74,
        vars: 32,
        consts: [[1, "row", "mb-3"], [1, "col-md-6"], ["multi", "", "skrRegistrationTiers", ""], ["expanded", ""], [1, "text-uppercase"], [1, "font-italic", "d-block"], ["status", "info", "class", "mb-3", 4, "ngIf"], [1, "row"], ["class", "form-group col-md-6", 4, "ngIf"], ["expanded", "", 4, "ngIf"], ["class", "row mt-1", 4, "ngFor", "ngForOf"], ["class", "col-12", 4, "ngFor", "ngForOf"], [1, "d-flex", "mt-1", "justify-content-end"], ["nbButton", "", "status", "success", 3, "click"], [1, "col-md-12"], [1, "form-group", "d-flex", "justify-content-between"], ["nbButton", "", "status", "warning", "type", "button", 3, "click"], ["status", "info", 1, "mb-3"], [1, "font-italic"], [1, "form-group", "col-md-6"], [1, "label"], ["class", "text-danger", 4, "ngIf"], ["disabled", "", "fullWidth", "", "nbInput", "", "type", "text", 3, "placeholder"], [1, "text-danger"], ["disabled", "", "fullWidth", "", "nbInput", "", "rows", "3", "type", "text", 3, "placeholder"], [3, "isDisabled", "placeholder"], ["disabled", "", "fullWidth", "", "nbInput", "", "size", "small", "type", "text", 3, "placeholder"], ["disabled", "", "fullWidth", "", "nbInput", "", "size", "small", "type", "text", 3, "nbDatepicker", "placeholder", "keydown"], ["format", "MMM, dd yyyy"], ["datepickerDateBirth", ""], ["datepickerDateExpire", ""], [3, "isDisabled"], ["class", "form-group col-md-6", 4, "ngFor", "ngForOf"], [1, "row", "mt-1"], [1, "col-md-5"], [1, "col-md-3"], [3, "disabled", "checked", "checkedChange"], [1, "col-12"], [1, "row", "mb-2"], [1, "col-md-10"], [3, "additional_category_id", "additionalCategoryChanged"], [1, "col-md-2"], ["nbButton", "", "status", "danger", "size", "small", 3, "click"]],
        template: function CustomMotherParentFormComponent_Template(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "form");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 0);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "div", 1);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](3, "nb-accordion", 2);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](4, "nb-accordion-item", 3);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](5, "nb-accordion-item-header");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "div", 4);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](7, "strong");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](8, "Mother Identity");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](9, "span", 5);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](10, "Identitas Ibu");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](11, "nb-accordion-item-body");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](12, CustomMotherParentFormComponent_nb_alert_12_Template, 5, 0, "nb-alert", 6);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](13, "div", 7);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](14, CustomMotherParentFormComponent_div_14_Template, 10, 4, "div", 8);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](15, CustomMotherParentFormComponent_div_15_Template, 10, 4, "div", 8);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](16, CustomMotherParentFormComponent_div_16_Template, 10, 4, "div", 8);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](17, CustomMotherParentFormComponent_div_17_Template, 10, 5, "div", 8);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](18, CustomMotherParentFormComponent_div_18_Template, 10, 4, "div", 8);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](19, CustomMotherParentFormComponent_div_19_Template, 12, 5, "div", 8);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](20, CustomMotherParentFormComponent_div_20_Template, 10, 5, "div", 8);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](21, CustomMotherParentFormComponent_div_21_Template, 10, 4, "div", 8);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](22, CustomMotherParentFormComponent_div_22_Template, 10, 4, "div", 8);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](23, CustomMotherParentFormComponent_div_23_Template, 12, 5, "div", 8);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](24, CustomMotherParentFormComponent_div_24_Template, 10, 4, "div", 8);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](25, CustomMotherParentFormComponent_div_25_Template, 10, 4, "div", 8);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](26, "nb-accordion-item", 3);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](27, "nb-accordion-item-header");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](28, "div", 4);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](29, "strong");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](30, "Mother Address Information");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](31, "span", 5);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](32, "Informasi Alamat Ibu");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](33, "nb-accordion-item-body");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](34, CustomMotherParentFormComponent_nb_alert_34_Template, 5, 0, "nb-alert", 6);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](35, "div", 7);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](36, CustomMotherParentFormComponent_div_36_Template, 9, 2, "div", 8);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](37, CustomMotherParentFormComponent_div_37_Template, 9, 2, "div", 8);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](38, CustomMotherParentFormComponent_div_38_Template, 9, 2, "div", 8);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](39, CustomMotherParentFormComponent_div_39_Template, 9, 2, "div", 8);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](40, CustomMotherParentFormComponent_div_40_Template, 10, 4, "div", 8);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](41, "nb-accordion-item", 3);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](42, "nb-accordion-item-header");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](43, "div", 4);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](44, "strong");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](45, "Mother Employment");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](46, "span", 5);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](47, "Pekerjaan Ibu");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](48, "nb-accordion-item-body");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](49, CustomMotherParentFormComponent_nb_alert_49_Template, 5, 0, "nb-alert", 6);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](50, "div", 7);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](51, CustomMotherParentFormComponent_div_51_Template, 10, 4, "div", 8);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](52, CustomMotherParentFormComponent_div_52_Template, 10, 4, "div", 8);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](53, CustomMotherParentFormComponent_div_53_Template, 10, 4, "div", 8);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](54, CustomMotherParentFormComponent_nb_accordion_item_54_Template, 10, 1, "nb-accordion-item", 9);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](55, "div", 1);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](56, "nb-card");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](57, "nb-card-body");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](58, CustomMotherParentFormComponent_div_58_Template, 14, 8, "div", 10);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](59, "hr");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](60, CustomMotherParentFormComponent_div_60_Template, 7, 1, "div", 11);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](61, "div", 12);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](62, "button", 13);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function CustomMotherParentFormComponent_Template_button_click_62_listener() {
              return ctx.onClickAddCustomQuestion();
            });

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](63, "Add Custom Question");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](64, "hr");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](65, "div", 7);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](66, "div", 14);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](67, "div", 15);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](68, "button", 16);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function CustomMotherParentFormComponent_Template_button_click_68_listener() {
              return ctx.onClickPrev();
            });

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](69);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](70, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](71, "button", 13);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function CustomMotherParentFormComponent_Template_button_click_71_listener() {
              return ctx.onClickNext();
            });

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](72);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](73, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          }

          if (rf & 2) {
            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](12);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.isSectionAllHidden(0, 11));

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.formSetting[0]["toggle"]);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.formSetting[1]["toggle"]);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.formSetting[2]["toggle"]);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.formSetting[3]["toggle"]);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.formSetting[4]["toggle"]);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.formSetting[5]["toggle"]);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.formSetting[6]["toggle"]);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.formSetting[7]["toggle"]);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.formSetting[8]["toggle"]);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.formSetting[9]["toggle"]);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.formSetting[10]["toggle"]);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.formSetting[11]["toggle"]);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](9);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.isSectionAllHidden(12, 16));

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.formSetting[12]["toggle"]);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.formSetting[13]["toggle"]);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.formSetting[14]["toggle"]);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.formSetting[15]["toggle"]);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.formSetting[16]["toggle"]);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](9);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.isSectionAllHidden(17, 19));

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.formSetting[17]["toggle"]);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.formSetting[18]["toggle"]);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.formSetting[19]["toggle"]);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.customQuestion == null ? null : ctx.customQuestion.length);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngForOf", ctx.formSetting);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngForOf", ctx.customQuestion);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](9);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](70, 28, "other.menu_admission.candidate.add.external.parent_profile.prev_step"), " ");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](3);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](73, 30, "other.menu_admission.candidate.add.external.parent_profile.next_step"), " ");
          }
        },
        directives: [_angular_forms__WEBPACK_IMPORTED_MODULE_9__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_9__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.NgForm, _nebular_theme__WEBPACK_IMPORTED_MODULE_10__.NbAccordionComponent, _core_directives_registration_tiers_directive__WEBPACK_IMPORTED_MODULE_0__.RegistrationTiersDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_10__.NbAccordionItemComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_10__.NbAccordionItemHeaderComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_10__.NbAccordionItemBodyComponent, _angular_common__WEBPACK_IMPORTED_MODULE_11__.NgIf, _nebular_theme__WEBPACK_IMPORTED_MODULE_10__.NbCardComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_10__.NbCardBodyComponent, _angular_common__WEBPACK_IMPORTED_MODULE_11__.NgForOf, _nebular_theme__WEBPACK_IMPORTED_MODULE_10__.NbButtonComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_10__.NbAlertComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_10__.NbInputDirective, _theme_components_select_options_religion_religion_component__WEBPACK_IMPORTED_MODULE_1__.ReligionComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_10__.NbDatepickerDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_10__.NbDatepickerComponent, _theme_components_select_options_nationality_nationality_component__WEBPACK_IMPORTED_MODULE_2__.NationalityComponent, _theme_components_select_options_select_province_select_province_component__WEBPACK_IMPORTED_MODULE_3__.SelectProvinceComponent, _theme_components_select_options_select_regency_select_regency_component__WEBPACK_IMPORTED_MODULE_4__.SelectRegencyComponent, _theme_components_select_options_select_subdistrict_select_subdistrict_component__WEBPACK_IMPORTED_MODULE_5__.SelectSubdistrictComponent, _theme_components_select_options_select_village_select_village_component__WEBPACK_IMPORTED_MODULE_6__.SelectVillageComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_10__.NbToggleComponent, _theme_components_select_options_additional_category_additional_category_component__WEBPACK_IMPORTED_MODULE_7__.AdditionalCategoryComponent],
        pipes: [_ngx_translate_core__WEBPACK_IMPORTED_MODULE_12__.TranslatePipe],
        styles: ["nb-accordion-item-body .item-body {\n  overflow-x: hidden !important;\n}"],
        changeDetection: 0
      });
      /***/
    },

    /***/
    61399:
    /*!**********************************************************************************************************************************************************!*\
      !*** ./src/app/pages/admission/custom-registration-form/custom-registration-form-add/custom-parent-profile-form/custom-parent-profile-form.component.ts ***!
      \**********************************************************************************************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "CustomParentProfileFormComponent": function CustomParentProfileFormComponent() {
          return (
            /* binding */
            _CustomParentProfileFormComponent
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! @angular/core */
      42741);
      /* harmony import */


      var _angular_forms__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! @angular/forms */
      93324);
      /* harmony import */


      var _angular_common__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! @angular/common */
      16274);
      /* harmony import */


      var _nebular_theme__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! @nebular/theme */
      53881);
      /* harmony import */


      var _custom_form_template_custom_father_parent_form_custom_father_parent_form_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ./custom-form-template/custom-father-parent-form/custom-father-parent-form.component */
      14651);
      /* harmony import */


      var _custom_form_template_custom_mother_parent_form_custom_mother_parent_form_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! ./custom-form-template/custom-mother-parent-form/custom-mother-parent-form.component */
      72666);
      /* harmony import */


      var _custom_form_template_custom_guardian_parent_form_custom_guardian_parent_form_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ./custom-form-template/custom-guardian-parent-form/custom-guardian-parent-form.component */
      97085);
      /* harmony import */


      var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
      /*! @ngx-translate/core */
      81633);

      var _c0 = ["parentProfileStepper"];

      function CustomParentProfileFormComponent_nb_alert_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](0, "nb-alert", 3);
        }

        if (rf & 2) {
          var ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("closable", false)("textContent", ctx_r0.error);
        }
      }

      function CustomParentProfileFormComponent_ng_container_2_Template(rf, ctx) {
        if (rf & 1) {
          var _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](1, "nb-card");

          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](2, "nb-card-body");

          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](3, "nb-stepper", 4, 5);

          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](5, "nb-step", 6);

          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](6, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](7, "skr-custom-father-parent-form", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("onNext", function CustomParentProfileFormComponent_ng_container_2_Template_skr_custom_father_parent_form_onNext_7_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r4);

            var ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();

            return ctx_r3.onClickNext($event, "father");
          })("onCancel", function CustomParentProfileFormComponent_ng_container_2_Template_skr_custom_father_parent_form_onCancel_7_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r4);

            var ctx_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();

            return ctx_r5.onCancel.emit();
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](8, "nb-step", 6);

          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](10, "skr-custom-mother-parent-form", 8);

          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("onNext", function CustomParentProfileFormComponent_ng_container_2_Template_skr_custom_mother_parent_form_onNext_10_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r4);

            var ctx_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();

            return ctx_r6.onClickNext($event, "mother");
          })("onPrev", function CustomParentProfileFormComponent_ng_container_2_Template_skr_custom_mother_parent_form_onPrev_10_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r4);

            var ctx_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();

            return ctx_r7.onClickPrev("mother");
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](11, "nb-step", 6);

          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](12, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](13, "skr-custom-guardian-parent-form", 8);

          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("onNext", function CustomParentProfileFormComponent_ng_container_2_Template_skr_custom_guardian_parent_form_onNext_13_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r4);

            var ctx_r8 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();

            return ctx_r8.onClickNext($event, "guardian");
          })("onPrev", function CustomParentProfileFormComponent_ng_container_2_Template_skr_custom_guardian_parent_form_onPrev_13_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r4);

            var ctx_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();

            return ctx_r9.onClickPrev("guardian");
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("linear", ctx_r1.linearMode);

          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpropertyInterpolate"]("label", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](6, 13, "other.menu_admission.candidate.add.external.parent_profile.father"));

          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("stepControl", ctx_r1.parentProfileForm.get("father"));

          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("primaryContact", ctx_r1.primaryContact)("parentForm", ctx_r1.formSetting[0] || null);

          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpropertyInterpolate"]("label", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](9, 15, "other.menu_admission.candidate.add.external.parent_profile.mother"));

          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("stepControl", ctx_r1.parentProfileForm.get("mother"));

          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("primaryContact", ctx_r1.primaryContact)("parentForm", ctx_r1.formSetting[1] || null);

          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpropertyInterpolate"]("label", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](12, 17, "other.menu_admission.candidate.add.external.parent_profile.guardian"));

          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("stepControl", ctx_r1.parentProfileForm.get("guardian"));

          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("primaryContact", ctx_r1.primaryContact)("parentForm", ctx_r1.formSetting[2] || null);
        }
      }

      var _CustomParentProfileFormComponent = /*#__PURE__*/function () {
        function _CustomParentProfileFormComponent(fb) {
          _classCallCheck(this, _CustomParentProfileFormComponent);

          this.fb = fb;
          this.primaryContact = null;
          this.formSetting = [];
          this.onNext = new _angular_core__WEBPACK_IMPORTED_MODULE_3__.EventEmitter();
          this.onCancel = new _angular_core__WEBPACK_IMPORTED_MODULE_3__.EventEmitter();
          this.onTotalChildren = new _angular_core__WEBPACK_IMPORTED_MODULE_3__.EventEmitter();
          this.parentProfile = new _angular_core__WEBPACK_IMPORTED_MODULE_3__.EventEmitter();
          this.error = null;
          this.linearMode = true;
          this.isSaveParent = false;
          this.parentFormSetting = [{}, {}, {}];
        }

        return _createClass(_CustomParentProfileFormComponent, [{
          key: "ngOnInit",
          value: function ngOnInit() {
            this.initTotalChildrenForm();
            this.initParentProfileForm();
          }
        }, {
          key: "initParentProfileForm",
          value: function initParentProfileForm() {
            this.parentProfileForm = this.fb.group({
              father: this.fb.group({
                parent_name: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                cellular_number: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                address: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                religion_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                place_of_birth: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                date_of_birth: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                nationality_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                identification_number: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                passport_number: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                passport_expiry_date: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                kitas_number: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                kitas_expiry_date: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                education: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                phone_number: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                neighbourhood_number: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                hamlet_number: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                province_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                regency_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                subdistrict_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                village_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                urban_village: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                sub_district: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                postal_code: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                employment_company: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                job_title: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                salary_range: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                gender: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl('M'),
                parent_type: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl('Father')
              }),
              mother: this.fb.group({
                parent_name: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                cellular_number: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                address: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                religion_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                place_of_birth: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                date_of_birth: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                nationality_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                identification_number: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                passport_number: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                passport_expiry_date: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                kitas_number: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                kitas_expiry_date: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                education: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                phone_number: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                neighbourhood_number: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                hamlet_number: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                province_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                regency_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                subdistrict_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                village_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                urban_village: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                sub_district: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                postal_code: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                employment_company: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                job_title: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                salary_range: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                gender: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl('F'),
                parent_type: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl('Mother')
              }),
              guardian: this.fb.group({
                parent_name: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                cellular_number: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                address: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                religion_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                place_of_birth: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                date_of_birth: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                nationality_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                identification_number: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                passport_number: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                passport_expiry_date: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                kitas_number: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                kitas_expiry_date: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                education: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                phone_number: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                neighbourhood_number: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                hamlet_number: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                province_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                regency_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                subdistrict_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                village_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                urban_village: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                sub_district: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                postal_code: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                employment_company: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                job_title: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                salary_range: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                gender: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null),
                parent_type: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl('Guardian')
              })
            });
          }
        }, {
          key: "initTotalChildrenForm",
          value: function initTotalChildrenForm() {
            this.totalChildrenForm = new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormGroup({
              total_children: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl(null, {
                validators: [_angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.required]
              })
            });
          }
        }, {
          key: "scrollToTop",
          value: function scrollToTop() {
            var element = document.getElementById('parentFormContainer');
            setTimeout(function () {
              element.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
              });
            }, 10);
          }
        }, {
          key: "onClickNext",
          value: function onClickNext(data) {
            var step = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : null;

            if (step === 'father') {
              this.parentFormSetting[0] = data;
            } else if (step === 'mother') {
              this.parentFormSetting[1] = data;
            } else if (step === 'guardian') {
              this.parentFormSetting[2] = data;
              this.onNext.emit(this.parentFormSetting);
            }

            this.scrollToTop();
            this.stepper.next();
          }
        }, {
          key: "onClickPrev",
          value: function onClickPrev() {
            var step = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : null;

            if (step === 'father') {} else if (step === 'mother') {} else if (step === 'guardian') {}

            this.scrollToTop();
            this.stepper.previous();
          }
        }]);
      }();

      _CustomParentProfileFormComponent.ɵfac = function CustomParentProfileFormComponent_Factory(t) {
        return new (t || _CustomParentProfileFormComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormBuilder));
      };

      _CustomParentProfileFormComponent.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineComponent"]({
        type: _CustomParentProfileFormComponent,
        selectors: [["skr-custom-parent-profile-form"]],
        viewQuery: function CustomParentProfileFormComponent_Query(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵviewQuery"](_c0, 5);
          }

          if (rf & 2) {
            var _t;

            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵloadQuery"]()) && (ctx.stepper = _t.first);
          }
        },
        inputs: {
          primaryContact: "primaryContact",
          formSetting: "formSetting"
        },
        outputs: {
          onNext: "onNext",
          onCancel: "onCancel",
          onTotalChildren: "onTotalChildren",
          parentProfile: "parentProfile"
        },
        decls: 3,
        vars: 3,
        consts: [["id", "parentFormContainer", 3, "formGroup"], ["status", "danger", 3, "closable", "textContent", 4, "ngIf"], [4, "ngIf"], ["status", "danger", 3, "closable", "textContent"], ["disableStepNavigation", "", 3, "linear"], ["parentProfileStepper", ""], [3, "stepControl", "label"], [3, "primaryContact", "parentForm", "onNext", "onCancel"], [3, "primaryContact", "parentForm", "onNext", "onPrev"]],
        template: function CustomParentProfileFormComponent_Template(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "form", 0);

            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](1, CustomParentProfileFormComponent_nb_alert_1_Template, 1, 2, "nb-alert", 1);

            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](2, CustomParentProfileFormComponent_ng_container_2_Template, 14, 19, "ng-container", 2);

            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          }

          if (rf & 2) {
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("formGroup", ctx.parentProfileForm);

            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx.error);

            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", !ctx.error);
          }
        },
        directives: [_angular_forms__WEBPACK_IMPORTED_MODULE_4__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_4__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormGroupDirective, _angular_common__WEBPACK_IMPORTED_MODULE_5__.NgIf, _nebular_theme__WEBPACK_IMPORTED_MODULE_6__.NbAlertComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_6__.NbCardComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_6__.NbCardBodyComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_6__.NbStepperComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_6__.NbStepComponent, _custom_form_template_custom_father_parent_form_custom_father_parent_form_component__WEBPACK_IMPORTED_MODULE_0__.CustomFatherParentFormComponent, _custom_form_template_custom_mother_parent_form_custom_mother_parent_form_component__WEBPACK_IMPORTED_MODULE_1__.CustomMotherParentFormComponent, _custom_form_template_custom_guardian_parent_form_custom_guardian_parent_form_component__WEBPACK_IMPORTED_MODULE_2__.CustomGuardianParentFormComponent],
        pipes: [_ngx_translate_core__WEBPACK_IMPORTED_MODULE_7__.TranslatePipe],
        styles: [""],
        changeDetection: 0
      });
      /***/
    },

    /***/
    64271:
    /*!*********************************************************************************************************************************!*\
      !*** ./src/app/pages/admission/custom-registration-form/custom-registration-form-add/custom-registration-form-add.component.ts ***!
      \*********************************************************************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "CustomRegistrationFormAddComponent": function CustomRegistrationFormAddComponent() {
          return (
            /* binding */
            _CustomRegistrationFormAddComponent
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _core_data_permissions__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ../../../../@core/data/permissions */
      19414);
      /* harmony import */


      var sweetalert2__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! sweetalert2 */
      3420);
      /* harmony import */


      var sweetalert2__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(sweetalert2__WEBPACK_IMPORTED_MODULE_1__);
      /* harmony import */


      var _core_data_code__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ../../../../@core/data/code */
      93605);
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(
      /*! @angular/core */
      42741);
      /* harmony import */


      var _angular_router__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(
      /*! @angular/router */
      29535);
      /* harmony import */


      var _core_api_admission_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! ../../../../@core/api/admission.service */
      78891);
      /* harmony import */


      var _core_api_auth_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! ../../../../@core/api/auth.service */
      20586);
      /* harmony import */


      var _nebular_theme__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(
      /*! @nebular/theme */
      53881);
      /* harmony import */


      var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(
      /*! @ngx-translate/core */
      81633);
      /* harmony import */


      var _angular_common__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(
      /*! @angular/common */
      16274);
      /* harmony import */


      var _school_location_multi_select_school_location_multi_select_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! ../school-location-multi-select/school-location-multi-select.component */
      89708);
      /* harmony import */


      var _angular_forms__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(
      /*! @angular/forms */
      93324);
      /* harmony import */


      var _custom_parent_profile_form_custom_parent_profile_form_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! ./custom-parent-profile-form/custom-parent-profile-form.component */
      61399);
      /* harmony import */


      var _custom_student_profile_form_custom_student_profile_form_component__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
      /*! ./custom-student-profile-form/custom-student-profile-form.component */
      59325);
      /* harmony import */


      var _custom_sibling_profile_form_custom_sibling_profile_form_component__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(
      /*! ./custom-sibling-profile-form/custom-sibling-profile-form.component */
      13717);

      var _c0 = ["formStepper"];

      function CustomRegistrationFormAddComponent_nb_card_0_Template(rf, ctx) {
        if (rf & 1) {
          var _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "nb-card", 1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](1, "nb-card-body");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](2, "div", 2);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](3, "div", 3);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](4, "skr-school-location-multi-select", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("selectedSchoolLocationIdsChange", function CustomRegistrationFormAddComponent_nb_card_0_Template_skr_school_location_multi_select_selectedSchoolLocationIdsChange_4_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r3);

            var ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();

            return ctx_r2.selectedSchoolLocationIds = $event;
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](5, "div", 3);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](6, "div", 5);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](7, "div", 6);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](8, "label", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](9, " Custom Form Name ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](10, "span", 8);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](11, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](12, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](13, "label", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](14, " Nama Formulir ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](15, "input", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("ngModelChange", function CustomRegistrationFormAddComponent_nb_card_0_Template_input_ngModelChange_15_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r3);

            var ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();

            return ctx_r4.customFormName = $event;
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](16, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](17, "div", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](18, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](19, "nb-card");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](20, "nb-card-body");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](21, "nb-stepper", 13, 14);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](23, "nb-step", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](24, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](25, "skr-custom-parent-profile-form", 16);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("onNext", function CustomRegistrationFormAddComponent_nb_card_0_Template_skr_custom_parent_profile_form_onNext_25_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r3);

            var ctx_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();

            return ctx_r5.onSaveForm("parents", $event);
          })("onCancel", function CustomRegistrationFormAddComponent_nb_card_0_Template_skr_custom_parent_profile_form_onCancel_25_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r3);

            var ctx_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();

            return ctx_r6.onCancel();
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](26, "nb-step", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](27, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](28, "skr-custom-student-profile-form", 17);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("onNext", function CustomRegistrationFormAddComponent_nb_card_0_Template_skr_custom_student_profile_form_onNext_28_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r3);

            var ctx_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();

            return ctx_r7.onSaveForm("student", $event);
          })("onPrev", function CustomRegistrationFormAddComponent_nb_card_0_Template_skr_custom_student_profile_form_onPrev_28_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r3);

            var ctx_r8 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();

            return ctx_r8.onClickPrev();
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](29, "nb-step", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](30, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](31, "skr-custom-sibling-profile-form", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("onNext", function CustomRegistrationFormAddComponent_nb_card_0_Template_skr_custom_sibling_profile_form_onNext_31_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r3);

            var ctx_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();

            return ctx_r9.onSaveForm("sibling", $event);
          })("onPrev", function CustomRegistrationFormAddComponent_nb_card_0_Template_skr_custom_sibling_profile_form_onPrev_31_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r3);

            var ctx_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();

            return ctx_r10.onClickPrev();
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵclassProp"]("form-saving", ctx_r0.loading.save);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵattribute"]("inert", ctx_r0.loading.save ? "" : null)("aria-busy", ctx_r0.loading.save);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("selectedSchoolLocationIds", ctx_r0.selectedSchoolLocationIds);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](11);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](16, 12, "other.menu_admission.candidate.add.external.sibling_profile.input_full_name"));

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngModel", ctx_r0.customFormName);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](8);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpropertyInterpolate"]("label", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](24, 14, "other.menu_admission.candidate.add.external.parent_profile.parent_profile"));

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpropertyInterpolate"]("label", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](27, 16, "other.menu_admission.candidate.add.external.student_profile.student_profile"));

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpropertyInterpolate"]("label", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](30, 18, "other.menu_admission.candidate.add.external.sibling_profile.sibling_profile"));

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("customFormName", ctx_r0.customFormName)("isSaving", ctx_r0.loading.save);
        }
      }

      var _CustomRegistrationFormAddComponent = /*#__PURE__*/function () {
        function _CustomRegistrationFormAddComponent(router, route, admissionService, authService, toastr, ref, translate) {
          _classCallCheck(this, _CustomRegistrationFormAddComponent);

          this.router = router;
          this.route = route;
          this.admissionService = admissionService;
          this.authService = authService;
          this.toastr = toastr;
          this.ref = ref;
          this.translate = translate;
          this.permissions = {
            sibling: _core_data_permissions__WEBPACK_IMPORTED_MODULE_0__.PERMISSION_ADMISSION_REGISTRATION_SIBLING,
            registration: _core_data_permissions__WEBPACK_IMPORTED_MODULE_0__.PERMISSION_ADMISSION_REGISTRATION
          };
          this.loading = {
            save: false
          };
          this.subscription = {
            save: null
          };
          this.customFormName = null;
          this.selectedSchoolLocationIds = [];
          this.formSettingParents = [];
          this.formSettingStudent = [];
          this.formSettingSibling = [];
        }

        return _createClass(_CustomRegistrationFormAddComponent, [{
          key: "ngOnInit",
          value: function ngOnInit() {}
        }, {
          key: "scrollToTop",
          value: function scrollToTop() {
            var element = document.getElementById('formContainer');
            setTimeout(function () {
              element.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
              });
            }, 10);
          }
        }, {
          key: "onSaveForm",
          value: function onSaveForm(form, item) {
            if (form === 'parents') {
              this.formSettingParents = item;
            } else if (form === 'student') {
              this.formSettingStudent = item;
            } else if (form === 'sibling') {
              this.formSettingSibling = item;
              this.onSubmit();
              return;
            }

            this.scrollToTop();
            this.stepper.next();
          }
        }, {
          key: "onClickPrev",
          value: function onClickPrev() {
            this.scrollToTop();
            this.stepper.previous();
          }
        }, {
          key: "onCancel",
          value: function onCancel() {
            this.router.navigate(["../"], {
              relativeTo: this.route
            });
          }
        }, {
          key: "onSubmit",
          value: function onSubmit() {
            var _this = this;

            if (this.loading.save) {
              return;
            }

            if (!this.selectedSchoolLocationIds.length) {
              this.showSchoolLocationValidation();
              return;
            }

            if (this.customFormName) {
              this.loading.save = true;

              if (this.subscription.save) {
                this.subscription.save.unsubscribe();
              }

              this.subscription.save = this.admissionService.customFormCreate({
                custom_form_name: this.customFormName,
                school_location_ids: this.selectedSchoolLocationIds,
                data: [].concat(_toConsumableArray(this.formSettingParents), _toConsumableArray(this.formSettingStudent), _toConsumableArray(this.formSettingSibling))
              }).subscribe(function (res) {
                if (res.status) {
                  _this.toastr.success(_core_data_code__WEBPACK_IMPORTED_MODULE_2__.code.success.data_saved, _core_data_code__WEBPACK_IMPORTED_MODULE_2__.code.success.success);

                  _this.router.navigate(["../"], {
                    relativeTo: _this.route
                  });
                } else {
                  _this.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_2__.code.error.error);

                  if (res.data && res.data.pop_up) {
                    sweetalert2__WEBPACK_IMPORTED_MODULE_1___default().fire({
                      icon: 'error',
                      title: 'Oops...',
                      text: res.message // footer: '<a href>Why do I have this issue?</a>'

                    });
                  }
                }

                _this.loading.save = false;

                _this.ref.detectChanges();
              }, function (err) {
                _this.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_2__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_2__.code.error.error);

                _this.loading.save = false;

                _this.ref.detectChanges();
              });
            }
          }
        }, {
          key: "showSchoolLocationValidation",
          value: function showSchoolLocationValidation() {
            this.toastr.warning(this.translate.instant('other.menu_admission.custom_registration_form.required_school_location'), _core_data_code__WEBPACK_IMPORTED_MODULE_2__.code.error.error);
          }
        }]);
      }();

      _CustomRegistrationFormAddComponent.ɵfac = function CustomRegistrationFormAddComponent_Factory(t) {
        return new (t || _CustomRegistrationFormAddComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_10__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_10__.ActivatedRoute), _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵdirectiveInject"](_core_api_admission_service__WEBPACK_IMPORTED_MODULE_3__.AdmissionService), _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵdirectiveInject"](_core_api_auth_service__WEBPACK_IMPORTED_MODULE_4__.AuthService), _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_11__.NbToastrService), _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_9__.ChangeDetectorRef), _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵdirectiveInject"](_ngx_translate_core__WEBPACK_IMPORTED_MODULE_12__.TranslateService));
      };

      _CustomRegistrationFormAddComponent.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵdefineComponent"]({
        type: _CustomRegistrationFormAddComponent,
        selectors: [["skr-custom-registration-form-add"]],
        viewQuery: function CustomRegistrationFormAddComponent_Query(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵviewQuery"](_c0, 5);
          }

          if (rf & 2) {
            var _t;

            _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵloadQuery"]()) && (ctx.stepper = _t.first);
          }
        },
        decls: 1,
        vars: 1,
        consts: [["id", "formContainer", 3, "form-saving", 4, "ngIf"], ["id", "formContainer"], [1, "row"], [1, "col-md-6"], [3, "selectedSchoolLocationIds", "selectedSchoolLocationIdsChange"], [1, "form-group"], [1, "text-uppercase"], [1, "label"], [1, "text-danger"], [1, "font-italic"], ["nbInput", "", "fullWidth", "", "type", "text", 3, "ngModel", "placeholder", "ngModelChange"], [1, "row", "mt-2"], [1, "col-md-12"], ["disableStepNavigation", "", "linear", "false", 1, "stepper-medium"], ["formStepper", ""], [3, "label"], [3, "onNext", "onCancel"], [3, "onNext", "onPrev"], [3, "customFormName", "isSaving", "onNext", "onPrev"]],
        template: function CustomRegistrationFormAddComponent_Template(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](0, CustomRegistrationFormAddComponent_nb_card_0_Template, 32, 20, "nb-card", 0);
          }

          if (rf & 2) {
            _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx.authService.userPermission[ctx.permissions.registration]);
          }
        },
        directives: [_angular_common__WEBPACK_IMPORTED_MODULE_13__.NgIf, _nebular_theme__WEBPACK_IMPORTED_MODULE_11__.NbCardComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_11__.NbCardBodyComponent, _school_location_multi_select_school_location_multi_select_component__WEBPACK_IMPORTED_MODULE_5__.SchoolLocationMultiSelectComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_11__.NbInputDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_14__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_14__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_14__.NgModel, _nebular_theme__WEBPACK_IMPORTED_MODULE_11__.NbStepperComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_11__.NbStepComponent, _custom_parent_profile_form_custom_parent_profile_form_component__WEBPACK_IMPORTED_MODULE_6__.CustomParentProfileFormComponent, _custom_student_profile_form_custom_student_profile_form_component__WEBPACK_IMPORTED_MODULE_7__.CustomStudentProfileFormComponent, _custom_sibling_profile_form_custom_sibling_profile_form_component__WEBPACK_IMPORTED_MODULE_8__.CustomSiblingProfileFormComponent],
        pipes: [_ngx_translate_core__WEBPACK_IMPORTED_MODULE_12__.TranslatePipe],
        styles: ["ngx-datatable[_ngcontent-%COMP%] {\n  min-height: 10rem;\n  height: calc(100vh - 4 * 4.5rem);\n}\n\n.ngx-datatable.scroll-vertical[_ngcontent-%COMP%]   .datatable-body[_ngcontent-%COMP%] {\n  overflow-x: hidden;\n}\n\n.card-batch-detail[_ngcontent-%COMP%] {\n  width: 70rem;\n  height: 50rem;\n}\n\n.form-saving[_ngcontent-%COMP%] {\n  cursor: wait;\n  opacity: 0.75;\n  pointer-events: none;\n}"],
        changeDetection: 0
      });
      /***/
    },

    /***/
    13717:
    /*!************************************************************************************************************************************************************!*\
      !*** ./src/app/pages/admission/custom-registration-form/custom-registration-form-add/custom-sibling-profile-form/custom-sibling-profile-form.component.ts ***!
      \************************************************************************************************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "CustomSiblingProfileFormComponent": function CustomSiblingProfileFormComponent() {
          return (
            /* binding */
            _CustomSiblingProfileFormComponent
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(
      /*! @angular/core */
      42741);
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


      var _angular_router__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(
      /*! @angular/router */
      29535);
      /* harmony import */


      var _nebular_theme__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(
      /*! @nebular/theme */
      53881);
      /* harmony import */


      var _core_api_admission_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ../../../../../@core/api/admission.service */
      78891);
      /* harmony import */


      var _core_utils_local_storage_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! ../../../../../@core/utils/local-storage.service */
      74216);
      /* harmony import */


      var _core_api_auth_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! ../../../../../@core/api/auth.service */
      20586);
      /* harmony import */


      var _angular_common__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(
      /*! @angular/common */
      16274);
      /* harmony import */


      var _core_directives_registration_tiers_directive__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! ../../../../../@core/directives/registration-tiers.directive */
      94379);
      /* harmony import */


      var _theme_components_select_options_student_student_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! ../../../../../@theme/components/select-options/student/student.component */
      98238);
      /* harmony import */


      var _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(
      /*! @ng-select/ng-select */
      21499);
      /* harmony import */


      var _theme_components_select_options_additional_category_additional_category_component__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
      /*! ../../../../../@theme/components/select-options/additional-category/additional-category.component */
      30733);
      /* harmony import */


      var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(
      /*! @ngx-translate/core */
      81633);

      function CustomSiblingProfileFormComponent_ng_container_10_button_4_Template(rf, ctx) {
        if (rf & 1) {
          var _r7 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "button", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function CustomSiblingProfileFormComponent_ng_container_10_button_4_Template_button_click_0_listener() {
            var restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r7);

            var i_r5 = restoredCtx.index;

            var ctx_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2);

            return ctx_r6.currentSiblingIndex = i_r5;
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var i_r5 = ctx.index;

          var ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵclassProp"]("active", ctx_r1.currentSiblingIndex === i_r5);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("disabled", true);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" Sibling ", i_r5 + 1, " ");
        }
      }

      function CustomSiblingProfileFormComponent_ng_container_10_ng_container_7_div_2_Template(rf, ctx) {
        if (rf & 1) {
          var _r23 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 35);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "button", 36);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function CustomSiblingProfileFormComponent_ng_container_10_ng_container_7_div_2_Template_button_click_1_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r23);

            var siblingIdx_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]().index;

            var ctx_r21 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2);

            return ctx_r21.onDeleteSiblingAt(siblingIdx_r9);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var siblingIdx_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]().index;

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("disabled", true);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" Delete Sibling ", siblingIdx_r9 + 1, " ");
        }
      }

      function CustomSiblingProfileFormComponent_ng_container_10_ng_container_7_nb_alert_14_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "nb-alert", 37);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, " This section will not appear in the registration form because all fields are hidden. ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](2, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](3, "span", 38);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](4, "Bagian ini tidak akan muncul di formulir registrasi karena semua field disembunyikan.");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }
      }

      function CustomSiblingProfileFormComponent_ng_container_10_ng_container_7_div_16_Template(rf, ctx) {
        if (rf & 1) {
          var _r27 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 39);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "label", 40);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3, " Student ID ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](4, "span", 41);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](5, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](6, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](7, "label", 38);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](8, " NIS Siswa ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](9, "skr-select-student", 42);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("studentChanged", function CustomSiblingProfileFormComponent_ng_container_10_ng_container_7_div_16_Template_skr_select_student_studentChanged_9_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r27);

            var siblingIdx_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]().index;

            var ctx_r25 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2);

            return ctx_r25.onChangeStudent($event, siblingIdx_r9);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](10, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](9);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("isFiltered", true)("isSibling", true)("usingLocalStorage", false)("isDisabled", true)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](10, 5, "other.menu_admission.candidate.add.external.sibling_profile.select_student_name"));
        }
      }

      function CustomSiblingProfileFormComponent_ng_container_10_ng_container_7_div_17_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "span", 41);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }
      }

      function CustomSiblingProfileFormComponent_ng_container_10_ng_container_7_div_17_ng_container_10_span_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "span", 47);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](2, 1, "other.menu_admission.candidate.add.external.sibling_profile.full_name_is_required"), " ");
        }
      }

      function CustomSiblingProfileFormComponent_ng_container_10_ng_container_7_div_17_ng_container_10_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](1, CustomSiblingProfileFormComponent_ng_container_10_ng_container_7_div_17_ng_container_10_span_1_Template, 3, 3, "span", 46);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var siblingIdx_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2).index;

          var ctx_r29 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r29.onGetSibling(ctx_r29.siblingForm).at(siblingIdx_r9).get("full_name").errors["required"]);
        }
      }

      function CustomSiblingProfileFormComponent_ng_container_10_ng_container_7_div_17_Template(rf, ctx) {
        if (rf & 1) {
          var _r34 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 39);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "label", 40);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3, " Full Name ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](4, CustomSiblingProfileFormComponent_ng_container_10_ng_container_7_div_17_span_4_Template, 2, 0, "span", 43);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "label", 38);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7, " Nama Lengkap ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](8, "input", 44);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("input", function CustomSiblingProfileFormComponent_ng_container_10_ng_container_7_div_17_Template_input_input_8_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r34);

            var siblingIdx_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]().index;

            var ctx_r32 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2);

            return ctx_r32.onManualSiblingNameInput(siblingIdx_r9);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](10, CustomSiblingProfileFormComponent_ng_container_10_ng_container_7_div_17_ng_container_10_Template, 2, 1, "ng-container", 45);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var siblingIdx_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]().index;

          var ctx_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r13.formSetting[1]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵclassProp"]("readonly-disabled", ctx_r13.isStudentSiblingSelected(siblingIdx_r9));

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](9, 6, "other.menu_admission.candidate.add.external.sibling_profile.input_full_name"));

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("readonly", ctx_r13.isStudentSiblingSelected(siblingIdx_r9));

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r13.onGetSibling(ctx_r13.siblingForm).at(siblingIdx_r9).get("full_name").touched && ctx_r13.onGetSibling(ctx_r13.siblingForm).at(siblingIdx_r9).get("full_name").invalid);
        }
      }

      function CustomSiblingProfileFormComponent_ng_container_10_ng_container_7_div_18_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "span", 41);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }
      }

      function CustomSiblingProfileFormComponent_ng_container_10_ng_container_7_div_18_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 39);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "label", 40);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3, " Gender ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](4, CustomSiblingProfileFormComponent_ng_container_10_ng_container_7_div_18_span_4_Template, 2, 0, "span", 43);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "label", 38);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7, " Jenis Kelamin ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](8, "ng-select", 48);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var siblingIdx_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]().index;

          var ctx_r14 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r14.formSetting[2]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵclassProp"]("readonly-disabled", ctx_r14.isStudentSiblingSelected(siblingIdx_r9));

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](9, 5, "other.menu_admission.candidate.add.external.student_profile.select_gender"));

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("items", ctx_r14.genders);
        }
      }

      function CustomSiblingProfileFormComponent_ng_container_10_ng_container_7_div_19_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 39);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "label", 40);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3, " NIS ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](4, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](5, "label", 38);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](6, " NIS ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](7, "input", 49);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var siblingIdx_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]().index;

          var ctx_r15 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](7);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("value", ctx_r15.getNisDisplay(siblingIdx_r9));
        }
      }

      function CustomSiblingProfileFormComponent_ng_container_10_ng_container_7_div_20_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "span", 41);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }
      }

      function CustomSiblingProfileFormComponent_ng_container_10_ng_container_7_div_20_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 39);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "label", 40);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3, " Place of Birth ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](4, CustomSiblingProfileFormComponent_ng_container_10_ng_container_7_div_20_span_4_Template, 2, 0, "span", 43);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "label", 38);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7, " Tempat Lahir ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](8, "input", 50);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var siblingIdx_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]().index;

          var ctx_r16 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r16.formSetting[3]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵclassProp"]("readonly-disabled", ctx_r16.isStudentSiblingSelected(siblingIdx_r9));

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](9, 5, "other.menu_admission.candidate.add.external.parent_profile.input_pob"));

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("readonly", ctx_r16.isStudentSiblingSelected(siblingIdx_r9));
        }
      }

      function CustomSiblingProfileFormComponent_ng_container_10_ng_container_7_div_21_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "span", 41);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }
      }

      function CustomSiblingProfileFormComponent_ng_container_10_ng_container_7_div_21_Template(rf, ctx) {
        if (rf & 1) {
          var _r46 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 39);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "label", 40);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3, " Date of Birth ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](4, CustomSiblingProfileFormComponent_ng_container_10_ng_container_7_div_21_span_4_Template, 2, 0, "span", 43);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "label", 38);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7, " Tanggal Lahir ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](8, "input", 51);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("keydown", function CustomSiblingProfileFormComponent_ng_container_10_ng_container_7_div_21_Template_input_keydown_8_listener() {
            return false;
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](10, "nb-datepicker", 52, 53);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("dateChange", function CustomSiblingProfileFormComponent_ng_container_10_ng_container_7_div_21_Template_nb_datepicker_dateChange_10_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r46);

            var siblingIdx_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]().index;

            var ctx_r44 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2);

            return ctx_r44.onCheckDateChange(siblingIdx_r9, ctx_r44.siblingForm, "date-of-birth", $event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var _r42 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵreference"](11);

          var siblingIdx_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]().index;

          var ctx_r17 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r17.formSetting[4]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵclassProp"]("readonly-disabled", ctx_r17.isStudentSiblingSelected(siblingIdx_r9));

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](9, 6, "other.menu_admission.candidate.add.external.parent_profile.input_dob"));

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("nbDatepicker", _r42)("readonly", ctx_r17.isStudentSiblingSelected(siblingIdx_r9));
        }
      }

      function CustomSiblingProfileFormComponent_ng_container_10_ng_container_7_nb_accordion_item_22_div_9_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 39);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "label", 40);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](4, "input", 55);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var question_r49 = ctx.$implicit;

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", question_r49.question, " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpropertyInterpolate1"]("placeholder", "Input ", question_r49.question, "");
        }
      }

      function CustomSiblingProfileFormComponent_ng_container_10_ng_container_7_nb_accordion_item_22_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "nb-accordion-item", 25);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "nb-accordion-item-header");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "div", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](3, "strong");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](4, "Additional Information");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](5, "span", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](6, "Informasi Tambahan");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](7, "nb-accordion-item-body");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](8, "div", 1);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](9, CustomSiblingProfileFormComponent_ng_container_10_ng_container_7_nb_accordion_item_22_div_9_Template, 5, 2, "div", 54);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r18 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](9);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngForOf", ctx_r18.customQuestion);
        }
      }

      function CustomSiblingProfileFormComponent_ng_container_10_ng_container_7_div_26_Template(rf, ctx) {
        if (rf & 1) {
          var _r54 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 56);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 57);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "div", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](3, "label", 40);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "label", 38);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](8, "div", 58);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](9, "nb-toggle", 59);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("checkedChange", function CustomSiblingProfileFormComponent_ng_container_10_ng_container_7_div_26_Template_nb_toggle_checkedChange_9_listener($event) {
            var restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r54);

            var index_r52 = restoredCtx.index;

            var ctx_r53 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](3);

            return ctx_r53.onToggleFormArray($event, index_r52, "toggle");
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](10);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](11, "div", 58);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](12, "nb-toggle", 59);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("checkedChange", function CustomSiblingProfileFormComponent_ng_container_10_ng_container_7_div_26_Template_nb_toggle_checkedChange_12_listener($event) {
            var restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r54);

            var index_r52 = restoredCtx.index;

            var ctx_r55 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](3);

            return ctx_r55.onToggleFormArray($event, index_r52, "required");
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](13);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var form_r51 = ctx.$implicit;
          var index_r52 = ctx.index;

          var ctx_r19 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", form_r51.english, " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](form_r51.indo);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("disabled", ctx_r19.formSetting[index_r52]["force"])("checked", ctx_r19.formSetting[index_r52]["toggle"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"]("", ctx_r19.formSetting[index_r52]["toggle"] ? "Shown" : "Hidden", " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("disabled", !ctx_r19.formSetting[index_r52]["toggle"] || ctx_r19.formSetting[index_r52]["force"])("checked", ctx_r19.formSetting[index_r52]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"]("", ctx_r19.formSetting[index_r52]["required"] ? "Required" : "Not Required", " ");
        }
      }

      function CustomSiblingProfileFormComponent_ng_container_10_ng_container_7_div_28_Template(rf, ctx) {
        if (rf & 1) {
          var _r59 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 60);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 61);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "div", 62);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](3, "skr-select-additional-category", 63);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("additionalCategoryChanged", function CustomSiblingProfileFormComponent_ng_container_10_ng_container_7_div_28_Template_skr_select_additional_category_additionalCategoryChanged_3_listener($event) {
            var restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r59);

            var index_r57 = restoredCtx.index;

            var ctx_r58 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](3);

            return ctx_r58.onChangeCategory($event, index_r57);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](4, "div", 64);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](5, "button", 65);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function CustomSiblingProfileFormComponent_ng_container_10_ng_container_7_div_28_Template_button_click_5_listener() {
            var restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r59);

            var index_r57 = restoredCtx.index;

            var ctx_r60 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](3);

            return ctx_r60.onClickRemoveCustomQuestion(index_r57);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](6, " Delete ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var question_r56 = ctx.$implicit;

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("additional_category_id", question_r56.additional_category_id);
        }
      }

      function CustomSiblingProfileFormComponent_ng_container_10_ng_container_7_Template(rf, ctx) {
        if (rf & 1) {
          var _r62 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](2, CustomSiblingProfileFormComponent_ng_container_10_ng_container_7_div_2_Template, 3, 2, "div", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](3, "div", 22);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](4, "div", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](5, "nb-accordion", 24);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "nb-accordion-item", 25);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](7, "nb-accordion-item-header");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](8, "div", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](9, "strong");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](10, "Sibling Information");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](11, "span", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](12, "Informasi Saudara Kandung");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](13, "nb-accordion-item-body");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](14, CustomSiblingProfileFormComponent_ng_container_10_ng_container_7_nb_alert_14_Template, 5, 0, "nb-alert", 28);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](15, "div", 1);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](16, CustomSiblingProfileFormComponent_ng_container_10_ng_container_7_div_16_Template, 11, 7, "div", 29);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](17, CustomSiblingProfileFormComponent_ng_container_10_ng_container_7_div_17_Template, 11, 8, "div", 29);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](18, CustomSiblingProfileFormComponent_ng_container_10_ng_container_7_div_18_Template, 10, 7, "div", 29);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](19, CustomSiblingProfileFormComponent_ng_container_10_ng_container_7_div_19_Template, 8, 1, "div", 29);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](20, CustomSiblingProfileFormComponent_ng_container_10_ng_container_7_div_20_Template, 10, 7, "div", 29);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](21, CustomSiblingProfileFormComponent_ng_container_10_ng_container_7_div_21_Template, 12, 8, "div", 29);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](22, CustomSiblingProfileFormComponent_ng_container_10_ng_container_7_nb_accordion_item_22_Template, 10, 1, "nb-accordion-item", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](23, "div", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](24, "nb-card");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](25, "nb-card-body");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](26, CustomSiblingProfileFormComponent_ng_container_10_ng_container_7_div_26_Template, 14, 8, "div", 31);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](27, "hr");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](28, CustomSiblingProfileFormComponent_ng_container_10_ng_container_7_div_28_Template, 7, 1, "div", 32);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](29, "div", 33);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](30, "button", 34);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function CustomSiblingProfileFormComponent_ng_container_10_ng_container_7_Template_button_click_30_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r62);

            var ctx_r61 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2);

            return ctx_r61.onClickAddCustomQuestion();
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](31, " Add Custom Question ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var siblingIdx_r9 = ctx.index;

          var ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵclassProp"]("d-none", siblingIdx_r9 !== ctx_r2.currentSiblingIndex);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("formGroupName", siblingIdx_r9);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r2.totalSibling > 1);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](12);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r2.isSectionAllHidden(0, 4));

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r2.shouldShowStudentSelect(siblingIdx_r9) || ctx_r2.formSetting[0]["toggle"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r2.formSetting[1]["toggle"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r2.formSetting[2]["toggle"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r2.shouldShowNis(siblingIdx_r9));

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r2.formSetting[3]["toggle"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r2.formSetting[4]["toggle"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r2.customQuestion.length > 0);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngForOf", ctx_r2.formSetting);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngForOf", ctx_r2.customQuestion);
        }
      }

      function CustomSiblingProfileFormComponent_ng_container_10_div_8_button_2_Template(rf, ctx) {
        if (rf & 1) {
          var _r66 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "button", 72);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function CustomSiblingProfileFormComponent_ng_container_10_div_8_button_2_Template_button_click_0_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r66);

            var ctx_r65 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](3);

            return ctx_r65.onPrevSibling();
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, " \xAB Previous Sibling / Saudara Sebelumnya ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("disabled", true);
        }
      }

      function CustomSiblingProfileFormComponent_ng_container_10_div_8_button_7_Template(rf, ctx) {
        if (rf & 1) {
          var _r68 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "button", 72);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function CustomSiblingProfileFormComponent_ng_container_10_div_8_button_7_Template_button_click_0_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r68);

            var ctx_r67 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](3);

            return ctx_r67.onNextSibling();
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, " Next Sibling / Saudara Selanjutnya \xBB ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("disabled", true);
        }
      }

      function CustomSiblingProfileFormComponent_ng_container_10_div_8_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 66);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 67);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](2, CustomSiblingProfileFormComponent_ng_container_10_div_8_button_2_Template, 2, 1, "button", 68);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](3, "div", 69);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](4, "span", 70);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "div", 71);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](7, CustomSiblingProfileFormComponent_ng_container_10_div_8_button_7_Template, 2, 1, "button", 68);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r3.currentSiblingIndex > 0);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate2"]("Sibling ", ctx_r3.currentSiblingIndex + 1, " / ", ctx_r3.onGetSibling(ctx_r3.siblingForm).length, "");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r3.currentSiblingIndex < ctx_r3.onGetSibling(ctx_r3.siblingForm).length - 1);
        }
      }

      function CustomSiblingProfileFormComponent_ng_container_10_Template(rf, ctx) {
        if (rf & 1) {
          var _r70 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementContainerStart"](0, 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "button", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function CustomSiblingProfileFormComponent_ng_container_10_Template_button_click_2_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r70);

            var ctx_r69 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

            return ctx_r69.onRemoveSibling();
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](3, "nb-icon", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](4, CustomSiblingProfileFormComponent_ng_container_10_button_4_Template, 2, 4, "button", 14);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](5, "button", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function CustomSiblingProfileFormComponent_ng_container_10_Template_button_click_5_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r70);

            var ctx_r71 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

            return ctx_r71.onAddSibling();
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](6, "nb-icon", 16);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](7, CustomSiblingProfileFormComponent_ng_container_10_ng_container_7_Template, 32, 14, "ng-container", 17);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](8, CustomSiblingProfileFormComponent_ng_container_10_div_8_Template, 8, 4, "div", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("disabled", true);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngForOf", ctx_r0.onGetSibling(ctx_r0.siblingForm).controls);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("disabled", true);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngForOf", ctx_r0.onGetSibling(ctx_r0.siblingForm).controls);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r0.onGetSibling(ctx_r0.siblingForm).length > 1);
        }
      }

      var _CustomSiblingProfileFormComponent = /*#__PURE__*/function () {
        function _CustomSiblingProfileFormComponent(router, route, toastr, admissionService, ref, localStorageService, authService) {
          _classCallCheck(this, _CustomSiblingProfileFormComponent);

          this.router = router;
          this.route = route;
          this.toastr = toastr;
          this.admissionService = admissionService;
          this.ref = ref;
          this.localStorageService = localStorageService;
          this.authService = authService;
          this.registrationForm = null;
          this.customFormName = null;
          this.isSaving = false;
          this.siblingsForm = [];
          this.onNext = new _angular_core__WEBPACK_IMPORTED_MODULE_8__.EventEmitter();
          this.onPrev = new _angular_core__WEBPACK_IMPORTED_MODULE_8__.EventEmitter();
          this.localStorageName = 'client.admission_candidate_profile';
          this.loading = {
            page: false,
            searchStudent: false,
            submit: false
          };
          this.subscription = {
            submit: null,
            me: null
          };
          this.saving = {
            page: false
          };
          this.genders = [{
            label: 'Male',
            value: 'M'
          }, {
            label: 'Female',
            value: 'F'
          }];
          this.error = null;
          this.skipForm = false;
          this.profile = null;
          this.totalSibling = 1;
          this.maxSibling = 5;
          this.currentSiblingIndex = 0;
          this.candidateId = null;
          this.temp = null;
          this.isDisabled = true;
          this.formSetting = [{
            english: 'Student ID',
            indo: 'NIS Siswa',
            toggle: true,
            required: true,
            force: true
          }, {
            english: 'Full Name',
            indo: 'Nama Lengkap',
            toggle: true,
            required: true,
            force: true
          }, {
            english: 'Gender',
            indo: 'Jenis Kelamin',
            toggle: true,
            required: false,
            force: false
          }, {
            english: 'Place of Birth',
            indo: 'Tempat Lahir',
            toggle: true,
            required: false,
            force: false
          }, {
            english: 'Date of Birth',
            indo: 'Tanggal Lahir',
            toggle: true,
            required: false,
            force: false
          }];
          this.customQuestion = [];
        }

        return _createClass(_CustomSiblingProfileFormComponent, [{
          key: "ngOnInit",
          value: function ngOnInit() {
            var _this2 = this;

            this.localStorageService.getItem(this.localStorageName).subscribe(function (item) {
              _this2.candidateId = item;
            });
            this.me();
            this.initSiblingForm();

            if (this.siblingsForm) {
              var _iterator4 = _createForOfIteratorHelper(this.siblingsForm.entries()),
                  _step4;

              try {
                for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
                  var _step4$value = _slicedToArray(_step4.value, 2),
                      key = _step4$value[0],
                      value = _step4$value[1];

                  // @ts-ignore
                  if ('toggle' in value) this.formSetting[key].toggle = value.toggle; // @ts-ignore

                  if ('required' in value) this.formSetting[key].required = value.required;

                  if ('custom_question_registration_id' in value) {
                    this.customQuestion.push(value);
                  }
                }
              } catch (err) {
                _iterator4.e(err);
              } finally {
                _iterator4.f();
              }
            }
          }
        }, {
          key: "isSectionAllHidden",
          value: function isSectionAllHidden(from, to) {
            for (var i = from; i <= to && i < this.formSetting.length; i++) {
              if (this.formSetting[i]['toggle']) return false;
            }

            return true;
          }
        }, {
          key: "onToggleFormArray",
          value: function onToggleFormArray(event, index, type) {
            this.formSetting[index][type] = event;
          }
        }, {
          key: "me",
          value: function me() {
            var _this3 = this;

            if (this.subscription.me) {
              this.subscription.me.unsubscribe();
            }

            this.subscription.me = this.authService.check('custom-sibling-profile-form').subscribe(function (res) {
              if (res.status) {
                _this3.profile = res.data;
              } else {
                _this3.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
              }

              _this3.ref.detectChanges();
            });
          }
        }, {
          key: "initSiblingForm",
          value: function initSiblingForm() {
            this.siblingForm = new _angular_forms__WEBPACK_IMPORTED_MODULE_9__.FormGroup({
              siblings: new _angular_forms__WEBPACK_IMPORTED_MODULE_9__.FormArray([this.onNewSibling()])
            });
            this.siblingForm.disable();
          }
        }, {
          key: "onNewSibling",
          value: function onNewSibling() {
            var sibling = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : null;
            var siblingGroup = new _angular_forms__WEBPACK_IMPORTED_MODULE_9__.FormGroup({
              student_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_9__.FormControl(sibling ? sibling.student_id : null),
              full_name: new _angular_forms__WEBPACK_IMPORTED_MODULE_9__.FormControl(sibling ? sibling.full_name : null, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.Validators.required),
              gender: new _angular_forms__WEBPACK_IMPORTED_MODULE_9__.FormControl(sibling ? sibling.gender : null),
              place_of_birth: new _angular_forms__WEBPACK_IMPORTED_MODULE_9__.FormControl(sibling ? sibling.place_of_birth : null),
              date_of_birth: new _angular_forms__WEBPACK_IMPORTED_MODULE_9__.FormControl(sibling ? sibling.date_of_birth : null),
              religion_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_9__.FormControl(sibling ? sibling.religion_id : null),
              enroll_school_level_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_9__.FormControl(sibling ? sibling.enroll_school_level_id : null),
              enroll_school_location_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_9__.FormControl(sibling ? sibling.enroll_school_location_id : null),
              nis: new _angular_forms__WEBPACK_IMPORTED_MODULE_9__.FormControl(sibling ? sibling.nis : null),
              is_external_sibling: new _angular_forms__WEBPACK_IMPORTED_MODULE_9__.FormControl(sibling ? sibling.is_external_sibling : false)
            });

            if (sibling && sibling.is_external_sibling) {
              siblingGroup.get('nis').disable();
            }

            return siblingGroup;
          }
        }, {
          key: "onGetSibling",
          value: function onGetSibling(form) {
            if (form === this.siblingForm) {
              return this.siblingForm.controls['siblings'];
            } else if (form === this.registrationForm) {
              return this.registrationForm.controls['sibling_profile'].get('siblings');
            }
          }
        }, {
          key: "onPushSibling",
          value: function onPushSibling(form) {
            var sibling = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : null;

            if (this.totalSibling >= this.maxSibling) {
              return;
            }

            this.totalSibling++;
            this.onGetSibling(form).push(this.onNewSibling(sibling));
          }
        }, {
          key: "onPopSibling",
          value: function onPopSibling(form) {
            if (this.totalSibling > 1) {
              this.totalSibling--;
              this.onGetSibling(form).removeAt(this.onGetSibling(form).length - 1);
            }
          }
        }, {
          key: "onAddSibling",
          value: function onAddSibling() {
            if (this.totalSibling >= this.maxSibling) {
              return;
            }

            this.onPushSibling(this.siblingForm);
            this.currentSiblingIndex = this.totalSibling - 1;
            this.ref.detectChanges();
          }
        }, {
          key: "onRemoveSibling",
          value: function onRemoveSibling() {
            if (this.totalSibling <= 1) {
              return;
            }

            var siblings = this.onGetSibling(this.siblingForm);
            siblings.removeAt(siblings.length - 1);
            this.totalSibling--;

            if (this.currentSiblingIndex >= this.totalSibling) {
              this.currentSiblingIndex = this.totalSibling - 1;
            }

            this.ref.detectChanges();
          }
        }, {
          key: "onDeleteSiblingAt",
          value: function onDeleteSiblingAt(index) {
            if (this.totalSibling <= 1) {
              return;
            }

            var siblings = this.onGetSibling(this.siblingForm);
            siblings.removeAt(index);
            this.totalSibling--;

            if (this.currentSiblingIndex >= this.totalSibling) {
              this.currentSiblingIndex = this.totalSibling - 1;
            } else if (this.currentSiblingIndex > index) {
              this.currentSiblingIndex--;
            }

            this.ref.detectChanges();
          }
        }, {
          key: "onNextSibling",
          value: function onNextSibling() {
            if (this.currentSiblingIndex < this.totalSibling - 1) {
              this.currentSiblingIndex++;
            }
          }
        }, {
          key: "onPrevSibling",
          value: function onPrevSibling() {
            if (this.currentSiblingIndex > 0) {
              this.currentSiblingIndex--;
            }
          }
        }, {
          key: "onChangeStudent",
          value: function onChangeStudent(item, index) {
            if (!item) {
              this.clearSibling(index);
              return;
            }

            this.onGetSibling(this.siblingForm).at(index).get('student_id').setValue(item.student_id);
            this.onGetSibling(this.siblingForm).at(index).get('full_name').setValue(item.student_name);
            this.onGetSibling(this.siblingForm).at(index).get('gender').setValue(item.gender);
            this.onGetSibling(this.siblingForm).at(index).get('place_of_birth').setValue(item.place_of_birth);
            this.onGetSibling(this.siblingForm).at(index).get('date_of_birth').setValue(item.date_of_birth ? new Date(item.date_of_birth) : null);
            this.onGetSibling(this.siblingForm).at(index).get('religion_id').setValue(item.religion_id);
            this.onGetSibling(this.siblingForm).at(index).get('enroll_school_level_id').setValue(item.enroll_school_level_id);
            this.onGetSibling(this.siblingForm).at(index).get('enroll_school_location_id').setValue(item.enroll_school_location_id);
            this.onGetSibling(this.siblingForm).at(index).get('nis').enable();
            this.onGetSibling(this.siblingForm).at(index).get('nis').setValue(item.nis);
            this.onGetSibling(this.siblingForm).at(index).get('is_external_sibling').setValue(false);
          }
        }, {
          key: "onManualSiblingNameInput",
          value: function onManualSiblingNameInput(index) {
            var sibling = this.onGetSibling(this.siblingForm).at(index);

            if (sibling.get('student_id').value) {
              return;
            }

            sibling.get('is_external_sibling').setValue(!!sibling.get('full_name').value);
            sibling.get('nis').setValue(null);
            sibling.get('nis').disable();
          }
        }, {
          key: "clearSibling",
          value: function clearSibling(index) {
            this.onGetSibling(this.siblingForm).at(index).reset({
              student_id: null,
              full_name: null,
              gender: null,
              place_of_birth: null,
              date_of_birth: null,
              religion_id: null,
              enroll_school_level_id: null,
              enroll_school_location_id: null,
              nis: null,
              is_external_sibling: false
            });
            this.onGetSibling(this.siblingForm).at(index).get('nis').enable();
          }
        }, {
          key: "isStudentSiblingSelected",
          value: function isStudentSiblingSelected(index) {
            return !!this.onGetSibling(this.siblingForm).at(index).get('student_id').value;
          }
        }, {
          key: "shouldShowStudentSelect",
          value: function shouldShowStudentSelect(index) {
            var sibling = this.onGetSibling(this.siblingForm).at(index);
            return !sibling.get('full_name').value || !!sibling.get('student_id').value;
          }
        }, {
          key: "getNisDisplay",
          value: function getNisDisplay(index) {
            var nis = this.onGetSibling(this.siblingForm).at(index).get('nis').value;
            return nis === null || nis === undefined || nis === '' ? '-' : nis;
          }
        }, {
          key: "shouldShowNis",
          value: function shouldShowNis(index) {
            return this.isStudentSiblingSelected(index);
          }
        }, {
          key: "checkSkipForm",
          value: function checkSkipForm(checked) {
            this.skipForm = checked;

            if (this.skipForm) {
              while (this.onGetSibling(this.siblingForm).length > 0) {
                this.onGetSibling(this.siblingForm).removeAt(0);
              }

              this.totalSibling = 0;
              this.currentSiblingIndex = 0;
            } else {
              this.totalSibling = 0;
              this.currentSiblingIndex = 0;
              this.onPushSibling(this.siblingForm);
            }

            this.ref.detectChanges();
          }
        }, {
          key: "onCheckDateChange",
          value: function onCheckDateChange(index, form, tag, item) {// if (tag === 'date-of-birth') {
            //   this.onGetSibling(form).at(index).get('date_of_birth').markAsTouched();
            //   this.onGetSibling(form).at(index).get('date_of_birth').setValue(moment(new Date(item)).format('MMM DD, YYYY'));
            // }
          }
        }, {
          key: "onClickPrev",
          value: function onClickPrev() {
            this.onPrev.emit(null);
          }
        }, {
          key: "onClickNext",
          value: function onClickNext() {
            this.onNext.emit([{
              formSetting: this.formSetting,
              customQuestion: this.customQuestion
            }]); // this.onNext.emit([this.formSetting]);
          }
        }, {
          key: "onClickAddCustomQuestion",
          value: function onClickAddCustomQuestion() {
            this.customQuestion.push({
              question: '',
              additional_category_id: null
            });
          }
        }, {
          key: "onClickRemoveCustomQuestion",
          value: function onClickRemoveCustomQuestion(index) {
            this.customQuestion.splice(index, 1);
          }
        }, {
          key: "onChangeCategory",
          value: function onChangeCategory(event, index) {
            if (event) {
              this.customQuestion[index] = {
                question: event.category_desc,
                additional_category_id: event.additional_category_id
              };
            } else {
              this.customQuestion[index] = {
                question: '',
                additional_category_id: null
              };
            }

            this.ref.detectChanges();
          }
        }, {
          key: "onSubmit",
          value: function onSubmit() {
            var _this4 = this;

            this.registrationForm.get('sibling_profile').setValue(this.siblingForm.value);

            if (this.subscription.submit) {
              this.subscription.submit.unsubscribe();
            }

            this.subscription.submit = this.admissionService.candidateExternalCreate(this.registrationForm.value).subscribe(function (res) {
              if (res.status) {
                _this4.toastr.success('Success Add New External Candidate', 'Success');

                if (_this4.profile.roles.includes('SUPERADMIN') || _this4.profile.roles === 'SUPERADMIN') {
                  _this4.router.navigate(["../candidate-v2/information-v2/".concat(res.data.candidates[0].candidate_id, "/profile")], {
                    relativeTo: _this4.route
                  });
                } else {
                  _this4.router.navigate(['../information-v2/profile'], {
                    relativeTo: _this4.route
                  });
                }
              } else {
                // this.toastr.danger(res.message, code.error.error);
                sweetalert2__WEBPACK_IMPORTED_MODULE_1___default().fire({
                  title: 'Error',
                  html: "<div>".concat(res.message, "</div>"),
                  icon: 'error',
                  confirmButtonColor: '#3085d6',
                  allowOutsideClick: false,
                  allowEscapeKey: false
                });
              }

              _this4.loading.submit = false;

              _this4.ref.detectChanges();
            }, function (err) {
              // this.toastr.danger(code.error.internal_server_error, code.error.error);
              sweetalert2__WEBPACK_IMPORTED_MODULE_1___default().fire({
                title: _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error,
                html: "<div>".concat(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, "</div>"),
                icon: 'error',
                confirmButtonColor: '#3085d6',
                allowOutsideClick: false,
                allowEscapeKey: false
              });
              _this4.loading.submit = false;

              _this4.ref.detectChanges();
            });
          }
        }]);
      }();

      _CustomSiblingProfileFormComponent.ɵfac = function CustomSiblingProfileFormComponent_Factory(t) {
        return new (t || _CustomSiblingProfileFormComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_10__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_10__.ActivatedRoute), _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_11__.NbToastrService), _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](_core_api_admission_service__WEBPACK_IMPORTED_MODULE_2__.AdmissionService), _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_8__.ChangeDetectorRef), _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](_core_utils_local_storage_service__WEBPACK_IMPORTED_MODULE_3__.LocalStorageService), _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](_core_api_auth_service__WEBPACK_IMPORTED_MODULE_4__.AuthService));
      };

      _CustomSiblingProfileFormComponent.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdefineComponent"]({
        type: _CustomSiblingProfileFormComponent,
        selectors: [["skr-custom-sibling-profile-form"]],
        inputs: {
          registrationForm: "registrationForm",
          customFormName: "customFormName",
          isSaving: "isSaving",
          siblingsForm: "siblingsForm"
        },
        outputs: {
          onNext: "onNext",
          onPrev: "onPrev"
        },
        decls: 19,
        vars: 12,
        consts: [[3, "formGroup"], [1, "row"], [1, "col-md-12"], [1, "form-group"], ["disabled", "", 3, "checked", "checkedChange"], [1, "font-weight-light", "font-italic"], ["formArrayName", "siblings", 4, "ngIf"], [1, "d-flex", "justify-content-between"], ["nbButton", "", "status", "warning", "type", "button", 3, "disabled", "click"], ["nbButton", "", "nbSpinnerStatus", "success", "status", "success", "type", "button", 3, "disabled", "nbSpinner", "click"], ["formArrayName", "siblings"], [1, "sibling-tab-bar"], ["type", "button", "title", "Remove last sibling", 1, "sibling-tab-action", "sibling-tab-action-remove", 3, "disabled", "click"], ["icon", "minus-outline", "pack", "eva"], ["class", "sibling-tab-btn", "type", "button", 3, "active", "disabled", "click", 4, "ngFor", "ngForOf"], ["type", "button", "title", "Add new sibling", 1, "sibling-tab-action", "sibling-tab-action-add", 3, "disabled", "click"], ["icon", "plus-outline", "pack", "eva"], [4, "ngFor", "ngForOf"], ["class", "row mt-3 mb-3", 4, "ngIf"], ["type", "button", 1, "sibling-tab-btn", 3, "disabled", "click"], [3, "formGroupName"], ["class", "d-flex justify-content-end mt-3 mb-2", 4, "ngIf"], [1, "row", "mb-3"], [1, "col-md-6"], ["multi", "", "skrRegistrationTiers", ""], ["expanded", ""], [1, "text-uppercase"], [1, "font-italic", "d-block"], ["status", "info", "class", "mb-3", 4, "ngIf"], ["class", "form-group col-md-6", 4, "ngIf"], ["expanded", "", 4, "ngIf"], ["class", "row mt-1", 4, "ngFor", "ngForOf"], ["class", "col-12", 4, "ngFor", "ngForOf"], [1, "d-flex", "mt-1", "justify-content-end"], ["nbButton", "", "status", "success", 3, "click"], [1, "d-flex", "justify-content-end", "mt-3", "mb-2"], ["nbButton", "", "size", "small", "status", "danger", "outline", "", "type", "button", 3, "disabled", "click"], ["status", "info", 1, "mb-3"], [1, "font-italic"], [1, "form-group", "col-md-6"], [1, "label"], [1, "text-danger"], [3, "isFiltered", "isSibling", "usingLocalStorage", "isDisabled", "placeholder", "studentChanged"], ["class", "text-danger", 4, "ngIf"], ["nbInput", "", "fullWidth", "", "type", "text", "formControlName", "full_name", 3, "placeholder", "readonly", "input"], [4, "ngIf"], ["class", "form-text text-danger text-xs", 4, "ngIf"], [1, "form-text", "text-danger", "text-xs"], ["bindLabel", "label", "bindValue", "value", "formControlName", "gender", 3, "placeholder", "items"], ["nbInput", "", "fullWidth", "", "type", "text", "readonly", "", 1, "readonly-disabled", 3, "value"], ["nbInput", "", "fullWidth", "", "size", "small", "type", "text", "formControlName", "place_of_birth", 3, "placeholder", "readonly"], ["nbInput", "", "fullWidth", "", "size", "small", "type", "text", "formControlName", "date_of_birth", 3, "placeholder", "nbDatepicker", "readonly", "keydown"], ["format", "MMM, dd yyyy", 3, "dateChange"], ["datepickerDateBirth", ""], ["class", "form-group col-md-6", 4, "ngFor", "ngForOf"], ["disabled", "", "fullWidth", "", "nbInput", "", "type", "text", 3, "placeholder"], [1, "row", "mt-1"], [1, "col-md-5"], [1, "col-md-3"], [3, "disabled", "checked", "checkedChange"], [1, "col-12"], [1, "row", "mb-2"], [1, "col-md-10"], [3, "additional_category_id", "additionalCategoryChanged"], [1, "col-md-2"], ["nbButton", "", "status", "danger", "size", "small", 3, "click"], [1, "row", "mt-3", "mb-3"], [1, "col-md-4", "d-flex", "align-items-center"], ["nbButton", "", "outline", "", "status", "info", "type", "button", 3, "disabled", "click", 4, "ngIf"], [1, "col-md-4", "d-flex", "justify-content-center", "align-items-center"], [1, "text-muted"], [1, "col-md-4", "d-flex", "justify-content-end", "align-items-center"], ["nbButton", "", "outline", "", "status", "info", "type", "button", 3, "disabled", "click"]],
        template: function CustomSiblingProfileFormComponent_Template(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "form", 0);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "nb-card");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "nb-card-body");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](3, "div", 1);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](4, "div", 2);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](5, "div", 3);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "nb-checkbox", 4);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("checkedChange", function CustomSiblingProfileFormComponent_Template_nb_checkbox_checkedChange_6_listener($event) {
              return ctx.checkSkipForm($event);
            });

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7, " Skip Sibling Information Form ");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](8, "div", 5);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](9, "Lewati Formulir Saudara Kandung");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](10, CustomSiblingProfileFormComponent_ng_container_10_Template, 9, 5, "ng-container", 6);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](11, "hr");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](12, "div", 7);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](13, "button", 8);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function CustomSiblingProfileFormComponent_Template_button_click_13_listener() {
              return ctx.onClickPrev();
            });

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](14);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](15, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](16, "button", 9);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function CustomSiblingProfileFormComponent_Template_button_click_16_listener() {
              return ctx.onClickNext();
            });

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](17);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](18, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          }

          if (rf & 2) {
            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("formGroup", ctx.siblingForm);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](6);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("checked", ctx.skipForm);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.skipForm === false);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](3);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("disabled", ctx.isSaving);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](15, 8, "other.menu_admission.candidate.add.external.parent_profile.prev_step"), " ");

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("disabled", !ctx.customFormName || ctx.isSaving)("nbSpinner", ctx.isSaving);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](18, 10, "main.submit"), " ");
          }
        },
        directives: [_angular_forms__WEBPACK_IMPORTED_MODULE_9__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_9__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.FormGroupDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_11__.NbCardComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_11__.NbCardBodyComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_11__.NbCheckboxComponent, _angular_common__WEBPACK_IMPORTED_MODULE_12__.NgIf, _nebular_theme__WEBPACK_IMPORTED_MODULE_11__.NbButtonComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_11__.NbSpinnerDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.FormArrayName, _nebular_theme__WEBPACK_IMPORTED_MODULE_11__.NbIconComponent, _angular_common__WEBPACK_IMPORTED_MODULE_12__.NgForOf, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.FormGroupName, _nebular_theme__WEBPACK_IMPORTED_MODULE_11__.NbAccordionComponent, _core_directives_registration_tiers_directive__WEBPACK_IMPORTED_MODULE_5__.RegistrationTiersDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_11__.NbAccordionItemComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_11__.NbAccordionItemHeaderComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_11__.NbAccordionItemBodyComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_11__.NbAlertComponent, _theme_components_select_options_student_student_component__WEBPACK_IMPORTED_MODULE_6__.StudentComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_11__.NbInputDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.FormControlName, _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_13__.NgSelectComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_11__.NbDatepickerDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_11__.NbDatepickerComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_11__.NbToggleComponent, _theme_components_select_options_additional_category_additional_category_component__WEBPACK_IMPORTED_MODULE_7__.AdditionalCategoryComponent],
        pipes: [_ngx_translate_core__WEBPACK_IMPORTED_MODULE_14__.TranslatePipe],
        styles: ["[_nghost-%COMP%] {\n  display: block;\n  width: 100%;\n}\n\n  nb-accordion-item-body .item-body {\n  overflow-x: hidden !important;\n}\n\n.sibling-tab-bar[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: stretch;\n  border-bottom: 1px solid #edf1f7;\n}\n\n.sibling-tab-bar[_ngcontent-%COMP%]   .sibling-tab-btn[_ngcontent-%COMP%] {\n  background: transparent;\n  border: none;\n  border-bottom: 2px solid transparent;\n  margin-bottom: -1px;\n  padding: 10px 20px;\n  cursor: pointer;\n  font-size: 0.75rem;\n  font-weight: 600;\n  color: #8f9bb3;\n  transition: all 0.15s ease;\n  outline: none;\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n  white-space: nowrap;\n}\n\n.sibling-tab-bar[_ngcontent-%COMP%]   .sibling-tab-btn[_ngcontent-%COMP%]:hover:not([disabled]):not(.active) {\n  color: #8f9bb3;\n  border-bottom: solid 4px #8f9bb3;\n}\n\n.sibling-tab-bar[_ngcontent-%COMP%]   .sibling-tab-btn.active[_ngcontent-%COMP%] {\n  color: #3366ff;\n  border-bottom: solid 4px #3366ff;\n}\n\n.sibling-tab-bar[_ngcontent-%COMP%]   .sibling-tab-btn[disabled][_ngcontent-%COMP%] {\n  cursor: not-allowed;\n  opacity: 0.35;\n}\n\n.sibling-tab-bar[_ngcontent-%COMP%]   .sibling-tab-action[_ngcontent-%COMP%] {\n  background: transparent;\n  border: none;\n  border-bottom: 2px solid transparent;\n  margin-bottom: -1px;\n  padding: 8px 12px;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  outline: none;\n  transition: all 0.15s ease;\n}\n\n.sibling-tab-bar[_ngcontent-%COMP%]   .sibling-tab-action[disabled][_ngcontent-%COMP%] {\n  cursor: not-allowed;\n  opacity: 0.35;\n}\n\n.sibling-tab-bar[_ngcontent-%COMP%]   .sibling-tab-action[_ngcontent-%COMP%]     nb-icon {\n  font-size: 1.1rem;\n}\n\n.sibling-tab-bar[_ngcontent-%COMP%]   .sibling-tab-action-remove[_ngcontent-%COMP%]     nb-icon {\n  color: #ff3d71;\n}\n\n.sibling-tab-bar[_ngcontent-%COMP%]   .sibling-tab-action-remove[_ngcontent-%COMP%]:hover:not([disabled]) {\n  border-bottom: solid 4px #ff3d71;\n}\n\n.sibling-tab-bar[_ngcontent-%COMP%]   .sibling-tab-action-add[_ngcontent-%COMP%]     nb-icon {\n  color: #00d68f;\n}\n\n.sibling-tab-bar[_ngcontent-%COMP%]   .sibling-tab-action-add[_ngcontent-%COMP%]:hover:not([disabled]) {\n  border-bottom: solid 4px #00d68f;\n}\n\n  .ng-dropdown-panel .ng-option {\n  white-space: normal !important;\n  word-wrap: break-word;\n  line-height: 1.4;\n  padding: 8px 12px;\n  height: auto;\n  min-height: auto;\n}\n\n  .ng-dropdown-panel .ng-option.ng-option-highlighted {\n  white-space: normal !important;\n}"],
        changeDetection: 0
      });
      /***/
    },

    /***/
    59325:
    /*!************************************************************************************************************************************************************!*\
      !*** ./src/app/pages/admission/custom-registration-form/custom-registration-form-add/custom-student-profile-form/custom-student-profile-form.component.ts ***!
      \************************************************************************************************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "CustomStudentProfileFormComponent": function CustomStudentProfileFormComponent() {
          return (
            /* binding */
            _CustomStudentProfileFormComponent
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var tslib__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(
      /*! tslib */
      65353);
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(
      /*! @angular/core */
      42741);
      /* harmony import */


      var _angular_forms__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(
      /*! @angular/forms */
      93324);
      /* harmony import */


      var moment__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! moment */
      58361);
      /* harmony import */


      var moment__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(moment__WEBPACK_IMPORTED_MODULE_0__);
      /* harmony import */


      var _core_data_permissions__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! ../../../../../@core/data/permissions */
      19414);
      /* harmony import */


      var _core_data_file__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ../../../../../@core/data/file */
      39545);
      /* harmony import */


      var _core_data_code__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! ../../../../../@core/data/code */
      93605);
      /* harmony import */


      var _nebular_theme__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(
      /*! @nebular/theme */
      53881);
      /* harmony import */


      var _angular_router__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(
      /*! @angular/router */
      29535);
      /* harmony import */


      var _core_utils_local_storage_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! ../../../../../@core/utils/local-storage.service */
      74216);
      /* harmony import */


      var _core_api_admission_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! ../../../../../@core/api/admission.service */
      78891);
      /* harmony import */


      var _core_api_auth_service__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! ../../../../../@core/api/auth.service */
      20586);
      /* harmony import */


      var _angular_common__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(
      /*! @angular/common */
      16274);
      /* harmony import */


      var _core_directives_registration_tiers_directive__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
      /*! ../../../../../@core/directives/registration-tiers.directive */
      94379);
      /* harmony import */


      var _core_components_select_school_level_relation_authless_select_school_level_relation_authless_component__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(
      /*! ../../../../../@core/components/select-school-level-relation-authless/select-school-level-relation-authless.component */
      98704);
      /* harmony import */


      var _core_components_select_batch_select_batch_component__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(
      /*! ../../../../../@core/components/select-batch/select-batch.component */
      35860);
      /* harmony import */


      var _theme_components_select_options_year_level_filtered_year_level_filtered_component__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(
      /*! ../../../../../@theme/components/select-options/year-level-filtered/year-level-filtered.component */
      23183);
      /* harmony import */


      var _theme_components_select_options_religion_religion_component__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(
      /*! ../../../../../@theme/components/select-options/religion/religion.component */
      51329);
      /* harmony import */


      var _theme_components_select_options_nationality_nationality_component__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(
      /*! ../../../../../@theme/components/select-options/nationality/nationality.component */
      63951);
      /* harmony import */


      var _theme_components_select_options_select_province_select_province_component__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(
      /*! ../../../../../@theme/components/select-options/select-province/select-province.component */
      68545);
      /* harmony import */


      var _theme_components_select_options_select_regency_select_regency_component__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(
      /*! ../../../../../@theme/components/select-options/select-regency/select-regency.component */
      27415);
      /* harmony import */


      var _theme_components_select_options_additional_category_additional_category_component__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(
      /*! ../../../../../@theme/components/select-options/additional-category/additional-category.component */
      30733);
      /* harmony import */


      var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(
      /*! @ngx-translate/core */
      81633);

      function CustomStudentProfileFormComponent_ng_container_4_nb_alert_11_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "nb-alert", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](1, " This section will not appear in the registration form because all fields are hidden. ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](2, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](3, "span", 24);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](4, "Bagian ini tidak akan muncul di formulir registrasi karena semua field disembunyikan.");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_13_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "span", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_13_ng_container_9_span_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "span", 32);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](2, 1, "other.menu_admission.candidate.add.internal.required_destination_school"), " ");
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_13_ng_container_9_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](1, CustomStudentProfileFormComponent_ng_container_4_div_13_ng_container_9_span_1_Template, 3, 3, "span", 31);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var studentIdx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"](2).index;

          var ctx_r53 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r53.onGetStudent().at(studentIdx_r4).get("enroll_school_level_id").errors["required"]);
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_13_Template(rf, ctx) {
        if (rf & 1) {
          var _r58 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "div", 25);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](1, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](2, "label", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](3, " School Destination ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](4, CustomStudentProfileFormComponent_ng_container_4_div_13_span_4_Template, 2, 0, "span", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](6, "label", 24);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](7, " Sekolah Tujuan ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](8, "skr-select-school-level-relation-authless", 28);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵlistener"]("schoolLevelRelationChanged", function CustomStudentProfileFormComponent_ng_container_4_div_13_Template_skr_select_school_level_relation_authless_schoolLevelRelationChanged_8_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵrestoreView"](_r58);

            var studentIdx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]().index;

            var ctx_r56 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]();

            return ctx_r56.onChangeSchoolLevelAndLocation(studentIdx_r4, $event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](9, CustomStudentProfileFormComponent_ng_container_4_div_13_ng_container_9_Template, 2, 1, "ng-container", 29);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var studentIdx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]().index;

          var ctx_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r6.formSetting[0]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("isDisabled", true)("setTimer", ctx_r6.onGetStudent().at(studentIdx_r4).get("timer").value)("schoolLevelId", ctx_r6.onGetStudent().at(studentIdx_r4).get("enroll_school_level_id").value)("schoolLocationId", ctx_r6.onGetStudent().at(studentIdx_r4).get("enroll_school_location_id").value);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r6.onGetStudent().at(studentIdx_r4).get("enroll_school_level_id").touched && ctx_r6.onGetStudent().at(studentIdx_r4).get("enroll_school_level_id").invalid);
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_14_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "span", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_14_ng_container_10_span_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "span", 32);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](2, 1, "other.menu_admission.candidate.add.external.student_profile.registration_batch_required"), " ");
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_14_ng_container_10_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](1, CustomStudentProfileFormComponent_ng_container_4_div_14_ng_container_10_span_1_Template, 3, 3, "span", 31);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var studentIdx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"](2).index;

          var ctx_r61 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r61.onGetStudent().at(studentIdx_r4).get("batch_id").errors["required"]);
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_14_Template(rf, ctx) {
        if (rf & 1) {
          var _r66 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "div", 25);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](1, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](2, "label", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](3, " Registration Batch ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](4, CustomStudentProfileFormComponent_ng_container_4_div_14_span_4_Template, 2, 0, "span", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](6, "label", 24);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](7, " Batch Registrasi ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](8, "skr-select-batch", 33);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵlistener"]("batchChanged", function CustomStudentProfileFormComponent_ng_container_4_div_14_Template_skr_select_batch_batchChanged_8_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵrestoreView"](_r66);

            var studentIdx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]().index;

            var ctx_r64 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]();

            return ctx_r64.onChangeBatch($event, studentIdx_r4);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](10, CustomStudentProfileFormComponent_ng_container_4_div_14_ng_container_10_Template, 2, 1, "ng-container", 29);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var studentIdx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]().index;

          var ctx_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r7.formSetting[0]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("setTimer", ctx_r7.onGetStudent().at(studentIdx_r4).get("timer").value)("batchId", ctx_r7.onGetStudent().at(studentIdx_r4).get("batch_id").value)("schoolLevelId", ctx_r7.onGetStudent().at(studentIdx_r4).get("enroll_school_level_id").value)("schoolLocationId", ctx_r7.onGetStudent().at(studentIdx_r4).get("enroll_school_location_id").value)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](9, 10, "other.menu_admission.test_schedule.add.all_registration_batch"))("status", "External")("isDisabled", true)("quotaReached", true);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r7.onGetStudent().at(studentIdx_r4).get("batch_id").touched && ctx_r7.onGetStudent().at(studentIdx_r4).get("batch_id").invalid);
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_15_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "span", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_15_ng_container_9_span_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "span", 32);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](2, 1, "other.menu_admission.candidate.add.external.student_profile.year_level_required"), " ");
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_15_ng_container_9_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](1, CustomStudentProfileFormComponent_ng_container_4_div_15_ng_container_9_span_1_Template, 3, 3, "span", 31);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var studentIdx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"](2).index;

          var ctx_r69 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r69.onGetStudent().at(studentIdx_r4).get("enroll_year_level_id").errors["required"]);
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_15_Template(rf, ctx) {
        if (rf & 1) {
          var _r74 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "div", 25);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](1, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](2, "label", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](3, " Year Level ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](4, CustomStudentProfileFormComponent_ng_container_4_div_15_span_4_Template, 2, 0, "span", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](6, "label", 24);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](7, " Tingkat Sekolah ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](8, "skr-select-year-level-filtered", 34);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵlistener"]("yearLevelChanged", function CustomStudentProfileFormComponent_ng_container_4_div_15_Template_skr_select_year_level_filtered_yearLevelChanged_8_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵrestoreView"](_r74);

            var studentIdx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]().index;

            var ctx_r72 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]();

            return ctx_r72.onChangeYearLevel(studentIdx_r4, $event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](9, CustomStudentProfileFormComponent_ng_container_4_div_15_ng_container_9_Template, 2, 1, "ng-container", 29);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var studentIdx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]().index;

          var ctx_r8 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r8.formSetting[1]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("setTimer", ctx_r8.onGetStudent().at(studentIdx_r4).get("timer").value)("isDisabled", true)("schoolLevelId", ctx_r8.onGetStudent().at(studentIdx_r4).get("enroll_school_level_id").value)("schoolLocationId", ctx_r8.onGetStudent().at(studentIdx_r4).get("enroll_school_location_id").value);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r8.onGetStudent().at(studentIdx_r4).get("enroll_year_level_id").touched && ctx_r8.onGetStudent().at(studentIdx_r4).get("enroll_year_level_id").invalid);
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_16_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "span", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_16_ng_container_10_span_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "span", 32);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](2, 1, "other.menu_admission.candidate.add.external.student_profile.origin_school_required"), " ");
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_16_ng_container_10_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](1, CustomStudentProfileFormComponent_ng_container_4_div_16_ng_container_10_span_1_Template, 3, 3, "span", 31);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var studentIdx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"](2).index;

          var ctx_r77 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r77.onGetStudent().at(studentIdx_r4).get("origin_school").errors["required"]);
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_16_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "div", 25);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](1, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](2, "label", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](3, " Origin School ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](4, CustomStudentProfileFormComponent_ng_container_4_div_16_span_4_Template, 2, 0, "span", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](6, "label", 24);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](7, " Sekolah Asal ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](8, "input", 35);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](10, CustomStudentProfileFormComponent_ng_container_4_div_16_ng_container_10_Template, 2, 1, "ng-container", 29);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var studentIdx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]().index;

          var ctx_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r9.formSetting[2]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](9, 3, "other.menu_admission.candidate.add.external.student_profile.input_origin_school"));

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r9.onGetStudent().at(studentIdx_r4).get("origin_school").touched && ctx_r9.onGetStudent().at(studentIdx_r4).get("origin_school").invalid);
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_nb_alert_25_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "nb-alert", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](1, " This section will not appear in the registration form because all fields are hidden. ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](2, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](3, "span", 24);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](4, "Bagian ini tidak akan muncul di formulir registrasi karena semua field disembunyikan.");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_27_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "span", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_27_ng_container_10_span_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "span", 32);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](2, 1, "other.menu_admission.candidate.add.external.student_profile.student_full_name_required"), " ");
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_27_ng_container_10_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](1, CustomStudentProfileFormComponent_ng_container_4_div_27_ng_container_10_span_1_Template, 3, 3, "span", 31);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var studentIdx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"](2).index;

          var ctx_r82 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r82.onGetStudent().at(studentIdx_r4).get("candidate_name").errors["required"]);
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_27_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "div", 25);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](1, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](2, "label", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](3, " Student Full Name ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](4, CustomStudentProfileFormComponent_ng_container_4_div_27_span_4_Template, 2, 0, "span", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](6, "label", 24);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](7, " Nama Lengkap Siswa ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](8, "input", 36);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](10, CustomStudentProfileFormComponent_ng_container_4_div_27_ng_container_10_Template, 2, 1, "ng-container", 29);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var studentIdx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]().index;

          var ctx_r11 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r11.formSetting[3]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](9, 3, "other.menu_admission.candidate.add.external.student_profile.input_student_full_name"));

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r11.onGetStudent().at(studentIdx_r4).get("candidate_name").touched && ctx_r11.onGetStudent().at(studentIdx_r4).get("candidate_name").invalid);
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_28_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "span", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_28_ng_container_10_span_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "span", 32);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](2, 1, "other.menu_admission.candidate.add.external.student_profile.gender_is_required"), " ");
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_28_ng_container_10_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](1, CustomStudentProfileFormComponent_ng_container_4_div_28_ng_container_10_span_1_Template, 3, 3, "span", 31);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var studentIdx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"](2).index;

          var ctx_r87 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r87.onGetStudent().at(studentIdx_r4).get("gender").errors["required"]);
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_28_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "div", 25);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](1, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](2, "label", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](3, " Gender ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](4, CustomStudentProfileFormComponent_ng_container_4_div_28_span_4_Template, 2, 0, "span", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](6, "label", 24);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](7, " Jenis Kelamin ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](8, "input", 37);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](10, CustomStudentProfileFormComponent_ng_container_4_div_28_ng_container_10_Template, 2, 1, "ng-container", 29);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var studentIdx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]().index;

          var ctx_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r12.formSetting[4]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](9, 3, "other.menu_admission.candidate.add.external.student_profile.select_gender"));

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r12.onGetStudent().at(studentIdx_r4).get("gender").touched && ctx_r12.onGetStudent().at(studentIdx_r4).get("gender").invalid);
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_29_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "span", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_29_ng_container_10_span_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "span", 32);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](2, 1, "other.menu_admission.candidate.add.external.student_profile.pob_required"), " ");
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_29_ng_container_10_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](1, CustomStudentProfileFormComponent_ng_container_4_div_29_ng_container_10_span_1_Template, 3, 3, "span", 31);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var studentIdx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"](2).index;

          var ctx_r92 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r92.onGetStudent().at(studentIdx_r4).get("place_of_birth").errors["required"]);
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_29_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "div", 25);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](1, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](2, "label", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](3, " Place of Birth ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](4, CustomStudentProfileFormComponent_ng_container_4_div_29_span_4_Template, 2, 0, "span", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](6, "label", 24);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](7, " Tempat Lahir ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](8, "input", 38);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](10, CustomStudentProfileFormComponent_ng_container_4_div_29_ng_container_10_Template, 2, 1, "ng-container", 29);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var studentIdx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]().index;

          var ctx_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r13.formSetting[5]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](9, 3, "other.menu_admission.candidate.add.external.parent_profile.input_pob"));

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r13.onGetStudent().at(studentIdx_r4).get("place_of_birth").touched && ctx_r13.onGetStudent().at(studentIdx_r4).get("place_of_birth").invalid);
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_30_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "span", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_30_ng_container_12_span_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "span", 32);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](2, 1, "other.menu_admission.candidate.add.external.student_profile.dob_required"), " ");
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_30_ng_container_12_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](1, CustomStudentProfileFormComponent_ng_container_4_div_30_ng_container_12_span_1_Template, 3, 3, "span", 31);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var studentIdx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"](2).index;

          var ctx_r98 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r98.onGetStudent().at(studentIdx_r4).get("date_of_birth").errors["required"]);
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_30_Template(rf, ctx) {
        if (rf & 1) {
          var _r104 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "div", 25);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](1, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](2, "label", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](3, " Date of Birth ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](4, CustomStudentProfileFormComponent_ng_container_4_div_30_span_4_Template, 2, 0, "span", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](6, "label", 24);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](7, " Tanggal Lahir ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](8, "input", 39);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵlistener"]("keydown", function CustomStudentProfileFormComponent_ng_container_4_div_30_Template_input_keydown_8_listener() {
            return false;
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](10, "nb-datepicker", 40, 41);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵlistener"]("dateChange", function CustomStudentProfileFormComponent_ng_container_4_div_30_Template_nb_datepicker_dateChange_10_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵrestoreView"](_r104);

            var studentIdx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]().index;

            var ctx_r102 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]();

            return ctx_r102.onCheckDateChange(studentIdx_r4, "date-of-birth", $event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](12, CustomStudentProfileFormComponent_ng_container_4_div_30_ng_container_12_Template, 2, 1, "ng-container", 29);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var _r97 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵreference"](11);

          var studentIdx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]().index;

          var ctx_r14 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r14.formSetting[6]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](9, 6, "other.menu_admission.candidate.add.external.parent_profile.input_dob"));

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("nbDatepicker", _r97)("value", ctx_r14.onGetStudent().at(studentIdx_r4).get("date_of_birth_label").value);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("date", ctx_r14.onGetStudent().at(studentIdx_r4).get("date_of_birth").value);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r14.onGetStudent().at(studentIdx_r4).get("date_of_birth").touched && ctx_r14.onGetStudent().at(studentIdx_r4).get("date_of_birth").invalid);
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_31_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "span", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_31_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "div", 25);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](1, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](2, "label", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](3, " BIRTH DATE CERTIFICATION NUMBER ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](4, CustomStudentProfileFormComponent_ng_container_4_div_31_span_4_Template, 2, 0, "span", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](6, "label", 24);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](7, " NOMOR REGISTRASI AKTA LAHIR ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](8, "input", 42);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r15 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r15.formSetting[7]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](9, 2, "other.menu_admission.candidate.add.external.student_profile.input_birth_date_certif_number"));
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_32_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "span", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_32_ng_container_10_span_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "span", 32);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](2, 1, "other.menu_admission.candidate.add.external.student_profile.religion_required"), " ");
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_32_ng_container_10_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](1, CustomStudentProfileFormComponent_ng_container_4_div_32_ng_container_10_span_1_Template, 3, 3, "span", 31);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var studentIdx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"](2).index;

          var ctx_r108 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r108.onGetStudent().at(studentIdx_r4).get("religion_id").errors["required"]);
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_32_Template(rf, ctx) {
        if (rf & 1) {
          var _r113 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "div", 25);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](1, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](2, "label", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](3, " Religion ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](4, CustomStudentProfileFormComponent_ng_container_4_div_32_span_4_Template, 2, 0, "span", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](6, "label", 24);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](7, " Agama ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](8, "skr-select-religion", 43);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵlistener"]("religionChanged", function CustomStudentProfileFormComponent_ng_container_4_div_32_Template_skr_select_religion_religionChanged_8_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵrestoreView"](_r113);

            var studentIdx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]().index;

            var ctx_r111 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]();

            return ctx_r111.onChangeReligion($event, studentIdx_r4);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](10, CustomStudentProfileFormComponent_ng_container_4_div_32_ng_container_10_Template, 2, 1, "ng-container", 29);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var studentIdx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]().index;

          var ctx_r16 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r16.formSetting[8]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("isDisabled", true)("setTimer", ctx_r16.onGetStudent().at(studentIdx_r4).get("timer").value)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](9, 5, "other.menu_admission.candidate.add.external.parent_profile.select_religion"));

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r16.onGetStudent().at(studentIdx_r4).get("religion_id").touched && ctx_r16.onGetStudent().at(studentIdx_r4).get("religion_id").invalid);
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_33_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "span", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_33_Template(rf, ctx) {
        if (rf & 1) {
          var _r118 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "div", 25);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](1, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](2, "label", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](3, " Nationality ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](4, CustomStudentProfileFormComponent_ng_container_4_div_33_span_4_Template, 2, 0, "span", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](6, "label", 24);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](7, " Kebangsaan ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](8, "skr-select-nationality", 44);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵlistener"]("nationalityChanged", function CustomStudentProfileFormComponent_ng_container_4_div_33_Template_skr_select_nationality_nationalityChanged_8_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵrestoreView"](_r118);

            var studentIdx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]().index;

            var ctx_r116 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]();

            return ctx_r116.onChangeNationality($event, studentIdx_r4);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var studentIdx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]().index;

          var ctx_r17 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r17.formSetting[9]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("isDisabled", true)("setTimer", ctx_r17.onGetStudent().at(studentIdx_r4).get("timer").value)("nationality_id", ctx_r17.onGetStudent().at(studentIdx_r4).get("nationality_id").value);
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_34_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "span", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_34_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "div", 25);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](1, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](2, "label", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](3, " Nationality ID ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](4, CustomStudentProfileFormComponent_ng_container_4_div_34_span_4_Template, 2, 0, "span", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](6, "label", 24);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](7, " Nomor Induk Kependudukan ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](8, "input", 45);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r18 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r18.formSetting[10]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](9, 2, "other.menu_admission.candidate.add.external.parent_profile.input_nationality_id"));
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_35_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "span", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_35_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "div", 25);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](1, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](2, "label", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](3, " Passport Number ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](4, CustomStudentProfileFormComponent_ng_container_4_div_35_span_4_Template, 2, 0, "span", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](6, "label", 24);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](7, " Nomor Paspor ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](8, "input", 46);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r19 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r19.formSetting[11]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](9, 2, "other.menu_admission.candidate.add.external.parent_profile.input_passport_number"));
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_36_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "span", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_36_Template(rf, ctx) {
        if (rf & 1) {
          var _r127 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "div", 25);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](1, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](2, "label", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](3, " Passport Expiry Date ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](4, CustomStudentProfileFormComponent_ng_container_4_div_36_span_4_Template, 2, 0, "span", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](6, "label", 24);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](7, " Tanggal Masa Paspor Berakhir ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](8, "input", 47);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵlistener"]("keydown", function CustomStudentProfileFormComponent_ng_container_4_div_36_Template_input_keydown_8_listener() {
            return false;
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](10, "nb-datepicker", 40, 48);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵlistener"]("dateChange", function CustomStudentProfileFormComponent_ng_container_4_div_36_Template_nb_datepicker_dateChange_10_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵrestoreView"](_r127);

            var studentIdx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]().index;

            var ctx_r125 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]();

            return ctx_r125.onCheckDateChange(studentIdx_r4, "passport_expiry_date", $event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var _r123 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵreference"](11);

          var studentIdx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]().index;

          var ctx_r20 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r20.formSetting[12]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](9, 5, "other.menu_admission.candidate.add.external.parent_profile.input_passport_expiry_date"));

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("nbDatepicker", _r123)("value", ctx_r20.onGetStudent().at(studentIdx_r4).get("passport_expiry_date_label").value);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("date", ctx_r20.onGetStudent().at(studentIdx_r4).get("passport_expiry_date").value);
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_37_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "span", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_37_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "div", 25);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](1, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](2, "label", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](3, " Living with ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](4, CustomStudentProfileFormComponent_ng_container_4_div_37_span_4_Template, 2, 0, "span", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](6, "label", 24);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](7, " Tinggal bersama dengan ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](8, "input", 37);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r21 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r21.formSetting[13]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](9, 2, "other.menu_admission.candidate.add.external.student_profile.select_living_with"));
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_38_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "span", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_38_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "div", 25);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](1, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](2, "label", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](3, " Child Status ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](4, CustomStudentProfileFormComponent_ng_container_4_div_38_span_4_Template, 2, 0, "span", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](6, "label", 24);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](7, " Status Anak ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](8, "input", 37);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r22 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r22.formSetting[14]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](9, 2, "other.menu_admission.candidate.add.external.student_profile.input_child_status"));
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_39_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "span", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_39_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "div", 25);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](1, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](2, "label", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](3, " Child Order ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](4, CustomStudentProfileFormComponent_ng_container_4_div_39_span_4_Template, 2, 0, "span", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](6, "label", 24);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](7, " Anak Ke ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](8, "input", 49);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r23 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r23.formSetting[15]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](9, 2, "other.menu_admission.candidate.add.external.student_profile.input_child_order"));
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_40_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "span", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_40_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "div", 25);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](1, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](2, "label", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](3, " FROM NUMBER OF CHILD ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](4, CustomStudentProfileFormComponent_ng_container_4_div_40_span_4_Template, 2, 0, "span", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](6, "label", 24);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](7, " JUMLAH BERSAUDARA ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](8, "input", 50);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r24 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r24.formSetting[16]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](9, 2, "other.menu_admission.candidate.add.external.student_profile.input_from_number_of_child"));
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_41_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "span", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_41_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "div", 25);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](1, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](2, "label", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](3, " TRANSPORT TO SCHOOL ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](4, CustomStudentProfileFormComponent_ng_container_4_div_41_span_4_Template, 2, 0, "span", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](6, "label", 24);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](7, " TRANSPORTASI KE SEKOLAH ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](8, "input", 37);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r25 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r25.formSetting[17]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](9, 2, "other.menu_admission.candidate.add.external.student_profile.select_transport_to_school"));
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_42_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "span", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_42_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "div", 25);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](1, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](2, "label", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](3, " DISTANCE TO SCHOOL ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](4, CustomStudentProfileFormComponent_ng_container_4_div_42_span_4_Template, 2, 0, "span", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](6, "label", 24);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](7, " JARAK KE SEKOLAH ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](8, "nb-form-field");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](9, "input", 51);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](10, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](11, "input", 52);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r26 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r26.formSetting[18]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](10, 2, "other.menu_admission.candidate.add.external.student_profile.input_distance_to_school"));
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_43_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "span", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_43_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "div", 25);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](1, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](2, "label", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](3, " ESTIMATED TIME TO SCHOOL ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](4, CustomStudentProfileFormComponent_ng_container_4_div_43_span_4_Template, 2, 0, "span", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](6, "label", 24);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](7, " PERKIRAAN WAKTU KE SEKOLAH ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](8, "nb-form-field");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](9, "input", 53);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](10, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](11, "input", 54);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r27 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r27.formSetting[19]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](10, 2, "other.menu_admission.candidate.add.external.student_profile.input_estimated_time_to_school"));
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_44_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "span", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_44_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "div", 25);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](1, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](2, "label", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](3, " Special Conditions ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](4, CustomStudentProfileFormComponent_ng_container_4_div_44_span_4_Template, 2, 0, "span", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](6, "label", 24);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](7, " Berkebutuhan Khusus ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](8, "input", 37);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r28 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r28.formSetting[20]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](9, 2, "other.menu_admission.candidate.add.external.student_profile.select_special_conditions"));
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_nb_alert_53_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "nb-alert", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](1, " This section will not appear in the registration form because all fields are hidden. ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](2, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](3, "span", 24);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](4, "Bagian ini tidak akan muncul di formulir registrasi karena semua field disembunyikan.");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_55_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "span", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_55_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "div", 25);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](1, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](2, "label", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](3, " KKS (KARTU KELUARGA SEJAHTERA) NUMBER ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](4, CustomStudentProfileFormComponent_ng_container_4_div_55_span_4_Template, 2, 0, "span", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](6, "label", 24);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](7, " NOMOR KKS (KARTU KELUARGA SEJAHTERA) ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](8, "input", 55);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r30 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r30.formSetting[21]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](9, 2, "other.menu_admission.candidate.add.external.student_profile.input_kks"));
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_56_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "span", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_56_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "div", 25);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](1, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](2, "label", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](3, " KPS (KARTU PERLINDUNGAN SOSIAL) / PKH (PROGRAM KELUARGA HARAPAN) RECEIVER ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](4, CustomStudentProfileFormComponent_ng_container_4_div_56_span_4_Template, 2, 0, "span", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](6, "label", 24);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](7, " PENERIMA KPS (KARTU PERLINDUNGAN SOSIAL) / PKH (PROGRAM KELUARGA HARAPAN) ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](8, "input", 37);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r31 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r31.formSetting[22]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](9, 2, "other.menu_admission.candidate.add.external.student_profile.select_kps_pkh_receiver"));
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_57_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "span", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_57_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "div", 25);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](1, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](2, "label", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](3, " KPS (KARTU PERLINDUNGAN SOSIAL) / PKH (PROGRAM KELUARGA HARAPAN) NUMBER ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](4, CustomStudentProfileFormComponent_ng_container_4_div_57_span_4_Template, 2, 0, "span", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](6, "label", 24);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](7, " NOMOR KPS (KARTU PERLINDUNGAN SOSIAL) / PKH (PROGRAM KELUARGA HARAPAN) ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](8, "input", 56);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r32 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r32.formSetting[23]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](9, 2, "other.menu_admission.candidate.add.external.student_profile.input_kps_pkh_number"));
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_58_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "span", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_58_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "div", 25);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](1, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](2, "label", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](3, " KIP (KARTU INDONESIA PINTAR) RECEIVER ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](4, CustomStudentProfileFormComponent_ng_container_4_div_58_span_4_Template, 2, 0, "span", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](6, "label", 24);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](7, " PENERIMA KIP (KARTU INDONESIA PINTAR) ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](8, "input", 37);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r33 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r33.formSetting[24]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](9, 2, "other.menu_admission.candidate.add.external.student_profile.select_kip_receiver"));
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_59_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "span", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_59_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "div", 25);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](1, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](2, "label", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](3, " KIP (KARTU INDONESIA PINTAR) NUMBER ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](4, CustomStudentProfileFormComponent_ng_container_4_div_59_span_4_Template, 2, 0, "span", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](6, "label", 24);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](7, " NOMOR KIP (KARTU INDONESIA PINTAR) ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](8, "input", 57);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r34 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r34.formSetting[25]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](9, 2, "other.menu_admission.candidate.add.external.student_profile.input_kip_number"));
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_60_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "span", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_60_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "div", 25);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](1, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](2, "label", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](3, " KIP (KARTU INDONESIA PINTAR) HOLDER NAME ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](4, CustomStudentProfileFormComponent_ng_container_4_div_60_span_4_Template, 2, 0, "span", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](6, "label", 24);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](7, " NAMA PEMEGANG KIP (KARTU INDONESIA PINTAR) ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](8, "input", 58);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r35 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r35.formSetting[26]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](9, 2, "other.menu_admission.candidate.add.external.student_profile.input_kip_holder_name"));
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_nb_alert_69_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "nb-alert", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](1, " This section will not appear in the registration form because all fields are hidden. ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](2, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](3, "span", 24);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](4, "Bagian ini tidak akan muncul di formulir registrasi karena semua field disembunyikan.");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_71_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "span", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_71_ng_container_10_span_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "span", 32);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](1, " Phone Number is invalid! ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_71_ng_container_10_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](1, CustomStudentProfileFormComponent_ng_container_4_div_71_ng_container_10_span_1_Template, 2, 0, "span", 31);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var studentIdx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"](2).index;

          var ctx_r144 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r144.onGetStudent().at(studentIdx_r4).get("phone_number").errors["pattern"]);
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_71_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "div", 25);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](1, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](2, "label", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](3, " Home Phone Number ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](4, CustomStudentProfileFormComponent_ng_container_4_div_71_span_4_Template, 2, 0, "span", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](6, "label", 24);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](7, " Nomor Telepon Rumah ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](8, "input", 59);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](10, CustomStudentProfileFormComponent_ng_container_4_div_71_ng_container_10_Template, 2, 1, "ng-container", 29);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var studentIdx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]().index;

          var ctx_r37 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r37.formSetting[27]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](9, 3, "other.menu_admission.candidate.add.external.parent_profile.input_home_phone_number"));

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r37.onGetStudent().at(studentIdx_r4).get("phone_number").invalid && ctx_r37.onGetStudent().at(studentIdx_r4).get("phone_number").touched);
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_72_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "span", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_72_ng_container_10_span_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "span", 32);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](1, " Phone Number is invalid! ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_72_ng_container_10_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](1, CustomStudentProfileFormComponent_ng_container_4_div_72_ng_container_10_span_1_Template, 2, 0, "span", 31);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var studentIdx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"](2).index;

          var ctx_r149 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r149.onGetStudent().at(studentIdx_r4).get("cellular_number").errors["pattern"]);
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_72_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "div", 25);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](1, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](2, "label", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](3, " Cellular Number ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](4, CustomStudentProfileFormComponent_ng_container_4_div_72_span_4_Template, 2, 0, "span", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](6, "label", 24);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](7, " Nomor Handphone ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](8, "input", 60);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](10, CustomStudentProfileFormComponent_ng_container_4_div_72_ng_container_10_Template, 2, 1, "ng-container", 29);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var studentIdx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]().index;

          var ctx_r38 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r38.formSetting[28]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](9, 3, "other.menu_admission.candidate.add.external.parent_profile.input_cellular_number"));

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r38.onGetStudent().at(studentIdx_r4).get("cellular_number").invalid && ctx_r38.onGetStudent().at(studentIdx_r4).get("cellular_number").touched);
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_nb_alert_81_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "nb-alert", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](1, " This section will not appear in the registration form because all fields are hidden. ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](2, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](3, "span", 24);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](4, "Bagian ini tidak akan muncul di formulir registrasi karena semua field disembunyikan.");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_83_Template(rf, ctx) {
        if (rf & 1) {
          var _r154 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "div", 61);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](1, "nb-checkbox", 62);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵlistener"]("checkedChange", function CustomStudentProfileFormComponent_ng_container_4_div_83_Template_nb_checkbox_checkedChange_1_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵrestoreView"](_r154);

            var ctx_r153 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"](2);

            return ctx_r153.checkSameAddress($event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](2, " Set this address information same as parent address ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](3, "div", 63);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](4, " Tetapkan informasi alamat yang sama dengan orang tua ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r40 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("checked", ctx_r40.sameAddress);
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_84_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "span", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_84_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "div", 25);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](1, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](2, "label", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](3, " Full Address ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](4, CustomStudentProfileFormComponent_ng_container_4_div_84_span_4_Template, 2, 0, "span", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](6, "label", 24);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](7, " Alamat Lengkap ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](8, "textarea", 64);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r41 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r41.formSetting[29]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](9, 2, "other.menu_admission.candidate.add.external.parent_profile.input_full_address"));
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_85_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "span", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_85_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "div", 25);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](1, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](2, "label", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](3, " NEIGHBOURHOOD NUMBER ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](4, CustomStudentProfileFormComponent_ng_container_4_div_85_span_4_Template, 2, 0, "span", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](6, "label", 24);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](7, " NOMOR RUKUN TETANGGA ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](8, "input", 65);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r42 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r42.formSetting[30]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](9, 2, "other.menu_admission.candidate.add.external.student_profile.input_neighbourhood_number"));
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_86_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "span", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_86_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "div", 25);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](1, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](2, "label", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](3, " HAMLET NUMBER ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](4, CustomStudentProfileFormComponent_ng_container_4_div_86_span_4_Template, 2, 0, "span", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](6, "label", 24);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](7, " NO RUKUN WARGA ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](8, "input", 66);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r43 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r43.formSetting[31]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](9, 2, "other.menu_admission.candidate.add.external.student_profile.input_hamlet_number"));
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_87_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "span", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_87_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "div", 25);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](1, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](2, "label", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](3, " Province ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](4, CustomStudentProfileFormComponent_ng_container_4_div_87_span_4_Template, 2, 0, "span", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](6, "label", 24);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](7, " Provinsi ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](8, "skr-select-province", 67);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r44 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r44.formSetting[32]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("isDisabled", true);
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_88_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "span", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_88_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "div", 25);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](1, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](2, "label", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](3, " Regency ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](4, CustomStudentProfileFormComponent_ng_container_4_div_88_span_4_Template, 2, 0, "span", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](6, "label", 24);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](7, " Kabupaten/Kota ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](8, "skr-select-regency", 67);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r45 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r45.formSetting[33]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("isDisabled", true);
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_89_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "span", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_89_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "div", 25);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](1, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](2, "label", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](3, " Village ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](4, CustomStudentProfileFormComponent_ng_container_4_div_89_span_4_Template, 2, 0, "span", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](6, "label", 24);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](7, " Kelurahan ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](8, "input", 68);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r46 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r46.formSetting[34]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](9, 2, "other.menu_admission.candidate.add.external.parent_profile.input_village"));
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_90_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "span", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_90_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "div", 25);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](1, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](2, "label", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](3, " Sub District ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](4, CustomStudentProfileFormComponent_ng_container_4_div_90_span_4_Template, 2, 0, "span", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](6, "label", 24);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](7, " Kecamatan ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](8, "input", 69);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r47 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r47.formSetting[35]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](9, 2, "other.menu_admission.candidate.add.external.parent_profile.input_sub_district"));
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_91_span_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "span", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_91_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "div", 25);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](1, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](2, "label", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](3, " Postal Code ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](4, CustomStudentProfileFormComponent_ng_container_4_div_91_span_4_Template, 2, 0, "span", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](6, "label", 24);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](7, " Kode Pos ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](8, "input", 70);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r48 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r48.formSetting[36]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](9, 2, "other.menu_admission.candidate.add.external.parent_profile.input_postal_code"));
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_nb_accordion_item_92_div_9_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "div", 25);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](1, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](2, "label", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](4, "input", 37);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var question_r164 = ctx.$implicit;

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtextInterpolate1"](" ", question_r164.question, " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpropertyInterpolate1"]("placeholder", "Input ", question_r164.question, "");
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_nb_accordion_item_92_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "nb-accordion-item", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](1, "nb-accordion-item-header");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](2, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](3, "strong");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](4, "Additional Information");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](5, "span", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](6, "Informasi Tambahan");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](7, "nb-accordion-item-body");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](8, "div", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](9, CustomStudentProfileFormComponent_ng_container_4_nb_accordion_item_92_div_9_Template, 5, 2, "div", 71);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r49 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](9);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngForOf", ctx_r49.customQuestion);
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_96_Template(rf, ctx) {
        if (rf & 1) {
          var _r169 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "div", 72);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](1, "div", 73);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](2, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](3, "label", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](6, "label", 24);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](7);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](8, "div", 74);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](9, "nb-toggle", 75);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵlistener"]("checkedChange", function CustomStudentProfileFormComponent_ng_container_4_div_96_Template_nb_toggle_checkedChange_9_listener($event) {
            var restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵrestoreView"](_r169);

            var index_r167 = restoredCtx.index;

            var ctx_r168 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"](2);

            return ctx_r168.onToggleFormArray($event, index_r167, "toggle");
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](10);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](11, "div", 74);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](12, "nb-toggle", 75);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵlistener"]("checkedChange", function CustomStudentProfileFormComponent_ng_container_4_div_96_Template_nb_toggle_checkedChange_12_listener($event) {
            var restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵrestoreView"](_r169);

            var index_r167 = restoredCtx.index;

            var ctx_r170 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"](2);

            return ctx_r170.onToggleFormArray($event, index_r167, "required");
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](13);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var form_r166 = ctx.$implicit;
          var index_r167 = ctx.index;

          var ctx_r50 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtextInterpolate1"](" ", form_r166.english, " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtextInterpolate"](form_r166.indo);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("disabled", ctx_r50.formSetting[index_r167]["force"])("checked", ctx_r50.formSetting[index_r167]["toggle"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtextInterpolate1"]("", ctx_r50.formSetting[index_r167]["toggle"] ? "Shown" : "Hidden", " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("disabled", !ctx_r50.formSetting[index_r167]["toggle"] || ctx_r50.formSetting[index_r167]["force"])("checked", ctx_r50.formSetting[index_r167]["required"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtextInterpolate1"]("", ctx_r50.formSetting[index_r167]["required"] ? "Required" : "Not Required", " ");
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_div_98_Template(rf, ctx) {
        if (rf & 1) {
          var _r174 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "div", 76);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](1, "div", 77);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](2, "div", 78);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](3, "skr-select-additional-category", 79);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵlistener"]("additionalCategoryChanged", function CustomStudentProfileFormComponent_ng_container_4_div_98_Template_skr_select_additional_category_additionalCategoryChanged_3_listener($event) {
            var restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵrestoreView"](_r174);

            var index_r172 = restoredCtx.index;

            var ctx_r173 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"](2);

            return ctx_r173.onChangeCategory($event, index_r172);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](4, "div", 80);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](5, "button", 81);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵlistener"]("click", function CustomStudentProfileFormComponent_ng_container_4_div_98_Template_button_click_5_listener() {
            var restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵrestoreView"](_r174);

            var index_r172 = restoredCtx.index;

            var ctx_r175 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"](2);

            return ctx_r175.onClickRemoveCustomQuestion(index_r172);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](6, " Delete ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var question_r171 = ctx.$implicit;

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("additional_category_id", question_r171.additional_category_id);
        }
      }

      function CustomStudentProfileFormComponent_ng_container_4_Template(rf, ctx) {
        if (rf & 1) {
          var _r177 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](1, "div", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](2, "nb-accordion", 8);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](3, "nb-accordion-item", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](4, "nb-accordion-item-header");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](5, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](6, "strong");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](7, "Registration Information");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](8, "span", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](9, "Informasi Pendaftaran");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](10, "nb-accordion-item-body");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](11, CustomStudentProfileFormComponent_ng_container_4_nb_alert_11_Template, 5, 0, "nb-alert", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](12, "div", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](13, CustomStudentProfileFormComponent_ng_container_4_div_13_Template, 10, 6, "div", 14);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](14, CustomStudentProfileFormComponent_ng_container_4_div_14_Template, 11, 12, "div", 14);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](15, CustomStudentProfileFormComponent_ng_container_4_div_15_Template, 10, 6, "div", 14);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](16, CustomStudentProfileFormComponent_ng_container_4_div_16_Template, 11, 5, "div", 14);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](17, "nb-accordion-item", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](18, "nb-accordion-item-header");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](19, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](20, "strong");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](21, "Student Personal Information");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](22, "span", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](23, "Informasi Pribadi Siswa");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](24, "nb-accordion-item-body");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](25, CustomStudentProfileFormComponent_ng_container_4_nb_alert_25_Template, 5, 0, "nb-alert", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](26, "div", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](27, CustomStudentProfileFormComponent_ng_container_4_div_27_Template, 11, 5, "div", 14);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](28, CustomStudentProfileFormComponent_ng_container_4_div_28_Template, 11, 5, "div", 14);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](29, CustomStudentProfileFormComponent_ng_container_4_div_29_Template, 11, 5, "div", 14);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](30, CustomStudentProfileFormComponent_ng_container_4_div_30_Template, 13, 8, "div", 14);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](31, CustomStudentProfileFormComponent_ng_container_4_div_31_Template, 10, 4, "div", 14);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](32, CustomStudentProfileFormComponent_ng_container_4_div_32_Template, 11, 7, "div", 14);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](33, CustomStudentProfileFormComponent_ng_container_4_div_33_Template, 9, 4, "div", 14);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](34, CustomStudentProfileFormComponent_ng_container_4_div_34_Template, 10, 4, "div", 14);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](35, CustomStudentProfileFormComponent_ng_container_4_div_35_Template, 10, 4, "div", 14);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](36, CustomStudentProfileFormComponent_ng_container_4_div_36_Template, 12, 7, "div", 14);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](37, CustomStudentProfileFormComponent_ng_container_4_div_37_Template, 10, 4, "div", 14);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](38, CustomStudentProfileFormComponent_ng_container_4_div_38_Template, 10, 4, "div", 14);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](39, CustomStudentProfileFormComponent_ng_container_4_div_39_Template, 10, 4, "div", 14);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](40, CustomStudentProfileFormComponent_ng_container_4_div_40_Template, 10, 4, "div", 14);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](41, CustomStudentProfileFormComponent_ng_container_4_div_41_Template, 10, 4, "div", 14);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](42, CustomStudentProfileFormComponent_ng_container_4_div_42_Template, 12, 4, "div", 14);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](43, CustomStudentProfileFormComponent_ng_container_4_div_43_Template, 12, 4, "div", 14);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](44, CustomStudentProfileFormComponent_ng_container_4_div_44_Template, 10, 4, "div", 14);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](45, "nb-accordion-item", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](46, "nb-accordion-item-header");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](47, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](48, "strong");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](49, "Student Financial Assistance");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](50, "span", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](51, "Bantuan Keuangan Siswa");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](52, "nb-accordion-item-body");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](53, CustomStudentProfileFormComponent_ng_container_4_nb_alert_53_Template, 5, 0, "nb-alert", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](54, "div", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](55, CustomStudentProfileFormComponent_ng_container_4_div_55_Template, 10, 4, "div", 14);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](56, CustomStudentProfileFormComponent_ng_container_4_div_56_Template, 10, 4, "div", 14);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](57, CustomStudentProfileFormComponent_ng_container_4_div_57_Template, 10, 4, "div", 14);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](58, CustomStudentProfileFormComponent_ng_container_4_div_58_Template, 10, 4, "div", 14);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](59, CustomStudentProfileFormComponent_ng_container_4_div_59_Template, 10, 4, "div", 14);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](60, CustomStudentProfileFormComponent_ng_container_4_div_60_Template, 10, 4, "div", 14);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](61, "nb-accordion-item", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](62, "nb-accordion-item-header");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](63, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](64, "strong");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](65, "Student Contact Information");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](66, "span", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](67, "Informasi Kontak Siswa");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](68, "nb-accordion-item-body");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](69, CustomStudentProfileFormComponent_ng_container_4_nb_alert_69_Template, 5, 0, "nb-alert", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](70, "div", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](71, CustomStudentProfileFormComponent_ng_container_4_div_71_Template, 11, 5, "div", 14);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](72, CustomStudentProfileFormComponent_ng_container_4_div_72_Template, 11, 5, "div", 14);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](73, "nb-accordion-item", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](74, "nb-accordion-item-header");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](75, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](76, "strong");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](77, "Student Address Information");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](78, "span", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](79, "Informasi Alamat Siswa");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](80, "nb-accordion-item-body");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](81, CustomStudentProfileFormComponent_ng_container_4_nb_alert_81_Template, 5, 0, "nb-alert", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](82, "div", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](83, CustomStudentProfileFormComponent_ng_container_4_div_83_Template, 5, 1, "div", 16);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](84, CustomStudentProfileFormComponent_ng_container_4_div_84_Template, 10, 4, "div", 14);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](85, CustomStudentProfileFormComponent_ng_container_4_div_85_Template, 10, 4, "div", 14);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](86, CustomStudentProfileFormComponent_ng_container_4_div_86_Template, 10, 4, "div", 14);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](87, CustomStudentProfileFormComponent_ng_container_4_div_87_Template, 9, 2, "div", 14);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](88, CustomStudentProfileFormComponent_ng_container_4_div_88_Template, 9, 2, "div", 14);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](89, CustomStudentProfileFormComponent_ng_container_4_div_89_Template, 10, 4, "div", 14);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](90, CustomStudentProfileFormComponent_ng_container_4_div_90_Template, 10, 4, "div", 14);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](91, CustomStudentProfileFormComponent_ng_container_4_div_91_Template, 10, 4, "div", 14);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](92, CustomStudentProfileFormComponent_ng_container_4_nb_accordion_item_92_Template, 10, 1, "nb-accordion-item", 17);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](93, "div", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](94, "nb-card");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](95, "nb-card-body");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](96, CustomStudentProfileFormComponent_ng_container_4_div_96_Template, 14, 8, "div", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](97, "hr");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](98, CustomStudentProfileFormComponent_ng_container_4_div_98_Template, 7, 1, "div", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](99, "div", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](100, "button", 22);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵlistener"]("click", function CustomStudentProfileFormComponent_ng_container_4_Template_button_click_100_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵrestoreView"](_r177);

            var ctx_r176 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]();

            return ctx_r176.onClickAddCustomQuestion();
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](101, "Add Custom Question");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var studentIdx_r4 = ctx.index;

          var ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("formGroupName", studentIdx_r4);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("expanded", true);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](8);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r0.isSectionAllHidden(0, 2));

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r0.formSetting[0]["toggle"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r0.formSetting[0]["toggle"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r0.formSetting[1]["toggle"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r0.formSetting[2]["toggle"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("expanded", true);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](8);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r0.isSectionAllHidden(3, 20));

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r0.formSetting[3]["toggle"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r0.formSetting[4]["toggle"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r0.formSetting[5]["toggle"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r0.formSetting[6]["toggle"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r0.formSetting[7]["toggle"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r0.formSetting[8]["toggle"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r0.formSetting[9]["toggle"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r0.formSetting[10]["toggle"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r0.formSetting[11]["toggle"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r0.formSetting[12]["toggle"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r0.formSetting[13]["toggle"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r0.formSetting[14]["toggle"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r0.formSetting[15]["toggle"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r0.formSetting[16]["toggle"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r0.formSetting[17]["toggle"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r0.formSetting[18]["toggle"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r0.formSetting[19]["toggle"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r0.formSetting[20]["toggle"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](9);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r0.isSectionAllHidden(21, 26));

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r0.formSetting[21]["toggle"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r0.formSetting[22]["toggle"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r0.formSetting[23]["toggle"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r0.formSetting[24]["toggle"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r0.formSetting[25]["toggle"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r0.formSetting[26]["toggle"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](9);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r0.isSectionAllHidden(27, 28));

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r0.formSetting[27]["toggle"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r0.formSetting[28]["toggle"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](9);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r0.isSectionAllHidden(29, 36));

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r0.formSetting[29]["toggle"] || ctx_r0.formSetting[30]["toggle"] || ctx_r0.formSetting[31]["toggle"] || ctx_r0.formSetting[32]["toggle"] || ctx_r0.formSetting[33]["toggle"] || ctx_r0.formSetting[34]["toggle"] || ctx_r0.formSetting[35]["toggle"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r0.formSetting[29]["toggle"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r0.formSetting[30]["toggle"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r0.formSetting[31]["toggle"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r0.formSetting[32]["toggle"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r0.formSetting[33]["toggle"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r0.formSetting[34]["toggle"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r0.formSetting[35]["toggle"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r0.formSetting[36]["toggle"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r0.customQuestion && ctx_r0.customQuestion.length > 0);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵclassProp"]("d-none", studentIdx_r4 !== ctx_r0.currentStudentIndex);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngForOf", ctx_r0.formSetting);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngForOf", ctx_r0.customQuestion);
        }
      }

      function CustomStudentProfileFormComponent_div_5_button_2_Template(rf, ctx) {
        if (rf & 1) {
          var _r181 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "button", 88);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵlistener"]("click", function CustomStudentProfileFormComponent_div_5_button_2_Template_button_click_0_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵrestoreView"](_r181);

            var ctx_r180 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"](2);

            return ctx_r180.onPrevStudent();
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](1, " \xAB Previous Student / Siswa Sebelumnya ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }
      }

      function CustomStudentProfileFormComponent_div_5_button_7_Template(rf, ctx) {
        if (rf & 1) {
          var _r183 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "button", 88);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵlistener"]("click", function CustomStudentProfileFormComponent_div_5_button_7_Template_button_click_0_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵrestoreView"](_r183);

            var ctx_r182 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"](2);

            return ctx_r182.onNextStudent();
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](1, " Next Student / Siswa Selanjutnya \xBB ");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }
      }

      function CustomStudentProfileFormComponent_div_5_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "div", 82);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](1, "div", 83);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](2, CustomStudentProfileFormComponent_div_5_button_2_Template, 2, 0, "button", 84);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](3, "div", 85);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](4, "span", 86);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](6, "div", 87);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](7, CustomStudentProfileFormComponent_div_5_button_7_Template, 2, 0, "button", 84);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r1.currentStudentIndex > 0);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtextInterpolate2"]("Student ", ctx_r1.currentStudentIndex + 1, " / ", ctx_r1.onGetStudent().length, "");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx_r1.currentStudentIndex < ctx_r1.onGetStudent().length - 1);
        }
      }

      function CustomStudentProfileFormComponent_button_11_Template(rf, ctx) {
        if (rf & 1) {
          var _r185 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "button", 89);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵlistener"]("click", function CustomStudentProfileFormComponent_button_11_Template_button_click_0_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵrestoreView"](_r185);

            var ctx_r184 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]();

            return ctx_r184.onClickNext();
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("nbSpinner", ctx_r2.loading.submit);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](2, 2, "other.menu_admission.candidate.add.external.parent_profile.next_step"), " ");
        }
      }

      var _CustomStudentProfileFormComponent = /*#__PURE__*/function () {
        function _CustomStudentProfileFormComponent(toastr, ref, router, route, localStorageService, admissionService, authService) {
          _classCallCheck(this, _CustomStudentProfileFormComponent);

          this.toastr = toastr;
          this.ref = ref;
          this.router = router;
          this.route = route;
          this.localStorageService = localStorageService;
          this.admissionService = admissionService;
          this.authService = authService;
          this.registrationForm = null;
          this.totalChildren = null;
          this.studentsForm = [];
          this.onNext = new _angular_core__WEBPACK_IMPORTED_MODULE_16__.EventEmitter();
          this.onPrev = new _angular_core__WEBPACK_IMPORTED_MODULE_16__.EventEmitter();
          this.formSetting = [{
            english: 'School Destination',
            indo: 'Sekolah Tujuan',
            toggle: true,
            required: true,
            force: true
          }, {
            english: 'Year Level',
            indo: ' Tingkat Sekolah',
            toggle: true,
            required: true,
            force: true
          }, {
            english: 'Origin School',
            indo: 'Sekolah Asal',
            toggle: true,
            required: true,
            force: true
          }, {
            english: 'Student Full Name',
            indo: 'Nama Lengkap Siswa',
            toggle: true,
            required: true,
            force: true
          }, {
            english: 'Gender',
            indo: 'Jenis Kelamin',
            toggle: true,
            required: true,
            force: true
          }, {
            english: 'Place of Birth',
            indo: 'Tempat Lahir',
            toggle: true,
            required: true,
            force: true
          }, {
            english: 'Date of Birth',
            indo: 'Tanggal Lahir',
            toggle: true,
            required: true,
            force: true
          }, {
            english: 'BIRTH DATE CERTIFICATION NUMBER',
            indo: 'NOMOR REGISTRASI AKTA LAHIR',
            toggle: true,
            required: false
          }, {
            english: 'Religion',
            indo: 'Agama',
            toggle: true,
            required: true,
            force: true
          }, {
            english: 'Nationality',
            indo: 'Kebanggasan',
            toggle: true,
            required: false
          }, {
            english: 'Nationality ID',
            indo: 'Nomor Induk Kependudukan',
            toggle: true,
            required: false
          }, {
            english: 'Passport Number',
            indo: 'Nomor Passport',
            toggle: true,
            required: false
          }, {
            english: 'Passport Expiry Date',
            indo: 'Tanggal Kadaluwarsa Passport',
            toggle: true,
            required: false
          }, {
            english: 'Living with',
            indo: 'Tinggal bersama dengan',
            toggle: true,
            required: false
          }, {
            english: 'Child Status',
            indo: 'Status Anak',
            toggle: true,
            required: false
          }, {
            english: 'Child Order',
            indo: 'Anak Ke',
            toggle: true,
            required: false
          }, {
            english: 'FROM NUMBER OF CHILD',
            indo: 'JUMLAH BERSAUDARA',
            toggle: true,
            required: false
          }, {
            english: 'TRANSPORT TO SCHOOL',
            indo: 'TRANSPORTASI KE SEKOLAH',
            toggle: true,
            required: false
          }, {
            english: 'DISTANCE TO SCHOOL',
            indo: 'JARAK KE SEKOLAH',
            toggle: true,
            required: false
          }, {
            english: 'ESTIMATED TIME TO SCHOOL',
            indo: 'PERKIRAAN WAKTU KE SEKOLAH',
            toggle: true,
            required: false
          }, {
            english: 'Special Conditions',
            indo: 'Berkebutuhan Khusus',
            toggle: true,
            required: false
          }, {
            english: 'KKS (KARTU KELUARGA SEJAHTERA) NUMBER',
            indo: 'NOMOR KKS (KARTU KELUARGA SEJAHTERA)',
            toggle: true,
            required: false
          }, {
            english: 'KPS (KARTU PERLINDUNGAN SOSIAL) / PKH (PROGRAM KELUARGA HARAPAN) RECEIVER',
            indo: 'PENERIMA KPS (KARTU PERLINDUNGAN SOSIAL) / PKH (PROGRAM KELUARGA HARAPAN)',
            toggle: true,
            required: false
          }, {
            english: 'KPS (KARTU PERLINDUNGAN SOSIAL) / PKH (PROGRAM KELUARGA HARAPAN) NUMBER',
            indo: 'NOMOR KPS (KARTU PERLINDUNGAN SOSIAL) / PKH (PROGRAM KELUARGA HARAPAN)',
            toggle: true,
            required: false
          }, {
            english: 'KIP (KARTU INDONESIA PINTAR) RECEIVER',
            indo: 'PENERIMA KIP (KARTU INDONESIA PINTAR)',
            toggle: true,
            required: false
          }, {
            english: 'KIP (KARTU INDONESIA PINTAR) NUMBER',
            indo: 'KIP (KARTU INDONESIA PINTAR) NUMBER',
            toggle: true,
            required: false
          }, {
            english: 'KIP (KARTU INDONESIA PINTAR) HOLDER NAME',
            indo: 'NAMA PEMEGANG KIP (KARTU INDONESIA PINTAR)',
            toggle: true,
            required: false
          }, {
            english: 'Home Phone Number',
            indo: 'Nomor Telepon Rumah',
            toggle: true,
            required: false
          }, {
            english: 'Cellular Number',
            indo: 'Nomor Handphone',
            toggle: true,
            required: false
          }, {
            english: 'Full Address',
            indo: 'Alamat Lengkap',
            toggle: true,
            required: false
          }, {
            english: 'NEIGHBOURHOOD NUMBER',
            indo: 'NOMOR RUKUN TETANGGA',
            toggle: true,
            required: false
          }, {
            english: 'HAMLET NUMBER',
            indo: 'NO RUKUN WARGA',
            toggle: true,
            required: false
          }, {
            english: 'Province',
            indo: 'Provinsi',
            toggle: true,
            required: false
          }, {
            english: 'Regency',
            indo: 'Kabupaten/Kota',
            toggle: true,
            required: false
          }, {
            english: 'Village',
            indo: 'Kelurahan',
            toggle: true,
            required: false
          }, {
            english: 'Sub District',
            indo: 'Kecamatan',
            toggle: true,
            required: false
          }, {
            english: 'Postcode',
            indo: 'Kode Pos',
            toggle: true,
            required: false
          }];
          this.localStorageName = 'client.admission_candidate_profile';
          this.livingWiths = [{
            living_with: 'Father'
          }, {
            living_with: 'Mother'
          }, {
            living_with: 'Both Parents'
          }, {
            living_with: 'Guardian'
          }, {
            living_with: 'Dormitory'
          }, {
            living_with: 'Boarding House'
          }];
          this.childStatus = [{
            child_status: 'Biological Child'
          }, {
            child_status: 'Foster Child'
          }, {
            child_status: 'Step Child'
          }];
          this.transports = [{
            transport: 'On Foot'
          }, {
            transport: 'Motorcycle'
          }, {
            transport: 'Private Car'
          }, {
            transport: 'Bicycle'
          }, {
            transport: 'Public Transport (Angkot, Bus)'
          }, {
            transport: 'Train'
          }, {
            transport: 'Ojek'
          }, {
            transport: 'Other'
          }];
          this.genders = [{
            label: 'Male',
            value: 'M'
          }, {
            label: 'Female',
            value: 'F'
          }];
          this.receivers = [{
            receiver: 'Yes'
          }, {
            receiver: 'No'
          }];
          this.conditions = [{
            condition: 'No'
          }, {
            condition: 'Indigo'
          }, {
            transports: 'Hyperactive'
          }];
          this.loading = {
            submit: false,
            upload: false
          };
          this.subscription = {
            submit: null,
            candidateMe: null,
            detail: null,
            me: null
          };
          this.error = null;
          this.sameAddress = false;
          this.registrationBatches = [];
          this.enableSiblingForm = false;
          this.profile = null;
          this.candidateProfile = null;
          this.candidateId = null;
          this.delayTime = 0;
          this.maximumFileSize = 5000000;
          this.allowedFileTypes = _toConsumableArray(_core_data_file__WEBPACK_IMPORTED_MODULE_2__.pureImageFileTypes);
          this.files = [];
          this.customQuestion = [];
          this.heading = null;
          this.currentStudentIndex = 0;
        }

        return _createClass(_CustomStudentProfileFormComponent, [{
          key: "isSectionAllHidden",
          value: function isSectionAllHidden(from, to) {
            for (var i = from; i <= to && i < this.formSetting.length; i++) {
              if (this.formSetting[i]['toggle']) return false;
            }

            return true;
          }
        }, {
          key: "ngOnInit",
          value: function ngOnInit() {
            var _this5 = this;

            this.heading = 'Discount Proof';
            this.localStorageService.getItem(this.localStorageName).subscribe(function (item) {
              _this5.candidateId = item;

              _this5.candidateMe();
            });
            this.enableSiblingForm = this.authService.userPermission[_core_data_permissions__WEBPACK_IMPORTED_MODULE_1__.PERMISSION_ADMISSION_REGISTRATION_SIBLING];
            this.initStudentForm();
            this.initParamForm();
            this.onPushStudent();
            this.initTotalStudent();
            this.candidateMe();
            this.me();

            if (this.studentsForm) {
              var _iterator5 = _createForOfIteratorHelper(this.studentsForm.entries()),
                  _step5;

              try {
                for (_iterator5.s(); !(_step5 = _iterator5.n()).done;) {
                  var _step5$value = _slicedToArray(_step5.value, 2),
                      key = _step5$value[0],
                      value = _step5$value[1];

                  // @ts-ignore
                  if ('toggle' in value) this.formSetting[key].toggle = value.toggle; // @ts-ignore

                  if ('required' in value) this.formSetting[key].required = value.required;

                  if ('custom_question_registration_id' in value) {
                    this.customQuestion.push(value);
                  }
                }
              } catch (err) {
                _iterator5.e(err);
              } finally {
                _iterator5.f();
              }
            }
          }
        }, {
          key: "onToggleFormArray",
          value: function onToggleFormArray(event, index, type) {
            this.formSetting[index][type] = event;
          }
        }, {
          key: "candidateMe",
          value: function candidateMe() {
            var _this6 = this;

            if (this.subscription.candidateMe) {
              this.subscription.candidateMe.unsubscribe();
            }

            if (this.candidateId !== null) {
              this.subscription.detail = this.admissionService.candidateDetail(this.candidateId).subscribe(function (res) {
                if (res.status) {
                  _this6.candidateProfile = res.data;

                  _this6.patchValue();
                } else {
                  _this6.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_3__.code.error.error);
                }

                _this6.ref.detectChanges();
              }, function (err) {
                _this6.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_3__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_3__.code.error.error);

                _this6.ref.detectChanges();
              });
            } else {
              this.subscription.candidateMe = this.admissionService.candidateMe().subscribe(function (res) {
                if (res.status) {
                  _this6.candidateProfile = res.data;

                  _this6.patchValue();
                } else {
                  _this6.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_3__.code.error.error);
                }

                _this6.ref.detectChanges();
              }, function (err) {
                _this6.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_3__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_3__.code.error.error);

                _this6.ref.detectChanges();
              });
            }
          }
        }, {
          key: "me",
          value: function me() {
            var _this7 = this;

            if (this.subscription.me) {
              this.subscription.me.unsubscribe();
            }

            this.subscription.me = this.authService.check('custom-registration-form-add-custom-student-profile-form').subscribe(function (res) {
              if (res.status) {
                _this7.profile = res.data;
              } else {
                _this7.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_3__.code.error.error);
              }

              _this7.ref.detectChanges();
            });
          }
        }, {
          key: "patchValue",
          value: function patchValue() {}
        }, {
          key: "initStudentForm",
          value: function initStudentForm() {
            this.studentForm = new _angular_forms__WEBPACK_IMPORTED_MODULE_17__.FormGroup({
              students: new _angular_forms__WEBPACK_IMPORTED_MODULE_17__.FormArray([])
            });
          }
        }, {
          key: "initParamForm",
          value: function initParamForm() {
            this.paramForm = new _angular_forms__WEBPACK_IMPORTED_MODULE_17__.FormGroup({
              academic_year: new _angular_forms__WEBPACK_IMPORTED_MODULE_17__.FormControl(null),
              period_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_17__.FormControl(null),
              angkatan: new _angular_forms__WEBPACK_IMPORTED_MODULE_17__.FormControl(null),
              school_location_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_17__.FormControl(null),
              school_level_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_17__.FormControl(null),
              year_level_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_17__.FormControl(null),
              pathway_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_17__.FormControl(null)
            });
          }
        }, {
          key: "initTotalStudent",
          value: function initTotalStudent() {
            var _this8 = this;

            if (this.totalChildren !== null) {
              for (var idx = 0; idx < this.totalChildren - 1; idx++) {
                this.onPushStudent();
              }
            }

            this.onGetStudent().controls.forEach(function (student) {
              // set dulu baru ditambah supaya anak index pertama itu jadi diset 0
              student.get('timer').setValue(+_this8.delayTime);
              _this8.delayTime += 0.5;
            });
            this.delayTime = 0;
          }
        }, {
          key: "onNewStudent",
          value: function onNewStudent() {
            var student = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : null;
            return new _angular_forms__WEBPACK_IMPORTED_MODULE_17__.FormGroup({
              enroll_school_level_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_17__.FormControl({
                value: student ? student.enroll_school_level_id : null,
                disabled: true
              }, _angular_forms__WEBPACK_IMPORTED_MODULE_17__.Validators.required),
              enroll_school_location_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_17__.FormControl({
                value: student ? student.enroll_school_location_id : null,
                disabled: true
              }, _angular_forms__WEBPACK_IMPORTED_MODULE_17__.Validators.required),
              batch_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_17__.FormControl({
                value: student ? student.batch_id : null,
                disabled: true
              }, _angular_forms__WEBPACK_IMPORTED_MODULE_17__.Validators.required),
              enroll_year_level_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_17__.FormControl({
                value: student ? student.enroll_year_level_id : null,
                disabled: true
              }, _angular_forms__WEBPACK_IMPORTED_MODULE_17__.Validators.required),
              origin_school: new _angular_forms__WEBPACK_IMPORTED_MODULE_17__.FormControl({
                value: student ? student.origin_school : null,
                disabled: true
              }, _angular_forms__WEBPACK_IMPORTED_MODULE_17__.Validators.required),
              candidate_name: new _angular_forms__WEBPACK_IMPORTED_MODULE_17__.FormControl({
                value: student ? student.candidate_name : null,
                disabled: true
              }, _angular_forms__WEBPACK_IMPORTED_MODULE_17__.Validators.required),
              gender: new _angular_forms__WEBPACK_IMPORTED_MODULE_17__.FormControl({
                value: student ? student.gender : null,
                disabled: true
              }, _angular_forms__WEBPACK_IMPORTED_MODULE_17__.Validators.required),
              place_of_birth: new _angular_forms__WEBPACK_IMPORTED_MODULE_17__.FormControl({
                value: student ? student.place_of_birth : null,
                disabled: true
              }, _angular_forms__WEBPACK_IMPORTED_MODULE_17__.Validators.required),
              date_of_birth: new _angular_forms__WEBPACK_IMPORTED_MODULE_17__.FormControl({
                value: student ? student.date_of_birth : null,
                disabled: true
              }, _angular_forms__WEBPACK_IMPORTED_MODULE_17__.Validators.required),
              birth_certification_number: new _angular_forms__WEBPACK_IMPORTED_MODULE_17__.FormControl({
                value: student ? student.birth_certification_number : null,
                disabled: true
              }),
              religion_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_17__.FormControl({
                value: student ? student.religion_id : null,
                disabled: true
              }, _angular_forms__WEBPACK_IMPORTED_MODULE_17__.Validators.required),
              nationality_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_17__.FormControl({
                value: 109,
                disabled: true
              }),
              identification_number: new _angular_forms__WEBPACK_IMPORTED_MODULE_17__.FormControl({
                value: student ? student.identification_number : null,
                disabled: true
              }),
              passport_number: new _angular_forms__WEBPACK_IMPORTED_MODULE_17__.FormControl({
                value: student ? student.passport_number : null,
                disabled: true
              }),
              passport_expiry_date: new _angular_forms__WEBPACK_IMPORTED_MODULE_17__.FormControl({
                value: student ? student.expiry_date : null,
                disabled: true
              }),
              living_with: new _angular_forms__WEBPACK_IMPORTED_MODULE_17__.FormControl({
                value: student ? student.living_with : null,
                disabled: true
              }),
              child_status: new _angular_forms__WEBPACK_IMPORTED_MODULE_17__.FormControl({
                value: student ? student.child_status : null,
                disabled: true
              }),
              child_order: new _angular_forms__WEBPACK_IMPORTED_MODULE_17__.FormControl({
                value: student ? student.child_order : null,
                disabled: true
              }),
              number_of_child: new _angular_forms__WEBPACK_IMPORTED_MODULE_17__.FormControl({
                value: student ? student.number_of_child : null,
                disabled: true
              }),
              transport_to_school: new _angular_forms__WEBPACK_IMPORTED_MODULE_17__.FormControl({
                value: student ? student.transport_to_school : null,
                disabled: true
              }),
              distance_to_school: new _angular_forms__WEBPACK_IMPORTED_MODULE_17__.FormControl({
                value: student ? student.distance_to_school : null,
                disabled: true
              }),
              estimated_time_to_school: new _angular_forms__WEBPACK_IMPORTED_MODULE_17__.FormControl({
                value: student ? student.estimated_time_to_school : null,
                disabled: true
              }),
              special_conditions: new _angular_forms__WEBPACK_IMPORTED_MODULE_17__.FormControl({
                value: student ? student.special_conditions : null,
                disabled: true
              }),
              kks_number: new _angular_forms__WEBPACK_IMPORTED_MODULE_17__.FormControl({
                value: student ? student.kks_number : null,
                disabled: true
              }),
              kps_pkh_number: new _angular_forms__WEBPACK_IMPORTED_MODULE_17__.FormControl({
                value: student ? student.kps_kph_number : null,
                disabled: true
              }),
              kps_kph_receiver: new _angular_forms__WEBPACK_IMPORTED_MODULE_17__.FormControl({
                value: student ? student.kps_kph_receiver : null,
                disabled: true
              }),
              kip_receiver: new _angular_forms__WEBPACK_IMPORTED_MODULE_17__.FormControl({
                value: student ? student.kip_receiver : null,
                disabled: true
              }),
              kip_number: new _angular_forms__WEBPACK_IMPORTED_MODULE_17__.FormControl({
                value: student ? student.kip_number : null,
                disabled: true
              }),
              kip_holder_name: new _angular_forms__WEBPACK_IMPORTED_MODULE_17__.FormControl({
                value: student ? student.kip_holder_name : null,
                disabled: true
              }),
              phone_number: new _angular_forms__WEBPACK_IMPORTED_MODULE_17__.FormControl({
                value: student ? student.phone_number : null,
                disabled: true
              }, [_angular_forms__WEBPACK_IMPORTED_MODULE_17__.Validators.pattern(/^(^\+62|62|^08)(\d{3,4}-?){2}\d{2,4}$/)]),
              cellular_number: new _angular_forms__WEBPACK_IMPORTED_MODULE_17__.FormControl({
                value: student ? student.cellular_number : null,
                disabled: true
              }, [_angular_forms__WEBPACK_IMPORTED_MODULE_17__.Validators.pattern(/^(^\+62|62|^08)(\d{3,4}-?){2}\d{2,4}$/)]),
              address: new _angular_forms__WEBPACK_IMPORTED_MODULE_17__.FormControl({
                value: student ? student.address : null,
                disabled: true
              }),
              neighbourhood_number: new _angular_forms__WEBPACK_IMPORTED_MODULE_17__.FormControl({
                value: student ? student.neighbourhood_number : null,
                disabled: true
              }),
              hamlet_number: new _angular_forms__WEBPACK_IMPORTED_MODULE_17__.FormControl({
                value: student ? student.hamlet_number : null,
                disabled: true
              }),
              urban_village: new _angular_forms__WEBPACK_IMPORTED_MODULE_17__.FormControl({
                value: student ? student.urban_village : null,
                disabled: true
              }),
              sub_district: new _angular_forms__WEBPACK_IMPORTED_MODULE_17__.FormControl({
                value: student ? student.sub_district : null,
                disabled: true
              }),
              postal_code: new _angular_forms__WEBPACK_IMPORTED_MODULE_17__.FormControl({
                value: student ? student.postal_code : null,
                disabled: true
              }),
              discount_proof: new _angular_forms__WEBPACK_IMPORTED_MODULE_17__.FormControl({
                value: student ? student.discount_proof : null,
                disabled: true
              }),
              discount_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_17__.FormControl({
                value: student ? student.discount_id : [],
                disabled: true
              }),
              date_of_birth_label: new _angular_forms__WEBPACK_IMPORTED_MODULE_17__.FormControl({
                value: student ? moment__WEBPACK_IMPORTED_MODULE_0__(new Date(student.date_of_birth)).format('MMM, DD YYYY') : null,
                disabled: true
              }, _angular_forms__WEBPACK_IMPORTED_MODULE_17__.Validators.required),
              passport_expiry_date_label: new _angular_forms__WEBPACK_IMPORTED_MODULE_17__.FormControl({
                value: student ? moment__WEBPACK_IMPORTED_MODULE_0__(new Date(student.passport_expiry_date)).format('MMM, DD YYYY') : null,
                disabled: true
              }),
              timer: new _angular_forms__WEBPACK_IMPORTED_MODULE_17__.FormControl({
                value: 0,
                disabled: true
              })
            });
          }
        }, {
          key: "onGetStudent",
          value: function onGetStudent() {
            return this.studentForm.get('students');
          }
        }, {
          key: "onPushStudent",
          value: function onPushStudent() {
            var student = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : null;
            this.registrationBatches.push([]);
            this.onGetStudent().push(this.onNewStudent(student));
          }
        }, {
          key: "onChangeSchoolLevelAndLocation",
          value: function onChangeSchoolLevelAndLocation(index, item) {
            this.onGetStudent().at(index).get('enroll_school_level_id').markAsTouched();
            this.onGetStudent().at(index).get('enroll_school_level_id').setValue(item ? item.school_level_id : null);
            this.onGetStudent().at(index).get('enroll_school_location_id').markAsTouched();
            this.onGetStudent().at(index).get('enroll_school_location_id').setValue(item ? item.school_location_id : null);
          }
        }, {
          key: "onChangeYearLevel",
          value: function onChangeYearLevel(index, item) {
            this.onGetStudent().at(index).get('enroll_year_level_id').markAsTouched();
            this.onGetStudent().at(index).get('enroll_year_level_id').setValue(item ? item.year_level_id : null);
          } // onChangeDiscountId(index, item): void {
          //   this.onGetStudent().at(index).get('discount_id').markAsTouched();
          //   this.onGetStudent().at(index).get('discount_id').setValue(item ? item.map(i => i.discount_id) : []);
          //
          //   if (!item) {
          //     this.files.splice(index, 1);
          //   }
          // }

        }, {
          key: "onChangeBatch",
          value: function onChangeBatch(item, index) {
            this.onGetStudent().at(index).get('batch_id').setValue(item ? +item.batch_id : null);
          }
        }, {
          key: "onChangeReligion",
          value: function onChangeReligion(item, index) {
            this.onGetStudent().at(index).get('religion_id').setValue(item ? +item.religion_id : null);
          }
        }, {
          key: "onChangeNationality",
          value: function onChangeNationality(item, index) {
            this.onGetStudent().at(index).get('nationality_id').setValue(item ? +item.nationality_id : null);
          }
        }, {
          key: "checkSameAddress",
          value: function checkSameAddress(checked) {
            this.sameAddress = checked;
          }
        }, {
          key: "onCheckDateChange",
          value: function onCheckDateChange(index, tag, item) {
            if (tag === 'date-of-birth') {
              this.onGetStudent().at(index).get('date_of_birth').markAsTouched();
              this.onGetStudent().at(index).get('date_of_birth').setValue(new Date(item));
              this.onGetStudent().at(index).get('date_of_birth_label').setValue(moment__WEBPACK_IMPORTED_MODULE_0__(new Date(item)).format('MMM DD, YYYY'));
            } else if (tag === 'passport-expiry-date') {
              this.onGetStudent().at(index).get('passport_expiry_date').markAsTouched();
              this.onGetStudent().at(index).get('passport_expiry_date').setValue(new Date(item));
              this.onGetStudent().at(index).get('passport_expiry_date_label').setValue(moment__WEBPACK_IMPORTED_MODULE_0__(new Date(item)).format('MMM DD, YYYY'));
            }
          } // async onFileChange(fileIndex, item) {
          //   let items = [...item.target.files] as Array<File>;
          //
          //   const file = item.target.files[0];
          //
          //   if (items.length <= 0) {
          //     return;
          //   }
          //
          //   // Validate File
          //   if (!await validateFiles(items, this.allowedFileTypes, this.maximumFileSize)) {
          //     items = null;
          //     return;
          //   }
          //
          //   const attachment = {
          //     name: file.name,
          //     type: file.type,
          //     size: file.size,
          //     url: null,
          //     file: file,
          //   };
          //
          //   const reader = new FileReader();
          //   reader.onload = (event: any) => {
          //     attachment.url = event.target.result;
          //   };
          //
          //   reader.readAsDataURL(file);
          //   // this.files[fileIndex] = attachment;
          //   this.onGetStudent().at(fileIndex).get('discount_proof').setValue(attachment);
          // }

        }, {
          key: "onClickNext",
          value: function onClickNext() {
            this.onNext.emit([{
              formSetting: this.formSetting,
              customQuestion: this.customQuestion
            }]); // this.onNext.emit([this.formSetting]);
          }
        }, {
          key: "onClickPrev",
          value: function onClickPrev() {
            this.onPrev.emit(null);
          }
        }, {
          key: "onNextStudent",
          value: function onNextStudent() {
            if (this.currentStudentIndex < this.onGetStudent().length - 1) {
              this.currentStudentIndex++;
              this.scrollToTop();
            }
          }
        }, {
          key: "onPrevStudent",
          value: function onPrevStudent() {
            if (this.currentStudentIndex > 0) {
              this.currentStudentIndex--;
            }
          }
        }, {
          key: "onTabChange",
          value: function onTabChange(event) {
            var tabTitle = (event === null || event === void 0 ? void 0 : event.tabTitle) || '';
            var match = tabTitle.match(/^Student (\d+)/);

            if (match) {
              this.currentStudentIndex = +match[1] - 1;
            }
          }
        }, {
          key: "scrollToTop",
          value: function scrollToTop() {
            setTimeout(function () {
              var selectors = ['.nb-layout-scroll-container', 'nb-layout-column', '.scrollable-container', 'nb-layout .layout-container .content'];
              var scrolled = false;

              for (var _i = 0, _selectors = selectors; _i < _selectors.length; _i++) {
                var selector = _selectors[_i];
                var el = document.querySelector(selector);

                if (el && el.scrollHeight > el.clientHeight) {
                  el.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                  });
                  scrolled = true;
                  break;
                }
              }

              if (!scrolled) {
                document.documentElement.scrollTop = 0;
              }
            }, 50);
          }
        }, {
          key: "onClickAddCustomQuestion",
          value: function onClickAddCustomQuestion() {
            this.customQuestion.push({
              question: '',
              additional_category_id: null
            });
          }
        }, {
          key: "onClickRemoveCustomQuestion",
          value: function onClickRemoveCustomQuestion(index) {
            this.customQuestion.splice(index, 1);
          }
        }, {
          key: "onChangeCategory",
          value: function onChangeCategory(event, index) {
            if (event) {
              this.customQuestion[index] = {
                question: event.category_desc,
                additional_category_id: event.additional_category_id
              };
            } else {
              this.customQuestion[index] = {
                question: '',
                additional_category_id: null
              };
            }

            this.ref.detectChanges();
          }
        }, {
          key: "onSubmit",
          value: function onSubmit() {
            return (0, tslib__WEBPACK_IMPORTED_MODULE_18__.__awaiter)(this, void 0, void 0, /*#__PURE__*/_regeneratorRuntime().mark(function _callee() {
              var _this9 = this;

              return _regeneratorRuntime().wrap(function _callee$(_context) {
                while (1) switch (_context.prev = _context.next) {
                  case 0:
                    this.loading.upload = true; // for (const index of Object.keys(this.onGetStudent().value)) {
                    //   if (this.onGetStudent().at(+index).get('discount_proof').value !== null) {
                    //     const temp = [];
                    //     temp.push(this.onGetStudent().at(+index).get('discount_proof').value);
                    //     const s3path = await loopingCompressImage(temp, this.fileService, this.toastr, this.heading, 'discount-proof');
                    //     // @ts-ignore
                    //     this.onGetStudent().at(+index).get('discount_proof').setValue(s3path[0].image_path);
                    //   }
                    // }

                    this.loading.upload = false;
                    this.registrationForm.get('student_profile').setValue(this.studentForm.value);

                    if (this.subscription.submit) {
                      this.subscription.submit.unsubscribe();
                    }

                    this.subscription.submit = this.admissionService.candidateExternalCreate(this.registrationForm.value).subscribe(function (res) {
                      if (res.status) {
                        _this9.toastr.success('Success Add New External Candidate', 'Success');

                        var path = '';

                        if (_this9.profile.roles.includes('SUPERADMIN')) {
                          // path = `/pages/admission/candidate/information/${res.data.candidates[0].candidate_id}/profile`;
                          path = "/pages/admission/candidate-v2/information-v2/".concat(res.data.candidates[0].candidate_id, "/profile");
                        } else {
                          // path = '/pages/admission/information/profile';
                          path = '/pages/admission/information-v2/profile';
                        }

                        _this9.router.navigate([path], {
                          relativeTo: _this9.route
                        });
                      } else {
                        _this9.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_3__.code.error.error);
                      }

                      _this9.loading.submit = false;

                      _this9.ref.detectChanges();
                    }, function (err) {
                      _this9.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_3__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_3__.code.error.error);

                      _this9.loading.submit = false;

                      _this9.ref.detectChanges();
                    });

                  case 5:
                  case "end":
                    return _context.stop();
                }
              }, _callee, this);
            }));
          }
        }]);
      }();

      _CustomStudentProfileFormComponent.ɵfac = function CustomStudentProfileFormComponent_Factory(t) {
        return new (t || _CustomStudentProfileFormComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_19__.NbToastrService), _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_16__.ChangeDetectorRef), _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_20__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_20__.ActivatedRoute), _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵdirectiveInject"](_core_utils_local_storage_service__WEBPACK_IMPORTED_MODULE_4__.LocalStorageService), _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵdirectiveInject"](_core_api_admission_service__WEBPACK_IMPORTED_MODULE_5__.AdmissionService), _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵdirectiveInject"](_core_api_auth_service__WEBPACK_IMPORTED_MODULE_6__.AuthService));
      };

      _CustomStudentProfileFormComponent.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵdefineComponent"]({
        type: _CustomStudentProfileFormComponent,
        selectors: [["skr-custom-student-profile-form"]],
        inputs: {
          registrationForm: "registrationForm",
          totalChildren: "totalChildren",
          studentsForm: "studentsForm"
        },
        outputs: {
          onNext: "onNext",
          onPrev: "onPrev"
        },
        decls: 12,
        vars: 8,
        consts: [[3, "formGroup"], ["formArrayName", "students", 1, "row"], [4, "ngFor", "ngForOf"], ["class", "row mt-3 mb-3", 4, "ngIf"], [1, "d-flex", "justify-content-between"], ["nbButton", "", "status", "warning", "type", "button", 3, "disabled", "click"], ["nbButton", "", "nbSpinnerStatus", "success", "status", "success", 3, "nbSpinner", "click", 4, "ngIf"], [1, "col-md-6", 3, "formGroupName"], ["multi", "", "skrRegistrationTiers", ""], [3, "expanded"], [1, "text-uppercase"], [1, "font-italic", "d-block"], ["status", "info", "class", "mb-3", 4, "ngIf"], [1, "row"], ["class", "form-group col-md-6", 4, "ngIf"], ["expanded", ""], ["class", "form-group col-md-12", 4, "ngIf"], ["expanded", "", 4, "ngIf"], [1, "col-md-6"], ["class", "row mt-1", 4, "ngFor", "ngForOf"], ["class", "col-12", 4, "ngFor", "ngForOf"], [1, "d-flex", "mt-3", "justify-content-end"], ["nbButton", "", "status", "success", 3, "click"], ["status", "info", 1, "mb-3"], [1, "font-italic"], [1, "form-group", "col-md-6"], [1, "label"], ["class", "text-danger", 4, "ngIf"], [3, "isDisabled", "setTimer", "schoolLevelId", "schoolLocationId", "schoolLevelRelationChanged"], [4, "ngIf"], [1, "text-danger"], ["class", "form-text text-danger text-xs", 4, "ngIf"], [1, "form-text", "text-danger", "text-xs"], [3, "setTimer", "batchId", "schoolLevelId", "schoolLocationId", "placeholder", "status", "isDisabled", "quotaReached", "batchChanged"], [3, "setTimer", "isDisabled", "schoolLevelId", "schoolLocationId", "yearLevelChanged"], ["formControlName", "origin_school", "fullWidth", "", "nbInput", "", "type", "text", 3, "placeholder"], ["formControlName", "candidate_name", "fullWidth", "", "nbInput", "", "type", "text", 3, "placeholder"], ["disabled", "", "fullWidth", "", "nbInput", "", "type", "text", 3, "placeholder"], ["formControlName", "place_of_birth", "fullWidth", "", "nbInput", "", "size", "small", "type", "text", 3, "placeholder"], ["fullWidth", "", "nbInput", "", "disabled", "", "size", "small", "type", "text", 3, "nbDatepicker", "value", "placeholder", "keydown"], ["format", "MMM, dd yyyy", 3, "date", "dateChange"], ["datepickerDateBirth", ""], ["formControlName", "birth_certification_number", "fullWidth", "", "nbInput", "", "type", "text", 3, "placeholder"], [3, "isDisabled", "setTimer", "placeholder", "religionChanged"], [3, "isDisabled", "setTimer", "nationality_id", "nationalityChanged"], ["formControlName", "identification_number", "fullWidth", "", "nbInput", "", "type", "text", 3, "placeholder"], ["formControlName", "passport_number", "fullWidth", "", "nbInput", "", "size", "small", "type", "text", 3, "placeholder"], ["fullWidth", "", "disabled", "", "nbInput", "", "size", "small", "type", "text", 3, "nbDatepicker", "value", "placeholder", "keydown"], ["datepickerDateExpire", ""], ["formControlName", "child_order", "fullWidth", "", "nbInput", "", "size", "small", "type", "number", 3, "placeholder"], ["formControlName", "number_of_child", "fullWidth", "", "nbInput", "", "size", "small", "type", "number", 3, "placeholder"], ["formControlName", "distance_to_school", "fullWidth", "", "nbInput", "", "size", "small", "type", "number", 3, "placeholder"], ["disabled", "", "nbInput", "", "nbSuffix", "", "placeholder", "KM"], ["formControlName", "estimated_time_to_school", "fullWidth", "", "nbInput", "", "size", "small", "type", "number", 3, "placeholder"], ["disabled", "", "nbInput", "", "nbSuffix", "", "placeholder", "Minutes"], ["formControlName", "kks_number", "fullWidth", "", "nbInput", "", "type", "text", 3, "placeholder"], ["formControlName", "kps_pkh_number", "fullWidth", "", "nbInput", "", "type", "text", 3, "placeholder"], ["formControlName", "kip_number", "fullWidth", "", "nbInput", "", "type", "text", 3, "placeholder"], ["formControlName", "kip_holder_name", "fullWidth", "", "nbInput", "", "type", "text", 3, "placeholder"], ["formControlName", "phone_number", "fullWidth", "", "nbInput", "", "type", "text", 3, "placeholder"], ["formControlName", "cellular_number", "fullWidth", "", "nbInput", "", "type", "text", 3, "placeholder"], [1, "form-group", "col-md-12"], [3, "checked", "checkedChange"], [1, "font-weight-light", "font-italic"], ["formControlName", "address", "fullWidth", "", "nbInput", "", "rows", "3", "type", "text", 3, "placeholder"], ["formControlName", "neighbourhood_number", "fullWidth", "", "nbInput", "", "size", "small", "type", "number", 3, "placeholder"], ["formControlName", "hamlet_number", "fullWidth", "", "nbInput", "", "size", "small", "type", "number", 3, "placeholder"], [3, "isDisabled"], ["formControlName", "urban_village", "fullWidth", "", "nbInput", "", "type", "text", 3, "placeholder"], ["formControlName", "sub_district", "fullWidth", "", "nbInput", "", "type", "text", 3, "placeholder"], ["formControlName", "postal_code", "fullWidth", "", "nbInput", "", "type", "text", 3, "placeholder"], ["class", "form-group col-md-6", 4, "ngFor", "ngForOf"], [1, "row", "mt-1"], [1, "col-md-5"], [1, "col-md-3"], [3, "disabled", "checked", "checkedChange"], [1, "col-12"], [1, "row", "mb-2"], [1, "col-md-10"], [3, "additional_category_id", "additionalCategoryChanged"], [1, "col-md-2"], ["nbButton", "", "status", "danger", "size", "small", 3, "click"], [1, "row", "mt-3", "mb-3"], [1, "col-md-4", "d-flex", "align-items-center"], ["nbButton", "", "outline", "", "status", "info", "type", "button", 3, "click", 4, "ngIf"], [1, "col-md-4", "d-flex", "justify-content-center", "align-items-center"], [1, "text-muted"], [1, "col-md-4", "d-flex", "justify-content-end", "align-items-center"], ["nbButton", "", "outline", "", "status", "info", "type", "button", 3, "click"], ["nbButton", "", "nbSpinnerStatus", "success", "status", "success", 3, "nbSpinner", "click"]],
        template: function CustomStudentProfileFormComponent_Template(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "form", 0);

            _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](1, "nb-card");

            _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](2, "nb-card-body");

            _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](3, "div", 1);

            _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](4, CustomStudentProfileFormComponent_ng_container_4_Template, 102, 52, "ng-container", 2);

            _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](5, CustomStudentProfileFormComponent_div_5_Template, 8, 4, "div", 3);

            _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](6, "hr");

            _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](7, "div", 4);

            _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](8, "button", 5);

            _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵlistener"]("click", function CustomStudentProfileFormComponent_Template_button_click_8_listener() {
              return ctx.onClickPrev();
            });

            _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](9);

            _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](10, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](11, CustomStudentProfileFormComponent_button_11_Template, 3, 4, "button", 6);

            _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
          }

          if (rf & 2) {
            _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("formGroup", ctx.studentForm);

            _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);

            _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngForOf", ctx.onGetStudent().controls);

            _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx.onGetStudent().length > 1);

            _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](3);

            _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("disabled", ctx.loading.submit);

            _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](10, 6, "other.menu_admission.candidate.add.external.parent_profile.prev_step"), " ");

            _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](2);

            _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngIf", ctx.enableSiblingForm);
          }
        },
        directives: [_angular_forms__WEBPACK_IMPORTED_MODULE_17__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_17__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_17__.FormGroupDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_19__.NbCardComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_19__.NbCardBodyComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_17__.FormArrayName, _angular_common__WEBPACK_IMPORTED_MODULE_21__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_21__.NgIf, _nebular_theme__WEBPACK_IMPORTED_MODULE_19__.NbButtonComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_17__.FormGroupName, _nebular_theme__WEBPACK_IMPORTED_MODULE_19__.NbAccordionComponent, _core_directives_registration_tiers_directive__WEBPACK_IMPORTED_MODULE_7__.RegistrationTiersDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_19__.NbAccordionItemComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_19__.NbAccordionItemHeaderComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_19__.NbAccordionItemBodyComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_19__.NbAlertComponent, _core_components_select_school_level_relation_authless_select_school_level_relation_authless_component__WEBPACK_IMPORTED_MODULE_8__.SelectSchoolLevelRelationAuthlessComponent, _core_components_select_batch_select_batch_component__WEBPACK_IMPORTED_MODULE_9__.SelectBatchComponent, _theme_components_select_options_year_level_filtered_year_level_filtered_component__WEBPACK_IMPORTED_MODULE_10__.YearLevelFilteredComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_17__.DefaultValueAccessor, _nebular_theme__WEBPACK_IMPORTED_MODULE_19__.NbInputDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_17__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_17__.FormControlName, _nebular_theme__WEBPACK_IMPORTED_MODULE_19__.NbDatepickerDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_19__.NbDatepickerComponent, _theme_components_select_options_religion_religion_component__WEBPACK_IMPORTED_MODULE_11__.ReligionComponent, _theme_components_select_options_nationality_nationality_component__WEBPACK_IMPORTED_MODULE_12__.NationalityComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_17__.NumberValueAccessor, _nebular_theme__WEBPACK_IMPORTED_MODULE_19__.NbFormFieldComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_19__.NbSuffixDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_19__.NbCheckboxComponent, _theme_components_select_options_select_province_select_province_component__WEBPACK_IMPORTED_MODULE_13__.SelectProvinceComponent, _theme_components_select_options_select_regency_select_regency_component__WEBPACK_IMPORTED_MODULE_14__.SelectRegencyComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_19__.NbToggleComponent, _theme_components_select_options_additional_category_additional_category_component__WEBPACK_IMPORTED_MODULE_15__.AdditionalCategoryComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_19__.NbSpinnerDirective],
        pipes: [_ngx_translate_core__WEBPACK_IMPORTED_MODULE_22__.TranslatePipe],
        styles: ["nb-accordion-item-body .item-body {\n  overflow-x: hidden !important;\n}\n\n  .ng-dropdown-panel .ng-option {\n  white-space: normal !important;\n  word-wrap: break-word;\n  line-height: 1.4;\n  padding: 8px 12px;\n  height: auto;\n  min-height: auto;\n}\n\n  .ng-dropdown-panel .ng-option.ng-option-highlighted {\n  white-space: normal !important;\n}"],
        changeDetection: 0
      });
      /***/
    },

    /***/
    92466:
    /*!***********************************************************************************************************************************!*\
      !*** ./src/app/pages/admission/custom-registration-form/custom-registration-form-edit/custom-registration-form-edit.component.ts ***!
      \***********************************************************************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "CustomRegistrationFormEditComponent": function CustomRegistrationFormEditComponent() {
          return (
            /* binding */
            _CustomRegistrationFormEditComponent
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _core_data_permissions__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ../../../../@core/data/permissions */
      19414);
      /* harmony import */


      var sweetalert2__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! sweetalert2 */
      3420);
      /* harmony import */


      var sweetalert2__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(sweetalert2__WEBPACK_IMPORTED_MODULE_1__);
      /* harmony import */


      var _core_data_code__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ../../../../@core/data/code */
      93605);
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(
      /*! @angular/core */
      42741);
      /* harmony import */


      var _angular_router__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(
      /*! @angular/router */
      29535);
      /* harmony import */


      var _core_api_admission_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! ../../../../@core/api/admission.service */
      78891);
      /* harmony import */


      var _core_api_auth_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! ../../../../@core/api/auth.service */
      20586);
      /* harmony import */


      var _nebular_theme__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(
      /*! @nebular/theme */
      53881);
      /* harmony import */


      var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(
      /*! @ngx-translate/core */
      81633);
      /* harmony import */


      var _angular_common__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(
      /*! @angular/common */
      16274);
      /* harmony import */


      var _theme_components_status_loading_status_loading_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! ../../../../@theme/components/status-loading/status-loading.component */
      43107);
      /* harmony import */


      var _school_location_multi_select_school_location_multi_select_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! ../school-location-multi-select/school-location-multi-select.component */
      89708);
      /* harmony import */


      var _angular_forms__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(
      /*! @angular/forms */
      93324);
      /* harmony import */


      var _custom_registration_form_add_custom_parent_profile_form_custom_parent_profile_form_component__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
      /*! ../custom-registration-form-add/custom-parent-profile-form/custom-parent-profile-form.component */
      61399);
      /* harmony import */


      var _custom_registration_form_add_custom_student_profile_form_custom_student_profile_form_component__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(
      /*! ../custom-registration-form-add/custom-student-profile-form/custom-student-profile-form.component */
      59325);
      /* harmony import */


      var _custom_registration_form_add_custom_sibling_profile_form_custom_sibling_profile_form_component__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(
      /*! ../custom-registration-form-add/custom-sibling-profile-form/custom-sibling-profile-form.component */
      13717);

      var _c0 = ["formStepper"];

      function CustomRegistrationFormEditComponent_nb_card_0_ng_container_3_div_16_Template(rf, ctx) {
        if (rf & 1) {
          var _r5 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "div", 14);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](1, "div", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](2, "nb-stepper", 16, 17);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](4, "nb-step", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](5, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](6, "skr-custom-parent-profile-form", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("onNext", function CustomRegistrationFormEditComponent_nb_card_0_ng_container_3_div_16_Template_skr_custom_parent_profile_form_onNext_6_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r5);

            var ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](3);

            return ctx_r4.onSaveForm("parents", $event);
          })("onCancel", function CustomRegistrationFormEditComponent_nb_card_0_ng_container_3_div_16_Template_skr_custom_parent_profile_form_onCancel_6_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r5);

            var ctx_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](3);

            return ctx_r6.onCancel();
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](7, "nb-step", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](8, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](9, "skr-custom-student-profile-form", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("onNext", function CustomRegistrationFormEditComponent_nb_card_0_ng_container_3_div_16_Template_skr_custom_student_profile_form_onNext_9_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r5);

            var ctx_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](3);

            return ctx_r7.onSaveForm("student", $event);
          })("onPrev", function CustomRegistrationFormEditComponent_nb_card_0_ng_container_3_div_16_Template_skr_custom_student_profile_form_onPrev_9_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r5);

            var ctx_r8 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](3);

            return ctx_r8.onClickPrev();
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](10, "nb-step", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](11, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](12, "skr-custom-sibling-profile-form", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("onNext", function CustomRegistrationFormEditComponent_nb_card_0_ng_container_3_div_16_Template_skr_custom_sibling_profile_form_onNext_12_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r5);

            var ctx_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](3);

            return ctx_r9.onSaveForm("sibling", $event);
          })("onPrev", function CustomRegistrationFormEditComponent_nb_card_0_ng_container_3_div_16_Template_skr_custom_sibling_profile_form_onPrev_12_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r5);

            var ctx_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](3);

            return ctx_r10.onClickPrev();
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpropertyInterpolate"]("label", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](5, 8, "other.menu_admission.candidate.add.external.parent_profile.parent_profile"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("formSetting", ctx_r2.formSettingParents);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpropertyInterpolate"]("label", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](8, 10, "other.menu_admission.candidate.add.external.student_profile.student_profile"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("studentsForm", ctx_r2.formSettingStudent);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpropertyInterpolate"]("label", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](11, 12, "other.menu_admission.candidate.add.external.sibling_profile.sibling_profile"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("siblingsForm", ctx_r2.formSettingSibling)("customFormName", ctx_r2.customFormName)("isSaving", ctx_r2.loading.save);
        }
      }

      function CustomRegistrationFormEditComponent_nb_card_0_ng_container_3_Template(rf, ctx) {
        if (rf & 1) {
          var _r12 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](1, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](2, "div", 5);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](3, "skr-school-location-multi-select", 6);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("selectedSchoolLocationIdsChange", function CustomRegistrationFormEditComponent_nb_card_0_ng_container_3_Template_skr_school_location_multi_select_selectedSchoolLocationIdsChange_3_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r12);

            var ctx_r11 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](2);

            return ctx_r11.selectedSchoolLocationIds = $event;
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](4, "div", 5);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](5, "div", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](6, "div", 8);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](7, "label", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](8, " Custom Form Name ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](9, "span", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](10, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](11, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](12, "label", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](13, " Nama Formulir ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](14, "input", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("ngModelChange", function CustomRegistrationFormEditComponent_nb_card_0_ng_container_3_Template_input_ngModelChange_14_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r12);

            var ctx_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](2);

            return ctx_r13.customFormName = $event;
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](15, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](16, CustomRegistrationFormEditComponent_nb_card_0_ng_container_3_div_16_Template, 13, 14, "div", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("selectedSchoolLocationIds", ctx_r1.selectedSchoolLocationIds)("lockedSchoolLocations", ctx_r1.lockedSchoolLocations);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](11);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](15, 5, "other.menu_admission.candidate.add.external.sibling_profile.input_full_name"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngModel", ctx_r1.customFormName);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", ctx_r1.formSettingParents.length > 0 && ctx_r1.formSettingStudent.length > 0 && ctx_r1.formSettingSibling.length > 0);
        }
      }

      function CustomRegistrationFormEditComponent_nb_card_0_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "nb-card", 1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](1, "nb-card-body");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](2, "skr-status-loading", 2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](3, CustomRegistrationFormEditComponent_nb_card_0_ng_container_3_Template, 17, 7, "ng-container", 3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵclassProp"]("form-saving", ctx_r0.loading.save);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵattribute"]("inert", ctx_r0.loading.save ? "" : null)("aria-busy", ctx_r0.loading.save);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("show", ctx_r0.loading.detail);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", !ctx_r0.loading.detail);
        }
      }

      var _CustomRegistrationFormEditComponent = /*#__PURE__*/function () {
        function _CustomRegistrationFormEditComponent(router, route, admissionService, authService, toastr, ref, translate) {
          _classCallCheck(this, _CustomRegistrationFormEditComponent);

          this.router = router;
          this.route = route;
          this.admissionService = admissionService;
          this.authService = authService;
          this.toastr = toastr;
          this.ref = ref;
          this.translate = translate;
          this.permissions = {
            sibling: _core_data_permissions__WEBPACK_IMPORTED_MODULE_0__.PERMISSION_ADMISSION_REGISTRATION_SIBLING,
            registration: _core_data_permissions__WEBPACK_IMPORTED_MODULE_0__.PERMISSION_ADMISSION_REGISTRATION
          };
          this.loading = {
            save: false,
            detail: false
          };
          this.subscription = {
            save: null
          };
          this.customFormName = null;
          this.customFormId = null;
          this.selectedSchoolLocationIds = [];
          this.lockedSchoolLocations = [];
          this.formSettingParents = [];
          this.formSettingStudent = [];
          this.formSettingSibling = [];
        }

        return _createClass(_CustomRegistrationFormEditComponent, [{
          key: "ngOnInit",
          value: function ngOnInit() {
            var _this10 = this;

            this.route.params.subscribe(function (params) {
              _this10.customFormId = params.form_id;
            });
            this.getData();
          }
        }, {
          key: "getData",
          value: function getData() {
            var _this11 = this;

            this.loading.detail = true;
            this.admissionService.customFormDetail(this.customFormId).subscribe(function (res) {
              if (res.status) {
                _this11.customFormName = res.data.form_name;
                _this11.selectedSchoolLocationIds = _this11.getSchoolLocationIds(res.data);
                _this11.lockedSchoolLocations = res.data.locked_school_locations || [];
                _this11.selectedSchoolLocationIds = Array.from(new Set([].concat(_toConsumableArray(_this11.selectedSchoolLocationIds), _toConsumableArray(_this11.lockedSchoolLocations.map(function (location) {
                  return +location.school_location_id;
                })))));
                _this11.formSettingParents = [res.data.form_setting[0], res.data.form_setting[1], res.data.form_setting[2]];
                _this11.formSettingStudent = res.data.form_setting[3];
                _this11.formSettingSibling = res.data.form_setting[4];
              } else {
                _this11.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_2__.code.error.error);
              }

              _this11.loading.detail = false;

              _this11.ref.detectChanges();
            }, function (err) {
              _this11.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_2__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_2__.code.error.error);

              _this11.loading.detail = false;

              _this11.ref.detectChanges();
            });
          }
        }, {
          key: "scrollToTop",
          value: function scrollToTop() {
            var element = document.getElementById('formContainer');
            setTimeout(function () {
              element.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
              });
            }, 10);
          }
        }, {
          key: "onSaveForm",
          value: function onSaveForm(form, item) {
            // console.log('form', form);
            // console.log('item', item);
            if (form === 'parents') {
              this.formSettingParents = item;
            } else if (form === 'student') {
              this.formSettingStudent = item;
            } else if (form === 'sibling') {
              this.formSettingSibling = item;
              this.onSubmit();
              return;
            }

            this.scrollToTop();
            this.stepper.next();
          }
        }, {
          key: "onClickPrev",
          value: function onClickPrev() {
            this.scrollToTop();
            this.stepper.previous();
          }
        }, {
          key: "onCancel",
          value: function onCancel() {
            this.router.navigate(["../../"], {
              relativeTo: this.route
            });
          }
        }, {
          key: "onSubmit",
          value: function onSubmit() {
            var _this12 = this;

            if (this.loading.save) {
              return;
            }

            if (!this.selectedSchoolLocationIds.length) {
              this.showSchoolLocationValidation();
              return;
            }

            if (this.customFormName) {
              this.loading.save = true;

              if (this.subscription.save) {
                this.subscription.save.unsubscribe();
              } // console.log('this.formSettingParents', this.formSettingParents);
              // console.log('this.formSettingStudent', this.formSettingStudent);
              // console.log('this.formSettingSibling', this.formSettingSibling);


              this.subscription.save = this.admissionService.customFormUpdate(this.customFormId, {
                custom_form_name: this.customFormName,
                school_location_ids: this.selectedSchoolLocationIds,
                data: [].concat(_toConsumableArray(this.formSettingParents), _toConsumableArray(this.formSettingStudent), _toConsumableArray(this.formSettingSibling))
              }).subscribe(function (res) {
                if (res.status) {
                  _this12.toastr.success(_core_data_code__WEBPACK_IMPORTED_MODULE_2__.code.success.data_saved, _core_data_code__WEBPACK_IMPORTED_MODULE_2__.code.success.success);

                  _this12.router.navigate(["../../"], {
                    relativeTo: _this12.route
                  });
                } else {
                  _this12.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_2__.code.error.error);

                  if (res.data && res.data.pop_up) {
                    sweetalert2__WEBPACK_IMPORTED_MODULE_1___default().fire({
                      icon: 'error',
                      title: 'Oops...',
                      text: res.message // footer: '<a href>Why do I have this issue?</a>'

                    });
                  }
                }

                _this12.loading.save = false;

                _this12.ref.detectChanges();
              }, function (err) {
                _this12.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_2__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_2__.code.error.error);

                _this12.loading.save = false;

                _this12.ref.detectChanges();
              });
            }
          }
        }, {
          key: "getSchoolLocationIds",
          value: function getSchoolLocationIds(data) {
            var locations = data.school_location_ids || data.school_locations || data.school_location_id || data.school_location || [];
            var values = Array.isArray(locations) ? locations : [locations];
            return values.map(function (location) {
              return +(location && typeof location === 'object' ? location.school_location_id : location);
            }).filter(function (id) {
              return !!id;
            });
          }
        }, {
          key: "showSchoolLocationValidation",
          value: function showSchoolLocationValidation() {
            this.toastr.warning(this.translate.instant('other.menu_admission.custom_registration_form.required_school_location'), _core_data_code__WEBPACK_IMPORTED_MODULE_2__.code.error.error);
          }
        }]);
      }();

      _CustomRegistrationFormEditComponent.ɵfac = function CustomRegistrationFormEditComponent_Factory(t) {
        return new (t || _CustomRegistrationFormEditComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_11__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_11__.ActivatedRoute), _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdirectiveInject"](_core_api_admission_service__WEBPACK_IMPORTED_MODULE_3__.AdmissionService), _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdirectiveInject"](_core_api_auth_service__WEBPACK_IMPORTED_MODULE_4__.AuthService), _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_12__.NbToastrService), _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_10__.ChangeDetectorRef), _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdirectiveInject"](_ngx_translate_core__WEBPACK_IMPORTED_MODULE_13__.TranslateService));
      };

      _CustomRegistrationFormEditComponent.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdefineComponent"]({
        type: _CustomRegistrationFormEditComponent,
        selectors: [["skr-custom-registration-form-edit"]],
        viewQuery: function CustomRegistrationFormEditComponent_Query(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵviewQuery"](_c0, 5);
          }

          if (rf & 2) {
            var _t;

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵloadQuery"]()) && (ctx.stepper = _t.first);
          }
        },
        decls: 1,
        vars: 1,
        consts: [["id", "formContainer", 3, "form-saving", 4, "ngIf"], ["id", "formContainer"], [1, "mb-3", 3, "show"], [4, "ngIf"], [1, "row"], [1, "col-md-6"], [3, "selectedSchoolLocationIds", "lockedSchoolLocations", "selectedSchoolLocationIdsChange"], [1, "form-group"], [1, "text-uppercase"], [1, "label"], [1, "text-danger"], [1, "font-italic"], ["nbInput", "", "fullWidth", "", "type", "text", 3, "ngModel", "placeholder", "ngModelChange"], ["class", "row mt-2", 4, "ngIf"], [1, "row", "mt-2"], [1, "col-md-12"], ["disableStepNavigation", "", "linear", "false", 1, "stepper-medium"], ["formStepper", ""], [3, "label"], [3, "formSetting", "onNext", "onCancel"], [3, "studentsForm", "onNext", "onPrev"], [3, "siblingsForm", "customFormName", "isSaving", "onNext", "onPrev"]],
        template: function CustomRegistrationFormEditComponent_Template(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](0, CustomRegistrationFormEditComponent_nb_card_0_Template, 4, 6, "nb-card", 0);
          }

          if (rf & 2) {
            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", ctx.authService.userPermission[ctx.permissions.registration]);
          }
        },
        directives: [_angular_common__WEBPACK_IMPORTED_MODULE_14__.NgIf, _nebular_theme__WEBPACK_IMPORTED_MODULE_12__.NbCardComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_12__.NbCardBodyComponent, _theme_components_status_loading_status_loading_component__WEBPACK_IMPORTED_MODULE_5__.StatusLoadingComponent, _school_location_multi_select_school_location_multi_select_component__WEBPACK_IMPORTED_MODULE_6__.SchoolLocationMultiSelectComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_12__.NbInputDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_15__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_15__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_15__.NgModel, _nebular_theme__WEBPACK_IMPORTED_MODULE_12__.NbStepperComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_12__.NbStepComponent, _custom_registration_form_add_custom_parent_profile_form_custom_parent_profile_form_component__WEBPACK_IMPORTED_MODULE_7__.CustomParentProfileFormComponent, _custom_registration_form_add_custom_student_profile_form_custom_student_profile_form_component__WEBPACK_IMPORTED_MODULE_8__.CustomStudentProfileFormComponent, _custom_registration_form_add_custom_sibling_profile_form_custom_sibling_profile_form_component__WEBPACK_IMPORTED_MODULE_9__.CustomSiblingProfileFormComponent],
        pipes: [_ngx_translate_core__WEBPACK_IMPORTED_MODULE_13__.TranslatePipe],
        styles: ["ngx-datatable[_ngcontent-%COMP%] {\n  min-height: 10rem;\n  height: calc(100vh - 4 * 4.5rem);\n}\n\n.ngx-datatable.scroll-vertical[_ngcontent-%COMP%]   .datatable-body[_ngcontent-%COMP%] {\n  overflow-x: hidden;\n}\n\n.card-batch-detail[_ngcontent-%COMP%] {\n  width: 70rem;\n  height: 50rem;\n}\n\n.form-saving[_ngcontent-%COMP%] {\n  cursor: wait;\n  opacity: 0.75;\n  pointer-events: none;\n}"],
        changeDetection: 0
      });
      /***/
    },

    /***/
    29580:
    /*!***********************************************************************************************************************************!*\
      !*** ./src/app/pages/admission/custom-registration-form/custom-registration-form-list/custom-registration-form-list.component.ts ***!
      \***********************************************************************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "CustomRegistrationFormListComponent": function CustomRegistrationFormListComponent() {
          return (
            /* binding */
            _CustomRegistrationFormListComponent
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _angular_forms__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(
      /*! @angular/forms */
      93324);
      /* harmony import */


      var rxjs_operators__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(
      /*! rxjs/operators */
      88561);
      /* harmony import */


      var _core_data_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ../../../../@core/data/page */
      63784);
      /* harmony import */


      var _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(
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


      var _angular_core__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(
      /*! @angular/core */
      42741);
      /* harmony import */


      var _angular_router__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(
      /*! @angular/router */
      29535);
      /* harmony import */


      var _core_api_auth_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! ../../../../@core/api/auth.service */
      20586);
      /* harmony import */


      var _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(
      /*! @ng-bootstrap/ng-bootstrap */
      72075);
      /* harmony import */


      var _core_api_admission_service__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! ../../../../@core/api/admission.service */
      78891);
      /* harmony import */


      var _nebular_theme__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(
      /*! @nebular/theme */
      53881);
      /* harmony import */


      var _core_utils_ckeditor_service__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
      /*! ../../../../@core/utils/ckeditor.service */
      9019);
      /* harmony import */


      var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(
      /*! @ngx-translate/core */
      81633);
      /* harmony import */


      var _angular_common__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(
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


      var _theme_components_status_loading_status_loading_component__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(
      /*! ../../../../@theme/components/status-loading/status-loading.component */
      43107);
      /* harmony import */


      var _theme_directives_sortable_column_directive__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(
      /*! ../../../../@theme/directives/sortable-column.directive */
      16410);
      /* harmony import */


      var _theme_components_pagination_pagination_component__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(
      /*! ../../../../@theme/components/pagination/pagination.component */
      91301);

      var _c0 = ["dataTable"];

      var _c1 = function _c1() {
        return ["./add"];
      };

      function CustomRegistrationFormListComponent_nb_card_0_button_7_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "button", 14);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](1, "i", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](3, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("routerLink", ctx_r2.paramForm.controls["academic_year"].value ? _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpureFunction0"](5, _c1) : null)("disabled", !ctx_r2.paramForm.controls["academic_year"].value);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](3, 3, "other.menu_admission.batch.list.add_data"), " ");
        }
      }

      function CustomRegistrationFormListComponent_nb_card_0_div_8_Template(rf, ctx) {
        if (rf & 1) {
          var _r7 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 16);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](1, "i", 17);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](2, "input", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("keyup.enter", function CustomRegistrationFormListComponent_nb_card_0_div_8_Template_input_keyup_enter_2_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r7);

            var ctx_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);

            return ctx_r6.setPage(null, true);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](3, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](4, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](3, 3, "other.menu_admission.batch.list.search"));

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("formControl", ctx_r3.search);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵattribute"]("aria-label", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](4, 5, "other.menu_admission.batch.list.search"));
        }
      }

      function CustomRegistrationFormListComponent_nb_card_0_div_15_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](1, "div", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceSVG"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](2, "svg", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](3, "rect", 22);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](4, "rect", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](5, "rect", 24);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](6, "rect", 25);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](7, "circle", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](8, "path", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceHTML"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](9, "div", 28);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](10, "h3", 29);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](11);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](12, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](13, "p", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](14);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](15, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](11);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](12, 2, "other.menu_admission.custom_registration_form.select_academic_year_title"), " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](15, 4, "other.menu_admission.custom_registration_form.select_academic_year_desc"), " ");
        }
      }

      function CustomRegistrationFormListComponent_nb_card_0_ng_container_16_ng_container_2_div_1_th_4_Template(rf, ctx) {
        if (rf & 1) {
          var _r17 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "th", 39);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("sort", function CustomRegistrationFormListComponent_nb_card_0_ng_container_16_ng_container_2_div_1_th_4_Template_th_sort_0_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r17);

            var ctx_r16 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](5);

            return ctx_r16.onSort($event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var col_r15 = ctx.$implicit;

          var ctx_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵclassProp"]("is-sortable", col_r15.sortable)("skr-list-table__action-col", col_r15.prop === "actions");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("skrSortableColumn", col_r15)("pageParam", ctx_r13.pageParam);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](2, 7, col_r15.header), " ");
        }
      }

      function CustomRegistrationFormListComponent_nb_card_0_ng_container_16_ng_container_2_div_1_tr_6_i_3_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](0, "i", 48);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](1, "translate");
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("title", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](1, 1, "other.menu_admission.custom_registration_form.school_location_not_set_up"));
        }
      }

      function CustomRegistrationFormListComponent_nb_card_0_ng_container_16_ng_container_2_div_1_tr_6_button_14_Template(rf, ctx) {
        if (rf & 1) {
          var _r24 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "button", 49);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function CustomRegistrationFormListComponent_nb_card_0_ng_container_16_ng_container_2_div_1_tr_6_button_14_Template_button_click_0_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r24);

            var row_r18 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]().$implicit;

            var ctx_r22 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](5);

            return ctx_r22.onClickEdit(row_r18.custom_registration_form_id);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](1, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](2, "i", 50);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("title", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](1, 1, "main.edit"));
        }
      }

      function CustomRegistrationFormListComponent_nb_card_0_ng_container_16_ng_container_2_div_1_tr_6_button_15_Template(rf, ctx) {
        if (rf & 1) {
          var _r27 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "button", 51);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function CustomRegistrationFormListComponent_nb_card_0_ng_container_16_ng_container_2_div_1_tr_6_button_15_Template_button_click_0_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r27);

            var row_r18 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]().$implicit;

            var ctx_r25 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](5);

            return ctx_r25.confirmDelete(row_r18.custom_registration_form_id);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](1, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](2, "i", 52);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("title", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](1, 1, "main.delete"));
        }
      }

      function CustomRegistrationFormListComponent_nb_card_0_ng_container_16_ng_container_2_div_1_tr_6_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "tr");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](1, "td");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](2, "div", 40);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](3, CustomRegistrationFormListComponent_nb_card_0_ng_container_16_ng_container_2_div_1_tr_6_i_3_Template, 2, 3, "i", 41);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](4, "span", 42);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](6, "td");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](7, "div", 43);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](8);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](9, "td");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](10);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](11, "date");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](12, "td", 44);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](13, "div", 45);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](14, CustomRegistrationFormListComponent_nb_card_0_ng_container_16_ng_container_2_div_1_tr_6_button_14_Template, 3, 3, "button", 46);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](15, CustomRegistrationFormListComponent_nb_card_0_ng_container_16_ng_container_2_div_1_tr_6_button_15_Template, 3, 3, "button", 47);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var row_r18 = ctx.$implicit;

          var ctx_r14 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", !ctx_r14.hasSchoolLocations(row_r18));

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](row_r18.custom_registration_form_name || "-");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](ctx_r14.getSchoolLocationNames(row_r18));

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](row_r18.created_at ? _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind2"](11, 6, row_r18.created_at, "dd MMM yyyy") : "-");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r14.auth.userPermission[ctx_r14.permissions.edit]);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r14.auth.userPermission[ctx_r14.permissions["delete"]]);
        }
      }

      function CustomRegistrationFormListComponent_nb_card_0_ng_container_16_ng_container_2_div_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 35);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](1, "table", 36);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](2, "thead");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](3, "tr");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](4, CustomRegistrationFormListComponent_nb_card_0_ng_container_16_ng_container_2_div_1_th_4_Template, 3, 9, "th", 37);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](5, "tbody");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](6, CustomRegistrationFormListComponent_nb_card_0_ng_container_16_ng_container_2_div_1_tr_6_Template, 16, 9, "tr", 38);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngForOf", ctx_r9.columns);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngForOf", ctx_r9.rows);
        }
      }

      function CustomRegistrationFormListComponent_nb_card_0_ng_container_16_ng_container_2_ng_template_2_div_16_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 55);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](1, "button", 56);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](2, "i", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](4, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](4, 1, "other.menu_admission.batch.list.add_data"), " ");
        }
      }

      function CustomRegistrationFormListComponent_nb_card_0_ng_container_16_ng_container_2_ng_template_2_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 53);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](1, "div", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceSVG"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](2, "svg", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](3, "rect", 22);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](4, "rect", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](5, "rect", 24);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](6, "rect", 25);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](7, "circle", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](8, "path", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceHTML"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](9, "div", 28);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](10, "h3", 29);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](11);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](12, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](13, "p", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](14);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](15, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](16, CustomRegistrationFormListComponent_nb_card_0_ng_container_16_ng_container_2_ng_template_2_div_16_Template, 5, 3, "div", 54);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r11 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](11);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](12, 3, "other.menu_admission.custom_registration_form.empty_title"), " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](15, 5, "other.menu_admission.custom_registration_form.empty_desc"), " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r11.auth.userPermission[ctx_r11.permissions.add]);
        }
      }

      function CustomRegistrationFormListComponent_nb_card_0_ng_container_16_ng_container_2_div_4_Template(rf, ctx) {
        if (rf & 1) {
          var _r30 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 57);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](1, "skr-pagination", 58);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("pageChange", function CustomRegistrationFormListComponent_nb_card_0_ng_container_16_ng_container_2_div_4_Template_skr_pagination_pageChange_1_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r30);

            var ctx_r29 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](4);

            return ctx_r29.setPage($event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("currentPage", ctx_r12.currentPage)("totalElements", ctx_r12.pageParam.total_elements)("pageSize", 50);
        }
      }

      function CustomRegistrationFormListComponent_nb_card_0_ng_container_16_ng_container_2_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](1, CustomRegistrationFormListComponent_nb_card_0_ng_container_16_ng_container_2_div_1_Template, 7, 2, "div", 32);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](2, CustomRegistrationFormListComponent_nb_card_0_ng_container_16_ng_container_2_ng_template_2_Template, 17, 7, "ng-template", null, 33, _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplateRefExtractor"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](4, CustomRegistrationFormListComponent_nb_card_0_ng_container_16_ng_container_2_div_4_Template, 2, 3, "div", 34);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var _r10 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵreference"](3);

          var ctx_r8 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r8.rows == null ? null : ctx_r8.rows.length)("ngIfElse", _r10);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r8.rows == null ? null : ctx_r8.rows.length);
        }
      }

      function CustomRegistrationFormListComponent_nb_card_0_ng_container_16_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](1, "skr-status-loading", 31);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](2, CustomRegistrationFormListComponent_nb_card_0_ng_container_16_ng_container_2_Template, 5, 3, "ng-container", 0);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var ctx_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("show", ctx_r5.loading.page > 0 || ctx_r5.datatableHide);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", !ctx_r5.datatableHide);
        }
      }

      function CustomRegistrationFormListComponent_nb_card_0_Template(rf, ctx) {
        if (rf & 1) {
          var _r32 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "nb-card");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](1, "nb-card-body");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](2, "div", 1, 2);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](4, "div", 3);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](5, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](6, "div", 5);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](7, CustomRegistrationFormListComponent_nb_card_0_button_7_Template, 4, 6, "button", 6);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](8, CustomRegistrationFormListComponent_nb_card_0_div_8_Template, 5, 7, "div", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](9, "div", 8);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](10, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](11, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](12, "skr-select-academic-year", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("academicYearChanged", function CustomRegistrationFormListComponent_nb_card_0_Template_skr_select_academic_year_academicYearChanged_12_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r32);

            var ctx_r31 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();

            return ctx_r31.onChangeAcademicYear($event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](13, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](14, "skr-select-school-level-and-location-filtered", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("schoolLevelAndLocationChanged", function CustomRegistrationFormListComponent_nb_card_0_Template_skr_select_school_level_and_location_filtered_schoolLevelAndLocationChanged_14_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r32);

            var ctx_r33 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();

            return ctx_r33.onChangeSchoolLevelAndLocation($event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](15, CustomRegistrationFormListComponent_nb_card_0_div_15_Template, 16, 6, "div", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](16, CustomRegistrationFormListComponent_nb_card_0_ng_container_16_Template, 3, 2, "ng-container", 0);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](7);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r0.auth.userPermission[ctx_r0.permissions.add]);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r0.paramForm == null ? null : ctx_r0.paramForm.controls == null ? null : ctx_r0.paramForm.controls.academic_year == null ? null : ctx_r0.paramForm.controls.academic_year.value);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("tag", "custom_registration_form_list");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("academicYear", ctx_r0.paramForm.value.academic_year)("isDisabled", !ctx_r0.paramForm.value.academic_year)("usingLocalStorage", false);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", !ctx_r0.paramForm.controls["academic_year"].value);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r0.paramForm.controls["academic_year"].value);
        }
      }

      var _CustomRegistrationFormListComponent = /*#__PURE__*/function () {
        function _CustomRegistrationFormListComponent(router, route, auth, modal, admissionService, toastr, ref, ckeditorService, translate) {
          _classCallCheck(this, _CustomRegistrationFormListComponent);

          this.router = router;
          this.route = route;
          this.auth = auth;
          this.modal = modal;
          this.admissionService = admissionService;
          this.toastr = toastr;
          this.ref = ref;
          this.ckeditorService = ckeditorService;
          this.translate = translate;
          this.pageParam = new _core_data_page__WEBPACK_IMPORTED_MODULE_0__.PageParam({
            sorts: [{
              prop: 'agreement_title',
              dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_14__.SortDirection.asc
            }, {
              prop: 'agreement_active_status',
              dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_14__.SortDirection.asc
            }, {
              prop: 'created_at',
              dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_14__.SortDirection.asc
            }, {
              prop: 'created_by',
              dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_14__.SortDirection.asc
            }]
          });
          this.loading = {
            view: false,
            submit: false,
            "delete": {},
            page: 0,
            buttonStatus: {},
            buttonEdit: {},
            edit: {}
          };
          this.datatableHide = false;
          this.subscription = {
            list: null,
            "delete": null,
            check: null
          };
          this.permissions = {
            add: _core_data_permissions__WEBPACK_IMPORTED_MODULE_2__.PERMISSION_ADMISSION_CUSTOM_REGISTRATION_FORM_ADD,
            edit: _core_data_permissions__WEBPACK_IMPORTED_MODULE_2__.PERMISSION_ADMISSION_CUSTOM_REGISTRATION_FORM_EDIT,
            "delete": _core_data_permissions__WEBPACK_IMPORTED_MODULE_2__.PERMISSION_ADMISSION_CUSTOM_REGISTRATION_FORM_REMOVE,
            view: _core_data_permissions__WEBPACK_IMPORTED_MODULE_2__.PERMISSION_ADMISSION_CUSTOM_REGISTRATION_FORM_VIEW
          };
          this.error = null;
          this.rows = [];
          this.currentPage = 1;
          this.columns = [{
            prop: 'custom_registration_form_name',
            header: 'other.menu_admission.custom_registration_form.custom_registration_form_name',
            sortable: true
          }, {
            prop: 'school_locations',
            header: 'other.menu_admission.custom_registration_form.school_locations',
            sortable: false
          }, {
            prop: 'created_at',
            header: 'other.menu_admission.custom_registration_form.created_at',
            sortable: true
          }, {
            prop: 'actions',
            header: 'main.action',
            sortable: false
          }];
          this.search = new _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormControl(null);
          this.ngbModalOptions = {
            backdrop: 'static',
            keyboard: false,
            size: 'xl'
          };
          this.open = {
            edit_master: false
          };
          this.agreementMasterId = null;
          this.agreementCurrentContent = null;
        }

        return _createClass(_CustomRegistrationFormListComponent, [{
          key: "ngOnInit",
          value: function ngOnInit() {
            this.initParamForm(); // List loads only after academic year is selected (SOP).
          }
        }, {
          key: "initParamForm",
          value: function initParamForm() {
            this.paramForm = new _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormGroup({
              academic_year: new _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormControl(null),
              school_level_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormControl(null),
              school_level_name: new _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormControl(null),
              school_location_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormControl(null),
              school_location_name: new _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormControl(null),
              batch_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormControl(null),
              batch_name: new _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormControl(null)
            });
          }
        }, {
          key: "initAddNewForm",
          value: function initAddNewForm() {
            this.addNewAgreementForm = new _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormGroup({
              title: new _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormControl(null),
              agreement_content: new _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormControl(null)
            });
          }
        }, {
          key: "initEditForm",
          value: function initEditForm() {
            this.editAgreementForm = new _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormGroup({
              title: new _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormControl(null),
              agreement_content: new _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormControl(null)
            });
            this.editTempValueForm = new _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormGroup({
              title: new _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormControl(null),
              agreement_content: new _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormControl(null)
            });
          }
        }, {
          key: "initAgreementForm",
          value: function initAgreementForm() {
            this.agreementForm = new _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormGroup({
              batch_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormControl(null),
              academic_year: new _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormControl(null),
              school_location_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormControl(null),
              school_location_name: new _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormControl(null),
              agreement_title: new _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormControl(null),
              agreement_status: new _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormControl(null),
              agreement_content: new _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormControl(null)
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

            if (item === null || item === void 0 ? void 0 : item.academic_year_val) {
              this.setPage(null, true);
            } else {
              this.rows = [];
              this.datatableHide = false;
              this.pageParam.total_elements = 0;
              this.ref.detectChanges();
            }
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
            this.setPage(null, true);
          }
        }, {
          key: "onChangeBatch",
          value: function onChangeBatch(item) {
            this.paramForm.controls['batch_id'].setValue(item ? item.batch_id : null);
            this.paramForm.controls['batch_name'].setValue(item ? item.batch_name : null);
            this.setPage(null, true);
          }
        }, {
          key: "getCustomFormList",
          value: function getCustomFormList() {
            var _this13 = this;

            try {
              return this.admissionService.customFormList(Object.assign(Object.assign({}, _core_data_page__WEBPACK_IMPORTED_MODULE_0__.PageParam.encode(this.pageParam)), {
                search: this.search.value,
                academic_year: this.paramForm.value.academic_year || null,
                school_location_id: this.paramForm.value.school_location_id
              })).pipe((0, rxjs_operators__WEBPACK_IMPORTED_MODULE_16__.map)(function (i) {
                if (i.status) {
                  return {
                    data: (i.data || []).map(function (row) {
                      return _this13.normalizeCustomFormSchoolLocations(row);
                    }),
                    page: {
                      offset: i.meta.page.offset,
                      size: i.meta.page.size,
                      page_number: i.meta.page.page_number,
                      total_elements: i.meta.page.total_elements
                    }
                  };
                } else {
                  _this13.error = i.message;

                  _this13.toastr.danger(i.message, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error);
                }
              }));
            } catch (err) {
              this.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error);
            }
          }
        }, {
          key: "setPage",
          value: function setPage() {
            var _this14 = this;

            var pageNumber = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 1;
            var reset = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;

            var _a, _b;

            if (!((_b = (_a = this.paramForm) === null || _a === void 0 ? void 0 : _a.value) === null || _b === void 0 ? void 0 : _b.academic_year)) {
              this.rows = [];
              this.datatableHide = false;
              this.ref.detectChanges();
              return;
            }

            pageNumber = reset ? 1 : pageNumber || this.currentPage || 1;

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
            this.pageParam.offset = (pageNumber - 1) * 15; // counter of pages loading

            this.loading.page++;
            this.ref.detectChanges();
            this.getCustomFormList().subscribe(function (pagedData) {
              if (!pagedData) {
                _this14.loading.page--;

                _this14.ref.detectChanges();

                return;
              } // update total count


              _this14.pageParam.total_elements = pagedData.page.total_elements;
              _this14.rows = pagedData.data || [];
              _this14.loading.page--;
              _this14.datatableHide = false; // detect changes

              _this14.ref.detectChanges();

              _this14.scrollTableToTop();
            }, function (error) {
              _this14.datatableHide = false;
              _this14.loading.page--; // detect changes

              _this14.ref.detectChanges();
            });
          }
        }, {
          key: "onSort",
          value: function onSort(event) {
            if (!event) {
              return;
            } // set sorting


            this.pageParam.sorts = [{
              prop: event.prop,
              dir: event.dir === _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_14__.SortDirection.desc ? _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_14__.SortDirection.desc : _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_14__.SortDirection.asc
            }]; // get data & reset page

            this.setPage(1, true);
          }
        }, {
          key: "confirmDelete",
          value: function confirmDelete(formId) {
            var _this15 = this;

            sweetalert2__WEBPACK_IMPORTED_MODULE_3___default().fire({
              title: this.translate.instant('main.confirmation'),
              text: this.translate.instant('other.menu_admission.master_discount.list.confirmation_delete'),
              showCloseButton: true,
              showCancelButton: true,
              confirmButtonColor: '#3085d6',
              cancelButtonColor: '#cc8800',
              icon: 'warning',
              cancelButtonText: this.translate.instant('main.cancel'),
              confirmButtonText: this.translate.instant('main.yes'),
              reverseButtons: true
            }).then(function (result) {
              if (result.isConfirmed) {
                _this15.onClickDelete(formId);
              }
            });
          }
        }, {
          key: "scrollTableToTop",
          value: function scrollTableToTop() {
            (0, _core_utils_scroll_layout__WEBPACK_IMPORTED_MODULE_4__.scrollLayoutToTop)();
          }
        }, {
          key: "onClickEdit",
          value: function onClickEdit(value) {
            this.router.navigate(["./edit/".concat(value)], {
              relativeTo: this.route
            });
          }
        }, {
          key: "getSchoolLocationNames",
          value: function getSchoolLocationNames(row) {
            if (!row) {
              return '-';
            }

            var locations = (Array.isArray(row.school_locations) && row.school_locations.length ? row.school_locations : null) || row.school_location_names || row.school_location_name || row.school_location || [];
            var values = Array.isArray(locations) ? locations : [locations];
            var names = values.map(function (location) {
              return location && typeof location === 'object' ? location.school_location_name || location.school_short_name || location.school_name : location;
            }).filter(function (name) {
              return !!name;
            });
            return names.length ? names.join(', ') : '-';
          }
        }, {
          key: "hasSchoolLocations",
          value: function hasSchoolLocations(row) {
            return this.normalizeSchoolLocationIds(row && row.school_location_ids).length > 0;
          }
        }, {
          key: "normalizeCustomFormSchoolLocations",
          value: function normalizeCustomFormSchoolLocations(row) {
            var schoolLocations = Array.isArray(row.school_locations) ? row.school_locations : [];
            var locationIdsFromObjects = schoolLocations.map(function (location) {
              return +(location && location.school_location_id);
            }).filter(function (id) {
              return !!id;
            });
            return Object.assign(Object.assign({}, row), {
              school_location_ids: this.normalizeSchoolLocationIds(row.school_location_ids || locationIdsFromObjects),
              school_locations: schoolLocations
            });
          }
        }, {
          key: "normalizeSchoolLocationIds",
          value: function normalizeSchoolLocationIds(value) {
            var values = value;

            if (typeof values === 'string') {
              try {
                values = JSON.parse(values);
              } catch (_a) {
                values = [];
              }
            }

            if (!Array.isArray(values)) {
              return [];
            }

            return Array.from(new Set(values.map(Number).filter(function (id) {
              return Number.isInteger(id) && id > 0;
            })));
          }
        }, {
          key: "onClickDelete",
          value: function onClickDelete(value) {
            var _this16 = this;

            this.loading["delete"][value] = true;
            this.admissionService.customFormDelete(value).subscribe(function (res) {
              if (res.status) {
                _this16.toastr.success(_core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.success.data_saved, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.success.success);

                _this16.setPage(null, true);
              } else {
                _this16.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error);
              }

              _this16.loading["delete"][value] = false;

              _this16.ref.detectChanges();
            }, function (err) {
              _this16.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error);

              _this16.loading["delete"][value] = false;

              _this16.ref.detectChanges();
            });
          }
        }]);
      }();

      _CustomRegistrationFormListComponent.ɵfac = function CustomRegistrationFormListComponent_Factory(t) {
        return new (t || _CustomRegistrationFormListComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_17__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_17__.ActivatedRoute), _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵdirectiveInject"](_core_api_auth_service__WEBPACK_IMPORTED_MODULE_5__.AuthService), _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵdirectiveInject"](_ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_18__.NgbModal), _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵdirectiveInject"](_core_api_admission_service__WEBPACK_IMPORTED_MODULE_6__.AdmissionService), _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_19__.NbToastrService), _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_13__.ChangeDetectorRef), _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵdirectiveInject"](_core_utils_ckeditor_service__WEBPACK_IMPORTED_MODULE_7__.CkeditorService), _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵdirectiveInject"](_ngx_translate_core__WEBPACK_IMPORTED_MODULE_20__.TranslateService));
      };

      _CustomRegistrationFormListComponent.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵdefineComponent"]({
        type: _CustomRegistrationFormListComponent,
        selectors: [["skr-custom-registration-form-list"]],
        viewQuery: function CustomRegistrationFormListComponent_Query(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵviewQuery"](_c0, 5);
          }

          if (rf & 2) {
            var _t;

            _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵloadQuery"]()) && (ctx.dataTable = _t.first);
          }
        },
        decls: 1,
        vars: 1,
        consts: [[4, "ngIf"], [1, "skr-list-card"], ["dataTable", ""], [1, "skr-list-card__header"], [1, "skr-list-card__toolbar"], [1, "skr-list-card__actions"], ["type", "button", "class", "skr-list-btn skr-list-btn--primary", 3, "routerLink", "disabled", 4, "ngIf"], ["class", "skr-list-search", 4, "ngIf"], [1, "skr-list-filters"], [1, "row"], [1, "col-md-4", "col-12"], [3, "tag", "academicYearChanged"], [3, "academicYear", "isDisabled", "usingLocalStorage", "schoolLevelAndLocationChanged"], ["class", "skr-state-block skr-state-block--info", 4, "ngIf"], ["type", "button", 1, "skr-list-btn", "skr-list-btn--primary", 3, "routerLink", "disabled"], ["aria-hidden", "true", 1, "fas", "fa-plus", "skr-list-btn__icon"], [1, "skr-list-search"], ["aria-hidden", "true", 1, "fas", "fa-search", "skr-list-search__icon"], ["type", "text", 1, "skr-list-search__input", 3, "formControl", "placeholder", "keyup.enter"], [1, "skr-state-block", "skr-state-block--info"], ["aria-hidden", "true", 1, "skr-state-block__media"], ["viewBox", "0 0 120 120", "fill", "none", "width", "120", "height", "120"], ["x", "22", "y", "30", "width", "76", "height", "60", "rx", "10", "fill", "#E6F5FB"], ["x", "34", "y", "42", "width", "36", "height", "8", "rx", "4", "fill", "#99D5EF"], ["x", "34", "y", "56", "width", "52", "height", "6", "rx", "3", "fill", "#B9DCEB"], ["x", "34", "y", "68", "width", "44", "height", "6", "rx", "3", "fill", "#B9DCEB"], ["cx", "86", "cy", "78", "r", "18", "fill", "#1A98D0"], ["d", "M86 70V78M86 78H94", "stroke", "#fff", "stroke-width", "3.5", "stroke-linecap", "round"], [1, "skr-state-block__copy"], [1, "skr-state-block__title"], [1, "skr-state-block__desc"], [3, "show"], ["class", "skr-list-table-scroll", 4, "ngIf", "ngIfElse"], ["emptyCustomFormList", ""], ["class", "d-flex justify-content-center mt-3", 4, "ngIf"], [1, "skr-list-table-scroll"], [1, "skr-list-table"], [3, "skrSortableColumn", "pageParam", "is-sortable", "skr-list-table__action-col", "sort", 4, "ngFor", "ngForOf"], [4, "ngFor", "ngForOf"], [3, "skrSortableColumn", "pageParam", "sort"], [1, "d-flex", "align-items-center"], ["class", "fas fa-exclamation-triangle school-location-warning-icon mr-2", "style", "color: #ffaa00", 3, "title", 4, "ngIf"], [1, "skr-list-cell-title"], [1, "school-location-names"], [1, "skr-list-table__action-col"], [1, "skr-list-action-group"], ["type", "button", "class", "skr-list-icon-btn skr-list-icon-btn--edit", 3, "title", "click", 4, "ngIf"], ["type", "button", "class", "skr-list-icon-btn skr-list-icon-btn--danger", 3, "title", "click", 4, "ngIf"], [1, "fas", "fa-exclamation-triangle", "school-location-warning-icon", "mr-2", 2, "color", "#ffaa00", 3, "title"], ["type", "button", 1, "skr-list-icon-btn", "skr-list-icon-btn--edit", 3, "title", "click"], ["aria-hidden", "true", 1, "fas", "fa-pen"], ["type", "button", 1, "skr-list-icon-btn", "skr-list-icon-btn--danger", 3, "title", "click"], ["aria-hidden", "true", 1, "fas", "fa-trash"], [1, "skr-state-block", "skr-state-block--empty"], ["class", "skr-state-block__actions", 4, "ngIf"], [1, "skr-state-block__actions"], ["type", "button", "routerLink", "./add", 1, "skr-list-btn", "skr-list-btn--primary"], [1, "d-flex", "justify-content-center", "mt-3"], [3, "currentPage", "totalElements", "pageSize", "pageChange"]],
        template: function CustomRegistrationFormListComponent_Template(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](0, CustomRegistrationFormListComponent_nb_card_0_Template, 17, 8, "nb-card", 0);
          }

          if (rf & 2) {
            _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx.auth.userPermission[ctx.permissions.view]);
          }
        },
        directives: [_angular_common__WEBPACK_IMPORTED_MODULE_21__.NgIf, _nebular_theme__WEBPACK_IMPORTED_MODULE_19__.NbCardComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_19__.NbCardBodyComponent, _theme_components_select_options_academic_year_academic_year_component__WEBPACK_IMPORTED_MODULE_8__.AcademicYearComponent, _theme_components_select_options_school_level_and_location_filtered_school_level_and_location_filtered_component__WEBPACK_IMPORTED_MODULE_9__.SchoolLevelAndLocationFilteredComponent, _angular_router__WEBPACK_IMPORTED_MODULE_17__.RouterLink, _angular_forms__WEBPACK_IMPORTED_MODULE_15__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_15__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormControlDirective, _theme_components_status_loading_status_loading_component__WEBPACK_IMPORTED_MODULE_10__.StatusLoadingComponent, _angular_common__WEBPACK_IMPORTED_MODULE_21__.NgForOf, _theme_directives_sortable_column_directive__WEBPACK_IMPORTED_MODULE_11__.SortableColumnDirective, _theme_components_pagination_pagination_component__WEBPACK_IMPORTED_MODULE_12__.PaginationComponent],
        pipes: [_ngx_translate_core__WEBPACK_IMPORTED_MODULE_20__.TranslatePipe, _angular_common__WEBPACK_IMPORTED_MODULE_21__.DatePipe],
        styles: ["[_nghost-%COMP%] {\n  display: block;\n  min-height: calc(100vh - 9.5rem);\n}\n\n[_nghost-%COMP%]     nb-card {\n  display: flex;\n  flex-direction: column;\n  min-height: calc(100vh - 9.5rem);\n  margin-bottom: 0;\n}\n\n[_nghost-%COMP%]     nb-card-body {\n  display: flex;\n  flex-direction: column;\n  flex: 1 1 auto;\n  min-height: 0;\n}\n\n.skr-list-card[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  flex: 1 1 auto;\n  min-height: 0;\n}\n\n.skr-state-block[_ngcontent-%COMP%] {\n  flex: 1 1 auto;\n  display: flex;\n  justify-content: center;\n  min-height: 18rem;\n}\n\n.card-batch-detail[_ngcontent-%COMP%] {\n  width: 70rem;\n  height: 50rem;\n}\n\n.school-location-warning-icon[_ngcontent-%COMP%] {\n  display: inline-flex;\n  flex: 0 0 1.25rem;\n  width: 1.25rem;\n  height: 1.25rem;\n  color: #ffaa00;\n  font-size: 1.25rem;\n}\n\n.school-location-names[_ngcontent-%COMP%] {\n  display: block;\n  width: 100%;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}"],
        changeDetection: 0
      });
      /***/
    },

    /***/
    66548:
    /*!*****************************************************************************************************!*\
      !*** ./src/app/pages/admission/custom-registration-form/custom-registration-form-routing.module.ts ***!
      \*****************************************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "CustomRegistrationFormRoutingModule": function CustomRegistrationFormRoutingModule() {
          return (
            /* binding */
            _CustomRegistrationFormRoutingModule
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _angular_router__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! @angular/router */
      29535);
      /* harmony import */


      var _custom_registration_form_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ./custom-registration-form.component */
      55259);
      /* harmony import */


      var _custom_registration_form_list_custom_registration_form_list_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! ./custom-registration-form-list/custom-registration-form-list.component */
      29580);
      /* harmony import */


      var _custom_registration_form_add_custom_registration_form_add_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ./custom-registration-form-add/custom-registration-form-add.component */
      64271);
      /* harmony import */


      var _custom_registration_form_edit_custom_registration_form_edit_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! ./custom-registration-form-edit/custom-registration-form-edit.component */
      92466);
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! @angular/core */
      42741);

      var routes = [{
        path: '',
        component: _custom_registration_form_component__WEBPACK_IMPORTED_MODULE_0__.CustomRegistrationFormComponent,
        children: [{
          path: '',
          component: _custom_registration_form_list_custom_registration_form_list_component__WEBPACK_IMPORTED_MODULE_1__.CustomRegistrationFormListComponent,
          data: {
            breadcrumb: {
              label: 'menu.admission.registration_form',
              info: 'file-text-outline'
            }
          }
        }, {
          path: 'add',
          component: _custom_registration_form_add_custom_registration_form_add_component__WEBPACK_IMPORTED_MODULE_2__.CustomRegistrationFormAddComponent,
          data: {
            breadcrumb: {
              label: 'menu.admission.registration_form_add',
              info: 'file-text-outline'
            }
          }
        }, {
          path: 'edit/:form_id',
          component: _custom_registration_form_edit_custom_registration_form_edit_component__WEBPACK_IMPORTED_MODULE_3__.CustomRegistrationFormEditComponent,
          data: {
            breadcrumb: {
              label: 'menu.admission.registration_form_add',
              info: 'file-text-outline'
            }
          }
        }]
      }];

      var _CustomRegistrationFormRoutingModule = /*#__PURE__*/_createClass(function _CustomRegistrationFormRoutingModule() {
        _classCallCheck(this, _CustomRegistrationFormRoutingModule);
      });

      _CustomRegistrationFormRoutingModule.ɵfac = function CustomRegistrationFormRoutingModule_Factory(t) {
        return new (t || _CustomRegistrationFormRoutingModule)();
      };

      _CustomRegistrationFormRoutingModule.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdefineNgModule"]({
        type: _CustomRegistrationFormRoutingModule
      });
      _CustomRegistrationFormRoutingModule.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdefineInjector"]({
        imports: [[_angular_router__WEBPACK_IMPORTED_MODULE_5__.RouterModule.forChild(routes)], _angular_router__WEBPACK_IMPORTED_MODULE_5__.RouterModule]
      });

      (function () {
        (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵsetNgModuleScope"](_CustomRegistrationFormRoutingModule, {
          imports: [_angular_router__WEBPACK_IMPORTED_MODULE_5__.RouterModule],
          exports: [_angular_router__WEBPACK_IMPORTED_MODULE_5__.RouterModule]
        });
      })();
      /***/

    },

    /***/
    55259:
    /*!************************************************************************************************!*\
      !*** ./src/app/pages/admission/custom-registration-form/custom-registration-form.component.ts ***!
      \************************************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "CustomRegistrationFormComponent": function CustomRegistrationFormComponent() {
          return (
            /* binding */
            _CustomRegistrationFormComponent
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

      var _CustomRegistrationFormComponent = /*#__PURE__*/function () {
        function _CustomRegistrationFormComponent() {
          _classCallCheck(this, _CustomRegistrationFormComponent);
        }

        return _createClass(_CustomRegistrationFormComponent, [{
          key: "ngOnInit",
          value: function ngOnInit() {}
        }]);
      }();

      _CustomRegistrationFormComponent.ɵfac = function CustomRegistrationFormComponent_Factory(t) {
        return new (t || _CustomRegistrationFormComponent)();
      };

      _CustomRegistrationFormComponent.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
        type: _CustomRegistrationFormComponent,
        selectors: [["skr-custom-registration-form"]],
        decls: 1,
        vars: 0,
        template: function CustomRegistrationFormComponent_Template(rf, ctx) {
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
    62044:
    /*!*********************************************************************************************!*\
      !*** ./src/app/pages/admission/custom-registration-form/custom-registration-form.module.ts ***!
      \*********************************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "CustomRegistrationFormModule": function CustomRegistrationFormModule() {
          return (
            /* binding */
            _CustomRegistrationFormModule
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _custom_registration_form_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ./custom-registration-form-routing.module */
      66548);
      /* harmony import */


      var _admission_shared_module__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! ../admission-shared.module */
      28483);
      /* harmony import */


      var _ckeditor_ckeditor5_angular__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(
      /*! @ckeditor/ckeditor5-angular */
      1544);
      /* harmony import */


      var _nebular_date_fns__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(
      /*! @nebular/date-fns */
      57118);
      /* harmony import */


      var _nebular_theme__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(
      /*! @nebular/theme */
      53881);
      /* harmony import */


      var _core_components_select_batch_authless_select_batch_authless_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ../../../@core/components/select-batch-authless/select-batch-authless.module */
      83598);
      /* harmony import */


      var _core_components_select_school_level_relation_authless_select_school_level_relation_authless_module__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! ../../../@core/components/select-school-level-relation-authless/select-school-level-relation-authless.module */
      32588);
      /* harmony import */


      var _core_components_select_year_level_batch_quota_authless_select_year_level_batch_quota_authless_module__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! ../../../@core/components/select-year-level-batch-quota-authless/select-year-level-batch-quota-authless.module */
      67419);
      /* harmony import */


      var _core_components_select_master_discount_select_master_discount_module__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! ../../../@core/components/select-master-discount/select-master-discount.module */
      63013);
      /* harmony import */


      var _core_components_select_custom_form_select_custom_form_module__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! ../../../@core/components/select-custom-form/select-custom-form.module */
      36218);
      /* harmony import */


      var _theme_components_select_options_additional_category_additional_category_module__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
      /*! ../../../@theme/components/select-options/additional-category/additional-category.module */
      21010);
      /* harmony import */


      var _custom_registration_form_component__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(
      /*! ./custom-registration-form.component */
      55259);
      /* harmony import */


      var _custom_registration_form_list_custom_registration_form_list_component__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(
      /*! ./custom-registration-form-list/custom-registration-form-list.component */
      29580);
      /* harmony import */


      var _custom_registration_form_add_custom_registration_form_add_component__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(
      /*! ./custom-registration-form-add/custom-registration-form-add.component */
      64271);
      /* harmony import */


      var _custom_registration_form_edit_custom_registration_form_edit_component__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(
      /*! ./custom-registration-form-edit/custom-registration-form-edit.component */
      92466);
      /* harmony import */


      var _custom_registration_form_add_custom_parent_profile_form_custom_parent_profile_form_component__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(
      /*! ./custom-registration-form-add/custom-parent-profile-form/custom-parent-profile-form.component */
      61399);
      /* harmony import */


      var _custom_registration_form_add_custom_parent_profile_form_custom_form_template_custom_father_parent_form_custom_father_parent_form_component__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(
      /*! ./custom-registration-form-add/custom-parent-profile-form/custom-form-template/custom-father-parent-form/custom-father-parent-form.component */
      14651);
      /* harmony import */


      var _custom_registration_form_add_custom_parent_profile_form_custom_form_template_custom_mother_parent_form_custom_mother_parent_form_component__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(
      /*! ./custom-registration-form-add/custom-parent-profile-form/custom-form-template/custom-mother-parent-form/custom-mother-parent-form.component */
      72666);
      /* harmony import */


      var _custom_registration_form_add_custom_parent_profile_form_custom_form_template_custom_guardian_parent_form_custom_guardian_parent_form_component__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(
      /*! ./custom-registration-form-add/custom-parent-profile-form/custom-form-template/custom-guardian-parent-form/custom-guardian-parent-form.component */
      97085);
      /* harmony import */


      var _custom_registration_form_add_custom_student_profile_form_custom_student_profile_form_component__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(
      /*! ./custom-registration-form-add/custom-student-profile-form/custom-student-profile-form.component */
      59325);
      /* harmony import */


      var _custom_registration_form_add_custom_sibling_profile_form_custom_sibling_profile_form_component__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(
      /*! ./custom-registration-form-add/custom-sibling-profile-form/custom-sibling-profile-form.component */
      13717);
      /* harmony import */


      var _school_location_multi_select_school_location_multi_select_component__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(
      /*! ./school-location-multi-select/school-location-multi-select.component */
      89708);
      /* harmony import */


      var _core_components_select_multiple_school_location_select_multiple_school_location_module__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(
      /*! ../../../@core/components/select-multiple-school-location/select-multiple-school-location.module */
      96274);
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(
      /*! @angular/core */
      42741); // CKEditor
      // Date
      // Additional modules
      // Components
      // Form components


      var _CustomRegistrationFormModule = /*#__PURE__*/_createClass(function _CustomRegistrationFormModule() {
        _classCallCheck(this, _CustomRegistrationFormModule);
      });

      _CustomRegistrationFormModule.ɵfac = function CustomRegistrationFormModule_Factory(t) {
        return new (t || _CustomRegistrationFormModule)();
      };

      _CustomRegistrationFormModule.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵdefineNgModule"]({
        type: _CustomRegistrationFormModule
      });
      _CustomRegistrationFormModule.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵdefineInjector"]({
        imports: [[_custom_registration_form_routing_module__WEBPACK_IMPORTED_MODULE_0__.CustomRegistrationFormRoutingModule, _admission_shared_module__WEBPACK_IMPORTED_MODULE_1__.AdmissionSharedModule, _ckeditor_ckeditor5_angular__WEBPACK_IMPORTED_MODULE_21__.CKEditorModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_22__.NbTooltipModule, _nebular_date_fns__WEBPACK_IMPORTED_MODULE_23__.NbDateFnsDateModule.forChild({
          parseOptions: {
            useAdditionalWeekYearTokens: true,
            useAdditionalDayOfYearTokens: true
          },
          formatOptions: {
            useAdditionalWeekYearTokens: true,
            useAdditionalDayOfYearTokens: true
          }
        }), _core_components_select_batch_authless_select_batch_authless_module__WEBPACK_IMPORTED_MODULE_2__.SelectBatchAuthlessModule, _core_components_select_school_level_relation_authless_select_school_level_relation_authless_module__WEBPACK_IMPORTED_MODULE_3__.SelectSchoolLevelRelationAuthlessModule, _core_components_select_year_level_batch_quota_authless_select_year_level_batch_quota_authless_module__WEBPACK_IMPORTED_MODULE_4__.SelectYearLevelBatchQuotaAuthlessModule, _core_components_select_master_discount_select_master_discount_module__WEBPACK_IMPORTED_MODULE_5__.SelectMasterDiscountModule, _core_components_select_custom_form_select_custom_form_module__WEBPACK_IMPORTED_MODULE_6__.SelectCustomFormModule, _theme_components_select_options_additional_category_additional_category_module__WEBPACK_IMPORTED_MODULE_7__.AdditionalCategoryModule, _core_components_select_multiple_school_location_select_multiple_school_location_module__WEBPACK_IMPORTED_MODULE_19__.SelectMultipleSchoolLocationModule]]
      });

      (function () {
        (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵsetNgModuleScope"](_CustomRegistrationFormModule, {
          declarations: [_custom_registration_form_component__WEBPACK_IMPORTED_MODULE_8__.CustomRegistrationFormComponent, _custom_registration_form_list_custom_registration_form_list_component__WEBPACK_IMPORTED_MODULE_9__.CustomRegistrationFormListComponent, _custom_registration_form_add_custom_registration_form_add_component__WEBPACK_IMPORTED_MODULE_10__.CustomRegistrationFormAddComponent, _custom_registration_form_edit_custom_registration_form_edit_component__WEBPACK_IMPORTED_MODULE_11__.CustomRegistrationFormEditComponent, _custom_registration_form_add_custom_parent_profile_form_custom_parent_profile_form_component__WEBPACK_IMPORTED_MODULE_12__.CustomParentProfileFormComponent, _custom_registration_form_add_custom_parent_profile_form_custom_form_template_custom_father_parent_form_custom_father_parent_form_component__WEBPACK_IMPORTED_MODULE_13__.CustomFatherParentFormComponent, _custom_registration_form_add_custom_parent_profile_form_custom_form_template_custom_mother_parent_form_custom_mother_parent_form_component__WEBPACK_IMPORTED_MODULE_14__.CustomMotherParentFormComponent, _custom_registration_form_add_custom_parent_profile_form_custom_form_template_custom_guardian_parent_form_custom_guardian_parent_form_component__WEBPACK_IMPORTED_MODULE_15__.CustomGuardianParentFormComponent, _custom_registration_form_add_custom_student_profile_form_custom_student_profile_form_component__WEBPACK_IMPORTED_MODULE_16__.CustomStudentProfileFormComponent, _custom_registration_form_add_custom_sibling_profile_form_custom_sibling_profile_form_component__WEBPACK_IMPORTED_MODULE_17__.CustomSiblingProfileFormComponent, _school_location_multi_select_school_location_multi_select_component__WEBPACK_IMPORTED_MODULE_18__.SchoolLocationMultiSelectComponent],
          imports: [_custom_registration_form_routing_module__WEBPACK_IMPORTED_MODULE_0__.CustomRegistrationFormRoutingModule, _admission_shared_module__WEBPACK_IMPORTED_MODULE_1__.AdmissionSharedModule, _ckeditor_ckeditor5_angular__WEBPACK_IMPORTED_MODULE_21__.CKEditorModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_22__.NbTooltipModule, _nebular_date_fns__WEBPACK_IMPORTED_MODULE_23__.NbDateFnsDateModule, _core_components_select_batch_authless_select_batch_authless_module__WEBPACK_IMPORTED_MODULE_2__.SelectBatchAuthlessModule, _core_components_select_school_level_relation_authless_select_school_level_relation_authless_module__WEBPACK_IMPORTED_MODULE_3__.SelectSchoolLevelRelationAuthlessModule, _core_components_select_year_level_batch_quota_authless_select_year_level_batch_quota_authless_module__WEBPACK_IMPORTED_MODULE_4__.SelectYearLevelBatchQuotaAuthlessModule, _core_components_select_master_discount_select_master_discount_module__WEBPACK_IMPORTED_MODULE_5__.SelectMasterDiscountModule, _core_components_select_custom_form_select_custom_form_module__WEBPACK_IMPORTED_MODULE_6__.SelectCustomFormModule, _theme_components_select_options_additional_category_additional_category_module__WEBPACK_IMPORTED_MODULE_7__.AdditionalCategoryModule, _core_components_select_multiple_school_location_select_multiple_school_location_module__WEBPACK_IMPORTED_MODULE_19__.SelectMultipleSchoolLocationModule]
        });
      })();
      /***/

    },

    /***/
    89708:
    /*!*********************************************************************************************************************************!*\
      !*** ./src/app/pages/admission/custom-registration-form/school-location-multi-select/school-location-multi-select.component.ts ***!
      \*********************************************************************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "SchoolLocationMultiSelectComponent": function SchoolLocationMultiSelectComponent() {
          return (
            /* binding */
            _SchoolLocationMultiSelectComponent
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! @angular/core */
      42741);
      /* harmony import */


      var _core_components_select_multiple_school_location_select_multiple_school_location_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ../../../../@core/components/select-multiple-school-location/select-multiple-school-location.component */
      47911);
      /* harmony import */


      var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! @ngx-translate/core */
      81633);

      var _SchoolLocationMultiSelectComponent = /*#__PURE__*/_createClass(function _SchoolLocationMultiSelectComponent() {
        _classCallCheck(this, _SchoolLocationMultiSelectComponent);

        this.selectedSchoolLocationIds = [];
        this.lockedSchoolLocations = [];
        this.selectedSchoolLocationIdsChange = new _angular_core__WEBPACK_IMPORTED_MODULE_1__.EventEmitter();
      });

      _SchoolLocationMultiSelectComponent.ɵfac = function SchoolLocationMultiSelectComponent_Factory(t) {
        return new (t || _SchoolLocationMultiSelectComponent)();
      };

      _SchoolLocationMultiSelectComponent.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineComponent"]({
        type: _SchoolLocationMultiSelectComponent,
        selectors: [["skr-school-location-multi-select"]],
        inputs: {
          selectedSchoolLocationIds: "selectedSchoolLocationIds",
          lockedSchoolLocations: "lockedSchoolLocations"
        },
        outputs: {
          selectedSchoolLocationIdsChange: "selectedSchoolLocationIdsChange"
        },
        decls: 11,
        vars: 5,
        consts: [[1, "form-group"], [1, "text-uppercase"], [1, "label"], [1, "text-danger"], [1, "font-italic"], [3, "lockedSchoolLocations", "selectedSchoolLocationIds", "placeholder", "selectedSchoolLocationIdsChange"]],
        template: function SchoolLocationMultiSelectComponent_Template(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 0);

            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](1, "div", 1);

            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](2, "label", 2);

            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](3, " School Location ");

            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](4, "span", 3);

            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](5, "*");

            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](6, "br");

            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](7, "label", 4);

            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](8, " Lokasi Sekolah ");

            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](9, "skr-select-multiple-school-location", 5);

            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("selectedSchoolLocationIdsChange", function SchoolLocationMultiSelectComponent_Template_skr_select_multiple_school_location_selectedSchoolLocationIdsChange_9_listener($event) {
              return ctx.selectedSchoolLocationIdsChange.emit($event);
            });

            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵpipe"](10, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          }

          if (rf & 2) {
            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](9);

            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("lockedSchoolLocations", ctx.lockedSchoolLocations)("selectedSchoolLocationIds", ctx.selectedSchoolLocationIds)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵpipeBind1"](10, 3, "other.menu_admission.custom_registration_form.select_school_location"));
          }
        },
        directives: [_core_components_select_multiple_school_location_select_multiple_school_location_component__WEBPACK_IMPORTED_MODULE_0__.SelectMultipleSchoolLocationComponent],
        pipes: [_ngx_translate_core__WEBPACK_IMPORTED_MODULE_2__.TranslatePipe],
        styles: ["[_nghost-%COMP%]     .school-location-multi-select.ng-select-multiple .ng-value-container {\n  align-content: flex-start;\n  max-height: 7.25rem;\n  overflow-x: hidden;\n  overflow-y: auto;\n}"],
        changeDetection: 0
      });
      /***/
    }
  }]);
})();